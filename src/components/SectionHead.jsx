export default function SectionHead({ title, meta }) {
  return (
    <div className="head reveal flex flex-wrap items-end justify-between">
      <h2>{title}</h2>
      {meta && <p className="head-meta text-right">{meta}</p>}
    </div>
  );
}
