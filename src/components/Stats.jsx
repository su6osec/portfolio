import { STATS } from '../data/content.js';

export default function Stats() {
  return (
    <dl className="stats reveal in grid">
      {STATS.map(([value, label]) => (
        <div key={label} className="relative">
          <dt>{value}</dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  );
}
