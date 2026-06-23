"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const pointerFine = useMediaQuery("(pointer: fine)");

  useEffect(() => {
    if (reducedMotion || !pointerFine) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Force hardware acceleration
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, force3D: true });

    const xToDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
    const yToDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });
    const xToRing = gsap.quickTo(ring, "x", { duration: 0.4, ease: "power3" });
    const yToRing = gsap.quickTo(ring, "y", { duration: 0.4, ease: "power3" });

    let isVisible = false;

    const onMove = (e: MouseEvent) => {
      if (!isVisible) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
        isVisible = true;
      }
      xToDot(e.clientX);
      yToDot(e.clientY);
      xToRing(e.clientX);
      yToRing(e.clientY);
    };

    const onLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
      isVisible = false;
    };

    const handleHoverIn = () => {
      gsap.to(dot, { scale: 0, duration: 0.2 });
      gsap.to(ring, { scale: 1.5, borderColor: "var(--color-neon-blue)", backgroundColor: "var(--color-neon-blue-soft)", opacity: 0.2, duration: 0.3 });
    };

    const handleHoverOut = () => {
      gsap.to(dot, { scale: 1, duration: 0.2 });
      gsap.to(ring, { scale: 1, borderColor: "var(--color-foreground)", backgroundColor: "transparent", opacity: 0.3, duration: 0.3 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.body.addEventListener("mouseleave", onLeave);

    // Attach listeners to interactive elements dynamically
    const interactives = document.querySelectorAll("a, button, input, [role='button'], .interactive");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverIn);
      el.addEventListener("mouseleave", handleHoverOut);
    });

    // Observer to catch new interactive elements added to the DOM
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) { // Element node
            const el = node as HTMLElement;
            const newInteractives = el.querySelectorAll ? el.querySelectorAll("a, button, input, [role='button'], .interactive") : [];
            const isInteractive = el.matches && el.matches("a, button, input, [role='button'], .interactive");
            
            if (isInteractive) {
              el.addEventListener("mouseenter", handleHoverIn);
              el.addEventListener("mouseleave", handleHoverOut);
            }
            newInteractives.forEach((child) => {
              child.addEventListener("mouseenter", handleHoverIn);
              child.addEventListener("mouseleave", handleHoverOut);
            });
          }
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseleave", onLeave);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverIn);
        el.removeEventListener("mouseleave", handleHoverOut);
      });
      observer.disconnect();
    };
  }, [reducedMotion, pointerFine]);

  if (reducedMotion || !pointerFine) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-(--z-cursor) overflow-hidden" aria-hidden="true">
      {/* Outer Ring */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-10 w-10 rounded-full border border-foreground/30 opacity-0 will-change-transform"
      />
      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-neon-blue shadow-glow-blue opacity-0 will-change-transform"
      />
    </div>
  );
}
