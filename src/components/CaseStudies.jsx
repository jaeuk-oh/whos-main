import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cases } from '../data/site';
import { featuredCases, otherCases } from '../data/projects';
import { scrollToSection } from '../lib/scroll';
import Reveal from './Reveal';
import CaseModal from './CaseModal';
import './CaseStudies.css';

function CaseStudies() {
  const [openCase, setOpenCase] = useState(null);

  return (
    <section id="cases" className="section cases">
      <div className="container">
        <Reveal className="section__head">
          <span className="t-eyebrow">{cases.eyebrow}</span>
          <h2 className="t-h2">{cases.headline}</h2>
          <p className="t-lead">{cases.sub}</p>
        </Reveal>

        <Reveal className="cases__featured" delay={100}>
          {featuredCases.map((item, i) => (
            <article
              key={item.id}
              className="cases__card reveal-item"
              style={{ '--i': i }}
            >
              <button
                className="cases__card-btn"
                onClick={() => setOpenCase(item)}
                aria-haspopup="dialog"
              >
                {/* Hero. Projects without a capture fall back to the metric alone,
                    so a missing screenshot reads as a choice, not a hole. */}
                <span className={`cases__cover${item.cover ? '' : ' cases__cover--bare'}`}>
                  {item.cover ? (
                    <img src={item.cover.src} alt={item.cover.alt} loading="lazy" />
                  ) : (
                    <span className="cases__cover-num">{item.headline.value}</span>
                  )}
                </span>

                <span className="cases__body">
                  <span className="cases__meta">
                    <span className="cases__domain">{item.domain}</span>
                    <span className="cases__kind">{item.kind}</span>
                  </span>

                  <h3 className="t-h3 cases__title">{item.title}</h3>
                  <p className="cases__summary">{item.summary}</p>

                  <span className="cases__headline">
                    <span className="cases__headline-num t-num">{item.headline.value}</span>
                    <span className="cases__headline-label">{item.headline.label}</span>
                  </span>

                  <span className="cases__more">
                    전 과정 보기
                    <ArrowRight size={16} strokeWidth={2} />
                  </span>
                </span>
              </button>
            </article>
          ))}
        </Reveal>

        <Reveal className="cases__other">
          <h3 className="cases__other-label">{cases.otherLabel}</h3>
          <ul className="cases__other-list">
            {otherCases.map((item) => (
              <li key={item.id}>
                <button className="cases__row" onClick={() => setOpenCase(item)} aria-haspopup="dialog">
                  <span className="cases__row-main">
                    <span className="cases__row-title">{item.title}</span>
                    <span className="cases__row-summary">{item.summary}</span>
                  </span>
                  <span className="cases__row-domain">{item.domain}</span>
                  <ArrowUpRight className="cases__row-icon" size={18} strokeWidth={2} />
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="cases__cta">
          <button className="btn btn--primary btn--lg" onClick={() => scrollToSection(cases.cta.target)}>
            {cases.cta.label}
            <ArrowRight size={18} strokeWidth={2} />
          </button>
        </Reveal>
      </div>

      {openCase && <CaseModal item={openCase} onClose={() => setOpenCase(null)} />}
    </section>
  );
}

export default CaseStudies;
