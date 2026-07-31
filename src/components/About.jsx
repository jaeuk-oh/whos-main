import { capabilities, profile } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import './About.css';

const ICONS = {
  'agent-design':        '⚙',
  'rag-retrieval':       '🔍',
  'output-control':      '🎯',
  'service-engineering': '🚀',
};

const PIPELINE = [
  { label: 'Define',    sub: '모호한 문제를 구조화된 문제로 재정의' },
  { label: 'Structure', sub: '가치 있는 데이터 선별 · 지식 구조화' },
  { label: 'Loop',      sub: '판단→피드백→개선되는 에이전트 루프 설계' },
  { label: 'Prove',     sub: '지표로 임팩트 검증 · 다음 루프에 반영' },
];

function CapabilityRow({ cap, index }) {
  const [ref, inView] = useInView({ rootMargin: '-8% 0px -8% 0px' });
  return (
    <div
      ref={ref}
      className={`cap${inView ? ' cap--in' : ''}`}
      style={{ '--i': index }}
    >
      <span className="cap__icon" aria-hidden="true">{ICONS[cap.id] || '◆'}</span>
      <div className="cap__body">
        <h4 className="cap__title">{cap.title}</h4>
        <p className="cap__desc">{cap.description}</p>
        <div className="cap__tags">
          {cap.tags.map((t) => (
            <span key={t} className="cap__tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="about">
      <div className="about__inner container">
        <div className="about__grid">
          {/* Left — bio + capabilities */}
          <div className="about__main">
            <span className="section-eyebrow">How I solve</span>
            <h2 className="section-heading">문제를 해결하는 방식</h2>

            <blockquote className="about__quote">
              <p>{profile.bio}</p>
              <p className="about__quote-line">
                배포는 결과일 뿐입니다. 역량은 <strong>문제를 쪼개 AI가 풀 수 있는 구조로
                재정의하고, 스스로 개선되는 루프를 설계하는 과정</strong>에 있습니다.
              </p>
            </blockquote>

            <h3 className="about__subheading">Capabilities</h3>
            <div className="about__caps">
              {capabilities.map((cap, i) => (
                <CapabilityRow key={cap.id} cap={cap} index={i} />
              ))}
            </div>
          </div>

          {/* Right — pipeline visual */}
          <aside className="about__visual" aria-hidden="true">
            <div className="about__panel">
              <span className="about__panel-tag">how I work</span>
              <div className="about__pipeline">
                {PIPELINE.map((step, i) => (
                  <div key={step.label} className="about__node" style={{ '--i': i }}>
                    <div className="about__node-dot">{i + 1}</div>
                    <div className="about__node-text">
                      <span className="about__node-label">{step.label}</span>
                      <span className="about__node-sub">{step.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="about__panel-foot">
                <span className="about__ping" />
                loops that keep improving after launch
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default About;
