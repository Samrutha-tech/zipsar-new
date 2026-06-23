"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function GalaxyParticles({ count = 15000, radius = 12 }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors, sizes] = useMemo<[Float32Array, Float32Array, Float32Array]>(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const color = new THREE.Color();
    
    // Parameters for a spiral galaxy
    const branches = 3;
    const spin = 1.5;
    const randomness = 0.5;
    const randomnessPower = 3;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Distance from center
      const r = Math.random() * radius;
      // Branch angle
      const branchAngle = ((i % branches) / branches) * Math.PI * 2;
      const spinAngle = r * spin;

      // Randomness spread
      const randomX = Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;
      const randomY = Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;
      const randomZ = Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;

      pos[i3] = Math.cos(branchAngle + spinAngle) * r + randomX;
      pos[i3 + 1] = randomY * 0.3; // Flatten the galaxy vertically
      pos[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + randomZ;

      // Color mapping
      const mix = Math.random();
      if (r < radius * 0.3) {
        // Core is bright yellow/white
        color.setHex(0xffaa00);
      } else if (mix > 0.8) {
        color.setHex(0x00f0ff); // neon blue for outer edges
      } else if (mix > 0.6) {
        color.setHex(0x9d00ff); // neon purple
      } else {
        color.setHex(0xffffff); // white
      }

      col[i3] = color.r;
      col[i3 + 1] = color.g;
      col[i3 + 2] = color.b;

      sz[i] = Math.random() * 0.15 + 0.05;
    }
    return [pos, col, sz];
  }, [count, radius]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    // Rotate the entire galaxy
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
