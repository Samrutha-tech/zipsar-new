"use client";

import { useEffect, useState } from "react";
import { useExperienceStore } from "@/stores/experienceStore";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const webglOk = useExperienceStore((state) => state.webglOk);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-(--z-nav) transition-all duration-500 px-4 sm:px-8 py-4 flex items-center justify-between ${
        scrolled ? "bg-void/80 backdrop-blur-md border-b border-line/50" : "bg-transparent"
      }`}
    >
      <div className="flex items-center gap-4">
        <a href="#content" className="text-display font-bold text-foreground tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue rounded px-1">
          ZIPSAR
        </a>
      </div>

      <div className="flex items-center gap-6">
        {/* Status indicators for dev/debug awareness implicitly */}
        <div className="hidden sm:flex items-center gap-2 text-label-sm text-faint font-mono">
          <span className="flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full ${webglOk && !prefersReduced ? "bg-neon-green shadow-glow-green" : "bg-muted"}`} />
            WebGL
          </span>
          <span className="flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full ${!prefersReduced ? "bg-neon-blue shadow-glow-blue" : "bg-muted"}`} />
            Motion
          </span>
        </div>

        <a
          href="mailto:hello@zipsar.com"
          className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-line-bright bg-surface/30 px-6 py-2 font-medium text-foreground backdrop-blur-md transition-all hover:border-neon-blue hover:text-neon-blue-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue"
        >
          <span className="relative z-10 text-sm">Let&apos;s Talk</span>
        </a>
      </div>
    </header>
  );
}
