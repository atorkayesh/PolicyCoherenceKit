import { createFileRoute } from "@tanstack/react-router";
import { FlowShell } from "@/components/page-specific/assessment/FlowShell";
import { PAGE_TITLES } from "@/constants/layout.constants";
import { flowSearchSchema } from "@/interfaces/project.interface";

/** The toolkit: the assessment flow, one step per `?step=`. */
export const Route = createFileRoute("/toolkit")({
  validateSearch: flowSearchSchema,
  head: () => ({ meta: [{ title: PAGE_TITLES.TOOLKIT }] }),
  component: FlowShell,
});
