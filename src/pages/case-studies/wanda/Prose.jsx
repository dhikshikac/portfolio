export function Prose({ text }) {
  return (
    <div className="cs-prose">
      {[].concat(text).map((paragraph) => (
        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
      ))}
    </div>
  );
}
