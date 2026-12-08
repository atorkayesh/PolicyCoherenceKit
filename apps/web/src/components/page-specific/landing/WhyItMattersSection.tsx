import { LandingSection } from "@/components/page-specific/landing/LandingSection";
import { LANDING_SECTIONS, WHY_TEXT } from "@/constants/landing.constants";

/** Why policy interactions are worth making explicit. */
export function WhyItMattersSection() {
  return (
    <LandingSection
      id={LANDING_SECTIONS.WHY}
      kicker={WHY_TEXT.KICKER}
      title={WHY_TEXT.TITLE}
    >
      <p className="max-w-[62ch] text-lg leading-relaxed text-muted-foreground">
        {WHY_TEXT.BODY}
      </p>
      <ul className="grid gap-4 md:grid-cols-3">
        {WHY_TEXT.POINTS.map((point) => (
          <li
            key={point.title}
            className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5"
          >
            <h3 className="font-bold tracking-[-0.02em]">{point.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {point.body}
            </p>
          </li>
        ))}
      </ul>
    </LandingSection>
  );
}
