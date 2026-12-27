// Numerical movement. Colour is never the only signal: an arrow and words
// always accompany it, and colour says nothing about whether news is "good".
export function Delta({ value, period, plain = false }: { value: number; period?: string; plain?: boolean }) {
  const dir = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const word = value > 0 ? "Up" : value < 0 ? "Down" : "Unchanged";
  const n = Math.abs(value);
  return (
    <span className={`delta delta-${dir}`}>
      <span aria-hidden="true" className="delta-arrow">
        {dir === "up" ? "↑" : dir === "down" ? "↓" : "–"}
      </span>
      {plain ? (
        <span>
          {dir === "flat" ? "Unchanged" : `${n} ${n === 1 ? "pt" : "pts"}`}
          <span className="sr-only"> {word.toLowerCase()}</span>
        </span>
      ) : (
        <span>{dir === "flat" ? "Unchanged" : `${word} ${n} ${n === 1 ? "point" : "points"}`}</span>
      )}
      {period ? <span className="delta-period"> {period}</span> : null}
    </span>
  );
}
