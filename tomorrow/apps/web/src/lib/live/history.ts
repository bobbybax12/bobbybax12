// A small local price history so a move can be judged against a market's own
// normal behaviour. Stored as JSON lines under .data/ (not committed). On
// hosts without a writable disk it silently does nothing and the ranking
// falls back to the feed's own weekly figure.
import { promises as fs } from "node:fs";
import path from "node:path";
import type { LiveMarket } from "./polymarket";

const DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DIR, "snapshots.jsonl");
const MIN_GAP_MS = 10 * 60 * 1000;
const KEEP_MS = 21 * 24 * 60 * 60 * 1000;

type Snap = { t: number; p: Record<string, number> };

async function read(): Promise<Snap[]> {
  try {
    const text = await fs.readFile(FILE, "utf8");
    return text
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Snap);
  } catch {
    return [];
  }
}

/** Records the current prices (at most once every ten minutes) and returns the history. */
export async function recordAndLoad(markets: LiveMarket[], now = Date.now()): Promise<Snap[]> {
  const snaps = (await read()).filter((s) => now - s.t < KEEP_MS);
  const last = snaps[snaps.length - 1];
  if (!last || now - last.t >= MIN_GAP_MS) {
    const p: Record<string, number> = {};
    for (const m of markets) p[m.id] = Math.round(m.price * 1000) / 1000;
    snaps.push({ t: now, p });
    try {
      await fs.mkdir(DIR, { recursive: true });
      await fs.writeFile(FILE, snaps.map((s) => JSON.stringify(s)).join("\n") + "\n");
    } catch {
      /* read-only host: keep going without history */
    }
  }
  return snaps;
}

/**
 * Typical absolute day-to-day move for one market, in percentage points,
 * from our own snapshots. Null until there are at least four days of them.
 */
export function typicalDailyMove(snaps: Snap[], id: string): number | null {
  const DAY = 24 * 60 * 60 * 1000;
  const daily: number[] = [];
  let anchor: Snap | null = null;
  for (const s of snaps) {
    if (!(id in s.p)) continue;
    if (!anchor) {
      anchor = s;
      continue;
    }
    if (s.t - anchor.t >= DAY * 0.9) {
      daily.push(Math.abs(s.p[id] - anchor.p[id]) * 100);
      anchor = s;
    }
  }
  if (daily.length < 4) return null;
  daily.sort((a, b) => a - b);
  return daily[Math.floor(daily.length / 2)];
}

export type { Snap };
