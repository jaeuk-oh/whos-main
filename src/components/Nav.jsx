import { useState } from 'react';
import { profile } from '../data/portfolio';
import './Nav.css';

const LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'about',    label: 'About' },
  { id: 'contact',  label: 'Contact' },
];

function Nav() {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const initials = profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <nav className="nav">
      <div className="nav__inner container">
        <button className="nav__logo" onClick={() => go('hero')} aria-label="Home">
          <span className="nav__mark">{initials}</span>
          <span className="nav__brand">{profile.name}</span>
        </button>

        <div className={`nav__links${open ? ' nav__links--open' : ''}`}>
          {LINKS.map((l) => (
            <button key={l.id} className="nav__link" onClick={() => go(l.id)}>
              {l.label}
            </button>
          ))}
        </div>

        <button
          className="nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`nav__burger-icon${open ? ' nav__burger-icon--open' : ''}`} />
        </button>
      </div>
    </nav>
  );
}

export default Nav;
