"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { tracker } from "@/lib/motion-store";

/**
 * An armillary sphere: nested hairline rings on different axes, each turning at
 * its own rate, around a faceted core.
 *
 * The reason for this object rather than the usual distorted blob — a blob is
 * organic and says nothing; a gimbal is an *instrument*. It matches the radar
 * field it sits in, it echoes the precision-engineering register that fits ETH,
 * and because it's built from three torus rings and one icosahedron it costs
 * almost nothing to render.
 */

const BONE = "#edeef0";
const SIGNAL = "#ff3b0f";

type RingSpec = {
  /** Euler rotation of the ring's plane. */
  tilt: [number, number, number];
  radius: number;
  /** Tube thickness — kept hairline-thin on purpose. */
  tube: number;
  /** Radians per second. Negative = counter-rotating. */
  speed: number;
  /** Which axis the ring spins about, in its own local space. */
  axis: "x" | "y" | "z";
  color: string;
  opacity: number;
};

const RINGS: RingSpec[] = [
  {
    tilt: [Math.PI / 2, 0, 0],
    radius: 2.05,
    tube: 0.004,
    speed: 0.11,
    axis: "z",
    color: BONE,
    opacity: 0.5,
  },
  {
    tilt: [0, 0, Math.PI / 3.4],
    radius: 1.62,
    tube: 0.005,
    speed: -0.19,
    axis: "y",
    color: SIGNAL,
    opacity: 0.85,
  },
  {
    tilt: [Math.PI / 2.6, Math.PI / 5, 0],
    radius: 1.24,
    tube: 0.004,
    speed: 0.27,
    axis: "x",
    color: BONE,
    opacity: 0.34,
  },
];

function Ring({ spec }: { spec: RingSpec }) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    ref.current.rotation[spec.axis] += spec.speed * d;
  });

  return (
    <mesh ref={ref} rotation={spec.tilt}>
      {/* Low radial segments (6) — the tube is 4px wide, nobody can tell. */}
      <torusGeometry args={[spec.radius, spec.tube, 6, 220]} />
      <meshBasicMaterial
        color={spec.color}
        transparent
        opacity={spec.opacity}
        toneMapped={false}
      />
    </mesh>
  );
}

export function Armillary({ animate = true }: { animate?: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const core = useRef<THREE.Mesh>(null!);
  const size = useThree((s) => s.size);

  // Shared edge geometry for the core so both the wireframe and its ghost use
  // one buffer.
  const coreGeo = useMemo(() => new THREE.IcosahedronGeometry(0.62, 0), []);

  /**
   * Keep the object out from behind the headline.
   *
   * On a landscape viewport the type occupies the left two thirds, so the
   * sphere sits in the empty right third. In portrait there is no free column,
   * so it drops below the type block and shrinks. Centred-behind-the-text looks
   * impressive in isolation and makes the name unreadable, which is the wrong
   * trade on the one element the whole page exists to show.
   */
  const portrait = size.width < size.height * 1.05;
  const baseX = portrait ? 0 : 3.5;
  // Dropped well below centre in portrait so it lands in the empty band under
  // the tagline rather than behind it.
  const baseY = portrait ? -2.0 : 0.35;
  const baseScale = portrait ? 0.58 : 1;

  useFrame((state, delta) => {
    if (!animate) return;
    const d = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Whole assembly answers to the pointer — a few degrees of lean, so the
    // object feels like it's being held rather than played back.
    group.current.rotation.y +=
      (tracker.smoothPointer.x * 0.42 - group.current.rotation.y) * 0.045;
    group.current.rotation.x +=
      (-tracker.smoothPointer.y * 0.3 - group.current.rotation.x) * 0.045;

    // Drift downward and shrink slightly on scroll, so it recedes as the text
    // takes over.
    group.current.position.x = baseX;
    group.current.position.y =
      baseY + Math.sin(t * 0.5) * 0.07 - tracker.scroll * 2.2;
    group.current.scale.setScalar(Math.max(baseScale * (1 - tracker.scroll * 0.35), 0.4));

    core.current.rotation.y += d * 0.32;
    core.current.rotation.x += d * 0.14;
  });

  return (
    <group ref={group} position={[baseX, baseY, 0]} scale={baseScale}>
      {RINGS.map((spec, i) => (
        <Ring key={i} spec={spec} />
      ))}

      {/* Faceted core: solid near-black hull so the rings behind it are
          occluded, with its own edges drawn over the top. */}
      <mesh ref={core} geometry={coreGeo}>
        <meshBasicMaterial color="#0b0d10" toneMapped={false} />
      </mesh>
      <mesh geometry={coreGeo} raycast={() => null}>
        <meshBasicMaterial
          color={BONE}
          wireframe
          transparent
          opacity={0.28}
          toneMapped={false}
        />
      </mesh>

      {/* A single signal-red point at dead centre: the "reading". */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([0, 0, 0]), 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={SIGNAL}
          size={0.09}
          sizeAttenuation
          toneMapped={false}
        />
      </points>
    </group>
  );
}
