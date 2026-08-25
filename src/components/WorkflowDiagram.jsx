import { hero } from '../data/site';
import { getIcon } from './icons';
import { useInView } from '../hooks/useInView';
import './WorkflowDiagram.css';

/**
 * Hero's right-hand visual: an input moving through the pipeline, with
 * code re-judging what the model produced. Plays once when scrolled
 * into view, then rests.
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
      aria-label={`판단 흐름: ${hero.workflow.map((n) => n.label).join(' 다음 ')}. ${hero.workflowCaption}`}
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
        {hero.workflowCaption}
      </p>
    </div>
  );
}

export default WorkflowDiagram;
