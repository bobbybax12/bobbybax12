"use client";

import { useMemo, useRef, useState } from "react";
import type { Point } from "@/lib/series";

const RANGES = [
  { key: "1D", hours: 24, label: "Past day" },
  { key: "1W", hours: 168, label: "Past week" },
  { key: "1M", hours: 720, label: "Past month" },
] as const;

const W = 1000;
const H = 300;

const fmt = (t: number, withTime: boolean) =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit", hour12: false } : {}),
  }).format(t);

export function ProbabilityChart({ series, label }: { series: Point[]; label: string }) {
  const [range, setRange] = useState<(typeof RANGES)[number]>(RANGES[0]);
  const [hover, setHover] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const pts = useMemo(() => series.slice(-(range.hours + 1)), [series, range]);
  const x = (i: number) => (i / (pts.length - 1)) * W;
  const y = (v: number) => H - (v / 100) * H;
  const line = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.v).toFixed(1)}`).join(" ");
  const first = pts[0];
  const last = pts[pts.length - 1];
  const change = Math.round(last.v - first.v);
  const hp = hover === null ? null : pts[hover];
  const withTime = range.hours <= 168;

  function move(e: React.PointerEvent) {
    const r = ref.current!.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setHover(Math.round(k * (pts.length - 1)));
  }

  return (
    <div className="pchart">
      <div className="pchart-top">
        <p className="pchart-readout" aria-live="polite">
          {hp ? (
            <>
              <strong>{Math.round(hp.v)}%</strong> <span>{fmt(hp.t, true)} UTC</span>
            </>
          ) : (
            <>
              <strong>
                {Math.round(first.v)}% → {Math.round(last.v)}%
              </strong>{" "}
              <span>
                {change === 0 ? "unchanged" : `${change > 0 ? "up" : "down"} ${Math.abs(change)} points`} ·{" "}
                {range.label.toLowerCase()}
              </span>
            </>
          )}
        </p>
        <div className="seg" role="group" aria-label="Chart range">
          {RANGES.map((r) => (
            <button key={r.key} type="button" aria-pressed={r.key === range.key} onClick={() => { setRange(r); setHover(null); }}>
              {r.key}
            </button>
          ))}
        </div>
      </div>

      <div className="pchart-frame">
        <div className="pchart-y" aria-hidden="true">
          {[100, 75, 50, 25, 0].map((v) => (
            <span key={v}>{v}%</span>
          ))}
        </div>
        <div className="pchart-plot" ref={ref} onPointerMove={move} onPointerLeave={() => setHover(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`${label}: ${Math.round(first.v)}% to ${Math.round(last.v)}%, ${range.label.toLowerCase()}`}>
            {[0, 25, 50, 75, 100].map((v) => (
              <line key={v} x1="0" x2={W} y1={y(v)} y2={y(v)} className={v === 50 ? "grid grid-mid" : "grid"} />
            ))}
            <path d={`${line} L${W} ${H} L0 ${H} Z`} className="area" />
            <path d={line} className="line" />
          </svg>
          {hp ? (
            <span className="pchart-cross" style={{ left: `${(hover! / (pts.length - 1)) * 100}%` }}>
              <i style={{ top: `${100 - hp.v}%` }} />
            </span>
          ) : (
            <span className="pchart-end" style={{ top: `${100 - last.v}%` }} />
          )}
        </div>
      </div>
      <div className="pchart-x" aria-hidden="true">
        <span>{fmt(first.t, withTime)}</span>
        <span>{fmt(pts[Math.floor(pts.length / 2)].t, withTime)}</span>
        <span>Now</span>
      </div>
    </div>
  );
}
