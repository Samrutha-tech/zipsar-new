"use client";

import { Starfield } from "../actors/Starfield";
import { GalaxyParticles } from "../actors/GalaxyParticles";

export function CosmosScene() {
  return (
    <group>
      <Starfield count={8000} radius={60} />
      <GalaxyParticles count={15000} radius={12} />
      <ambientLight intensity={0.5} />
    </group>
  );
}
