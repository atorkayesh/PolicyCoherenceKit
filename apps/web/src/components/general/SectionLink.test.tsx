import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SectionLink } from "@/components/general/SectionLink";

const scrollIntoView = vi.fn();

function renderLinkAndSection() {
  render(
    <>
      <SectionLink sectionId="faq">FAQ</SectionLink>
      <section id="faq">Questions</section>
    </>,
  );
  return screen.getByRole("link", { name: "FAQ" });
}

describe("SectionLink", () => {
  beforeEach(() => {
    scrollIntoView.mockReset();
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("keeps the #id href and scrolls smoothly to the section", () => {
    const link = renderLinkAndSection();
    expect(link.getAttribute("href")).toBe("#faq");

    const notPrevented = fireEvent.click(link);

    expect(notPrevented).toBe(false);
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
  });

  it("jumps without animation when reduced motion is preferred", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    fireEvent.click(renderLinkAndSection());

    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "auto",
      block: "start",
    });
  });

  it("leaves modified clicks (new tab) to the browser", () => {
    const notPrevented = fireEvent.click(renderLinkAndSection(), {
      metaKey: true,
    });

    expect(notPrevented).toBe(true);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});
