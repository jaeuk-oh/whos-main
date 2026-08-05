import { Mail, MessageCircle } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { brand, contact, founder, nav } from '../data/company';
import { scrollToSection } from '../lib/scroll';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <p className="footer__logo">{brand.name}</p>
          <p className="footer__positioning">{brand.positioning}</p>
          <p className="footer__biz">
            대표 {founder.name} · <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>

        <nav className="footer__links" aria-label="푸터 메뉴">
          {nav.links.map((link) => (
            <button key={link.id} className="footer__link" onClick={() => scrollToSection(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="footer__socials">
          <a className="footer__social" href={`mailto:${contact.email}`} aria-label="이메일">
            <Mail size={18} strokeWidth={1.75} />
          </a>
          <a
            className="footer__social"
            href={contact.kakao}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="카카오톡 오픈채팅"
          >
            <MessageCircle size={18} strokeWidth={1.75} />
          </a>
          <a
            className="footer__social"
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
        </div>

        <p className="footer__copy">
          © {year} {brand.name} · <a href="/privacy.html">개인정보 처리방침</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
