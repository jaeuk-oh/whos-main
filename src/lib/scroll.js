/**
 * Scrolls to a section by id. The sticky-nav offset is handled by
 * `scroll-padding-top` on <html>, so scrollIntoView lands correctly.
 */
export function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
