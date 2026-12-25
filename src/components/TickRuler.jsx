// Tick ruler, right edge: 28 ticks, long every 7th, F/26 label mid-way.
export default function TickRuler() {
  const ticks = [];
  for (let i = 0; i < 28; i++) {
    ticks.push(<i key={i} className={i % 7 === 0 ? 'long' : undefined} />);
    if (i === 13) ticks.push(<b key="label">F/26</b>);
  }
  return (
    <div className="ruler flex flex-col items-end" id="ruler" aria-hidden="true">
      {ticks}
    </div>
  );
}
