"use client";

import { useCallback, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { EASE, STAGGER } from "@/components/experience/choreography/motion.tokens";
import { useExperienceStore } from "@/stores/experienceStore";
import { visionMission, extras } from "@/content/contentBible";
import { cn } from "@/lib/cn";
import { Container, GlassCard, Heading, Section } from "@/components/ui";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SECTION 2 — Why Zipsar Exists
 *
 *  Two glassmorphism cards (Vision + Mission) with:
 *    • Neon-accent glowing borders (blue for Vision, purple for Mission)
 *    • Parallax depth offset (cards drift at different rates)
 *    • 3D tilt toward the cursor on pointer-fine devices (max 6°)
 *    • Scroll-triggered entrance with staggered reveals
 *    • Scroll progress bridge to the experience store (§6.3)
 *
 *  Content verbatim from contentBible.ts — zero hardcoded strings.
 * ═══════════════════════════════════════════════════════════════════
 */

/* ───────── TILT CARD — 3D mouse interaction (Blueprint §4.5) ───────── */

interface TiltCardProps {
  accent: "blue" | "purple";
  children: React.ReactNode;
  className?: string;
  /** Extra js-* class for timeline targeting */
  animClass: string;
}

function TiltCard({ accent, children, className, animClass }: TiltCardProps) {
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

      const rotateX = (y - 0.5) * -8; // max ±4° vertically
      const rotateY = (x - 0.5) * 8; // max ±4° horizontally

      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });

      /* Move the glow highlight to follow the cursor */
      gsap.to(glow, {
        x: `${(x - 0.5) * 30}%`,
        y: `${(y - 0.5) * 30}%`,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [tiltEnabled],
  );

  const handleLeave = useCallback(() => {
    if (!tiltEnabled) return;
    const card = cardRef.current;
    const glow = glowRef.current;
    if (card) {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
      });
    }
    if (glow) {
      gsap.to(glow, {
        opacity: 0,
        duration: 0.5,
        ease: EASE.drift,
        overwrite: "auto",
      });
    }
  }, [tiltEnabled]);

  const GLOW_COLORS: Record<string, string> = {
    blue: "rgba(0, 191, 255, 0.12)",
    purple: "rgba(167, 139, 250, 0.12)",
  };

  return (
    <div
      className={cn(animClass, "group perspective-[800px]")}
    >
      <div
        ref={cardRef}
        className="will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        data-cursor="hover"
      >
        <GlassCard
          accent={accent}
          variant="default"
          padding="lg"
          interactive
          className={cn(
            "relative overflow-hidden",
            className,
          )}
        >
          {/* Cursor-following glow highlight */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 z-0 opacity-0"
            style={{
              background: `radial-gradient(circle 280px at 50% 50%, ${GLOW_COLORS[accent]}, transparent 70%)`,
            }}
            aria-hidden="true"
          />

          {/* Content layer above glow */}
          <div className="relative z-10">{children}</div>
        </GlassCard>
      </div>
    </div>
  );
}

/* ───────── MAIN SECTION ───────── */

