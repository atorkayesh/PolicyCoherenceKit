import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppHeader } from "@/components/general/AppHeader";

const location = { pathname: "/" };

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  ),
  useLocation: ({ select }: { select: (l: typeof location) => unknown }) =>
    select(location),
}));

describe("AppHeader", () => {
  beforeEach(() => {
    location.pathname = "/";
  });

  it("on the landing page shows the section links and the toolkit button", () => {
    render(<AppHeader />);

    expect(screen.getByRole("navigation")).toBeTruthy();
    const hrefs = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual([
      "/",
      "#why-it-matters",
      "#how-it-works",
      "#faq",
      "/toolkit",
    ]);
    expect(screen.getByRole("link", { name: "Open the toolkit" })).toBeTruthy();
  });

  it("on the toolkit only links home with the app name", () => {
    location.pathname = "/toolkit";
    render(<AppHeader />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute("href")).toBe("/");
    expect(links[0].textContent).toBe("Policy Coherence Kit");
    expect(screen.queryByRole("navigation")).toBeNull();
  });
});
