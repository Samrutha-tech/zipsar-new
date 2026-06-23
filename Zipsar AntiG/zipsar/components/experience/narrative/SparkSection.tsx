"use client";

import { useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { EASE, STAGGER } from "@/components/experience/choreography/motion.tokens";
import { useExperienceStore } from "@/stores/experienceStore";
import { brand, prologue, finale, extras } from "@/content/contentBible";
import { Container, GradientText, MagneticButton, Section } from "@/components/ui";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SECTION 1 — Prologue: The Spark
 *
 *  Pinned 300vh scrub that plays:
 *    1. Character headline reveal ("The World Needs More Dreamers")
 *    2. Tagline aurora ("Ideas Beyond Dreams")
 *    3. Narration line 1 — complexity/dreams
 *    4. Break line — "Dreams need the right fuel."
 *    5. Narration line 2 — Zipsar was born
 *    6. Emphasis triptych — "Bold. Simple. Extraordinary."
 *    7. CTA button entrance with glow pulse
 *
 *  While the camera (reading this section's progress from the store)
 *  flies Space → Earth → Cities → Dreamer.
 *
 *  Content is verbatim from contentBible.ts — zero hardcoded strings.
 * ═══════════════════════════════════════════════════════════════════
 */
export function SparkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useGsap(
    () => {
      const section = sectionRef.current;
      const headline = headlineRef.current;
      if (!section || !headline) return;

      const bridge = useExperienceStore.getState();

      /* Character split for the hero headline */
      const split = SplitText.create(headline, {
        type: "chars,words",
        mask: "chars",
        aria: "auto",
      });

      const tl = gsap.timeline({
        defaults: { ease: EASE.drift },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=300%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => bridge.setSectionProgress(prologue.id, self.progress),
          onToggle: (self) => {
            if (self.isActive) bridge.setActiveSection(prologue.id);
          },
        },
      });

      /* ── 1. Brand overline drops in ── */
      tl.from(".js-spark-brand", {
        autoAlpha: 0,
        y: -18,
        duration: 0.5,
        ease: EASE.arrive,
      });

      /* ── 2. Character headline rise ── */
      tl.from(
        split.chars,
        {
          yPercent: 120,
          stagger: STAGGER.words / 2,
          duration: 1.4,
          ease: EASE.arrive,
        },
        ">-0.2",
      );

      /* ── 3. Tagline fades up ── */
      tl.from(
        ".js-spark-tagline",
        {
          autoAlpha: 0,
          y: 30,
          scale: 0.95,
          duration: 0.9,
          ease: EASE.arrive,
        },
        ">-0.4",
      );

      /* ── 4. Decorative hairline ── */
      tl.from(
        ".js-spark-divider",
        {
          scaleX: 0,
          duration: 0.7,
        },
        ">+0.3",
      );

      /* ── 5. Narration line 1 — split into two parts for drama ── */
      tl.from(
        ".js-spark-narration-a",
        {
          autoAlpha: 0,
          y: 40,
          duration: 1.0,
        },
        ">+0.2",
      );

      /* ── 6. Break emphasis ── */
      tl.from(
        ".js-spark-break",
        {
          autoAlpha: 0,
          y: 30,
          scale: 0.9,
          duration: 0.9,
          ease: EASE.arrive,
        },
        ">+0.5",
      );

      /* ── 7. Narration line 2 — Zipsar was born ── */
      tl.from(
        ".js-spark-narration-b",
        {
          autoAlpha: 0,
          y: 40,
          duration: 1.0,
        },
        ">+0.4",
      );

      /* ── 8. Emphasis triptych: Bold. Simple. Extraordinary. ── */
      tl.from(
        ".js-spark-emphasis",
        {
          autoAlpha: 0,
          y: 24,
          stagger: 0.12,
          duration: 0.7,
          ease: EASE.arrive,
        },
        ">+0.3",
      );

      /* ── 9. CTA entrance with scale ── */
      tl.from(
        ".js-spark-cta",
        {
          autoAlpha: 0,
          y: 28,
          scale: 0.9,
          duration: 0.9,
          ease: EASE.arrive,
        },
        ">+0.5",
      );

      /* ── 10. Held beat — camera arrives at dreamer ── */
      tl.to({}, { duration: 1.5 });

      return () => split.revert();
    },
    [],
    { scope: sectionRef },
  );

  /* ──────────────── SPLIT NARRATION TEXT ────────────────
     Content Bible narration[0] = "In a world filled with complexity,
     one thing remains clear—dreams need the right fuel."
     We split on the em-dash to create the dramatic pause. */
  const narrationFull = prologue.narration[0];
  const dashIndex = narrationFull.indexOf("—");
  const narrationA =
    dashIndex >= 0 ? narrationFull.slice(0, dashIndex + 1) : narrationFull;
  const narrationBreak =
    dashIndex >= 0 ? narrationFull.slice(dashIndex + 1).trim() : "";

  /* Content Bible narration[1] = "✨ Zipsar was born to make dreams real.
     Bold, simple, extraordinary."
     Split to isolate "Bold, simple, extraordinary." for the triptych. */
  const narrationB_full = prologue.narration[1];
  const periodIndex = narrationB_full.indexOf(".");
  const narrationB_main = narrationB_full.slice(0, periodIndex + 1).trim();
  const narrationB_emphasis = narrationB_full.slice(periodIndex + 1).trim();

  /* Break emphasis words into individual spans for stagger */
  const emphasisWords = narrationB_emphasis
    .split(/,\s*|\.\s*/)
    .map((w) => w.replace(".", "").trim())
    .filter(Boolean);

  return (
    <Section
      id={prologue.id}
      labelledBy={`${prologue.id}-title`}
      flush
      className="relative z-(--z-narrative)"
    >
      <div ref={sectionRef as React.RefObject<HTMLDivElement>}>
        <div className="flex min-h-svh items-center justify-center">
          <Container size="narrative" className="py-24 text-center">
            {/* ── Brand overline ── */}
            <p className="js-spark-brand overline-label tracking-mega mb-8 text-faint will-change-transform">
              {brand.name}
            </p>

            {/* ── Hero headline: character reveal ── */}
            <h1
              id={`${prologue.id}-title`}
              ref={headlineRef}
              className="text-display-xl text-foreground"
            >
              {prologue.sceneTitle}
            </h1>

            {/* ── Tagline ── */}
            <p className="js-spark-tagline mt-8 will-change-transform">
              <GradientText className="text-display-lg font-medium">
                {brand.tagline}
              </GradientText>
            </p>

            {/* ── Decorative divider ── */}
            <div className="js-spark-divider mx-auto mt-12 mb-12 origin-center will-change-transform">
              <hr className="hairline mx-auto max-w-48" />
            </div>

            {/* ── Narration block ── */}
            <div className="flex flex-col gap-8">
              {/* Part A: "In a world filled with complexity, one thing remains clear—" */}
              <p className="js-spark-narration-a text-lead text-muted will-change-transform">
                {narrationA}
              </p>

              {/* Break: "dreams need the right fuel." */}
              {narrationBreak && (
                <p className="js-spark-break text-display text-foreground font-medium will-change-transform">
                  {narrationBreak.charAt(0).toUpperCase() + narrationBreak.slice(1)}
                </p>
              )}

              {/* Part B: "✨ Zipsar was born to make dreams real." */}
              <p className="js-spark-narration-b text-lead text-foreground will-change-transform">
                {narrationB_main}
              </p>

              {/* Emphasis triptych: "Bold" "Simple" "Extraordinary" */}
              {emphasisWords.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                  {emphasisWords.map((word) => (
                    <span
                      key={word}
                      className="js-spark-emphasis text-display-lg neon-text-blue font-semibold will-change-transform"
                    >
                      {word}.
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* ── CTA ── */}
            <div className="js-spark-cta mt-16 will-change-transform">
              <MagneticButton accent="blue" size="lg" href={`mailto:${extras.contact.email}`}>
                <span aria-hidden="true">{finale.ctaPrimary.emoji}</span>
                {" "}{finale.ctaPrimary.label}
              </MagneticButton>
            </div>
          </Container>
        </div>
      </div>
    </Section>
  );
}
