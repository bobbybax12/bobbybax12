// Live, read-only market data from Polymarket's public Gamma API.
// Every figure is passed through as the feed reports it. Software does the
// arithmetic; nothing here is estimated or filled in when the feed is silent.

const FEED = "https://gamma-api.polymarket.com/events";

type RawMarket = {
  id?: string;
  question?: string;
  outcomes?: string;
  outcomePrices?: string;
  oneHourPriceChange?: number | null;
  oneDayPriceChange?: number | null;
  oneWeekPriceChange?: number | null;
  volume24hr?: number;
  volume1wk?: number;
  liquidityNum?: number;
  spread?: number;
  active?: boolean;
  closed?: boolean;
  endDate?: string;
};
type RawEvent = {
  id: string;
  title: string;
  slug: string;
  endDate?: string;
  tags?: { label?: string }[];
  markets?: RawMarket[];
};

/** One yes/no question inside an event, as the feed reports it. */
export type LiveMarket = {
  id: string;
  eventId: string;
  eventTitle: string;
  eventSlug: string;
  question: string;
  tags: string[];
  price: number; // price of "Yes", 0–1
  hourChange: number | null; // percentage points
  dayChange: number | null;
  weekChange: number | null;
  volume24h: number; // USD
  volumeWeek: number;
  liquidity: number; // USD resting in the book
  spread: number | null; // 0–1
  resolves: string | null;
  url: string;
};

export type FeedResult = { ok: true; fetchedAt: string; markets: LiveMarket[] } | { ok: false; error: string };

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

const pts = (v: number | null | undefined) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v * 1000) / 10 : null);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);

export async function fetchMarkets(): Promise<FeedResult> {
  try {
    const res = await fetch(`${FEED}?limit=60&active=true&closed=false&order=volume24hr&ascending=false`, {
      cache: "no-store", // the response is far larger than the data cache allows
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) return { ok: false, error: `The market feed answered with status ${res.status}.` };
    const events = (await res.json()) as RawEvent[];
    const markets: LiveMarket[] = [];
    for (const e of events) {
      const tags = (e.tags ?? []).map((t) => t.label ?? "").filter(Boolean);
      for (const m of e.markets ?? []) {
        if (!m.active || m.closed || !m.id || !m.question) continue;
        const price = yesPrice(m);
        if (price === null) continue;
        markets.push({
          id: m.id,
          eventId: e.id,
          eventTitle: e.title,
          eventSlug: e.slug,
          question: m.question,
          tags,
          price,
          hourChange: pts(m.oneHourPriceChange),
          dayChange: pts(m.oneDayPriceChange),
          weekChange: pts(m.oneWeekPriceChange),
          volume24h: num(m.volume24hr),
          volumeWeek: num(m.volume1wk),
          liquidity: num(m.liquidityNum),
          spread: typeof m.spread === "number" ? m.spread : null,
          resolves: m.endDate ?? e.endDate ?? null,
          url: `https://polymarket.com/event/${e.slug}`,
        });
      }
    }
    return { ok: true, fetchedAt: new Date().toISOString(), markets };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "The market feed could not be reached." };
  }
}
