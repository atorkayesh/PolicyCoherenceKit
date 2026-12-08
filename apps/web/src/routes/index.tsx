import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page-specific/landing/LandingPage";
import { PAGE_TITLES } from "@/constants/layout.constants";
import { flowSearchSchema } from "@/interfaces/project.interface";
import { redirectFlowLinkToToolkit } from "@/utils/toolkit-redirect.utils";

/** The landing page; old `/?step=…` links are sent on to the toolkit. */
export const Route = createFileRoute("/")({
  validateSearch: flowSearchSchema,
  beforeLoad: redirectFlowLinkToToolkit,
  head: () => ({ meta: [{ title: PAGE_TITLES.HOME }] }),
  component: LandingPage,
});
