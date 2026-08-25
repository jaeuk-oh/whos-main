import { GithubIcon } from './BrandIcons';
import { about } from '../data/site';
import Reveal from './Reveal';
import './About.css';

function About() {
  const initials = about.name.slice(0, 1);

  return (
    <section id="about" className="section section--tight founder">
      <div className="container">
        <Reveal className="founder__card">
          <div className="founder__avatar" aria-hidden="true">
            {initials}
          </div>

          <div className="founder__body">
            <span className="t-eyebrow">{about.eyebrow}</span>
            <h2 className="t-h3 founder__name">
              {about.name}
              <span className="founder__role">{about.role}</span>
            </h2>
            {about.bio.map((line) => (
              <p key={line} className="founder__line">
                {line}
              </p>
            ))}

            <a
              className="link-arrow founder__link"
              href={about.github}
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

export default About;
