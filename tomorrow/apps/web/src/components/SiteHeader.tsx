"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Today" },
  { href: "/explore", label: "Explore" },
  { href: "/outlook", label: "Outlook" },
  { href: "/following", label: "Following" },
];

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Tomorrow — home">
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <path d="M4.2 14a6.8 6.8 0 0 1 13.6 0" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M1 14h20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M6 18h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity=".45" />
      </svg>
      <span>Tomorrow</span>
    </Link>
  );
}

export function SiteHeader({ onSky = false }: { onSky?: boolean }) {
  const path = usePathname();
  return (
    <header className={`site-header ${onSky ? "on-sky" : ""}`}>
      <div className="wrap site-header-row">
        <Wordmark />
        <nav aria-label="Primary" className="primary-nav">
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <Link href="/explore" className="icon-link" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12.2 12.2 16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </Link>
          <span className="edition-tag" title="All stories, sources and market data are fictional">
            Demo edition
          </span>
        </div>
      </div>
    </header>
  );
}
