"use client";

import { useFrame } from "@react-three/fiber";
import { useExperienceStore } from "@/stores/experienceStore";
import * as THREE from "three";

export function CameraRig() {
  useFrame((state) => {
    // Read pointer from our Zustand store (normalized -1 to 1)
    const { pointerX, pointerY } = useExperienceStore.getState();
    
    const targetX = pointerX * 2.5 + Math.sin(state.clock.elapsedTime * 0.2) * 0.5;
    const targetY = -pointerY * 2.5 + 1.1 + Math.cos(state.clock.elapsedTime * 0.15) * 0.3; // base height 1.1 + drift

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.03);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.03);
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}
