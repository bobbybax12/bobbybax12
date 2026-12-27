import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Sparkline } from "@/components/Sparkline";
import { Delta } from "@/components/Delta";
import { Pct } from "@/components/Pct";
import { stories, upcoming, week } from "@/data/mock";

export const metadata = { title: "Outlook" };

export default function Outlook() {
  const open = stories.filter((s) => s.market).sort((a, b) => Math.abs(b.market!.d7) - Math.abs(a.market!.d7));
  return (
    <>
      <SiteHeader />
      <main>
        <div className="page-sky">
          <div className="wrap page-head">
            <h1>Outlook</h1>
            <p>The open questions behind today’s stories, and how expectations for each have moved.</p>
          </div>
        </div>
        <div className="wrap page-body">
          <table className="qtable">
            <thead>
              <tr>
                <th scope="col">Open question</th>
                <th scope="col" className="num">Now</th>
                <th scope="col" className="num hide-s">Past day</th>
                <th scope="col" className="num hide-s">Past week</th>
                <th scope="col" className="num hide-s">Past 30 days</th>
              </tr>
            </thead>
            <tbody>
              {open.map((s) => {
                const m = s.market!;
                return (
                  <tr key={s.slug}>
                    <td className="q">
                      <Link href={`/story/${s.slug}`}>{m.question}</Link>
                      <p>
                        {s.marketNote} {m.resolves}.
                      </p>
                    </td>
                    <td className="num">
                      <Pct value={m.now} className="pct-lg" />
                    </td>
                    <td className="num hide-s">
                      <Delta value={m.d1} plain />
                    </td>
                    <td className="num hide-s">
                      <Delta value={m.d7} plain />
                    </td>
                    <td className="num hide-s">
                      <Sparkline points={m.series} width={150} height={44} label={`${m.label}, past 30 days`} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <section className="outlook-cal" id="calendar" aria-labelledby="cal-h">
            <h2 className="section-h" id="cal-h">
              This week
            </h2>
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
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
