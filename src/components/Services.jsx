import { services } from '../data/company';
import { getIcon } from './icons';
import Reveal from './Reveal';
import './Services.css';

function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal className="section__head">
          <span className="t-eyebrow">{services.eyebrow}</span>
          <h2 className="t-h2">{services.headline}</h2>
          <p className="t-lead">{services.sub}</p>
        </Reveal>

        <Reveal as="ul" className="services__grid" delay={100}>
          {services.items.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <li
                key={item.id}
                className="services__item reveal-item"
                style={{ '--i': i % 4 }}
              >
                <span className="services__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <h3 className="services__title">{item.title}</h3>
                <p className="services__detail">{item.detail}</p>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

export default Services;
