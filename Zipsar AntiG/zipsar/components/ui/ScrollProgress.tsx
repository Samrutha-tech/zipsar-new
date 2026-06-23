"use client";

import { useExperienceStore } from "@/stores/experienceStore";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function ScrollProgress() {
  const scrollProgress = useExperienceStore((state) => state.scrollProgress);
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return null;

  return (
    <div 
      className="fixed left-0 bottom-0 h-1 bg-surface z-(--z-nav) w-full overflow-hidden"
      aria-hidden="true"
    >
      <div 
        className="h-full bg-neon-purple shadow-glow-purple origin-left will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </div>
  );
}
