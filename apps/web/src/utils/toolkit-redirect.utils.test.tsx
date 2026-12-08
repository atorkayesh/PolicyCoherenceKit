import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { flowSearchSchema } from "@/interfaces/project.interface";
import { redirectFlowLinkToToolkit } from "@/utils/toolkit-redirect.utils";

/** A real router with the landing page and toolkit routes, starting at `url`. */
async function open(url: string) {
  const rootRoute = createRootRoute();
  const landing = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    validateSearch: flowSearchSchema,
    beforeLoad: redirectFlowLinkToToolkit,
    component: () => <p>landing</p>,
  });
  const toolkit = createRoute({
    getParentRoute: () => rootRoute,
    path: "/toolkit",
    validateSearch: flowSearchSchema,
    component: () => <p>toolkit</p>,
  });
  const history = createMemoryHistory({ initialEntries: [url] });
  const router = createRouter({
    routeTree: rootRoute.addChildren([landing, toolkit]),
    history,
  });
  render(<RouterProvider router={router} />);
  return history;
}

describe("redirectFlowLinkToToolkit", () => {
  it("sends an old /?step= link to the toolkit with the same step", async () => {
    const history = await open("/?step=policies");
    expect(await screen.findByText("toolkit")).toBeTruthy();
    expect(history.location.pathname).toBe("/toolkit");
    expect(history.location.search).toBe("?step=policies");
  });

  it("shows the landing page without a step", async () => {
    const history = await open("/");
    expect(await screen.findByText("landing")).toBeTruthy();
    expect(history.location.pathname).toBe("/");
  });
});
