import { ArrowRight } from 'lucide-react';
import { process } from '../data/site';
import { scrollToSection } from '../lib/scroll';
import Reveal from './Reveal';
import './Process.css';

function Process() {
  return (
    <section id="process" className="section section--alt process">
      <div className="container">
        <div className="process__layout">
          <Reveal className="process__intro">
            <span className="t-eyebrow">{process.eyebrow}</span>
            <h2 className="t-h2 process__headline">{process.headline}</h2>
            <p className="t-lead process__sub">{process.sub}</p>
            <button
              className="btn btn--primary process__cta"
              onClick={() => scrollToSection(process.cta.target)}
            >
              {process.cta.label}
              <ArrowRight size={18} strokeWidth={2} />
            </button>
          </Reveal>

          <ol className="process__steps">
            {process.steps.map((step) => (
              <Reveal as="li" key={step.no} className="process__step">
                <div className="process__no t-num" aria-hidden="true">
                  {step.no}
                </div>
                <div className="process__content">
                  <h3 className="t-h3 process__title">
                    {step.title}
                    <span className="process__lead">{step.lead}</span>
                  </h3>
                  <p className="t-body process__detail">
                    <span className="process__eg">예</span>
                    {step.example}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Process;
