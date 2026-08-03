import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { brand, nav } from '../data/company';
import { scrollToSection } from '../lib/scroll';
import './Nav.css';

const SECTION_IDS = nav.links.map((l) => l.id);

function Nav() {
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

  // Scroll spy — highlights the section currently under the nav.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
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
