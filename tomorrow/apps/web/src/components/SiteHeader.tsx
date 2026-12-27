"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Today" },
  { href: "/explore", label: "Explore" },
  { href: "/outlook", label: "Outlook" },
  { href: "/following", label: "Following" },
  { href: "/live", label: "Live" },
];

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link href="/" className="wordmark" aria-label="Tomorrow — home">
          Tomorrow
        </Link>
        <nav aria-label="Primary" className="primary-nav">
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" || path === "/briefing" : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <span className="edition-tag" title="All stories, sources and market data are fictional">
            Demo edition
          </span>
          <Link href="/explore" className="icon-link" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="8.8" cy="8.8" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M13.5 13.5 18 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </Link>
          <Link href="/following" className="icon-link" aria-label="Your account and followed stories">
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <circle cx="11" cy="11" r="9.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="11" cy="8.6" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M5 17.6c1.2-2.5 3.4-3.8 6-3.8s4.800 1.3 6 3.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
