import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { contact } from '../data/company';
import Reveal from './Reveal';
import './Contact.css';

/**
 * The consultation form is optional infrastructure: set
 * `contact.tallyFormId` in company.js and the embed appears.
 * Until then this falls back to KakaoTalk + email, so the
 * section is never broken or empty.
 *
 * Note: Tally's auto-resize script cannot run under our CSP
 * (script-src 'self'), so the iframe uses a fixed height.
 */
function ConsultForm() {
  if (!contact.tallyFormId) {
    return (
      <div className="contact__fallback">
        <a
          className="btn btn--on-dark btn--lg contact__fallback-btn"
          href={contact.kakao}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={18} strokeWidth={2} />
          카카오톡으로 상담하기
        </a>
        <a
          className="btn btn--lg contact__fallback-btn contact__fallback-btn--outline"
          href={`mailto:${contact.email}`}
        >
          <Mail size={18} strokeWidth={2} />
          메일로 문의하기
        </a>
        <p className="contact__fallback-note">
          어떤 업무가 반복되는지 한 줄만 적어 보내주셔도 됩니다.
        </p>
      </div>
    );
  }

  const src = `https://tally.so/embed/${contact.tallyFormId}?alignLeft=1&hideTitle=1&transparentBackground=1`;

  return (
    <iframe
      className="contact__form"
      src={src}
      title="무료 상담 신청"
      loading="lazy"
      width="100%"
      height="560"
    />
  );
}

function Contact() {
  return (
    <section id="contact" className="section section--dark contact">
      <div className="container">
        <div className="contact__grid">
          <Reveal className="contact__copy">
            <span className="contact__eyebrow">{contact.eyebrow}</span>
            <h2 className="t-h1 contact__headline">{contact.headline}</h2>
            <p className="t-lead contact__body">{contact.body}</p>

            <ul className="contact__points">
              <li>진단까지는 비용이 들지 않습니다.</li>
              <li>AI가 필요 없다고 판단되면 그렇게 말씀드립니다.</li>
              <li>쓰시던 도구를 바꾸지 않는 방향을 먼저 찾습니다.</li>
            </ul>

            <a className="contact__email" href={`mailto:${contact.email}`}>
              {contact.email}
              <ArrowRight size={16} strokeWidth={2} />
            </a>
          </Reveal>

          <Reveal className="contact__action" delay={100}>
            <ConsultForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
