import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Plate } from "@/components/Plate";
import { Pct } from "@/components/Pct";
import { Delta } from "@/components/Delta";
import { FollowButton } from "@/components/FollowButton";
import { ShareButton } from "@/components/ShareButton";
import { ProbabilityChart } from "@/components/ProbabilityChart";
import { bySlug, stories } from "@/data/mock";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = bySlug((await params).slug);
  return s ? { title: s.headline, description: s.dek } : {};
}

export default async function StoryPage({ params }: Props) {
  const s = bySlug((await params).slug);
  if (!s) notFound();
  const m = s.market;
  const related = stories.filter((o) => o.slug !== s.slug && o.category === s.category).concat(stories.filter((o) => o.slug !== s.slug && o.category !== s.category)).slice(0, 3);
  const mid = Math.min(3, s.body.length - 1);

  return (
    <>
      <SiteHeader />
      <main className="article">
        <header className="wrap art-head">
          <p className="kicker">
            <Link href="/explore">{s.category}</Link> <span>· {s.updated}</span>
          </p>
          <h1>{s.headline}</h1>
          <p className="art-dek">{s.dek}</p>
          <div className="art-meta">
            <p>
              <strong>Tomorrow newsroom</strong>
              <span>
                Drafted with AI assistance, reviewed by an editor · {s.published} · {s.readMins} min read
              </span>
            </p>
            <div className="art-actions">
              <FollowButton slug={s.slug} />
              <ShareButton />
            </div>
          </div>
        </header>

        <div className="wrap">
          <Plate kind={s.plate} caption={s.plateCaption} className="art-plate" />
        </div>

        <div className="wrap art-grid">
          <div className="art-col">
            <section className="glance" aria-labelledby="glance-h">
              <h2 id="glance-h">At a glance</h2>
              <ul>
                {s.glance.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </section>

            <div className="prose">
              {s.body.slice(0, mid).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {m ? (
              <section className="market" aria-labelledby="mkt-h">
                <p className="market-eyebrow" id="mkt-h">
                  Market expectations
                </p>
                <div className="market-fig">
                  <Pct value={m.now} className="pct-xl" />
                  <div>
                    <p className="m-label">{m.label}</p>
                    <p className="m-change">
                      <Delta value={m.d1} period="today" />
                      <span className="m-sep"> · </span>
                      <Delta value={m.d7} plain period="this week" />
                      <span className="m-sep"> · </span>
                      <Delta value={m.d30} plain period="this month" />
                    </p>
                  </div>
                </div>
                <ProbabilityChart series={m.series} label={m.label} />
                <dl className="market-facts">
                  <div>
                    <dt>Contract</dt>
                    <dd>{m.question}</dd>
                  </div>
                  <div>
                    <dt>Source</dt>
                    <dd>{m.provider}</dd>
                  </div>
                  <div>
                    <dt>Resolution</dt>
                    <dd>{m.resolves.replace("Resolves ", "")}</dd>
                  </div>
                  <div>
                    <dt>Activity</dt>
                    <dd>{m.volume} · updated 4 min ago</dd>
                  </div>
                </dl>
                <p className="market-explain">
                  This is the price traders are paying for a “yes” outcome, read as a percentage. It reflects what
                  participants in one market expect. It is not a poll, a forecast by Tomorrow, or a guarantee, and it
                  can be wrong.
                </p>
              </section>
            ) : null}

            <div className="prose">
              {s.body.slice(mid).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <section className="ledger" aria-label="What is known, expected and unresolved">
              <div>
                <h2>
                  <i className="mark mark-fact" aria-hidden="true" />
                  Verified
                </h2>
                <ul>
                  {s.verified.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </div>
              {s.expectations.length ? (
                <div>
                  <h2>
                    <i className="mark mark-market" aria-hidden="true" />
                    Market expectations
                  </h2>
                  <ul>
                    {s.expectations.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {s.uncertain.length ? (
                <div>
                  <h2>
                    <i className="mark mark-open" aria-hidden="true" />
                    Not yet known
                  </h2>
                  <ul>
                    {s.uncertain.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>

            <section className="sources" aria-labelledby="src-h">
              <h2 className="section-h" id="src-h">
                Sources
              </h2>
              <ol>
                {s.sources.map((src, i) => (
                  <li key={src.title}>
                    <span className="src-n">{i + 1}</span>
                    <div>
                      <p className="src-title">{src.title}</p>
                      <p className="src-meta">
                        {src.org} · {src.type} · {src.date}
                      </p>
                      <p className="src-supports">Supports: {src.supports}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="src-note">Demo edition: these sources are fictional, so they are not linked.</p>
            </section>
          </div>

          <aside className="art-aside">
            <section aria-labelledby="tl-h">
              <h2 className="section-h" id="tl-h">
                How this story has developed
              </h2>
              <ol className="timeline">
                {s.timeline.map((t) => (
                  <li key={t.date + t.title} className={`tl-${t.kind}`}>
                    <p className="tl-date">
                      {t.date}
                      {t.kind === "market" ? <span> · Market</span> : t.kind === "upcoming" ? <span> · Scheduled</span> : null}
                    </p>
                    <p className="tl-title">{t.title}</p>
                    {t.detail ? <p className="tl-detail">{t.detail}</p> : null}
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="ms-h" className="milestones">
              <h2 className="section-h" id="ms-h">
                What to watch
              </h2>
              <ul>
                {s.milestones.map((ms) => (
                  <li key={ms.title}>
                    <p className="ms-date">{ms.date}</p>
                    <p className="ms-title">{ms.title}</p>
                  </li>
                ))}
              </ul>
              <div className="follow-cta">
                <p>Follow this story and we’ll tell you when something verified changes.</p>
                <FollowButton slug={s.slug} />
              </div>
            </section>
          </aside>
        </div>

        <section className="wrap related" aria-labelledby="rel-h">
          <h2 className="section-h" id="rel-h">
            Related stories
          </h2>
          <div className="related-grid">
            {related.map((r) => (
              <article key={r.slug}>
                <Link href={`/story/${r.slug}`} tabIndex={-1} aria-hidden="true">
                  <Plate kind={r.plate} />
                </Link>
                <p className="kicker">
                  {r.category} <span>· {r.ago}</span>
                </p>
                <h3>
                  <Link href={`/story/${r.slug}`}>{r.headline}</Link>
                </h3>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
