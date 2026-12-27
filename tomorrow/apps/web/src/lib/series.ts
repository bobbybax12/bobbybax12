// Deterministic synthetic probability series. Used only for demo content.
// A series is hourly points over the trailing 30 days, shaped by anchors.

export type Point = { t: number; v: number }; // t = ms epoch, v = 0..100
export type Anchor = [hoursAgo: number, value: number];

export const NOW = Date.UTC(2026, 11, 27, 13, 0, 0); // fixed "now" for the demo edition
const HOUR = 3600_000;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildSeries(seed: number, anchors: Anchor[], jitter = 1.1): Point[] {
  const sorted = [...anchors].sort((a, b) => b[0] - a[0]); // oldest first
  const rand = rng(seed);
  const pts: Point[] = [];
  let drift = 0;
  for (let h = 720; h >= 0; h--) {
    let i = 0;
    while (i < sorted.length - 2 && sorted[i + 1][0] >= h) i++;
    const [h0, v0] = sorted[i];
    const [h1, v1] = sorted[Math.min(i + 1, sorted.length - 1)];
    const span = Math.max(h0 - h1, 1);
    const k = Math.min(1, Math.max(0, (h0 - h) / span));
    const base = v0 + (v1 - v0) * k;
    // noise that vanishes at anchors so stated figures stay exact
    drift = drift * 0.86 + (rand() - 0.5) * jitter;
    const envelope = Math.sin(Math.PI * k);
    const v = Math.min(99, Math.max(1, base + drift * 2.2 * envelope));
    pts.push({ t: NOW - h * HOUR, v: Math.round(v * 10) / 10 });
  }
  return pts;
}

export function lastHours(series: Point[], hours: number): Point[] {
  return series.slice(-(hours + 1));
}

export function changeOver(series: Point[], hours: number): number {
  const s = lastHours(series, hours);
  return Math.round(s[s.length - 1].v - s[0].v);
}

export function current(series: Point[]): number {
  return Math.round(series[series.length - 1].v);
}
