// Live, read-only market data from Polymarket's public Gamma API.
// Nothing here is invented: every figure is passed through as the feed
// reports it, and rows the feed cannot support are dropped, not filled in.

const FEED = "https://gamma-api.polymarket.com/events";
const SKIP_TAGS = new Set(["Sports", "Esports", "Games", "Crypto Prices", "Up or Down", "Hide From New"]);

type RawMarket = {
  question?: string;
  groupItemTitle?: string;
  outcomes?: string;
  outcomePrices?: string;
  oneDayPriceChange?: number | null;
  oneWeekPriceChange?: number | null;
  active?: boolean;
  closed?: boolean;
};
type RawEvent = {
  id: string;
  title: string;
  slug: string;
  endDate?: string;
  volume24hr?: number;
  tags?: { label?: string }[];
  markets?: RawMarket[];
};

export type LiveQuestion = {
  id: string;
  title: string; // the event, as the market words it
  outcome: string | null; // leading outcome when the event has several
  pct: number; // price of "Yes" for that outcome, 0–100
  dayChange: number | null; // percentage points, as reported
  weekChange: number | null;
  resolves: string | null; // ISO date
  volume24h: number;
  topic: string | null;
  url: string;
};

export type LiveResult = { ok: true; fetchedAt: string; questions: LiveQuestion[] } | { ok: false; error: string };

function yesPrice(m: RawMarket): number | null {
  try {
    const outcomes: string[] = JSON.parse(m.outcomes ?? "[]");
    const prices: string[] = JSON.parse(m.outcomePrices ?? "[]");
    const i = outcomes.indexOf("Yes");
    if (i < 0) return null;
    const p = Number(prices[i]);
    return Number.isFinite(p) ? p : null;
  } catch {
    return null;
  }
}

const pts = (v: number | null | undefined) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v * 100) : null);

export async function fetchLiveQuestions(limit = 24): Promise<LiveResult> {
  try {
    const res = await fetch(`${FEED}?limit=40&active=true&closed=false&order=volume24hr&ascending=false`, {
      cache: "no-store", // the response is far larger than the data cache allows
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return { ok: false, error: `The market feed answered with status ${res.status}.` };
    const events = (await res.json()) as RawEvent[];
    const now = Date.now();
    const questions: LiveQuestion[] = [];
    for (const e of events) {
      const tags = (e.tags ?? []).map((t) => t.label ?? "");
      if (tags.some((t) => SKIP_TAGS.has(t))) continue;
      if (e.endDate && Date.parse(e.endDate) < now) continue;
      const open = (e.markets ?? [])
        .filter((m) => m.active && !m.closed)
        .map((m) => ({ m, p: yesPrice(m) }))
        .filter((x): x is { m: RawMarket; p: number } => x.p !== null && x.p > 0.01 && x.p < 0.99);
      if (!open.length) continue;
      const lead = open.reduce((a, b) => (b.p > a.p ? b : a));
      questions.push({
        id: e.id,
        title: e.title,
        outcome: open.length > 1 ? lead.m.groupItemTitle || lead.m.question || null : null,
        pct: Math.round(lead.p * 100),
        dayChange: pts(lead.m.oneDayPriceChange),
        weekChange: pts(lead.m.oneWeekPriceChange),
        resolves: e.endDate ?? null,
        volume24h: e.volume24hr ?? 0,
        topic: tags.find((t) => ["Politics", "Economy", "Geopolitics", "Tech", "Science", "Culture", "World", "Business"].includes(t)) ?? null,
        url: `https://polymarket.com/event/${e.slug}`,
      });
      if (questions.length >= limit) break;
    }
    return { ok: true, fetchedAt: new Date().toISOString(), questions };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "The market feed could not be reached." };
  }
}
