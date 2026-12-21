import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { projects } from '../data/projects';
import KeyPoints from '../components/KeyPoints';
import './ProjectDetail.css';

/** 상세 페이지의 서사 구조. 카드 모달에서 쓰던 순서를 그대로 옮겼다. */
const NARRATIVE = [
  { key: 'problem', label: '문제' },
  { key: 'cause', label: '원인' },
  { key: 'definition', label: '접근' },
  { key: 'validation', label: '검증' },
  { key: 'build', label: '만든 것' },
  { key: 'outcome', label: '결과와 한계' },
];

function isSafeUrl(url) {
  if (!url) return false;
  try {
    return ['http:', 'https:'].includes(new URL(url).protocol);
  } catch {
    return false;
  }
}

function ProjectDetail() {
  const { slug } = useParams();
  const item = projects.find((p) => p.id === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!item) return <Navigate to="/" replace />;

  return (
    <main id="main" className="pd">
      <div className="container pd__container">
        <Link to="/#cases" className="pd__back">
          <ArrowLeft size={16} strokeWidth={2} />
          프로젝트 목록으로
        </Link>

        <header className="pd__head">
          <div className="pd__meta">
            <span className="pd__domain">{item.domain}</span>
            <span className="pd__kind">{item.kind}</span>
          </div>
          <h1 className="t-h1 pd__title">{item.title}</h1>
          <p className="pd__summary">{item.summary}</p>

          {item.metrics.length > 0 && (
            <ul className="pd__metrics">
              {item.metrics.map((m) => (
                <li key={m.label} className="pd__metric">
                  <span className="pd__metric-label">{m.label}</span>
                  <span className="pd__metric-value t-num">
                    {m.before && <span className="pd__metric-before">{m.before}</span>}
                    {m.before && <span aria-hidden="true">→</span>}
                    <strong>{m.after}</strong>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </header>

        {item.brief?.length > 0 && (
          <section className="pd__brief" aria-label="한눈에 보기">
            <h2 className="pd__brief-h">한눈에</h2>
            <KeyPoints items={item.brief} />
          </section>
        )}

        {item.cover && (
          <figure className="pd__cover">
            <img src={item.cover.src} alt={item.cover.alt} />
            <figcaption>{item.cover.alt}</figcaption>
          </figure>
        )}

        <ol className="pd__narrative">
          {NARRATIVE.map(({ key, label }) => (
            <li key={key} className="pd__step">
              <span className="pd__step-label">{label}</span>
              <ul className="bullets pd__step-text">
                {item[key].map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {item.shots.length > 0 && (
          <section className="pd__shots" aria-label="실행 화면">
            <h2 className="pd__shots-h">실행 화면</h2>
            <ul className="pd__shots-list">
              {item.shots.map((shot) => (
                <li key={shot.src} className="pd__shot">
                  <img src={shot.src} alt={shot.alt} loading="lazy" />
                  <figcaption>{shot.alt}</figcaption>
                </li>
              ))}
            </ul>
          </section>
        )}

        {item.stack.length > 0 && (
          <section className="pd__stack">
            <h2 className="pd__stack-h">사용 기술</h2>
            <ul className="pd__stack-list">
              {item.stack.map((tech) => (
                <li key={tech} className="pd__stack-item">
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        )}

        {(item.repos?.some((r) => isSafeUrl(r.url)) || isSafeUrl(item.demoUrl)) && (
          <div className="pd__links">
            {item.repos?.filter((r) => isSafeUrl(r.url)).map((repo) => (
              <a
                key={repo.url}
                className="btn btn--ghost"
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={17} />
                {repo.label}
              </a>
            ))}
            {isSafeUrl(item.demoUrl) && (
              <a
                className="btn btn--ghost"
                href={item.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={17} strokeWidth={2} />
                데모 보기
              </a>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default ProjectDetail;
