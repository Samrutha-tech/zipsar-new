"use client";

import { useRef, useCallback } from "react";
import { gsap } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { EASE, STAGGER } from "@/components/experience/choreography/motion.tokens";
import { services } from "@/content/contentBible";
import { Container, GlassCard, Heading, Section } from "@/components/ui";
import { cn } from "@/lib/cn";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SECTION 5 — Services Grid
 *
 *  A staggered bento-style grid of GlassCards presenting the services.
 *  Features:
 *  - Interactive tilt/glow micro-interactions on pointer-fine devices
 *  - Animated glowing borders on hover
 *  - Scroll-triggered staggered cascade entrance
 * ═══════════════════════════════════════════════════════════════════
 */

interface ServiceCardProps {
  name: string;
  blurb: string;
  index: number;
}

function ServiceCard({ name, blurb, index }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const pointerFine = useMediaQuery("(pointer: fine)");
  const reducedMotion = usePrefersReducedMotion();
  const tiltEnabled = pointerFine && !reducedMotion;

  const handleMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!tiltEnabled) return;
      const card = cardRef.current;
      const glow = glowRef.current;
      if (!card || !glow) return;

      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width; // 0..1
      const y = (e.clientY - rect.top) / rect.height;

      const rotateX = (y - 0.5) * -10; 
      const rotateY = (x - 0.5) * 10; 

      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });

      // Subtle glow that follows cursor
      gsap.to(glow, {
        x: `${(x - 0.5) * 40}%`,
        y: `${(y - 0.5) * 40}%`,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [tiltEnabled]
  );

  const handleLeave = useCallback(() => {
    if (!tiltEnabled) return;
    const card = cardRef.current;
    const glow = glowRef.current;
    
    if (card) {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.7, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
    }
    if (glow) {
      gsap.to(glow, { opacity: 0, duration: 0.5, ease: "power2.out", overwrite: "auto" });
    }
  }, [tiltEnabled]);

  // Alternate accents based on index for a dynamic feel
  const accents: ("blue" | "purple" | "green")[] = ["blue", "purple", "green"];
  const accent = accents[index % accents.length];
  
  // Make some cards span 2 columns in the grid for a bento-box feel
  const isWide = index === 0 || index === 3 || index === 6;

  return (
    <div 
      className={cn("group perspective-[1000px] js-service-card will-change-transform", isWide && "md:col-span-2")}
    >
      <div
        ref={cardRef}
        className="h-full will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <GlassCard
          accent={accent}
          variant="default"
          padding="lg"
          interactive
          className="relative h-full overflow-hidden transition-colors duration-500 hover:bg-surface/30"
        >
          {/* Radial cursor glow */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 z-0 opacity-0"
            style={{
              background: `radial-gradient(circle 200px at 50% 50%, var(--color-neon-${accent}-soft), transparent 70%)`,
              mixBlendMode: "screen",
              opacity: 0
            }}
            aria-hidden="true"
          />
          
          <div className="relative z-10 flex h-full flex-col justify-between gap-6">
            <h3 className="text-display font-medium text-foreground">{name}</h3>
            <p className="text-lead text-muted">{blurb}</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".js-services-header", {
        autoAlpha: 0,
        y: 30,
        duration: 0.8,
        ease: EASE.arrive,
      })
      .from(
        ".js-service-card",
        {
          autoAlpha: 0,
          y: 40,
          scale: 0.95,
          stagger: STAGGER.cards,
          duration: 0.8,
          ease: "back.out(1.2)",
        },
        "-=0.4"
      );
    },
    [],
    { scope: sectionRef }
  );

  return (
    <Section
      id={services.id}
      labelledBy={`${services.id}-title`}
      className="relative z-(--z-narrative)"
    >
      <div ref={sectionRef}>
      <Container size="narrative" className="py-24">
        <div className="js-services-header mb-16 text-center will-change-transform">
          <p className="overline-label mb-4 text-neon-blue-soft">Our Arsenal</p>
          <Heading
            level={2}
            id={`${services.id}-title`}
            className="text-foreground"
          >
            Everything You Need To Build
          </Heading>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {services.items.map((service, idx) => (
            <ServiceCard 
              key={service.name} 
              name={service.name} 
              blurb={service.blurb} 
              index={idx} 
            />
          ))}
        </div>
      </Container>
      </div>
    </Section>
  );
}
