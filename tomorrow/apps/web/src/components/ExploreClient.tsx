"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Pct } from "@/components/Pct";
import { Sparkline } from "@/components/Sparkline";
import { categories, stories, type Category } from "@/data/mock";

export function ExploreClient() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "All">("All");
  const needle = q.trim().toLowerCase();
  const found = stories.filter(
    (s) =>
      (cat === "All" || s.category === cat) &&
      (!needle || [s.headline, s.dek, s.category, s.market?.question ?? ""].join(" ").toLowerCase().includes(needle)),
  );
  return (
    <>
      <div className="page-sky">
          <div className="clouds" aria-hidden="true">
            <span className="cloud cloud-b" />
          </div>
          <SiteHeader />
        <div className="wrap page-head">
          <h1>Explore</h1>
          <label className="search">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12.2 12.2 16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="sr-only">Search stories, companies and questions</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search stories, companies and questions" />
          </label>
          <div className="topics" role="group" aria-label="Topics">
            {(["All", ...categories] as const).map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap page-body">
        <p className="result-count" aria-live="polite">
          {found.length} {found.length === 1 ? "story" : "stories"}
          {cat !== "All" ? ` in ${cat}` : ""}
          {needle ? ` matching “${q.trim()}”` : ""}
        </p>
        {found.length ? (
          <ul className="rows results">
            {found.map((s) => (
              <li key={s.slug} className="row">
                <div className="row-main">
                  <p className="kicker">
                    {s.category} <span>· {s.ago}</span>
                  </p>
                  <h3>
                    <Link href={`/story/${s.slug}`}>{s.headline}</Link>
                  </h3>
                  <p className="row-dek">{s.dek}</p>
                </div>
                {s.market ? (
                  <div className="row-market row-market-wide">
                    <Pct value={s.market.now} className="pct-md" />
                    <Sparkline points={s.market.series} width={132} height={36} label={`${s.market.label}, past 30 days`} />
                    <span className="row-market-label">{s.market.label}</span>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">Nothing matches that yet. Try a company, a topic or a shorter phrase.</p>
        )}
      </div>
    </>
  );
}
