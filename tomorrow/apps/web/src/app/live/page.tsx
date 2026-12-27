import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Pct } from "@/components/Pct";
import { Delta } from "@/components/Delta";
import { fetchLiveQuestions } from "@/lib/live/polymarket";

export const metadata = { title: "Live expectations" };
export const dynamic = "force-dynamic";

const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) : "—";

export default async function Live() {
  const live = await fetchLiveQuestions();
  const movers = live.ok
    ? [...live.questions].filter((q) => q.dayChange !== null && q.dayChange !== 0).sort((a, b) => Math.abs(b.dayChange!) - Math.abs(a.dayChange!)).slice(0, 4)
    : [];
  return (
    <>
      <div className="page-sky">
        <SiteHeader />
        <div className="wrap page-head">
          <p className="eyebrow">Live data · Beta</p>
          <h1>Live expectations</h1>
          <p>Real, current market-implied likelihoods for the most actively traded open questions. Unlike the rest of this demo, nothing on this page is fictional.</p>
        </div>
      </div>
      <main className="wrap page-body">
        {!live.ok ? (
          <p className="empty">The live market feed is unavailable right now ({live.error}) No figures are shown rather than showing stale or invented ones.</p>
        ) : (
          <>
            <p className="live-src">
              Source: Polymarket public data · fetched {new Date(live.fetchedAt).toLocaleString("en-US", { timeZone: "UTC", dateStyle: "medium", timeStyle: "short" })} UTC · fetched on each visit. A
              market price reflects what traders in one market expect. It is not a poll, a forecast by Tomorrow, or a guarantee. Tomorrow has not yet verified the reasons behind any move shown here.
            </p>
            {movers.length ? (
              <section aria-labelledby="lm-h" className="live-movers">
                <h2 className="section-h" id="lm-h">
                  Biggest moves today
                </h2>
                <ul>
                  {movers.map((q) => (
                    <li key={q.id}>
                      <p className="dev-fig">
                        <Pct value={q.pct} className="pct-lg" />
                        <Delta value={q.dayChange!} plain period="today" />
                      </p>
                      <h3>
                        <a href={q.url} rel="noopener noreferrer">
                          {q.title}
                        </a>
                      </h3>
                      {q.outcome ? <p className="meta">Leading outcome: {q.outcome}</p> : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <table className="qtable">
              <caption className="sr-only">Open questions by 24-hour trading activity</caption>
              <thead>
                <tr>
                  <th scope="col">Open question</th>
                  <th scope="col" className="num">Now</th>
                  <th scope="col" className="num">Past day</th>
                  <th scope="col" className="num">Past week</th>
                  <th scope="col" className="num">Resolves</th>
                </tr>
              </thead>
              <tbody>
                {live.questions.map((q) => (
                  <tr key={q.id}>
                    <td className="q">
                      <a href={q.url} rel="noopener noreferrer">
                        {q.title}
                      </a>
                      <p>
                        {q.outcome ? `Leading outcome: ${q.outcome}` : "Likelihood of “Yes”"}
                        {q.topic ? ` · ${q.topic}` : ""}
                      </p>
                    </td>
                    <td className="num">
                      <Pct value={q.pct} className="pct-lg" />
                    </td>
                    <td className="num">{q.dayChange === null ? <span className="meta">—</span> : <Delta value={q.dayChange} plain period="past day" />}</td>
                    <td className="num">{q.weekChange === null ? <span className="meta">—</span> : <Delta value={q.weekChange} plain period="past week" />}</td>
                    <td className="num meta">{fmtDate(q.resolves)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
