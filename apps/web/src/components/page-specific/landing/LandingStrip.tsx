import { STRIP_TEXT } from "@/constants/landing.constants";

/** Thin rule under the hero with the three themes and the tagline. */
export function LandingStrip() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border py-5 text-xs">
      <span className="font-bold tracking-[0.04em] uppercase">
        {STRIP_TEXT.LEFT}
      </span>
      <span className="text-muted-foreground">{STRIP_TEXT.RIGHT}</span>
    </div>
  );
}
