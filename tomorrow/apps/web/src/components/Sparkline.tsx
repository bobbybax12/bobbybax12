import type { Point } from "@/lib/series";

// Small, honest trend line: y-axis is always the full 0–100 range unless
// `fit` is set, so small moves are not visually exaggerated.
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
  const lo = fit ? Math.max(0, Math.min(...vs) - 8) : 0;
  const hi = fit ? Math.min(100, Math.max(...vs) + 8) : 100;
  const step = Math.max(1, Math.floor(points.length / 60));
  const pts = points.filter((_, i) => i % step === 0 || i === points.length - 1);
  const x = (i: number) => (i / (pts.length - 1)) * (width - 6) + 1;
  const y = (v: number) => height - 3 - ((v - lo) / (hi - lo)) * (height - 6);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.v).toFixed(1)}`).join(" ");
  const last = pts[pts.length - 1];
  return (
    <svg className="spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      <path d={`${d} L${x(pts.length - 1)} ${height} L1 ${height} Z`} className="spark-fill" />
      <path d={d} className="spark-line" />
      <circle cx={x(pts.length - 1)} cy={y(last.v)} r="2.6" className="spark-dot" />
    </svg>
  );
}
