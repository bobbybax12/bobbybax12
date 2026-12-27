import type { Point } from "@/lib/series";

// Trend line in the brand blue with a soft fill and a dot at "now".
// Full 0–100 scale unless `fit` is set, so small moves are not exaggerated.
export function Sparkline({
  points,
  width = 120,
  height = 36,
  fit = false,
  label,
}: {
  points: Point[];
  width?: number;
  height?: number;
  fit?: boolean;
  label: string;
}) {
  const vs = points.map((p) => p.v);
  const lo = fit ? Math.max(0, Math.min(...vs) - 10) : 0;
  const hi = fit ? Math.min(100, Math.max(...vs) + 10) : 100;
  const step = Math.max(1, Math.floor(points.length / 60));
  const pts = points.filter((_, i) => i % step === 0 || i === points.length - 1);
  const w = width - 5;
  const x = (i: number) => (i / (pts.length - 1)) * w + 1;
  const y = (v: number) => height - 4 - ((v - lo) / (hi - lo)) * (height - 9);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.v).toFixed(1)}`).join(" ");
  const ex = x(pts.length - 1);
  const ey = y(pts[pts.length - 1].v);
  const id = `sf-${Math.round(vs[0] * 10)}-${Math.round(vs[vs.length - 1] * 10)}-${width}`;
  return (
    <svg className="spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2466C2" stopOpacity=".2" />
          <stop offset="1" stopColor="#2466C2" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L${ex} ${height} L1 ${height} Z`} fill={`url(#${id})`} />
      <path d={d} className="spark-line" />
      <circle cx={ex} cy={ey} r="3" className="spark-dot" />
    </svg>
  );
}
