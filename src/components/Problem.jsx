import { problem } from '../data/company';
import Reveal from './Reveal';
import './Problem.css';

function Problem() {
  return (
    <section id="problem" className="section section--dark problem">
      <div className="container">
        <Reveal className="problem__head">
          <span className="problem__eyebrow">{problem.eyebrow}</span>
          <h2 className="t-h1 problem__headline">
            {problem.headline.map((line, i) => (
              <span key={i} className="problem__line">
                {line}
              </span>
            ))}
          </h2>
          <p className="t-lead problem__body">{problem.body}</p>
        </Reveal>

        <Reveal as="ol" className="problem__flow" delay={120}>
          {problem.steps.map((step, i) => (
            <li key={step.label} className="problem__step reveal-item" style={{ '--i': i }}>
              <span className="problem__step-label">{step.label}</span>
              <span className="problem__step-detail">{step.detail}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default Problem;
