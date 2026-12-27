import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Pct } from "@/components/Pct";
import { Delta } from "@/components/Delta";
import { bySlug, edition, upcoming } from "@/data/mock";
import { headlineMove } from "@/lib/move";

export const metadata = { title: "Daily Briefing" };

export default function Briefing() {
  return (
    <>
      <div className="page-sky">
        <div className="clouds" aria-hidden="true">
          <span className="cloud cloud-b" />
        </div>
        <SiteHeader />
        <div className="wrap page-head">
          <p className="eyebrow">
            {edition.dateShort} · Morning edition · {edition.readMins} min
          </p>
          <h1>{edition.greeting}.</h1>
          <p>{edition.summary}</p>
        </div>
      </div>
      <main className="wrap page-body briefing-body">
        <ol className="brief-items">
          {edition.items.map((it, i) => {
            const s = bySlug(it.slug)!;
            const mv = s.market ? headlineMove(s.market) : null;
            return (
              <li key={it.slug}>
                <span className="brief-n">{i + 1}</span>
                <div>
                  <p className="eyebrow eyebrow-s">{s.category}</p>
                  <h2>
                    <Link href={`/story/${s.slug}`}>{it.text}</Link>
                  </h2>
                  <p className="brief-p">{s.glance.slice(0, 2).join(" ")}</p>
                  {s.market && mv ? (
                    <p className="dev-fig">
                      <Pct value={s.market.now} className="pct-sm" />
                      <Delta value={mv.change} plain period={mv.period} />
                      <span className="meta">{s.market.label}</span>
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
        <section className="brief-watch" aria-labelledby="bw-h">
          <h2 className="section-h" id="bw-h">
            To watch
          </h2>
          <ul className="events">
            {upcoming.slice(0, 3).map((e) => (
              <li key={e.title}>
                <Link href={e.slug ? `/story/${e.slug}` : "/outlook"}>
                  <span className="ev-date">
                    <span>{e.month}</span>
                    {e.date}
                  </span>
                  <span className="ev-text">
                    <strong>{e.title}</strong>
                    <span>{e.sub}</span>
                  </span>
                  <span className="ev-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <p className="caught-h">You’re caught up.</p>
        <p className="caught-s">The evening edition arrives at 18:00. Until then, the day is yours.</p>
      </main>
      <SiteFooter />
    </>
  );
}
