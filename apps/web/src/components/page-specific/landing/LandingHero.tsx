import { Link } from "@tanstack/react-router";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import { Fragment } from "react";
import { SectionLink } from "@/components/general/SectionLink";
import { PreviewCard } from "@/components/page-specific/landing/PreviewCard";
import { buttonVariants } from "@/components/ui/button";
import { HERO_TEXT, LANDING_SECTIONS } from "@/constants/landing.constants";
import { TOOLKIT_PATH } from "@/constants/layout.constants";
import { cn } from "@/lib/utils";

/** Headline, pitch and the two calls to action, beside the illustrative preview. */
export function LandingHero() {
  return (
    <section className="grid w-full items-center gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="flex flex-col gap-7">
        <p className="flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.18em] uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-foreground" />
          {HERO_TEXT.EYEBROW}
        </p>
        <h1 className="max-w-[12ch] text-5xl leading-[0.98] font-extrabold tracking-[-0.05em] sm:text-6xl lg:text-7xl">
          {HERO_TEXT.HEADLINE}
        </h1>
        <p className="max-w-[44ch] text-lg leading-relaxed text-muted-foreground">
          {HERO_TEXT.BODY}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to={TOOLKIT_PATH}
            className={cn(buttonVariants(), "h-11 px-5 font-semibold")}
          >
            {HERO_TEXT.PRIMARY}
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <SectionLink
            sectionId={LANDING_SECTIONS.HOW}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 px-5 font-semibold",
            )}
          >
            {HERO_TEXT.SECONDARY}
            <ArrowDownIcon data-icon="inline-end" />
          </SectionLink>
        </div>
        <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {HERO_TEXT.META.map((item, index) => (
            <Fragment key={item}>
              {index > 0 && <span aria-hidden="true">·</span>}
              <span>{item}</span>
            </Fragment>
          ))}
        </p>
      </div>
      <PreviewCard />
    </section>
  );
}
