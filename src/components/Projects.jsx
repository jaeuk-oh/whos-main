import { useState, useEffect, useRef } from 'react';
import { projects } from '../data/portfolio';
import './Projects.css';

function hasDemo(media) {
  return Boolean(media && (media.src || media.fullDemoUrl));
}

const FRAMES = [
  'var(--blue-500)',
  'var(--purple-500)',
  'var(--emerald-400)',
  'var(--rose-500)',
  'var(--amber-500)',
  'var(--indigo-500)',
];

function ProjectMedia({ media }) {
  if (!hasDemo(media)) return null;
  const { type, src, poster, caption, fullDemoUrl } = media;

  return (
    <div className="modal__media">
      {src && type === 'youtube' && (
        <div className="modal__media-frame">
          <iframe
            src={src}
            title={caption || 'Demo'}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      )}
      {src && type === 'video' && (
        <video
          className="modal__media-asset"
          src={src}
          poster={poster || undefined}
          autoPlay
          muted
          loop
          playsInline
        />
      )}
      {src && (type === 'gif' || type === 'image') && (
        <img className="modal__media-asset" src={src} alt={caption || 'Demo'} loading="lazy" />
      )}
      {(caption || fullDemoUrl) && (
        <div className="modal__media-cap">
          {caption && <span className="modal__media-caption">{caption}</span>}
          {fullDemoUrl && (
            <a href={fullDemoUrl} className="modal__media-link"
               target="_blank" rel="noopener noreferrer">
              전체 시연 ↗
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>

        <div className="modal__header">
          <h3 className="modal__title">{project.name}</h3>
          <p className="modal__tagline">{project.tagline}</p>
        </div>

        <ProjectMedia media={project.media} />

        <div className="modal__section">
          <h4 className="modal__label">배경 & 가설</h4>
          <p className="modal__text">{project.why}</p>
        </div>

        <div className="modal__row">
          <div className="modal__section">
            <h4 className="modal__label">문제 정의</h4>
            <p className="modal__text">{project.problem}</p>
          </div>
          <div className="modal__section">
            <h4 className="modal__label">해결 설계</h4>
            <p className="modal__text">{project.solution}</p>
          </div>
        </div>

        {project.flow && project.flow.length > 0 && (
          <div className="modal__section">
            <h4 className="modal__label">에이전트 워크플로우</h4>
            <div className="modal__flow">
              {project.flow.map((step, i) => (
                <div key={i} className="modal__flow-item">
                  <div className="modal__flow-step">
                    <span className="modal__flow-num">{i + 1}</span>
                    <span className="modal__flow-text">{step}</span>
                  </div>
                  {i < project.flow.length - 1 && (
                    <span className="modal__flow-arrow" aria-hidden="true">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.impact && (
          <div className="modal__section">
            <h4 className="modal__label">성공의 증명 (Impact)</h4>
            <p className="modal__text">{project.impact}</p>
          </div>
        )}

        <div className="modal__section">
          <h4 className="modal__label">핵심 설계 역량</h4>
          <div className="modal__competencies">
            {project.competencies.map((c) => (
              <div key={c.label} className="modal__competency">
                <span className="modal__competency-label">{c.label}</span>
                <span className="modal__competency-detail">{c.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="modal__stack">
          {project.stack.map((tag) => (
            <span key={tag} className="modal__pill">{tag}</span>
          ))}
        </div>

        <div className="modal__links">
          {project.githubUrl && (
            <a href={project.githubUrl} className="modal__btn modal__btn--github"
               target="_blank" rel="noopener noreferrer">
              <GitHubIcon /> GitHub
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} className="modal__btn modal__btn--demo"
               target="_blank" rel="noopener noreferrer">
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function isSafeUrl(url) {
  if (!url) return false;
  try {
    const { protocol } = new URL(url);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
}

function CardShot({ project }) {
  const poster = project.media?.poster;
  const isImage = project.media?.type === 'image' && project.media?.src;
  const shot = poster || (isImage ? project.media.src : '');

  if (shot) {
    return <img className="pj-shot__img" src={shot} alt={`${project.name} 미리보기`} loading="lazy" />;
  }
  // Placeholder browser mock — replaced automatically once a poster is added
  return (
    <div className="pj-shot__mock" aria-hidden="true">
      <span className="pj-shot__chrome">
        <i /><i /><i />
      </span>
      <span className="pj-shot__mock-body">
        <span className="pj-shot__mock-title">{project.name}</span>
        <span className="pj-shot__mock-sub">{project.tagline}</span>
      </span>
    </div>
  );
}

function PjCard({ project, index, onSelect }) {
  const frame = FRAMES[index % FRAMES.length];
  const deployUrl = isSafeUrl(project.demoUrl) ? project.demoUrl : '';
  const shot = <CardShot project={project} />;

  return (
    <article className="pj-card" style={{ '--frame': frame }}>
      <h3 className="pj-card__title">{project.name}</h3>
      <div className="pj-card__stack">
        {project.stack.slice(0, 2).map((tag) => (
          <span key={tag} className="pj-card__pill">{tag}</span>
        ))}
        {project.stack.length > 2 && (
          <span className="pj-card__pill pj-card__pill--more">+{project.stack.length - 2}</span>
        )}
      </div>

      {/* 이미지 슬롯: demoUrl이 채워지면 배포 페이지로, 없으면 상세 모달 */}
      {deployUrl ? (
        <a className="pj-shot" href={deployUrl}
           target="_blank" rel="noopener noreferrer"
           aria-label={`${project.name} 배포 페이지 열기`}>
          {shot}
        </a>
      ) : (
        <button className="pj-shot" onClick={() => onSelect(project)}
                aria-label={`${project.name} 상세 보기`}>
          {shot}
        </button>
      )}

      <div className="pj-card__links">
        {isSafeUrl(project.githubUrl) && (
          <a className="pj-card__link" href={project.githubUrl}
             target="_blank" rel="noopener noreferrer">
            <GitHubIcon /> Github
          </a>
        )}
        {deployUrl && (
          <a className="pj-card__link" href={deployUrl}
             target="_blank" rel="noopener noreferrer">
            <ExternalIcon /> Deploy
          </a>
        )}
        <button className="pj-card__link pj-card__link--more" onClick={() => onSelect(project)}>
          자세히 →
        </button>
      </div>
    </article>
  );
}

function Projects() {
  const [selected, setSelected] = useState(null);
  const rowRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  const scrollByCard = (dir) => {
    const row = rowRef.current;
    if (!row) return;
    const card = row.querySelector('.pj-card');
    const step = (card?.offsetWidth || 280) + 24;
    row.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="projects">
      <div className="projects__inner container">
        <div className="projects__viewport">
          <button className="projects__arrow projects__arrow--left"
                  onClick={() => scrollByCard(-1)} aria-label="이전 프로젝트">←</button>

          <div className="projects__row" ref={rowRef}>
            {projects.map((project, i) => (
              <PjCard key={project.id} project={project} index={i} onSelect={setSelected} />
            ))}
          </div>

          <button className="projects__arrow projects__arrow--right"
                  onClick={() => scrollByCard(1)} aria-label="다음 프로젝트">→</button>
        </div>
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

export default Projects;
