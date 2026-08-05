/**
 * Scrolls to a section by id. The sticky-nav offset is handled by
 * `scroll-padding-top` on <html>, so scrollIntoView lands correctly.
 *
 * Nav/Footer are shared across pages (home, /privacy.html), but most
 * section ids only exist on the home page. When the id isn't on the
 * current page, navigate to the home page's hash instead — App.jsx
 * scrolls to it on mount.
 */
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    window.location.href = `/#${id}`;
  }
}
