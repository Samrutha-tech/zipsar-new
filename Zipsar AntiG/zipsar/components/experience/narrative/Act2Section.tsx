"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { horizontalScroll } from "@/components/experience/choreography/animations";
import { useExperienceStore } from "@/stores/experienceStore";
import { act2 } from "@/content/contentBible";
import { Container, GlassCard, Heading, Section } from "@/components/ui";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SECTION 4 — Act 2: The Build
 *
 *  A pinned horizontal scrolling section (Blueprint §4.4). The outer
 *  container pins, and the inner track translates horizontally.
 *  It presents the 4-step process chapters.
 * ═══════════════════════════════════════════════════════════════════
 */
export function Act2Section() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const bridge = useExperienceStore.getState();

      // Horizontal Scroll timeline (pins section and moves track)
      horizontalScroll(section, track, {
        scrub: 1,
        snapToChildren: true,
      });

      // Track section progress and Entrance Animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${track.scrollWidth - section.clientWidth}`,
          scrub: 1,
          onUpdate: (self) => {
            bridge.setSectionProgress(act2.id, self.progress);
            gsap.to(".js-act2-progress-fill", { scaleX: self.progress, duration: 0.1, overwrite: "auto" });
          },
          onToggle: (self) => {
            if (self.isActive) bridge.setActiveSection(act2.id);
          }
        }
      });
      tl.from(".js-act2-header", { autoAlpha: 0, y: 30, stagger: 0.2, ease: "power2.out" })
        .from(".js-act2-card", { autoAlpha: 0, y: 60, stagger: 0.1, ease: "power2.out" }, "-=0.3")
        .from(".js-act2-float", { autoAlpha: 0, scale: 0.8, y: 20, stagger: 0.1, ease: "back.out(1.5)" }, "-=0.2");

    },
    [],
    { scope: sectionRef },
  );

  return (
    <Section
      id={act2.id}
      labelledBy={`${act2.id}-title`}
      flush
      className="relative z-(--z-narrative)"
    >
      <div ref={sectionRef} className="h-svh overflow-hidden">
        
        {/* Fixed Header while pinned */}
        <div className="absolute top-0 left-0 w-full z-20 pt-24 pointer-events-none">
          <Container size="wide" className="px-gutter flex items-end justify-between">
            <Heading
              level={2}
              id={`${act2.id}-title`}
              overline="Act 2"
              className="text-foreground max-w-xl js-act2-header will-change-transform"
            >
              {act2.sceneTitle}
            </Heading>
            
            {/* Global Progress Indicator */}
            <div className="hidden md:flex items-center gap-4 mb-2 js-act2-header will-change-transform">
              <span className="overline-label text-faint">Progress</span>
              <div className="h-px w-32 bg-line overflow-hidden relative">
                <div className="js-act2-progress-fill absolute top-0 left-0 h-full w-full bg-neon-purple origin-left scale-x-0" />
              </div>
            </div>
          </Container>
        </div>

        {/* The Horizontal Track */}
        <div 
          ref={trackRef} 
          className="flex h-full w-max items-center pt-32 pb-24 relative z-10"
        >
          {/* Continuous Progress Line running behind all cards */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-line -translate-y-1/2 z-0 hidden lg:block" />

          {act2.chapters.map((chapter, index) => {
            // Assign different floating icons from contentBible act2.overlayIcons based on index
            const iconData = act2.overlayIcons[index % act2.overlayIcons.length];
            return (
              <div 
                key={chapter.number}
                className="w-[85vw] max-w-lg shrink-0 px-8 lg:px-16 relative"
              >
                {/* Node indicator on the progress line */}
                <div className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 z-0 hidden lg:flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-void border-2 border-neon-purple" />
                </div>

                <GlassCard
                  variant="default"
                  padding="lg"
                  className="js-act2-card relative h-full flex flex-col justify-center min-h-[360px] will-change-transform"
                >
                  <div className="absolute top-0 right-0 p-8 text-display-xl font-bold text-faint opacity-10 pointer-events-none select-none">
                    0{chapter.number}
                  </div>
                  
                  {/* Step Indicator */}
                  <div className="mb-8 inline-flex items-center justify-center w-12 h-12 rounded-full border border-line-bright bg-surface/50 text-neon-purple-soft font-mono">
                    {chapter.number}
                  </div>

                  <h3 className="text-display mb-4 text-foreground relative z-10">
                    {chapter.title}
                  </h3>
                  <p className="text-lead text-neon-blue-soft mb-6 relative z-10">
                    {chapter.tagline}
                  </p>
                  <p className="text-body-lg text-muted relative z-10">
                    {chapter.detail}
                  </p>

                  {/* Floating UI Preview */}
                  <div className="js-act2-float absolute -bottom-6 -right-6 lg:-right-12 glass-strong rounded-panel p-4 shadow-panel rotate-3 hover:rotate-0 transition-transform hidden sm:flex items-center gap-3">
                     <span className="text-2xl" aria-hidden="true">{iconData?.icon}</span>
                     <span className="text-sm font-medium text-foreground pr-2">{iconData?.label}</span>
                  </div>
                </GlassCard>
              </div>
            );
          })}
          
          {/* Spacer at the end so the last card reaches the center */}
          <div className="w-[10vw] shrink-0" aria-hidden="true" />
        </div>
      </div>
    </Section>
  );
}
