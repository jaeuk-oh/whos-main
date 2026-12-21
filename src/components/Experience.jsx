import { GithubIcon } from './BrandIcons';
import { experience } from '../data/site';
import Reveal from './Reveal';
import './KeyPoints.css';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="section section--tight experience">
      <div className="container">
        <Reveal className="section__head">
          <span className="t-eyebrow">{experience.eyebrow}</span>
          <h2 className="t-h2">{experience.headline}</h2>
        </Reveal>

        <Reveal as="ol" className="experience__list" delay={100}>
          {experience.items.filter((item) => !item.hidden).map((item) => (
            <li key={item.id} className="experience__item">
              <div className="experience__org-row">
                <span className="experience__org">{item.org}</span>
                {item.role && <span className="experience__role">{item.role}</span>}
              </div>
              <p className="experience__note">{item.axNote}</p>
            </li>
          ))}
        </Reveal>

        <Reveal className="experience__card">
          <p className="experience__bio-title">{experience.bioTitle}</p>
          <ul className="bullets experience__bio">
            {experience.bio.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <a
            className="link-arrow experience__link"
            href={experience.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon size={16} />
            GitHub에서 작업 보기
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default Experience;
