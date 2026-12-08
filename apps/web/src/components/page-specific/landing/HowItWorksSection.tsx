import { LandingSection } from "@/components/page-specific/landing/LandingSection";
import {
  HOW_TEXT,
  LANDING_SECTIONS,
  SCALE_SAMPLE,
} from "@/constants/landing.constants";
import { RATING_TOKENS, tokenFor } from "@/constants/theme.constants";
import { cn } from "@/lib/utils";

/** The four steps of an assessment and the 7-point rating scale. */
export function HowItWorksSection() {
  return (
    <LandingSection
      id={LANDING_SECTIONS.HOW}
      kicker={HOW_TEXT.KICKER}
      title={HOW_TEXT.TITLE}
    >
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {HOW_TEXT.STEPS.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5"
          >
            <span className="text-xs font-bold text-muted-foreground tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-bold tracking-[-0.02em]">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-bold tracking-[0.12em] text-muted-foreground uppercase">
          {HOW_TEXT.SCALE_LABEL}
        </h3>
        <ul className="flex flex-wrap gap-2">
          {SCALE_SAMPLE.map((rating) => (
            <li
              key={rating.label}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-semibold",
                tokenFor(RATING_TOKENS, rating.label),
              )}
            >
              <span className="tabular-nums">{rating.score}</span>
              <span>{rating.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </LandingSection>
  );
}
