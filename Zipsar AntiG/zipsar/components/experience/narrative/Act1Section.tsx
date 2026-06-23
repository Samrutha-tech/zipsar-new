"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { EASE, STAGGER } from "@/components/experience/choreography/motion.tokens";
import { useExperienceStore } from "@/stores/experienceStore";
import { act1 } from "@/content/contentBible";
import { Container, Heading, Section } from "@/components/ui";
import { DialogueExchange } from "@/components/experience/narrative/primitives/DialogueExchange";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SECTION 3 — Act 1: The Encounter
 *
 *  Features a scroll-triggered chat dialogue (DialogueExchange) and an
 *  "explains" list revealing the flexible service model.
 *
 *  Pinned scrub animation sequence:
 *    1. Overline & Scene Title reveal
 *    2. Dialogue bubbles pop in alternately with scaling (elastic ease)
 *    3. "Explains" list items stagger in
 *
 *  Content verbatim from contentBible.ts.
 * ═══════════════════════════════════════════════════════════════════
 */
export function Act1Section() {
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
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => bridge.setSectionProgress(act1.id, self.progress),
          onToggle: (self) => {
            if (self.isActive) bridge.setActiveSection(act1.id);
          },
        },
      });

      /* ── 1. Header ── */
      tl.from(".js-act1-header", {
        autoAlpha: 0,
        y: -20,
        duration: 0.8,
        ease: EASE.arrive,
      });

      /* ── 2. Dialogue Bubbles (Staggered elastic pop) ── */
      tl.from(
        ".js-bubble",
        {
          autoAlpha: 0,
          scale: 0.8,
          y: 30,
          stagger: 0.4,
          duration: 1.2,
          ease: "elastic.out(1, 0.75)",
        },
        ">-0.4",
      );

      /* ── 3. Explains List ── */
      tl.from(
        ".js-act1-explain",
        {
          autoAlpha: 0,
          x: -20,
          stagger: STAGGER.cards,
          duration: 0.8,
          ease: EASE.arrive,
        },
        ">+0.2",
      );

      /* ── 4. Held beat at the end ── */
      tl.to({}, { duration: 0.5 });
    },
    [],
    { scope: sectionRef },
  );

  return (
    <Section
      id={act1.id}
      labelledBy={`${act1.id}-title`}
      flush
      className="relative z-(--z-narrative)"
    >
      <div ref={sectionRef}>
        <div className="flex min-h-svh items-center">
          <Container size="narrative" className="py-24">
            
            {/* Header Area */}
            <div className="js-act1-header mb-16 text-center will-change-transform">
              <Heading
                level={2}
                id={`${act1.id}-title`}
                overline="Act 1"
                className="text-foreground"
              >
                {act1.sceneTitle}
              </Heading>
            </div>

            {/* Content Grid: Dialogue left, Explains right (stacked on mobile) */}
            <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-16">
              
              {/* Left Column: The Conversation */}
              <div className="flex flex-col justify-center">
                <DialogueExchange messages={act1.dialogue} />
              </div>

              {/* Right Column: Context/Explains */}
              <div className="flex flex-col justify-center gap-6">
                {act1.explains.map((text, idx) => (
                  <div 
                    key={idx} 
                    className="js-act1-explain flex items-start gap-4 will-change-transform"
                  >
                    <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-neon-blue shadow-glow-blue" aria-hidden="true" />
                    <p className="text-lead text-muted">{text}</p>
                  </div>
                ))}
              </div>

            </div>

          </Container>
        </div>
      </div>
    </Section>
  );
}
