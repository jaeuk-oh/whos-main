import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import './CaseModal.css';

/** 기획서 11번의 사례 서사 구조. 순서를 바꾸지 말 것. */
const NARRATIVE = [
  { key: 'problem', label: '문제' },
  { key: 'cause', label: '원인' },
  { key: 'definition', label: '문제 정의' },
  { key: 'validation', label: '검증' },
  { key: 'build', label: '구축' },
  { key: 'outcome', label: '성과' },
];

const FOCUSABLE =
  'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

function isSafeUrl(url) {
  if (!url) return false;
  try {
    return ['http:', 'https:'].includes(new URL(url).protocol);
  } catch {
    return false;
  }
}

function CaseModal({ item, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  // Restore focus to whatever opened the dialog.
  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    return () => opener?.focus?.();
  }, []);

  // Lock the page behind the dialog.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Escape to close, Tab kept inside the dialog.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;

      const nodes = dialogRef.current?.querySelectorAll(FOCUSABLE);
      if (!nodes?.length) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const titleId = `case-${item.id}-title`;

  return createPortal(
    <div className="cm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="cm__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
      >
        <header className="cm__head">
          <div className="cm__meta">
            <span className="cm__domain">{item.domain}</span>
            <span className="cm__kind">{item.kind}</span>
          </div>
          <button className="cm__close" onClick={onClose} aria-label="닫기" ref={closeRef}>
            <X size={20} strokeWidth={2} />
          </button>
        </header>

        <div className="cm__body">
          <h2 className="t-h2 cm__title" id={titleId}>
            {item.title}
          </h2>
          <p className="cm__summary">{item.summary}</p>

          {item.metrics.length > 0 && (
            <ul className="cm__metrics">
              {item.metrics.map((m) => (
                <li key={m.label} className="cm__metric">
                  <span className="cm__metric-label">{m.label}</span>
                  <span className="cm__metric-value t-num">
                    {m.before && <span className="cm__metric-before">{m.before}</span>}
                    {m.before && <span aria-hidden="true">→</span>}
                    <strong>{m.after}</strong>
                  </span>
                </li>
              ))}
            </ul>
          )}

          <ol className="cm__narrative">
            {NARRATIVE.map(({ key, label }) => (
              <li key={key} className="cm__step">
                <span className="cm__step-label">{label}</span>
                <p className="cm__step-text">{item[key]}</p>
              </li>
            ))}
          </ol>

          {item.shots?.length > 0 && (
            <ul className="cm__shots">
              {item.shots.map((shot) => (
                <li key={shot.src} className="cm__shot">
                  <img src={shot.src} alt={shot.alt} loading="lazy" />
                  <figcaption className="cm__shot-cap">{shot.alt}</figcaption>
                </li>
              ))}
            </ul>
          )}

          {item.stack.length > 0 && (
            <details className="cm__stack">
              <summary className="cm__stack-summary">사용 기술</summary>
              <ul className="cm__stack-list">
                {item.stack.map((tech) => (
                  <li key={tech} className="cm__stack-item">
                    {tech}
                  </li>
                ))}
              </ul>
            </details>
          )}

          {(item.repos?.some((r) => isSafeUrl(r.url)) || isSafeUrl(item.demoUrl)) && (
            <div className="cm__links">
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
      </div>
    </div>,
    document.body,
  );
}

export default CaseModal;
