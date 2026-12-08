import { fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { LandingPage } from "@/components/page-specific/landing/LandingPage";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    className,
    children,
  }: {
    to: string;
    className?: string;
    children: ReactNode;
  }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

describe("LandingPage", () => {
  it("shows the headline and opens the toolkit from the hero", () => {
    render(<LandingPage />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "See how policies work together.",
    );
    expect(
      screen
        .getByRole("link", { name: "Open the toolkit" })
        .getAttribute("href"),
    ).toBe("/toolkit");
    expect(
      screen
        .getByRole("link", { name: "Explore the approach" })
        .getAttribute("href"),
    ).toBe("#how-it-works");
  });

  it("has the sections the header links point to", () => {
    const { container } = render(<LandingPage />);

    for (const id of ["why-it-matters", "how-it-works", "faq"]) {
      expect(container.querySelector(`section#${id}`)).not.toBeNull();
    }
  });

  it("switches the preview between the matrix and the network", () => {
    render(<LandingPage />);

    expect(
      screen.getByRole("img", { name: /Sample interaction matrix/ }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Policy network" }));
    expect(
      screen.getByRole("img", { name: /Sample policy network/ }),
    ).toBeTruthy();
  });

  it("labels the preview as illustrative", () => {
    render(<LandingPage />);

    const badge = screen.getByText("Illustrative preview");
    expect(
      within(badge.parentElement as HTMLElement).getByText(
        "Policy Coherence Kit",
      ),
    ).toBeTruthy();
  });
});
