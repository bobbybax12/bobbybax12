import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Pct } from "@/components/Pct";
import { Delta } from "@/components/Delta";
import { ScoreBar } from "@/components/ScoreBar";
import { loadFrontPage } from "@/lib/live/frontpage";
import type { Ranked } from "@/lib/live/rank";

export const metadata = { title: "Live front page" };
export const dynamic = "force-dynamic";

const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) : "No date set";
const pct = (r: Ranked) => Math.round(r.market.price * 100);
const day = (r: Ranked) => (r.market.dayChange === null ? null : Math.round(r.market.dayChange));

function Fig({ r, size = "pct-lg" }: { r: Ranked; size?: string }) {
  const d = day(r);
  return (
    <p className="dev-fig">
      <Pct value={pct(r)} className={size} />
      {d === null ? <span className="meta">No day figure reported</span> : <Delta value={d} plain period="today" />}
    </p>
  );
}

export default async function Live() {
  const live = await loadFrontPage();
  return (
    <>
      <div className="page-sky">
        <SiteHeader />
        <div className="wrap page-head">
          <p className="eyebrow">Live data · Beta</p>
          <h1>Live front page</h1>
          <p>Real open questions, ranked by importance, movement, recency and market quality rather than by how much money is changing hands.</p>
        </div>
      </div>
      <main className="wrap page-body">
        {!live.ok ? (
          <p className="empty">The live market feed is unavailable right now ({live.error}). No figures are shown rather than showing stale or invented ones.</p>
        ) : (
          <>
            <p className="live-src">
              Source: Polymarket public data, fetched {new Date(live.fetchedAt).toLocaleString("en-US", { timeZone: "UTC", dateStyle: "medium", timeStyle: "short" })} UTC. {live.page.considered.toLocaleString("en-US")}{" "}
              questions considered. A market price reflects what traders in one market expect; it is not a poll, a forecast by Tomorrow, or a guarantee. Tomorrow has not yet researched why any of these moved, so the
              verified-evidence part of every score is empty and scores are out of 75. <Link href="/methodology">How ranking works</Link>
            </p>

            {live.page.lead ? (
              <article className="live-lead">
                <div>
                  <p className="eyebrow">Top of the page · {live.page.lead.topic}</p>
                  <h2>
                    <a href={live.page.lead.market.url} rel="noopener noreferrer">
                      {live.page.lead.market.question}
                    </a>
                  </h2>
                  <Fig r={live.page.lead} size="pct-xl" />
                  <p className="live-why">
                    <strong>Why this is here.</strong> {live.page.lead.why}
                  </p>
                  <p className="meta">
                    Resolves {fmtDate(live.page.lead.market.resolves)} · ${Math.round(live.page.lead.market.volume24h).toLocaleString("en-US")} traded in the past day
                  </p>
                </div>
                <div>
                  <p className="score-total">
                    <strong>{live.page.lead.score}</strong> of 75 available
                  </p>
                  <ScoreBar r={live.page.lead} />
                </div>
              </article>
            ) : (
              <p className="empty">No question passed the quality gate just now.</p>
            )}

            <div className="split live-split">
              <section aria-labelledby="ld-h">
                <h2 className="section-h" id="ld-h">
                  Also on the front page
                </h2>
                <p className="section-sub">Next highest scores, with at most two questions per topic.</p>
                <ol className="live-list">
                  {live.page.developments.map((r) => (
                    <li key={r.market.id}>
                      <p className="eyebrow eyebrow-s">
                        {r.topic} · score {r.score}
                      </p>
                      <h3>
                        <a href={r.market.url} rel="noopener noreferrer">
                          {r.market.question}
                        </a>
                      </h3>
                      <Fig r={r} size="pct-sm" />
                      <p className="live-why">{r.why}</p>
                    </li>
                  ))}
                </ol>
              </section>
              <div className="rail">
                <section aria-labelledby="lm-h">
                  <h2 className="section-h" id="lm-h">
                    Changing expectations
                  </h2>
                  <p className="section-sub">Largest sustained moves today on markets that pass the quality gate.</p>
                  {live.page.movers.length ? (
                    <ul className="xtable">
                      {live.page.movers.map((r) => (
                        <li key={r.market.id}>
                          <a href={r.market.url} rel="noopener noreferrer">
                            {r.market.question}
                          </a>
                          <Pct value={pct(r)} className="pct-sm" />
                          <Delta value={day(r)!} plain period="today" />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="empty">No sustained move of three points or more today.</p>
                  )}
                </section>
                <section aria-labelledby="lc-h">
                  <h2 className="section-h" id="lc-h">
                    Research candidates
                  </h2>
                  <p className="section-sub">Questions that crossed a trigger. A candidate is a prompt to investigate, not a story.</p>
                  {live.page.candidates.length ? (
                    <ul className="cands">
                      {live.page.candidates.slice(0, 6).map((r) => (
                        <li key={r.market.id}>
                          <strong>{r.market.question}</strong>
                          <span>{r.candidate} · not yet researched</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="empty">Nothing has crossed a trigger right now.</p>
                  )}
                </section>
              </div>
            </div>

            {live.page.rest.length ? (
              <section aria-labelledby="lr-h" className="live-rest">
                <h2 className="section-h" id="lr-h">
                  Everything else that passed
                </h2>
                <table className="qtable">
                  <thead>
                    <tr>
                      <th scope="col">Open question</th>
                      <th scope="col" className="num">Now</th>
                      <th scope="col" className="num">Past day</th>
                      <th scope="col" className="num">Score</th>
                      <th scope="col" className="num">Resolves</th>
                    </tr>
                  </thead>
                  <tbody>
                    {live.page.rest.slice(0, 20).map((r) => (
                      <tr key={r.market.id}>
                        <td className="q">
                          <a href={r.market.url} rel="noopener noreferrer">
                            {r.market.question}
                          </a>
                          <p>{r.why}</p>
                        </td>
                        <td className="num">
                          <Pct value={pct(r)} className="pct-lg" />
                        </td>
                        <td className="num">{day(r) === null ? <span className="meta">—</span> : <Delta value={day(r)!} plain period="past day" />}</td>
                        <td className="num meta">{r.score}</td>
                        <td className="num meta">{fmtDate(r.market.resolves)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ) : null}

            <section className="live-gate" aria-labelledby="lg-h">
              <h2 className="section-h" id="lg-h">
                Kept off the page
              </h2>
              <ul>
                {Object.entries(live.page.rejected)
                  .sort((a, b) => b[1] - a[1])
                  .map(([reason, n]) => (
                    <li key={reason}>
                      <strong>{n.toLocaleString("en-US")}</strong> {reason.toLowerCase()}
                    </li>
                  ))}
              </ul>
            </section>
          </>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
