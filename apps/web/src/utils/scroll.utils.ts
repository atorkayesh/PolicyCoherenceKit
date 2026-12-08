/** Whether the user asked the system to reduce motion (false where `matchMedia` is missing). */
function prefersReducedMotion(): boolean {
  return (
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  );
}

/**
 * Scrolls smoothly to the element with `id` (instantly when reduced motion is preferred). Returns
 * false when there is no such element, so the caller can leave the link's default jump in place.
 */
export function scrollToSection(id: string): boolean {
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
  return true;
}
