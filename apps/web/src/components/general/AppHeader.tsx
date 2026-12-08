import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRightIcon, WaypointsIcon } from "lucide-react";
import { SectionLink } from "@/components/general/SectionLink";
import { buttonVariants } from "@/components/ui/button";
import { LANDING_NAV } from "@/constants/landing.constants";
import {
  APP_NAME,
  HEADER_TEXT,
  TOOLKIT_PATH,
} from "@/constants/layout.constants";
import { cn } from "@/lib/utils";

/**
 * Top bar on every page: the legacy waypoints badge (app.py:404-477) and the app name, linking home.
 * The landing page adds its section links and the button into the toolkit. The logo link is as tall
 * as that button and the button wraps below it on narrow screens, so the logo never moves between pages.
 */
export function AppHeader() {
  const isLanding = useLocation({ select: (l) => l.pathname === "/" });
  return (
    <header className="flex w-full flex-wrap items-center justify-between gap-4 px-4 pt-5 sm:px-6">
      <Link to="/" className="flex h-10 min-w-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#1f2937] text-[#f5f7fa]"
        >
          <WaypointsIcon className="size-5" />
        </span>
        <span className="text-[0.95rem] leading-tight font-bold tracking-[-0.03em]">
          {APP_NAME}
        </span>
      </Link>
      {isLanding && <LandingNav />}
    </header>
  );
}

/** Section links (from `md` up) and the primary "Open the toolkit" button. */
function LandingNav() {
  return (
    <div className="flex items-center gap-6">
      <nav aria-label={HEADER_TEXT.NAV_LABEL} className="hidden md:block">
        <ul className="flex items-center gap-6 text-sm text-foreground/80">
          {LANDING_NAV.map((item) => (
            <li key={item.id}>
              <SectionLink
                sectionId={item.id}
                className="hover:text-foreground"
              >
                {item.label}
              </SectionLink>
            </li>
          ))}
        </ul>
      </nav>
      <Link
        to={TOOLKIT_PATH}
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-10 px-4 font-semibold",
        )}
      >
        {HEADER_TEXT.OPEN_TOOLKIT}
        <ArrowRightIcon data-icon="inline-end" />
      </Link>
    </div>
  );
}
