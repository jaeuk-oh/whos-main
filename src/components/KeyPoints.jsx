import './KeyPoints.css';

/**
 * 라벨 + 한 줄 항목 목록. 줄글 문단 대신 쓴다.
 * tone="dark"는 어두운 섹션용.
 */
function KeyPoints({ items, tone = 'light', className = '' }) {
  return (
    <dl className={`kp kp--${tone} ${className}`.trim()}>
      {items.map(({ k, v }) => (
        <div key={k} className="kp__row">
          <dt className="kp__k">{k}</dt>
          <dd className="kp__v">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default KeyPoints;
