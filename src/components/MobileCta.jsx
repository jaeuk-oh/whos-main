import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { nav } from '../data/company';
import { scrollToSection } from '../lib/scroll';
import './MobileCta.css';

/**
 * 기획서 17번: 모바일에서는 상담 버튼이 항상 한 번의 탭 거리에 있어야 한다.
 * Hero를 벗어나면 나타나고, Contact에 도달하면 사라진다.
 */
function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero');
    const contact = document.getElementById('contact');
    if (!hero || !contact) return;

    const state = { pastHero: false, atContact: false };
    const sync = () => setVisible(state.pastHero && !state.atContact);

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        state.pastHero = !entry.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );

    const contactObserver = new IntersectionObserver(
      ([entry]) => {
        state.atContact = entry.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );

    heroObserver.observe(hero);
    contactObserver.observe(contact);

    return () => {
      heroObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  return (
    <div className={`mcta${visible ? ' mcta--in' : ''}`} aria-hidden={!visible}>
      <button
        className="btn btn--primary btn--lg mcta__btn"
        onClick={() => scrollToSection(nav.cta.target)}
        tabIndex={visible ? 0 : -1}
      >
        {nav.cta.label}
        <ArrowRight size={18} strokeWidth={2} />
      </button>
    </div>
  );
}

export default MobileCta;
