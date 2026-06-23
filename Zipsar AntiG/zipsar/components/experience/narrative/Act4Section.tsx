"use client";

import { useRef, useCallback, useEffect, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { EASE } from "@/components/experience/choreography/motion.tokens";
import { useExperienceStore } from "@/stores/experienceStore";
import { act4 } from "@/content/contentBible";
import { Container, GlassCard, Heading, Section } from "@/components/ui";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SECTION 7 — Act 4: The Future
 *
 *  Showcases the "R&D Lab" and future products.
 *  Features:
 *  - "Fog reveal" effect (heavy backdrop-blur that clears partially)
 *  - Interactive floating "Future Product" cards with mystery text
 *  - DOM-based particle interactions tracking the cursor
 * ═══════════════════════════════════════════════════════════════════
 */

function FloatingLabCard({
  delay,
  xOffset,
  yOffset,
  label,
  icon,
}: {
  delay: number;
  xOffset: string;
  yOffset: string;
  label: string;
  icon: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerFine = useMediaQuery("(pointer: fine)");
  const reducedMotion = usePrefersReducedMotion();

  useGsap(
    () => {
      const card = cardRef.current;
      if (!card || reducedMotion) return;

      // Slow organic float animation
      gsap.to(card, {
        y: "+=20",
        x: "+=10",
        rotationZ: "random(-2, 2)",
        duration: "random(3, 5)",
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay,
      });
    },
    [reducedMotion],
    { scope: cardRef }
  );

  const handleEnter = useCallback(() => {
    if (!pointerFine) return;
    gsap.to(cardRef.current, { scale: 1.05, filter: "blur(0px)", duration: 0.4, ease: "back.out(2)", overwrite: "auto" });
  }, [pointerFine]);

  const handleLeave = useCallback(() => {
    if (!pointerFine) return;
    gsap.to(cardRef.current, { scale: 1, filter: "blur(4px)", duration: 0.8, ease: "power2.out", overwrite: "auto" });
  }, [pointerFine]);

  return (
    <div
      className="absolute js-future-card"
      style={{ left: xOffset, top: yOffset }}
    >
      <div
        ref={cardRef}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        className="group cursor-crosshair will-change-transform"
        style={{ filter: "blur(4px)" }} // Initial fog state
      >
        <GlassCard
          variant="strong"
          accent="purple"
          padding="lg"
          className="flex flex-col items-center justify-center gap-4 border-neon-purple/30 bg-void/60 shadow-glow-purple w-40 h-48 sm:w-48 sm:h-56"
        >
          <span className="text-4xl opacity-50 transition-opacity group-hover:opacity-100" aria-hidden="true">
            {icon}
          </span>
          <span className="text-label text-neon-purple-soft font-mono tracking-widest opacity-0 transition-opacity group-hover:opacity-100 text-center">
            {label}
          </span>
          <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none" />
        </GlassCard>
      </div>
    </div>
  );
}

// Particle System
function Particles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<number[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    // Generate static particle array
    setParticles(Array.from({ length: 30 }).map((_, i) => i));
  }, [reducedMotion]);

  useGsap(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const nodes = gsap.utils.toArray<HTMLElement>(".js-particle", containerRef.current);

      nodes.forEach((node) => {
        gsap.set(node, {
          x: `random(0, ${window.innerWidth})`,
          y: `random(0, ${window.innerHeight})`,
          scale: "random(0.2, 1.5)",
          opacity: "random(0.1, 0.6)",
        });

        gsap.to(node, {
          y: "-=100",
          x: "random(-50, 50)",
          duration: "random(10, 20)",
          ease: "none",
          repeat: -1,
          modifiers: {
            y: (y) => {
              const val = parseFloat(y);
              return val < -20 ? window.innerHeight + 20 : val;
            }
          }
        });
      });
    },
    [reducedMotion, particles],
    { scope: containerRef }
  );

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (reducedMotion || !containerRef.current) return;
    const { clientX, clientY } = e;
    const nodes = gsap.utils.toArray<HTMLElement>(".js-particle", containerRef.current);
    
    nodes.forEach(node => {
      const rect = node.getBoundingClientRect();
      const dx = clientX - (rect.left + rect.width / 2);
      const dy = clientY - (rect.top + rect.height / 2);
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      // Repel particles from cursor
      if (dist < 150) {
        gsap.to(node, {
          x: `-=${(dx / dist) * 50}`,
          y: `-=${(dy / dist) * 50}`,
          duration: 0.5,
          ease: "power2.out"
        });
      }
    });
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 z-0 overflow-hidden pointer-events-auto"
      onMouseMove={handleMouseMove}
    >
      {particles.map((id) => (
        <div 
          key={id} 
          className="js-particle absolute w-1 h-1 rounded-full bg-neon-purple shadow-glow-purple pointer-events-none"
        />
      ))}
    </div>
  );
}

