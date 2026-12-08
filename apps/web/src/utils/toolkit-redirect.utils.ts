import { redirect } from "@tanstack/react-router";
import type { FlowSearch } from "@/interfaces/project.interface";

/**
 * `beforeLoad` of the landing page: links from before the toolkit moved (`/?step=…`) go to
 * `/toolkit` with the same step, so bookmarks keep working. Without a step the landing page shows.
 */
export function redirectFlowLinkToToolkit({ search }: { search: FlowSearch }) {
  if (!search.step) return;
  throw redirect({
    to: "/toolkit",
    search: { step: search.step },
    replace: true,
  });
}
