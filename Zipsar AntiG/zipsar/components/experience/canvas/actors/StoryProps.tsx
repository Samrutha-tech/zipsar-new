"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Placeholder story props for the Prologue camera journey
 * (Space → Earth → Cities → Dreamers). PLACEHOLDER ASSETS by design —
 * to be replaced with production glTF models (Blueprint §5.4) without
 * touching the camera path.
 */

/* ── Earth (z −18): low-poly sphere + additive atmosphere shell ── */
function EarthPlaceholder() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.05;
  });
  return (
    <group ref={ref} position={[2.6, -0.4, -18]}>
      <mesh>
        <sphereGeometry args={[2.4, 48, 48]} />
        <meshStandardMaterial
          color="#16243f"
          roughness={0.9}
          metalness={0.1}
          emissive="#0e2a55"
          emissiveIntensity={0.7}
        />
      </mesh>
      <mesh scale={1.07}>
        <sphereGeometry args={[2.4, 32, 32]} />
        <meshBasicMaterial
          color="#00bfff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* ── Cities (z −38): instanced emissive towers, one draw call ── */
const CITY_COUNT = 80;
const dummy = new THREE.Object3D();

function CityPlaceholder() {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const layout = useMemo(() => {
    const items: Array<{ x: number; z: number; h: number }> = [];
    for (let i = 0; i < CITY_COUNT; i++) {
      items.push({
        x: (Math.random() - 0.5) * 14,
        z: (Math.random() - 0.5) * 8,
        h: 0.4 + Math.random() * 2.4,
      });
    }
    return items;
  }, []);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    layout.forEach((item, i) => {
      dummy.position.set(item.x, item.h / 2 - 2.6, item.z);
      dummy.scale.set(0.32, item.h, 0.32);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [layout]);

  return (
    <group position={[-1.6, 0, -38]} rotation={[0, 0.4, 0]}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, CITY_COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#12121c"
          roughness={0.6}
          emissive="#a78bfa"
          emissiveIntensity={0.5}
        />
      </instancedMesh>
    </group>
  );
}

/* ── Dreamer (z −56): luminous abstract presence — wireframe + core ── */
function DreamerPlaceholder() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const group = ref.current;
    if (!group) return;
    group.rotation.y += delta * 0.25;
    group.position.y = 0.3 + Math.sin(state.clock.elapsedTime * 0.8) * 0.25;
  });
  return (
    <group ref={ref} position={[0, 0.3, -56]}>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.6} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.7, 24, 24]} />
        <meshBasicMaterial
          color="#34d399"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <pointLight color="#a78bfa" intensity={6} distance={14} decay={2} />
    </group>
  );
}

export function StoryProps() {
  return (
    <>
      <EarthPlaceholder />
      <CityPlaceholder />
      <DreamerPlaceholder />
    </>
  );
}