export function Act4Section() {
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
          onUpdate: (self) => bridge.setSectionProgress(act4.id, self.progress),
          onToggle: (self) => {
            if (self.isActive) bridge.setActiveSection(act4.id);
          },
        },
      });

      /* ── 1. Text reveals ── */
      tl.from(".js-act4-title", {
        autoAlpha: 0,
        y: 40,
        duration: 1,
        ease: EASE.arrive,
      });

      tl.from(".js-act4-line", {
        autoAlpha: 0,
        y: 20,
        stagger: 0.5,
        duration: 1,
        ease: EASE.arrive,
      }, ">-0.5");

      /* ── 2. Fog Clearing & Cards entering ── */
      tl.to(".js-act4-fog", {
        backdropFilter: "blur(2px)",
        backgroundColor: "rgba(3, 3, 5, 0.4)",
        duration: 1.5,
        ease: "power2.inOut",
      }, "<");

      tl.from(".js-future-card", {
        autoAlpha: 0,
        y: 100,
        scale: 0.8,
        stagger: 0.3,
        duration: 1.5,
        ease: "back.out(1.2)",
      }, "<");

      tl.to({}, { duration: 0.5 }); // Held beat
    },
    [],
    { scope: sectionRef }
  );

  return (
    <Section
      id={act4.id}
      labelledBy={`${act4.id}-title`}
      flush
      className="relative z-(--z-narrative) bg-void"
    >
      <div ref={sectionRef}>
      {/* Base Layer: Particles */}
      <Particles />

      {/* Middle Layer: Fog Reveal overlay */}
      <div className="js-act4-fog absolute inset-0 z-10 pointer-events-none transition-colors" style={{ backdropFilter: "blur(12px)", backgroundColor: "rgba(3, 3, 5, 0.8)" }} />

      {/* Interactive Layer: Floating Lab Cards */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        {/* Pointer events auto re-enabled on the cards themselves */}
        <div className="pointer-events-auto h-full w-full relative max-w-[1400px] mx-auto">
          <FloatingLabCard delay={0} xOffset="10%" yOffset="20%" label="PROJECT OMEGA" icon="🌀" />
          <FloatingLabCard delay={1.5} xOffset="75%" yOffset="15%" label="NEURAL UI" icon="🧠" />
          <FloatingLabCard delay={0.8} xOffset="80%" yOffset="60%" label="QUANTUM DB" icon="⚛" />
          <FloatingLabCard delay={2} xOffset="15%" yOffset="65%" label="HOLOGRID" icon="💠" />
        </div>
      </div>

      {/* Top Layer: Text */}
      <div className="relative z-30 flex min-h-svh flex-col items-center justify-center pointer-events-none">
        <Container size="narrative" className="text-center px-4">
          <Heading
            level={2}
            id={`${act4.id}-title`}
            overline="Act 4"
            className="js-act4-title text-foreground mb-8 text-display-lg will-change-transform"
          >
            {act4.sceneTitle}
          </Heading>
          
          <div className="flex flex-col gap-4 max-w-2xl mx-auto">
            {act4.lines.map((line, idx) => (
              <p key={idx} className="js-act4-line text-display font-medium text-neon-purple-soft mix-blend-screen will-change-transform">
                {line}
              </p>
            ))}
          </div>
        </Container>
      </div>
      </div>
    </Section>
  );
}
