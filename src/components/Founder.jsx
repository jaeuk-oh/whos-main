import { GithubIcon } from './BrandIcons';
import { founder } from '../data/company';
import Reveal from './Reveal';
import './Founder.css';

function Founder() {
  const initials = founder.name.slice(0, 1);

  return (
    <section id="founder" className="section section--tight founder">
      <div className="container">
        <Reveal className="founder__card">
          <div className="founder__avatar" aria-hidden="true">
            {initials}
          </div>

          <div className="founder__body">
            <span className="t-eyebrow">{founder.eyebrow}</span>
            <h2 className="t-h3 founder__name">
              {founder.name}
              <span className="founder__role">{founder.role}</span>
            </h2>
            {founder.bio.map((line) => (
              <p key={line} className="founder__line">
                {line}
              </p>
            ))}

            <a
              className="link-arrow founder__link"
              href={founder.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={16} />
              GitHub에서 작업 보기
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Founder;
