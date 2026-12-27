import { fetchMarkets } from "./polymarket";
import { recordAndLoad } from "./history";
import { buildFrontPage, type FrontPage } from "./rank";

export type LiveFrontPage = { ok: true; fetchedAt: string; historyDays: number; page: FrontPage } | { ok: false; error: string };

export async function loadFrontPage(): Promise<LiveFrontPage> {
  const feed = await fetchMarkets();
  if (!feed.ok) return feed;
  const snaps = await recordAndLoad(feed.markets);
  const historyDays = snaps.length > 1 ? (snaps[snaps.length - 1].t - snaps[0].t) / 86_400_000 : 0;
  return { ok: true, fetchedAt: feed.fetchedAt, historyDays, page: buildFrontPage(feed.markets, snaps) };
}
