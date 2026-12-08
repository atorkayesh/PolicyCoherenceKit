import { FaqSection } from "@/components/page-specific/landing/FaqSection";
import { HowItWorksSection } from "@/components/page-specific/landing/HowItWorksSection";
import { LandingHero } from "@/components/page-specific/landing/LandingHero";
import { LandingStrip } from "@/components/page-specific/landing/LandingStrip";
import { WhyItMattersSection } from "@/components/page-specific/landing/WhyItMattersSection";

/** The landing page at `/`: hero with an illustrative preview, then why, how and FAQ. */
export function LandingPage() {
  return (
    <div className="flex w-full flex-col pb-8">
      <LandingHero />
      <LandingStrip />
      <WhyItMattersSection />
      <HowItWorksSection />
      <FaqSection />
    </div>
  );
}
