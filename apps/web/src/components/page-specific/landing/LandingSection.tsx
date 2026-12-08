import type { ReactNode } from "react";

/** A landing section with an anchor id, a small kicker and a heading. */
export function LandingSection({
  id,
  kicker,
  title,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="flex scroll-mt-6 flex-col gap-8 border-t border-border py-16"
    >
      <div className="flex flex-col gap-3">
        <p className="flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.18em] uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-foreground" />
          {kicker}
        </p>
        <h2
          id={headingId}
          className="max-w-[22ch] text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
