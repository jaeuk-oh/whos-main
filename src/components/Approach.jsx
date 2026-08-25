import { approach } from '../data/site';
import { getIcon } from './icons';
import Reveal from './Reveal';
import './Approach.css';

function Approach() {
  return (
    <section id="approach" className="section why">
      <div className="container">
        <Reveal className="section__head">
          <span className="t-eyebrow">{approach.eyebrow}</span>
          <h2 className="t-h2">{approach.headline}</h2>
        </Reveal>

        <Reveal className="why__grid" delay={100}>
          {approach.cards.map((card, i) => {
            const Icon = getIcon(card.icon);
            return (
              <article
                key={card.id}
                className="card card--hover why__card reveal-item"
                style={{ '--i': i }}
              >
                <span className="why__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <p className="why__tag">{card.title}</p>
                <h3 className="t-h3 why__lead">{card.lead}</h3>
                <p className="t-body why__detail">{card.detail}</p>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

export default Approach;
