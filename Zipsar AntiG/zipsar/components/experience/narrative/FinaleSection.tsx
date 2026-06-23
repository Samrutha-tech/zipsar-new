"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { EASE } from "@/components/experience/choreography/motion.tokens";
import { useExperienceStore } from "@/stores/experienceStore";
import { finale } from "@/content/contentBible";
import { Container, Heading, Section } from "@/components/ui";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SECTION 8 — Finale: Your Turn
 *
 *  The final CTA section.
 *  Features:
 *  - "Stars converging" DOM animation (particles rushing to the center)
 *  - Dream becoming reality reveal sequence
 *  - 3 Call to Action buttons
 * ═══════════════════════════════════════════════════════════════════
 */

function ConvergingStars() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stars, setStars] = useState<number[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    setStars(Array.from({ length: 60 }).map((_, i) => i));
  }, [reducedMotion]);

  useGsap(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const nodes = gsap.utils.toArray<HTMLElement>(".js-star", containerRef.current);

      // Distribute stars randomly around the edges
      nodes.forEach((node) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 500 + 300; // Far away initially
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        gsap.set(node, {
          x,
          y,
          scale: "random(0.5, 1.5)",
          opacity: 0,
        });
      });

      // Timeline for stars rushing to center and exploding/fading
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "center center",
          scrub: 1,
        }
      });

      tl.to(nodes, {
        x: 0,
        y: 0,
        opacity: "random(0.4, 1)",
        stagger: {
          amount: 0.5,
          from: "random",
        },
        ease: "power2.in",
        duration: 2,
      }).to(nodes, {
        scale: 0,
        opacity: 0,
        stagger: {
          amount: 0.2,
          from: "center",
        },
        duration: 0.5,
        ease: "power2.out",
      }, "-=0.5");
    },
    [reducedMotion, stars],
    { scope: containerRef }
  );

  if (reducedMotion) return null;

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none"
    >
      {stars.map((id) => (
        <div 
          key={id} 
          className="js-star absolute w-1 h-1 rounded-full bg-neon-blue shadow-glow-blue"
        />
      ))}
    </div>
  );
}

export function FinaleSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const bridge = useExperienceStore.getState();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=100%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => bridge.setSectionProgress(finale.id, self.progress),
          onToggle: (self) => {
            if (self.isActive) bridge.setActiveSection(finale.id);
          },
        },
      });

      /* ── 1. Text reveals (The Dream) ── */
      tl.from(".js-finale-title", {
        autoAlpha: 0,
        scale: 0.8,
        y: 50,
        duration: 1.5,
        ease: "power3.out",
      });

      tl.from(".js-finale-sub", {
        autoAlpha: 0,
        y: 20,
        duration: 1,
        ease: EASE.arrive,
      }, "-=0.5");

      /* ── 2. CTA Buttons reveal ── */
      tl.from(".js-finale-btn", {
        autoAlpha: 0,
        y: 30,
        stagger: 0.2,
        duration: 1,
        ease: "back.out(1.5)",
      }, "-=0.2");

      tl.to({}, { duration: 0.5 }); // Held beat at the end
    },
    [],
    { scope: sectionRef }
  );

  return (
    <Section
      id={finale.id}
      labelledBy={`${finale.id}-title`}
      flush
      className="relative z-(--z-narrative) bg-void"
    >
      <div ref={sectionRef}>
        <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden">
          
          {/* Background animation layer */}
          <ConvergingStars />
          
          <Container size="narrative" className="relative z-10 text-center px-4">
            
            {/* Headline */}
            <Heading
              level={2}
              id={`${finale.id}-title`}
              overline={finale.sceneTitle}
              className="js-finale-title text-display-xl font-bold text-foreground mb-4 drop-shadow-lg will-change-transform"
            >
              Let&apos;s Talk
            </Heading>
            
            {/* Subheadline */}
            <p className="js-finale-sub text-display text-neon-blue-soft mb-12 mix-blend-screen will-change-transform">
              Tell us your dream
            </p>

            {/* Buttons / CTA Grid */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-6">
              
              <button className="js-finale-btn group relative overflow-hidden rounded-full bg-neon-blue px-8 py-4 font-medium text-void transition-transform hover:scale-105 active:scale-95 shadow-glow-blue will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue focus-visible:ring-offset-2 focus-visible:ring-offset-void">
                <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                  <div className="relative h-full w-8 bg-white/20" />
                </div>
                <span className="relative flex items-center gap-2 text-lg">
                  🚀 Start Your Journey
                </span>
              </button>
              
              <button className="js-finale-btn group rounded-full border border-neon-purple bg-surface/30 px-8 py-4 font-medium text-foreground backdrop-blur-md transition-all hover:bg-neon-purple/20 hover:shadow-glow-purple active:scale-95 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple focus-visible:ring-offset-2 focus-visible:ring-offset-void">
                <span className="flex items-center gap-2 text-lg">
                  📅 Book a Consultation
                </span>
              </button>

              <button className="js-finale-btn group rounded-full border border-line-bright bg-transparent px-8 py-4 font-medium text-faint transition-all hover:border-foreground hover:text-foreground active:scale-95 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-bright focus-visible:ring-offset-2 focus-visible:ring-offset-void">
                <span className="flex items-center gap-2 text-lg">
                  ✉ Contact Zipsar
                </span>
              </button>
              
            </div>

          </Container>
        </div>
      </div>
    </Section>
  );
}
