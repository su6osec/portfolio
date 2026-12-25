import ScrambleText from './ScrambleText.jsx';

export default function SectionHead({ code, title, meta }) {
  return (
    <div className="head reveal flex flex-wrap items-end justify-between">
      <div>
        <p className="sec-code flex items-center">■ {code}</p>
        <h2 aria-label={title}><ScrambleText>{title}</ScrambleText></h2>
      </div>
      <p className="head-meta text-right">{meta}</p>
    </div>
  );
}
