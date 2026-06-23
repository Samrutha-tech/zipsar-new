"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";
import type { QualityTier } from "@/stores/experienceStore";
import { useExperienceStore } from "@/stores/experienceStore";
import { CameraRig } from "./CameraRig";
import { PostFX } from "./PostFX";
import { CosmosScene } from "./scenes/CosmosScene";
import { EncounterScene } from "./scenes/EncounterScene";
import { BuildScene } from "./scenes/BuildScene";
import { EvolutionScene } from "./scenes/EvolutionScene";
import { FutureScene } from "./scenes/FutureScene";
import { FinaleScene } from "./scenes/FinaleScene";

export function Scene({ tier }: { tier: QualityTier }) {
  const activeAct = useExperienceStore((state) => state.activeSection);
  const [renderedAct, setRenderedAct] = useState(activeAct);
  const fogRef = useRef<THREE.Fog>(null);

  // Cinematic Fog Transition
  useEffect(() => {
    if (!fogRef.current || activeAct === renderedAct) return;
    
    // Swallow the scene in fog
    gsap.to(fogRef.current, {
      near: 0,
      far: 2,
      duration: 0.6,
      ease: "power2.inOut",
      onComplete: () => {
        // Swap scene while completely obscured
        setRenderedAct(activeAct);
        
        // Reveal the new scene
        gsap.to(fogRef.current, {
          near: 10,
          far: 60,
          duration: 1.2,
          ease: "power2.out"
        });
      }
    });
  }, [activeAct, renderedAct]);

  return (
    <>
      <color attach="background" args={["#0a0a0f"]} />
      <fog ref={fogRef} attach="fog" args={["#0a0a0f", 10, 60]} />
      
      <CameraRig />

      {/* Conditionally render the correct scene based on the narrative progress */}
      {renderedAct === "prologue" && <CosmosScene />}
      {renderedAct === "act1" && <EncounterScene />}
      {renderedAct === "act2" && <BuildScene />}
      {renderedAct === "act3" && <EvolutionScene />}
      {renderedAct === "act4" && <FutureScene />}
      {renderedAct === "finale" && <FinaleScene />}
      {(renderedAct === "services" || renderedAct === "footer") && <CosmosScene />} {/* Fallback for bottom sections */}

      <PostFX tier={tier} />
    </>
  );
}