export function WhySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const bridge = useExperienceStore.getState();

      const tl = gsap.timeline({
        defaults: { ease: EASE.drift },
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          scrub: false,
          onUpdate: (self) => bridge.setSectionProgress(visionMission.id, self.progress),
          onToggle: (self) => {
            if (self.isActive) bridge.setActiveSection(visionMission.id);
          },
        },
      });

      /* ── 1. Section overline ── */
      tl.from(".js-why-overline", {
        autoAlpha: 0,
        y: -16,
        duration: 0.6,
        ease: EASE.arrive,
      });

      /* ── 2. Section heading ── */
      tl.from(
        ".js-why-heading",
        {
          autoAlpha: 0,
          y: 32,
          duration: 0.8,
          ease: EASE.arrive,
        },
        ">-0.2",
      );

      /* ── 3. Hairline divider ── */
      tl.from(
        ".js-why-divider",
        {
          scaleX: 0,
          duration: 0.6,
        },
        ">-0.1",
      );

      /* ── 4. Cards stagger in with parallax offset ── */
      tl.from(
        ".js-why-card",
        {
          autoAlpha: 0,
          y: 60,
          scale: 0.96,
          stagger: 0.15,
          duration: 0.9,
          ease: EASE.arrive,
        },
        ">-0.2",
      );

      /* ── 5. Card inner content reveals ── */
      tl.from(
        ".js-why-card-label",
        {
          autoAlpha: 0,
          x: -20,
          stagger: 0.1,
          duration: 0.5,
          ease: EASE.arrive,
        },
        ">-0.5",
      );

      tl.from(
        ".js-why-card-line",
        {
          autoAlpha: 0,
          y: 20,
          stagger: STAGGER.words * 3,
          duration: 0.6,
          ease: EASE.arrive,
        },
        ">-0.3",
      );
    },
    [],
    { scope: sectionRef },
  );

  /* ── Parallax: cards drift at different depths ── */
  useGsap(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.to(".js-why-card-vision", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".js-why-card-mission", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    [],
    { scope: sectionRef },
  );

  return (
    <Section
      id={visionMission.id}
      labelledBy={`${visionMission.id}-title`}
      className="relative z-(--z-narrative)"
    >
      <div ref={sectionRef}>
      <Container size="narrative" className="text-center">
        {/* ── Overline ── */}
        <p className="js-why-overline overline-label tracking-mega mb-5 text-neon-blue-soft will-change-transform">
          {extras.whyOverline}
        </p>

        {/* ── Section heading (h2) ── */}
        <Heading
          level={2}
          id={`${visionMission.id}-title`}
          className="js-why-heading text-foreground will-change-transform"
        >
          The Heart of Zipsar
        </Heading>

        {/* ── Divider ── */}
        <div className="js-why-divider mx-auto mt-8 mb-14 origin-center will-change-transform">
          <hr className="hairline mx-auto max-w-32" />
        </div>

        {/* ── Cards grid ── */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* ── Vision card ── */}
          <TiltCard
            accent="blue"
            animClass="js-why-card js-why-card-vision"
            className="text-left"
          >
            {/* Card accent line */}
            <div
              className="mb-6 h-[2px] w-12 rounded-full bg-neon-blue opacity-60"
              aria-hidden="true"
            />

            <p className="js-why-card-label overline-label mb-4 text-neon-blue-soft will-change-transform">
              {visionMission.vision.label}
            </p>

            {visionMission.vision.lines.map((line, i) => (
              <p
                key={i}
                className={cn(
                  "js-why-card-line",
                  i === 0
                    ? "text-display font-medium text-foreground mb-4"
                    : "text-lead text-muted leading-relaxed",
                )}
              >
                {line}
              </p>
            ))}

            {/* Decorative icon */}
            <div className="mt-6 flex items-center gap-2 text-neon-blue-soft opacity-50">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.64 0 8.577 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.64 0-8.577-3.007-9.963-7.178z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-label uppercase tracking-widest">
                Our Vision
              </span>
            </div>
          </TiltCard>

          {/* ── Mission card ── */}
          <TiltCard
            accent="purple"
            animClass="js-why-card js-why-card-mission"
            className="text-left"
          >
            {/* Card accent line */}
            <div
              className="mb-6 h-[2px] w-12 rounded-full bg-neon-purple opacity-60"
              aria-hidden="true"
            />

            <p className="js-why-card-label overline-label mb-4 text-neon-purple-soft will-change-transform">
              {visionMission.mission.label}
            </p>

            {visionMission.mission.lines.map((line, i) => (
              <p
                key={i}
                className="js-why-card-line text-display font-medium text-foreground leading-snug will-change-transform"
              >
                {line}
              </p>
            ))}

            {/* Decorative icon */}
            <div className="mt-6 flex items-center gap-2 text-neon-purple-soft opacity-50">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
              </svg>
              <span className="text-label uppercase tracking-widest">
                Our Mission
              </span>
            </div>
          </TiltCard>
        </div>
      </Container>
      </div>
    </Section>
  );
}
