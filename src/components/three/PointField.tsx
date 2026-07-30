"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { tracker } from "@/lib/motion-store";

/* ==========================================================================
   SHADERS
   ========================================================================== */

/** Ashima 2D simplex noise. Public domain, the standard GPU implementation. */
const SIMPLEX = /* glsl */ `
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                          + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
                          dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x  = 2.0 * fract(p * C.www) - 1.0;
  vec3 h  = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// Two octaves is plenty: the terrain reads as landform, not TV static.
float fbm(vec2 p) {
  return snoise(p) * 0.62 + snoise(p * 2.17) * 0.28;
}
`;

const VERT = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform vec2  uPointer;
uniform float uPixelRatio;
uniform float uReveal;      // 0 → 1 intro: field rises from flat
uniform float uAmplitude;

attribute float aRand;
attribute float aAngle;
attribute float aRadius;

varying float vElev;
varying float vRadius;
varying float vAngle;
varying float vRand;

${SIMPLEX}

void main() {
  vec3 pos = position;

  // --- terrain -------------------------------------------------------------
  // Drifting noise field. The two layers move at different speeds so the
  // surface never looks like a single texture being slid around.
  // Low frequency for the primary landform, so the eye reads hills rather than
  // noise; a faster second layer adds surface detail on top.
  float n     = fbm(pos.xy * 0.125 + vec2(uTime * 0.035, uTime * 0.022));
  float ridge = fbm(pos.xy * 0.44 - vec2(uTime * 0.018, 0.0));
  float elev  = n * 2.9 + ridge * 0.62;

  // --- pulse ---------------------------------------------------------------
  // A ring travelling outward from the centre, decaying with distance. Reads
  // as a sonar ping and gives the surface a heartbeat.
  float pulse = sin(aRadius * 0.85 - uTime * 1.15)
              * 0.32 * exp(-aRadius * 0.075);
  elev += pulse;

  // Flatten the middle so the armillary rings sit in a clean bowl, and taper
  // the far edge so the field dissolves rather than ending in a hard rim.
  elev *= smoothstep(1.0, 8.5, aRadius);
  elev *= 1.0 - smoothstep(24.0, 34.0, aRadius);
  elev *= uAmplitude * uReveal;

  pos.z += elev;

  // Parallax: the pointer tilts the whole field a few degrees. Subtle enough
  // that it registers as depth rather than as a gimmick.
  pos.z += uPointer.y * aRadius * 0.035;
  pos.x += uPointer.x * 0.55;

  vElev   = elev;
  vRadius = aRadius;
  vAngle  = aAngle;
  vRand   = aRand;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);

  // Perspective-correct point size, with per-point variation so the cloud has
  // grain instead of looking like a uniform stipple.
  // Capped fairly low: unclamped, the nearest points balloon into visible
  // blobs and the cloud stops reading as fine grain.
  gl_PointSize = (1.15 + aRand * 1.9) * (74.0 / -mv.z) * uPixelRatio;
  gl_PointSize = clamp(gl_PointSize, 0.7, 5.5);

  gl_Position = projectionMatrix * mv;
}
`;

const FRAG = /* glsl */ `
precision highp float;

uniform float uTime;
uniform vec3  uBone;
uniform vec3  uSignal;
uniform float uReveal;

varying float vElev;
varying float vRadius;
varying float vAngle;
varying float vRand;

const float TAU = 6.28318530718;

