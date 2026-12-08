import { ArrowUpRightIcon } from "lucide-react";
import { PreviewMatrix } from "@/components/page-specific/landing/PreviewMatrix";
import { PreviewNetwork } from "@/components/page-specific/landing/PreviewNetwork";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DOCUMENTATION_URL, PREVIEW_TEXT } from "@/constants/landing.constants";

const TAB_CLASS =
  "h-8 flex-none rounded-md border border-border bg-card px-3 text-xs font-semibold data-active:border-primary data-active:bg-primary data-active:text-primary-foreground data-active:shadow-none data-active:hover:text-primary-foreground";

/** The hero's "illustrative preview" card: a sample matrix and network on two tabs. */
export function PreviewCard() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_60px_-30px_rgba(2,61,107,0.25)]">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-primary"
          />
          {PREVIEW_TEXT.BRAND}
        </span>
        <span className="text-[0.65rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
          {PREVIEW_TEXT.BADGE}
        </span>
      </div>
      <div className="flex flex-col gap-5 px-6 pt-7 pb-5">
        <div className="flex flex-col gap-1.5">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] text-muted-foreground uppercase">
            {PREVIEW_TEXT.KICKER}
          </p>
          <h2 className="text-2xl font-extrabold tracking-[-0.03em]">
            {PREVIEW_TEXT.TITLE}
          </h2>
          <p className="text-sm text-muted-foreground">
            {PREVIEW_TEXT.SUBTITLE}
          </p>
        </div>
        <Tabs defaultValue="matrix" className="gap-5">
          <TabsList className="h-auto gap-2 bg-transparent p-0">
            <TabsTrigger value="matrix" className={TAB_CLASS}>
              {PREVIEW_TEXT.MATRIX_TAB}
            </TabsTrigger>
            <TabsTrigger value="network" className={TAB_CLASS}>
              {PREVIEW_TEXT.NETWORK_TAB}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="matrix" className="min-h-60">
            <PreviewMatrix />
          </TabsContent>
          <TabsContent value="network" className="min-h-60">
            <PreviewNetwork />
          </TabsContent>
        </Tabs>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs">
          <span className="text-muted-foreground">{PREVIEW_TEXT.FOOTNOTE}</span>
          <a
            href={DOCUMENTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-semibold underline underline-offset-4"
          >
            {PREVIEW_TEXT.DOCS}
            <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
