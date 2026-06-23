"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useExperienceStore } from "@/stores/experienceStore";

const ExperienceCanvas = dynamic(() => import("./canvas/ExperienceCanvas"), { ssr: false });

/**
 * Mounts the WebGL film layer only when it should exist (Blueprint §5.5
 * tier "Off" handling): never under prefers-reduced-motion, never
 * without WebGL support, never after an unrecoverable context loss.
 * In all of those cases the CSS nebula poster behind the page is the
 * designed stand-in — the site is complete without the canvas.
 */
export function ExperienceShell() {
  const reducedMotion = usePrefersReducedMotion();
  const webglOk = useExperienceStore((state) => state.webglOk);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      setSupported(Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl")));
    } catch {
      setSupported(false);
    }
  }, []);

  if (reducedMotion || !webglOk || !supported) return null;
  return <ExperienceCanvas />;
}
