import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { journey } from '../data/site';
import Reveal from './Reveal';
import './Journey.css';

function Journey() {
  return (
    <section id="journey" className="section section--tight journey">
      <div className="container">
        <Reveal className="section__head">
          <span className="t-eyebrow">{journey.eyebrow}</span>
          <h2 className="t-h2">{journey.headline}</h2>
        </Reveal>

        <Reveal as="ol" className="journey__steps" delay={100}>
          {journey.steps.map((step, i) => (
            <li key={`${step.projectId}-${step.tag}`} className="journey__step">
              <Link to={`/work/${step.projectId}`} className="journey__card">
                <span className="journey__tag">{step.tag}</span>
                <h3 className="journey__title">{step.title}</h3>
                <p className="journey__detail">{step.detail}</p>
              </Link>
              {i < journey.steps.length - 1 && (
                <span className="journey__arrow" aria-hidden="true">
                  <ArrowRight size={18} strokeWidth={2} />
                </span>
              )}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default Journey;
