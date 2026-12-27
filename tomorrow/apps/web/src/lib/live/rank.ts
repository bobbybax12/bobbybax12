// Front-page ranking for live market questions.
//
// Weights follow the product plan's starting model. They are a first
// hypothesis and need testing and editorial review:
//   public importance 30 · verified evidence 25 · market movement 20 ·
//   recency 15 · market quality 10
//
// The verified-evidence component is always 0 for now, because the research
// step that would establish it does not exist yet. Scores are therefore out
// of 75, and are shown that way rather than rescaled to look complete.
import { EXCLUDED_PATTERNS, EXCLUDED_TAGS, IMPORTANCE_OVERRIDES, TOPIC_IMPORTANCE, TOPIC_RULES, type Topic } from "@/data/importance";
import type { LiveMarket } from "./polymarket";
import { typicalDailyMove, type Snap } from "./history";

export const WEIGHTS = { importance: 30, evidence: 25, movement: 20, recency: 15, quality: 10 } as const;

/** Quality gate: a question that fails any of these never reaches the page. */
export const GATE = {
  minLiquidity: 10_000, // USD resting in the order book
  maxSpread: 0.05, // 5 points between best bid and ask
  minVolume24h: 5_000, // USD traded in the past day
  minPrice: 0.03, // near-certain questions carry no information
  maxPrice: 0.97,
} as const;

/** Research triggers from the product plan (initial heuristics, not validated). */
export const TRIGGER = { hourPts: 8, dayPts: 12, volumeMultiple: 3 } as const;

export type Ranked = {
  market: LiveMarket;
  topic: Topic;
  parts: { importance: number; evidence: number; movement: number; recency: number; quality: number }; // each 0–100
  score: number; // weighted, out of 100 (max 75 today)
  importanceSource: "editor" | "topic default";
  importanceReason: string;
  typicalMove: number; // percentage points per day
  typicalSource: "own history" | "feed estimate";
  volumeMultiple: number | null; // today's volume against the daily average of the past week
  sustained: boolean;
  candidate: string | null; // why this is a research candidate, if it is
  why: string; // plain-language reason it is on the page
};

export type Rejected = { market: LiveMarket; reason: string };

const clamp = (v: number, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, v));

export function topicOf(tags: string[]): Topic {
  for (const [topic, labels] of TOPIC_RULES) if (tags.some((t) => labels.includes(t))) return topic;
  return "Other";
}

export function gate(m: LiveMarket, now: number): string | null {
  if (m.tags.some((t) => EXCLUDED_TAGS.includes(t))) return "Excluded category";
  if (EXCLUDED_PATTERNS.some((re) => re.test(m.question) || re.test(m.eventTitle))) return "Activity without public importance";
  if (m.resolves && Date.parse(m.resolves) <= now) return "Past its resolution date";
  if (m.price < GATE.minPrice || m.price > GATE.maxPrice) return "Outcome is all but settled";
  if (m.liquidity < GATE.minLiquidity) return "Too little liquidity";
  if (m.spread === null || m.spread > GATE.maxSpread) return "Bid–ask spread too wide";
  if (m.volume24h < GATE.minVolume24h) return "Too little trading in the past day";
  return null;
}

