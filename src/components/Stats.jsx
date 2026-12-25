import { STATS } from '../data/content.js';

export default function Stats() {
  return (
    <dl className="stats reveal in grid">
      {STATS.map(([code, value, label]) => (
        <div key={code} className="relative">
          <span className="stat-code block">{code}</span>
          <dt>{value}</dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  );
}
