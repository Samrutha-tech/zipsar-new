import { SparkSection } from "@/components/experience/narrative/SparkSection";
import { WhySection } from "@/components/experience/narrative/WhySection";
import { Act1Section } from "@/components/experience/narrative/Act1Section";
import { Act2Section } from "@/components/experience/narrative/Act2Section";
import { Act3Section } from "@/components/experience/narrative/Act3Section";
import { Act4Section } from "@/components/experience/narrative/Act4Section";
import { ServicesSection } from "@/components/experience/narrative/ServicesSection";
import { FinaleSection } from "@/components/experience/narrative/FinaleSection";
import { Footer } from "@/components/experience/narrative/Footer";
import { ExperienceShell } from "@/components/experience/ExperienceShell";
import { SkipToContent } from "@/components/ui/SkipToContent";
import { NavBar } from "@/components/ui/NavBar";
import { Cursor } from "@/components/ui/Cursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

/**
 * HOME PAGE — the cinematic experience (Blueprint §1.3, §3).
 *
 * Server Component: the entire narrative HTML is server-rendered for SEO
 * (Blueprint §7.1). The ExperienceShell (WebGL canvas) hydrates later as
 * pure visual enhancement — LCP is the Prologue h1 text, never the canvas.
 *
 * Sections are assembled in story order per Blueprint §1.4:
 *   1. Prologue: The Spark   (SparkSection)
 *   1b. Why Zipsar Exists    (WhySection — Vision + Mission)
 *   2. Act 1: The Encounter  (Act1Section)
 *   3. Act 2: The Build      (Act2Section)
 *   4. Act 3: The Evolution  (Act3Section)
 *   5. Act 4: The Future     (Act4Section)
 *   6. Finale: Let's Talk    (FinaleSection)
 *   7. Services Grid         (ServicesSection)
 *   8. Footer                (Footer)
 */
export default function HomePage() {
  return (
    <>
      <SkipToContent />
      <NavBar />
      <Cursor />
      <ScrollProgress />

      {/* ── WebGL film layer: fixed, aria-hidden, z-0 ── */}
      <ExperienceShell />

      {/* ── Narrative DOM layer: z-10, semantic, crawlable ── */}
      <main id="content" className="relative z-(--z-narrative)">
        <SparkSection />
        <WhySection />
        <Act1Section />
        <Act2Section />
        <Act3Section />
        <Act4Section />
        <FinaleSection />
        <ServicesSection />
        <Footer />
      </main>
    </>
  );
}

