// Numerical movement. Colour is never the only signal: an arrow, a sign and
// a unit always accompany it, and colour says nothing about whether the news
// itself is good or bad.
export function Delta({ value, period, plain = false }: { value: number; period?: string; plain?: boolean }) {
  const dir = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const n = Math.abs(value);
  const word = value > 0 ? "Up" : value < 0 ? "Down" : "Unchanged";
  if (plain) {
    return (
      <span className={`pill pill-${dir}`}>
        <span aria-hidden="true">{dir === "up" ? "↑" : dir === "down" ? "↓" : "–"}</span>
        <span className="sr-only">{word} </span>
        {dir === "flat" ? "0 pts" : `${value > 0 ? "+" : "−"}${n} ${n === 1 ? "pt" : "pts"}`}
        {period ? <span className="sr-only"> {period}</span> : null}
      </span>
    );
  }
  return (
    <span className={`delta delta-${dir}`}>
      <span aria-hidden="true" className="delta-arrow">
        {dir === "up" ? "↑" : dir === "down" ? "↓" : "–"}
      </span>
      <span>{dir === "flat" ? "Unchanged" : `${word} ${n} ${n === 1 ? "point" : "points"}`}</span>
      {period ? <span className="delta-period"> {period}</span> : null}
    </span>
  );
}
