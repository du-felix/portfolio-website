"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PointField } from "./PointField";
import { Armillary } from "./Armillary";
import { tracker, damp } from "@/lib/motion-store";
import { useIsMobile, useReducedMotion } from "@/lib/hooks";

/**
 * Camera rig. Keeps all camera motion in one place so the two objects in the
 * scene stay dumb.
 */
function Rig({ animate }: { animate: boolean }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0.2, -2));
  const pos = useRef(new THREE.Vector3(0, 3.1, 9.4));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = tracker.scroll;

    if (animate) {
      // Scrolling pushes the camera down and forward into the field, so the
      // horizon rises and the point cloud sweeps past — the whole hero reads
      // as a descent rather than a fade.
      const wantY = 3.1 - s * 2.0;
      const wantZ = 9.4 - s * 3.2;
      const wantX = tracker.smoothPointer.x * 0.55;

      pos.current.x = damp(pos.current.x, wantX, 3, dt);
      pos.current.y = damp(pos.current.y, wantY, 3, dt);
      pos.current.z = damp(pos.current.z, wantZ, 3, dt);

      target.current.y = damp(
        target.current.y,
        0.2 + tracker.smoothPointer.y * 0.3 - s * 0.9,
        3,
        dt,
      );
    }

    camera.position.copy(pos.current);
    camera.lookAt(target.current);
  });

  return null;
}

export default function Scene() {
  const reduce = useReducedMotion();
  const isMobile = useIsMobile();
  const animate = !reduce;

  return (
    <Canvas
      // `alpha` lets the CSS background and the grain overlay show through, so
      // the canvas is one layer in a composite rather than the whole picture.
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      }}
      // Capping DPR at 1.6 costs almost nothing visually on a point cloud and
      // roughly halves fragment work on retina displays.
      dpr={[1, isMobile ? 1.4 : 1.6]}
      camera={{ fov: 44, near: 0.1, far: 90, position: [0, 3.1, 9.4] }}
      // One static frame is all that's needed when motion is disabled.
      frameloop={animate ? "always" : "demand"}
      style={{ position: "absolute", inset: 0 }}
    >
      <Rig animate={animate} />
      <PointField quality={isMobile ? 0.5 : 1} animate={animate} />
      <Armillary animate={animate} />
      {/* Fog matched to the page background hides the far edge of the field. */}
      <fog attach="fog" args={["#07080a", 14, 40]} />
    </Canvas>
  );
}
