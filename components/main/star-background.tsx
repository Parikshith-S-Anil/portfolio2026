"use client";

import {
  Points,
  PointMaterial,
  type PointsInstancesProps,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useState, useRef, Suspense } from "react";
import type { Points as PointsType } from "three";

// Pure JavaScript uniform sphere generator to prevent NaN vertex values
const generateSpherePoints = (numFloats: number, radius: number): Float32Array => {
  const points = new Float32Array(numFloats);
  for (let i = 0; i < numFloats; i += 3) {
    let x = 0, y = 0, z = 0;
    let d2 = 0;
    do {
      x = Math.random() * 2 - 1;
      y = Math.random() * 2 - 1;
      z = Math.random() * 2 - 1;
      d2 = x * x + y * y + z * z;
    } while (d2 > 1 || d2 === 0);

    const scale = radius * Math.pow(Math.random(), 1 / 3) / Math.sqrt(d2);
    points[i] = x * scale;
    if (i + 1 < numFloats) points[i + 1] = y * scale;
    if (i + 2 < numFloats) points[i + 2] = z * scale;
  }
  return points;
};

export const StarBackground = (props: PointsInstancesProps) => {
  const ref = useRef<PointsType | null>(null);
  const [sphere] = useState(() => generateSpherePoints(5001, 1.2));


  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points
        ref={ref}
        stride={3}
        positions={sphere}
        frustumCulled
        {...props}
      >
        <PointMaterial
          transparent
          color="#fff"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

export const StarsCanvas = () => (
  <div className="w-full h-auto fixed inset-0 -z-10">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);

