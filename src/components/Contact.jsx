import { ArrowRight, Mail, MessageCircle, NotebookPen } from 'lucide-react';
import { contact } from '../data/company';
import Reveal from './Reveal';
import './Contact.css';

/**
 * Opens the Tally form as a popup via their widget script (loaded in
 * index.html's <head>). We call the JS API directly instead of relying
 * on their data-tally-open scanner, since that scanner runs once against
 * the DOM at a fixed point and this button is mounted by React — no
 * guarantee it wins the race. window.Tally is also not guaranteed ready
 * the instant this mounts (the script tag is `async`), so clicking before
 * it loads falls back to opening the form's own page in a new tab rather
 * than doing nothing.
 */
function openConsultForm(formId) {
  if (window.Tally?.openPopup) {
    window.Tally.openPopup(formId, { emoji: { text: '👋', animation: 'wave' } });
  } else {
    window.open(`https://tally.so/r/${formId}`, '_blank', 'noopener,noreferrer');
  }
}

/**
 * Kakao and email are always offered — filling out a form is friction
 * some people will skip. When `contact.tallyFormId` is set, a popup
 * trigger is added above them as the primary path.
 */
function ConsultForm() {
  return (
    <div className="contact__panel">
      {contact.tallyFormId && (
        <button
          type="button"
          className="btn btn--accent btn--lg contact__panel-btn"
          onClick={() => openConsultForm(contact.tallyFormId)}
        >
          <NotebookPen size={18} strokeWidth={2} />
          상담 폼 작성하기
        </button>
      )}
      <a
        className="btn btn--on-dark btn--lg contact__panel-btn"
        href={contact.kakao}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={18} strokeWidth={2} />
        카카오톡으로 상담하기
      </a>
      <a
        className="btn btn--lg contact__panel-btn contact__panel-btn--outline"
        href={`mailto:${contact.email}`}
      >
        <Mail size={18} strokeWidth={2} />
        메일로 문의하기
      </a>
      <p className="contact__panel-note">
        {contact.tallyFormId
          ? '폼 작성이 번거로우시면 카카오톡이나 메일도 좋습니다.'
          : '어떤 업무가 반복되는지 한 줄만 적어 보내주셔도 됩니다.'}
      </p>
    </div>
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
