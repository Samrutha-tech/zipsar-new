"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import type { QualityTier } from "@/stores/experienceStore";

export function PostFX({ tier }: { tier: QualityTier }) {
  if (tier === "low") return null;

  return (
    <EffectComposer>
      <Bloom 
        luminanceThreshold={0.2} 
        luminanceSmoothing={0.9} 
        intensity={tier === "high" ? 2.5 : 1.5} 
        mipmapBlur 
      />
      <Vignette eskil={false} offset={0.2} darkness={1.3} />
    </EffectComposer>
  );
}
