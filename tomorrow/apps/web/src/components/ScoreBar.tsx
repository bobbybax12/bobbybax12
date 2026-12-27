import { WEIGHTS, type Ranked } from "@/lib/live/rank";

const LABELS: [keyof Ranked["parts"], string][] = [
  ["importance", "Importance"],
  ["evidence", "Verified evidence"],
  ["movement", "Movement"],
  ["recency", "Recency"],
  ["quality", "Market quality"],
];

/** The score breakdown for one question: each component's contribution in points. */
export function ScoreBar({ r }: { r: Ranked }) {
  return (
    <dl className="score" aria-label={`Ranking score ${r.score} out of 100`}>
      {LABELS.map(([k, label]) => {
        const pts = (r.parts[k] * WEIGHTS[k]) / 100;
        return (
          <div key={k} className={k === "evidence" ? "is-pending" : ""}>
            <dt>{label}</dt>
            <dd>
              <span className="score-track" aria-hidden="true">
                <span style={{ width: `${r.parts[k]}%` }} />
              </span>
              {k === "evidence" ? "not yet researched" : `${pts.toFixed(1)} of ${WEIGHTS[k]}`}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
