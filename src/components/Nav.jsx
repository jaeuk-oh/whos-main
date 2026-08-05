import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { brand, nav } from '../data/company';
import { scrollToSection } from '../lib/scroll';
import './Nav.css';

// Every section on the page, in document order — not just the ones with
// their own nav link. Sections without a link (Hero, Why Us, Founder,
// Contact) inherit the nearest preceding linked section, so the nav
// always reflects "the last checkpoint you scrolled past" instead of
// going blank or stale between stops.
const ALL_SECTION_IDS = [
  'hero', 'problem', 'why', 'process', 'services', 'cases', 'founder', 'faq', 'contact',
];
const NAV_LINK_IDS = new Set(nav.links.map((l) => l.id));
const SECTION_TO_NAV_LINK = (() => {
  const map = {};
  let current = null;
  for (const id of ALL_SECTION_IDS) {
    if (NAV_LINK_IDS.has(id)) current = id;
    map[id] = current;
  }
  return map;
})();

function Nav() {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Hairline appears only once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll spy — highlights the last section the viewport has scrolled
  // past, rather than watching intersection bands. A thin-band IO
  // approach breaks down here: half the sections have no nav link, so
  // the observer only fires on the linked ones, leaving the highlight
  // stuck on a stale link (or jumping early to a short section nearby).
  useEffect(() => {
    const sections = ALL_SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const line = (headerRef.current?.offsetHeight ?? 68) + 24;
      let current = sections[0];
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= line) current = el;
        else break;
      }
      setActive(SECTION_TO_NAV_LINK[current.id] ?? '');
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Lock body scroll while the mobile panel is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header ref={headerRef} className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <button className="nav__logo" onClick={() => go('hero')}>
          {brand.name}
        </button>

        <nav className="nav__links" aria-label="주요 섹션">
          {nav.links.map((link) => (
            <button
              key={link.id}
              className={`nav__link${active === link.id ? ' nav__link--active' : ''}`}
              onClick={() => go(link.id)}
              aria-current={active === link.id ? 'true' : undefined}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="btn btn--primary nav__cta" onClick={() => go(nav.cta.target)}>
            {nav.cta.label}
          </button>
          <button
            className="nav__burger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="nav__panel">
          {nav.links.map((link) => (
            <button key={link.id} className="nav__panel-link" onClick={() => go(link.id)}>
              {link.label}
            </button>
          ))}
          <button
            className="btn btn--primary btn--lg nav__panel-cta"
            onClick={() => go(nav.cta.target)}
          >
            {nav.cta.label}
          </button>
        </div>
      )}
    </header>
  );
}

export default Nav;