function score(m: LiveMarket, snaps: Snap[], now: number): Ranked {
  const topic = topicOf(m.tags);
  const override = IMPORTANCE_OVERRIDES[m.eventSlug];
  const importance = override ? override.importance : TOPIC_IMPORTANCE[topic];

  // Movement, judged against what is normal for this market.
  const own = typicalDailyMove(snaps, m.id);
  const typical = Math.max(1, own ?? (m.weekChange !== null ? Math.abs(m.weekChange) / Math.sqrt(7) : 2));
  const day = Math.abs(m.dayChange ?? 0);
  const hour = m.hourChange ?? 0;
  // A move that the last hour has mostly undone is not a sustained change.
  const sustained = !(m.dayChange !== null && m.dayChange !== 0 && Math.sign(hour) === -Math.sign(m.dayChange) && Math.abs(hour) > day / 2);
  const dailyAvg = m.volumeWeek > 0 ? m.volumeWeek / 7 : 0;
  const volumeMultiple = dailyAvg > 0 ? m.volume24h / dailyAvg : null;
  // Half the movement score is absolute size (12 points = full marks, the plan's
  // 24-hour trigger); half is size relative to the market's typical day.
  let movement = 50 * clamp(day / TRIGGER.dayPts, 0, 1) + 50 * clamp(day / typical / 4, 0, 1);
  if (!sustained) movement *= 0.5;
  if (volumeMultiple !== null && volumeMultiple >= 2 && day >= 2) movement = clamp(movement * 1.15);

  // Recency: how fresh the change is, plus a nudge when a deadline is close.
  let recency = Math.abs(hour) >= 2 ? 100 : day >= 2 ? 70 : Math.abs(m.weekChange ?? 0) >= 3 ? 40 : 15;
  const daysLeft = m.resolves ? (Date.parse(m.resolves) - now) / 86_400_000 : Infinity;
  if (daysLeft <= 7) recency = clamp(recency + 15);

  // Market quality: depth and tightness, each on a log or linear scale.
  const depth = clamp(((Math.log10(Math.max(m.liquidity, 1)) - 4) / 2) * 100); // $10k → 0, $1M → 100
  const tight = clamp((1 - (m.spread ?? GATE.maxSpread) / GATE.maxSpread) * 100);
  const quality = 0.6 * depth + 0.4 * tight;

  const parts = { importance, evidence: 0, movement: Math.round(movement), recency, quality: Math.round(quality) };
  const total =
    (parts.importance * WEIGHTS.importance + parts.evidence * WEIGHTS.evidence + parts.movement * WEIGHTS.movement + parts.recency * WEIGHTS.recency + parts.quality * WEIGHTS.quality) / 100;

  let candidate: string | null = null;
  if (sustained && Math.abs(hour) >= TRIGGER.hourPts) candidate = `Moved ${Math.abs(hour)} points in the past hour`;
  else if (sustained && day >= TRIGGER.dayPts) candidate = `Moved ${day} points in the past day`;
  else if (volumeMultiple !== null && volumeMultiple >= TRIGGER.volumeMultiple) candidate = `Trading ${volumeMultiple.toFixed(1)}× its daily average`;

  const bits: string[] = [];
  if (day >= 2) bits.push(`${m.dayChange! > 0 ? "up" : "down"} ${day} points today${day / typical >= 2 ? `, about ${Math.round(day / typical)}× its usual daily move` : ""}`);
  else bits.push("little movement today");
  if (!sustained) bits.push("partly reversed in the past hour");
  if (volumeMultiple !== null && volumeMultiple >= 2) bits.push(`trading at ${volumeMultiple.toFixed(1)}× its daily average`);
  if (daysLeft <= 7) bits.push(`resolves within ${Math.max(1, Math.ceil(daysLeft))} day${Math.ceil(daysLeft) > 1 ? "s" : ""}`);
  const why = `${topic}, ${override ? "importance set by an editor" : "provisional importance from its topic"}; ${bits.join("; ")}.`;

  return {
    market: m,
    topic,
    parts,
    score: Math.round(total * 10) / 10,
    importanceSource: override ? "editor" : "topic default",
    importanceReason: override?.reason ?? `Topic default for ${topic}`,
    typicalMove: Math.round(typical * 10) / 10,
    typicalSource: own !== null ? "own history" : "feed estimate",
    volumeMultiple: volumeMultiple === null ? null : Math.round(volumeMultiple * 10) / 10,
    sustained,
    candidate,
    why,
  };
}

export type FrontPage = {
  lead: Ranked | null;
  developments: Ranked[]; // next highest, topic-capped
  movers: Ranked[]; // biggest sustained moves on quality markets
  candidates: Ranked[]; // crossed a research trigger
  rest: Ranked[];
  rejected: Record<string, number>; // gate reason → count
  considered: number;
};

/**
 * Builds the front page: gate, score, keep one question per event (the one
 * that moved most), then apply a topic cap so no subject crowds out the rest.
 */
export function buildFrontPage(markets: LiveMarket[], snaps: Snap[], now = Date.now()): FrontPage {
  const rejected: Record<string, number> = {};
  const passed: Ranked[] = [];
  for (const m of markets) {
    const reason = gate(m, now);
    if (reason) rejected[reason] = (rejected[reason] ?? 0) + 1;
    else passed.push(score(m, snaps, now));
  }
  // One question per event: the highest-scoring; ties go to the more traded.
  const byEvent = new Map<string, Ranked>();
  for (const r of passed) {
    const cur = byEvent.get(r.market.eventId);
    if (!cur || r.score > cur.score || (r.score === cur.score && r.market.volume24h > cur.market.volume24h)) byEvent.set(r.market.eventId, r);
  }
  const ranked = [...byEvent.values()].sort((a, b) => b.score - a.score || b.market.volume24h - a.market.volume24h);

  const TOP = 7; // lead + six developments
  const CAP = 2; // per topic within the top group
  const top: Ranked[] = [];
  const held: Ranked[] = [];
  const count: Partial<Record<Topic, number>> = {};
  for (const r of ranked) {
    if (top.length < TOP && (count[r.topic] ?? 0) < CAP) {
      top.push(r);
      count[r.topic] = (count[r.topic] ?? 0) + 1;
    } else held.push(r);
  }
  const movers = ranked
    .filter((r) => r.sustained && Math.abs(r.market.dayChange ?? 0) >= 3)
    .sort((a, b) => Math.abs(b.market.dayChange!) - Math.abs(a.market.dayChange!))
    .slice(0, 5);
  return {
    lead: top[0] ?? null,
    developments: top.slice(1),
    movers,
    candidates: ranked.filter((r) => r.candidate),
    rest: held,
    rejected,
    considered: markets.length,
  };
}