void main() {
  // Round the square point sprite off.
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float alpha = smoothstep(0.5, 0.12, r);

  // --- radar sweep ---------------------------------------------------------
  // The signature move. A line rotates around the field; points light up as
  // it crosses them and decay behind it, so you read a direction of travel.
  float sweep = uTime * 0.42;
  float delta = mod(sweep - vAngle, TAU);
  float trail = exp(-delta * 2.6) + exp(-(TAU - delta) * 22.0) * 0.6;

  // --- colour --------------------------------------------------------------
  // Base cloud is a dim bone white. Height pushes toward the signal colour,
  // and the sweep pushes harder — peaks under the beam are the brightest
  // thing on screen.
  float height = smoothstep(0.3, 2.9, vElev);
  vec3  col    = mix(uBone * 0.5, uBone, height);
  col          = mix(col, uSignal, clamp(trail * (0.35 + height * 0.75), 0.0, 1.0));

  // Depth fade: near the camera and far away both drop off, which keeps the
  // eye in the middle band where the detail is.
  alpha *= smoothstep(0.0, 3.0, vRadius);
  alpha *= 1.0 - smoothstep(21.0, 33.0, vRadius);
  alpha *= 0.34 + height * 0.62 + trail * 0.8;
  alpha *= 0.55 + vRand * 0.45;
  alpha *= uReveal;

  gl_FragColor = vec4(col, alpha);
}
`;

/* ==========================================================================
   GEOMETRY
   ========================================================================== */

/**
 * A polar point grid rather than a square one.
 *
 * Concentric rings give the field its radar identity, and each ring is rotated
 * by the golden angle so the spokes shear into a slow spiral — structured
 * enough to read as an instrument, irregular enough not to moiré.
 */
function buildGeometry(rings: number, spokes: number, radius: number) {
  const count = rings * spokes;
  const positions = new Float32Array(count * 3);
  const rand = new Float32Array(count);
  const angles = new Float32Array(count);
  const radii = new Float32Array(count);

  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  let i = 0;

  for (let ri = 0; ri < rings; ri++) {
    // Squaring the ratio spreads points toward the rim, where perspective
    // compresses them — the result looks evenly dense on screen.
    const t = ri / (rings - 1);
    const r = Math.pow(t, 0.72) * radius;
    const offset = ri * GOLDEN;

    for (let si = 0; si < spokes; si++) {
      const a = (si / spokes) * Math.PI * 2 + offset;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = Math.sin(a) * r;
      positions[i * 3 + 2] = 0;
      rand[i] = Math.random();
      angles[i] = a % (Math.PI * 2);
      radii[i] = r;
      i++;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
  geo.setAttribute("aAngle", new THREE.BufferAttribute(angles, 1));
  geo.setAttribute("aRadius", new THREE.BufferAttribute(radii, 1));
  // The shader displaces vertices, so an auto-computed bounding sphere would
  // be wrong and three would frustum-cull the field at some camera angles.
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), radius * 1.6);
  return geo;
}

/* ==========================================================================
   COMPONENT
   ========================================================================== */

export function PointField({
  quality = 1,
  animate = true,
}: {
  /** Scales point count. 1 = desktop, ~0.45 on mobile. */
  quality?: number;
  /** False under prefers-reduced-motion: renders one static frame. */
  animate?: boolean;
}) {
  const dpr = useThree((s) => s.viewport.dpr);

  const geometry = useMemo(() => {
    const rings = Math.round(150 * quality);
    const spokes = Math.round(230 * quality);
    return buildGeometry(rings, spokes, 30);
  }, [quality]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2() },
        uPixelRatio: { value: 1 },
        uReveal: { value: animate ? 0 : 1 },
        uAmplitude: { value: 1 },
        uBone: { value: new THREE.Color("#edeef0") },
        uSignal: { value: new THREE.Color("#ff3b0f") },
      },
      transparent: true,
      depthWrite: false,
      // Additive would blow out to white where points overlap; normal blending
      // with premultiplied alpha keeps the cloud readable and the reds red.
      blending: THREE.NormalBlending,
    });
  }, [animate]);

  useEffect(() => {
    material.uniforms.uPixelRatio.value = Math.min(dpr, 2);
  }, [dpr, material]);

  // Dispose manually: these were created outside R3F's `args` pipeline, so it
  // won't clean them up for us.
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame((_, delta) => {
    const u = material.uniforms;
    if (!animate) {
      u.uTime.value = 12; // a pleasant frozen frame
      return;
    }
    u.uTime.value += Math.min(delta, 0.05);
    u.uScroll.value = tracker.scroll;
    u.uPointer.value.set(tracker.smoothPointer.x, tracker.smoothPointer.y);
    // The terrain calms as the visitor scrolls into the text, so it never
    // competes with the content it sits behind.
    u.uAmplitude.value = 1 - tracker.scroll * 0.45;
    // Intro: the field rises out of a flat plane over ~1.4s.
    u.uReveal.value = Math.min(1, u.uReveal.value + delta * 0.7);
  });

  return (
    <points
      geometry={geometry}
      material={material}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.6, -3]}
      frustumCulled={false}
    />
  );
}
