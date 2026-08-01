import { hero } from '../data/company';
import { getIcon } from './icons';
import { useInView } from '../hooks/useInView';
import './WorkflowDiagram.css';

/**
 * Hero's right-hand visual: a work item moving through the pipeline
 * unattended. Plays once when scrolled into view, then rests.
 * Under prefers-reduced-motion the global rule collapses the
 * animation duration, so it renders in its finished state.
 */
function WorkflowDiagram() {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <div
      ref={ref}
      className={`wf${inView ? ' wf--in' : ''}`}
      role="img"
      aria-label={`업무 흐름: ${hero.workflow.map((n) => n.label).join(' 다음 ')}까지 자동으로 이어집니다`}
    >
      {/* Wrapper keeps the rail anchored to the nodes, not the card */}
      <div className="wf__flow" aria-hidden="true">
        <div className="wf__rail">
          <span className="wf__rail-fill" />
        </div>

        <ol className="wf__list">
          {hero.workflow.map((node, i) => {
            const Icon = getIcon(node.icon);
            const isLast = i === hero.workflow.length - 1;
            return (
              <li
                key={node.id}
                className={`wf__node${isLast ? ' wf__node--done' : ''}`}
                style={{ '--i': i }}
              >
                <span className="wf__dot">
                  <Icon size={17} strokeWidth={1.75} />
                </span>
                <span className="wf__label">{node.label}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="wf__caption" aria-hidden="true">
        한 번 설계하면, 사람이 붙지 않아도 이 흐름이 계속 돌아갑니다.
      </p>
    </div>
  );
}

export default WorkflowDiagram;
