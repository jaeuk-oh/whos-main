import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { contact } from '../data/site';
import Reveal from './Reveal';
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="section section--dark contact">
      <div className="container">
        <div className="contact__grid">
          <Reveal className="contact__copy">
            <span className="contact__eyebrow">{contact.eyebrow}</span>
            <h2 className="t-h1 contact__headline">{contact.headline}</h2>
            <p className="t-lead contact__body">{contact.body}</p>

            <a className="contact__email" href={`mailto:${contact.email}`}>
              {contact.email}
              <ArrowRight size={16} strokeWidth={2} />
            </a>
          </Reveal>

          <Reveal className="contact__action" delay={100}>
            <div className="contact__panel">
              <a
                className="btn btn--accent btn--lg contact__panel-btn"
                href={`mailto:${contact.email}`}
              >
                <Mail size={18} strokeWidth={2} />
                메일 보내기
              </a>
              <a
                className="btn btn--on-dark btn--lg contact__panel-btn"
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={18} />
                GitHub
              </a>
              <a
                className="btn btn--lg contact__panel-btn contact__panel-btn--outline"
                href={contact.kakao}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} strokeWidth={2} />
                카카오톡
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
