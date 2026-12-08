import { createFileRoute, Navigate } from "@tanstack/react-router";
import { flowSearchSchema } from "@/interfaces/project.interface";
import { redirectFlowLinkToToolkit } from "@/utils/toolkit-redirect.utils";

/** `/` sends every visitor to the toolkit; old `/?step=…` links keep their step. */
export const Route = createFileRoute("/")({
  validateSearch: flowSearchSchema,
  beforeLoad: redirectFlowLinkToToolkit,
  component: () => <Navigate to="/toolkit" replace />,
});
