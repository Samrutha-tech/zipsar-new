"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { EASE } from "@/components/experience/choreography/motion.tokens";
import { useExperienceStore } from "@/stores/experienceStore";
import { act3 } from "@/content/contentBible";
import { Container, GlassCard, Heading, Section } from "@/components/ui";
import { DialogueExchange } from "@/components/experience/narrative/primitives/DialogueExchange";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SECTION 6 — Act 3: The Evolution
 *
 *  Showcases "Nurturing" and "Growth" post-launch.
 *  Features:
 *  - A dialogue exchange between Client and Zipsar
 *  - A dynamic, SVG-based growth chart that animates on scroll
 *  - List of ongoing services appearing alongside the scaling visuals
 * ═══════════════════════════════════════════════════════════════════
 */

export function Act3Section() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<SVGSVGElement>(null);

  useGsap(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const bridge = useExperienceStore.getState();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => bridge.setSectionProgress(act3.id, self.progress),
          onToggle: (self) => {
            if (self.isActive) bridge.setActiveSection(act3.id);
          },
        },
      });

      /* ── 1. Header ── */
      tl.from(".js-act3-header", {
        autoAlpha: 0,
        y: -20,
        duration: 0.8,
        ease: EASE.arrive,
      });

      /* ── 2. Dialogue Bubbles ── */
      tl.from(
        ".js-bubble",
        {
          autoAlpha: 0,
          scale: 0.8,
          x: -30,
          stagger: 0.4,
          duration: 1.2,
          ease: "elastic.out(1, 0.75)",
        },
        ">-0.4"
      );

      /* ── 3. Chart Container & Grid ── */
      tl.from(
        ".js-act3-chart-bg",
        {
          autoAlpha: 0,
          scaleY: 0,
          transformOrigin: "bottom center",
          duration: 1,
          ease: "power3.out",
        },
        ">-0.2"
      );

      /* ── 4. Chart Bars Growth ── */
      tl.from(
        ".js-chart-bar",
        {
          scaleY: 0,
          transformOrigin: "bottom center",
          stagger: 0.15,
          duration: 1.2,
          ease: "back.out(1.2)",
        },
        ">-0.5"
      );

      /* ── 5. Trend Line Drawing ── */
      if (chartRef.current) {
        const path = chartRef.current.querySelector(".js-chart-line") as SVGPathElement;
        if (path) {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          tl.to(
            path,
            {
              strokeDashoffset: 0,
              duration: 1.5,
              ease: "power2.inOut",
            },
            ">-0.8"
          );
        }
      }

      /* ── 6. Data Nodes & List Items ── */
      tl.from(
        ".js-chart-node",
        {
          autoAlpha: 0,
          scale: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: "elastic.out(1, 0.5)",
        },
        ">-1"
      );

      tl.from(
        ".js-act3-item",
        {
          autoAlpha: 0,
          x: 20,
          stagger: 0.2,
          duration: 0.8,
          ease: EASE.arrive,
        },
        ">-0.8"
      );

      tl.to({}, { duration: 0.5 }); // Held beat
    },
    [],
    { scope: sectionRef }
  );

  return (
    <Section
      id={act3.id}
      labelledBy={`${act3.id}-title`}
      flush
      className="relative z-(--z-narrative)"
    >
      <div ref={sectionRef} className="bg-background">
        <div className="flex min-h-svh items-center">
          <Container size="narrative" className="py-24">
            
            {/* Header Area */}
            <div className="js-act3-header mb-16 text-center will-change-transform">
              <Heading
                level={2}
                id={`${act3.id}-title`}
                overline="Act 3"
                className="text-foreground"
              >
                {act3.sceneTitle}
              </Heading>
              <p className="mt-4 text-lead text-muted">{act3.content}</p>
            </div>

            {/* Content Grid */}
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              
              {/* Left: Dialogue */}
              <div>
                <DialogueExchange messages={act3.dialogue} />
              </div>

              {/* Right: Growth Visuals & List */}
              <div className="relative">
                <GlassCard
                  variant="default"
                  padding="lg"
                  className="js-act3-chart-bg relative overflow-hidden border-neon-blue/20 will-change-transform"
                >
                  {/* Decorative background grid */}
                  <div 
                    className="absolute inset-0 z-0 opacity-10" 
                    style={{ backgroundImage: 'linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    {/* SVG Chart Visualization */}
                    <div className="mb-8 w-full aspect-[16/9] relative">
                      <svg
                        ref={chartRef}
                        viewBox="0 0 400 200"
                        className="w-full h-full overflow-visible"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        {/* Bars */}
                        <rect x="40" y="120" width="40" height="80" rx="4" className="js-chart-bar fill-surface/40" />
                        <rect x="120" y="90" width="40" height="110" rx="4" className="js-chart-bar fill-surface/60" />
                        <rect x="200" y="50" width="40" height="150" rx="4" className="js-chart-bar fill-neon-blue/40" />
                        <rect x="280" y="20" width="40" height="180" rx="4" className="js-chart-bar fill-neon-purple/60" />
                        
                        {/* Trend Line */}
                        <path 
                          d="M60 120 L140 90 L220 50 L300 20" 
                          fill="none" 
                          stroke="url(#trendGradient)" 
                          strokeWidth="4" 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          className="js-chart-line" 
                        />

                        {/* Data Nodes */}
                        <circle cx="60" cy="120" r="6" className="js-chart-node fill-neon-blue shadow-glow-blue" />
                        <circle cx="140" cy="90" r="6" className="js-chart-node fill-neon-blue shadow-glow-blue" />
                        <circle cx="220" cy="50" r="6" className="js-chart-node fill-neon-purple shadow-glow-purple" />
                        <circle cx="300" cy="20" r="8" className="js-chart-node fill-neon-purple shadow-glow-purple" />

                        {/* Gradients */}
                        <defs>
                          <linearGradient id="trendGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="var(--color-neon-blue)" />
                            <stop offset="100%" stopColor="var(--color-neon-purple)" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    {/* Explanatory List */}
                    <div className="flex flex-col gap-4">
                      {act3.items.map((item, idx) => (
                        <div key={idx} className="js-act3-item flex items-center gap-4 will-change-transform">
                          <div className="h-1.5 w-1.5 rounded-full bg-neon-purple shadow-glow-purple" aria-hidden="true" />
                          <p className="text-body-lg text-foreground font-medium">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>

            </div>
          </Container>
        </div>
      </div>
    </Section>
  );
}
