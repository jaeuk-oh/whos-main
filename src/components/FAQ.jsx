import { Plus } from 'lucide-react';
import { faq } from '../data/company';
import Reveal from './Reveal';
import './FAQ.css';

/**
 * Native <details> — keyboard operable and screen-reader friendly
 * without any custom ARIA wiring.
 */
function FAQ() {
  return (
    <section id="faq" className="section section--alt faq">
      <div className="container">
        <div className="faq__layout">
          <Reveal className="faq__intro">
            <span className="t-eyebrow">{faq.eyebrow}</span>
            <h2 className="t-h2 faq__headline">{faq.headline}</h2>
          </Reveal>

          <Reveal className="faq__list" delay={100}>
            {faq.items.map((item) => (
              <details key={item.q} className="faq__item">
                <summary className="faq__q">
                  <span>{item.q}</span>
                  <Plus className="faq__icon" size={20} strokeWidth={2} aria-hidden="true" />
                </summary>
                <p className="faq__a">{item.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
