import { ChevronDownIcon } from "lucide-react";
import { LandingSection } from "@/components/page-specific/landing/LandingSection";
import { FAQ_TEXT, LANDING_SECTIONS } from "@/constants/landing.constants";

/** Frequently asked questions as native disclosure widgets. */
export function FaqSection() {
  return (
    <LandingSection
      id={LANDING_SECTIONS.FAQ}
      kicker={FAQ_TEXT.KICKER}
      title={FAQ_TEXT.TITLE}
    >
      <div className="flex max-w-3xl flex-col divide-y divide-border rounded-xl border border-border bg-card">
        {FAQ_TEXT.ITEMS.map((item) => (
          <details key={item.question} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDownIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </LandingSection>
  );
}
