import { ArrowRight } from 'lucide-react';
import { hero } from '../data/site';
import { scrollToSection } from '../lib/scroll';
import WorkflowDiagram from './WorkflowDiagram';
import KeyPoints from './KeyPoints';
import './Hero.css';

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__grid container">
        <div className="hero__copy">
          <p className="hero__eyebrow">{hero.eyebrow}</p>

          <h1 className="t-hero hero__headline">
            {hero.headline.map((line, i) => (
              <span key={i} className="hero__line">
                {line}
              </span>
            ))}
          </h1>

          <KeyPoints items={hero.points} className="hero__sub" />

          <div className="hero__ctas">
            <button
              className="btn btn--primary btn--lg"
              onClick={() => scrollToSection(hero.primaryCta.target)}
            >
              {hero.primaryCta.label}
              <ArrowRight size={18} strokeWidth={2} />
            </button>
            <button
              className="btn btn--ghost btn--lg"
              onClick={() => scrollToSection(hero.secondaryCta.target)}
            >
              {hero.secondaryCta.label}
            </button>
          </div>
        </div>

        <div className="hero__visual">
          <WorkflowDiagram />
        </div>
      </div>
    </section>
  );
}

export default Hero;
