import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Plate } from "@/components/Plate";
import { Sparkline } from "@/components/Sparkline";
import { Delta } from "@/components/Delta";
import { Pct } from "@/components/Pct";
import { FollowButton } from "@/components/FollowButton";
import { FollowingDigest } from "@/components/FollowingDigest";
import { bySlug, edition, lead, monitors, stories, upcoming, week } from "@/data/mock";
import { lastHours } from "@/lib/series";
import { headlineMove } from "@/lib/move";

export default function Today() {
  const rest = stories.slice(1);
  const [a, b, ...list] = rest;
  const movers = ["orchard-fold-filing", "aster-3-fueling-test", "lumen-pacifica-review"].map((s) => bySlug(s)!);
  const lm = lead.market!;
  const leadMove = headlineMove(lm);

  return (
    <>
      <div className="sky-stage">
        <div className="sky" aria-hidden="true" />
        <SiteHeader onSky />
        <section className="wrap hero" aria-labelledby="hero-h">
          <div className="hero-main">
            <p className="hero-date">{edition.dateLong}</p>
            <p className="hero-greeting">{edition.greeting}.</p>
            <h1 id="hero-h">{edition.summary}</h1>
            <div className="hero-actions">
              <a href="#briefing" className="btn">
                Read the briefing
              </a>
              <span className="hero-mins">{edition.readMins} minutes, start to finish</span>
            </div>
          </div>

          <ol className="briefing" id="briefing" aria-label="This morning’s briefing">
            <li className="briefing-head">
              <span>The briefing</span>
              <span>Morning edition</span>
            </li>
            {edition.items.map((it, i) => {
              const m = bySlug(it.slug)?.market;
              const mv = m ? headlineMove(m) : null;
              return (
                <li key={it.slug}>
                  <Link href={`/story/${it.slug}`}>
                    <span className="briefing-n">{i + 1}</span>
                    <span className="briefing-t">{it.text}</span>
                    {m && mv ? (
                      <span className="briefing-m">
                        <Pct value={m.now} />
                        <Delta value={mv.change} plain />
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      <main className="wrap">
        {/* Lead story */}
        <article className="lead">
          <Link href={`/story/${lead.slug}`} className="lead-plate" tabIndex={-1} aria-hidden="true">
            <Plate kind={lead.plate} />
          </Link>
          <div className="lead-text">
            <p className="kicker">
              {lead.category} <span>· {lead.ago}</span>
            </p>
            <h2>
              <Link href={`/story/${lead.slug}`}>{lead.headline}</Link>
            </h2>
            <p className="lead-dek">{lead.dek}</p>

            <div className="lead-market">
              <div className="lead-market-fig">
                <Pct value={lm.now} className="pct-xl" />
                <div>
                  <p className="m-label">{lm.label}</p>
                  <p className="m-change">
                    <Delta value={leadMove.change} period={leadMove.period} /> <span className="m-from">from {leadMove.from}%</span>
                  </p>
                </div>
              </div>
              <Sparkline points={lastHours(lm.series, 24)} width={420} height={72} label={`${lm.label}, past day`} />
              <p className="m-foot">
                {lm.provider} · {lm.resolves} · Past 24 hours
              </p>
            </div>
            <FollowButton slug={lead.slug} />
          </div>
        </article>

        <div className="split">
          {/* Latest developments */}
          <section aria-labelledby="latest-h" className="latest">
            <h2 className="section-h" id="latest-h">
              Latest developments
            </h2>
            <div className="duo">
              {[a, b].map((s) => (
                <article key={s.slug} className="duo-item">
                  <Link href={`/story/${s.slug}`} tabIndex={-1} aria-hidden="true">
                    <Plate kind={s.plate} />
                  </Link>
                  <p className="kicker">
                    {s.category} <span>· {s.ago}</span>
                  </p>
                  <h3>
                    <Link href={`/story/${s.slug}`}>{s.headline}</Link>
                  </h3>
                  <p className="row-dek">{s.dek}</p>
                </article>
              ))}
            </div>
            <ul className="rows">
              {list.map((s, i) => (
                <li key={s.slug} className={`row ${i % 3 === 0 ? "row-thumb" : ""}`}>
                  <div className="row-main">
                    <p className="kicker">
                      {s.category} <span>· {s.ago}</span>
                    </p>
                    <h3>
                      <Link href={`/story/${s.slug}`}>{s.headline}</Link>
                    </h3>
                    <p className="row-dek">{s.dek}</p>
                  </div>
                  {i % 3 === 0 ? (
                    <Link href={`/story/${s.slug}`} className="row-plate" tabIndex={-1} aria-hidden="true">
                      <Plate kind={s.plate} />
                    </Link>
                  ) : s.market ? (
                    <div className="row-market">
                      <Pct value={s.market.now} className="pct-md" />
                      <Delta value={headlineMove(s.market).change} plain period={headlineMove(s.market).period} />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          {/* Changing expectations */}
          <aside aria-labelledby="exp-h" className="expect">
            <h2 className="section-h" id="exp-h">
              Changing expectations
            </h2>
            <p className="section-sub">Where market-implied likelihoods moved most, and what is known about why.</p>
            <ul>
              {movers.map((s) => {
                const m = s.market!;
                const mv = headlineMove(m);
                return (
                  <li key={s.slug} className="mover">
                    <Link href={`/story/${s.slug}`} className="mover-q">
                      {m.question}
                    </Link>
                    <div className="mover-fig">
                      <p className="mover-nums">
                        <span className="mover-from">{mv.from}%</span>
                        <span className="mover-arrow" aria-hidden="true" />
                        <span className="sr-only">to</span>
                        <Pct value={m.now} className="pct-lg" />
                      </p>
                      <Sparkline points={lastHours(m.series, mv.hours)} width={132} height={44} fit label={`${m.label}, ${mv.period}`} />
                    </div>
                    <p className="mover-delta">
                      <Delta value={mv.change} period={mv.period} />
                    </p>
                    <p className="mover-note">{s.marketNote}</p>
                  </li>
                );
              })}
            </ul>
            <Link href="/outlook" className="more">
              All open questions
            </Link>
          </aside>
        </div>

        {/* Coming up */}
        <section aria-labelledby="up-h" className="coming">
          <div className="section-row">
            <h2 className="section-h" id="up-h">
              Coming up
            </h2>
            <Link href="/outlook#calendar" className="more">
              Full calendar
            </Link>
          </div>
          <ol className="week">
            {week.map((d) => {
              const evs = upcoming.filter((e) => e.date === d.date);
              return (
                <li key={d.date} className={`${d.today ? "is-today" : ""} ${evs.length ? "" : "is-empty"}`}>
                  <p className="week-day">
                    <span>{d.day}</span> {d.date}
                    {d.today ? <em>Today</em> : null}
                  </p>
                  {evs.map((e) => (
                    <Link key={e.title} href={e.slug ? `/story/${e.slug}` : "/outlook"} className="week-ev">
                      <span className="week-time">{e.time} UTC</span>
                      <span className="week-title">{e.title}</span>
                      <span className="week-cat">{e.category}</span>
                    </Link>
                  ))}
                </li>
              );
            })}
          </ol>
        </section>

        {/* Following + monitors */}
        <div className="personal">
          <section aria-labelledby="fol-h">
            <div className="section-row">
              <h2 className="section-h" id="fol-h">
                Stories you follow
              </h2>
              <Link href="/following" className="more">
                Manage
              </Link>
            </div>
            <FollowingDigest />
          </section>
          <section aria-labelledby="mon-h" className="monitors">
            <div className="section-row">
              <h2 className="section-h" id="mon-h">
                Your monitors
              </h2>
              <span className="plus-tag">Tomorrow Plus</span>
            </div>
            <ul>
              {monitors.map((m) => (
                <li key={m.objective}>
                  <p className="monitor-obj">“{m.objective}”</p>
                  <p className="monitor-status">{m.status}</p>
                  <p className="monitor-latest">
                    {m.latest} {m.slug ? <Link href={`/story/${m.slug}`}>Read</Link> : null}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="caught-up" aria-label="End of today’s edition">
          <span className="horizon" aria-hidden="true" />
          <p className="caught-h">You’re caught up.</p>
          <p className="caught-s">The evening edition arrives at 18:00. Until then, the day is yours.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
