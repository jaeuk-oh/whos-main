import { problem } from '../data/site';
import Reveal from './Reveal';
import KeyPoints from './KeyPoints';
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
          <KeyPoints items={problem.points} tone="dark" className="problem__body" />
        </Reveal>
      </div>
    </section>
  );
}

export default Problem;
