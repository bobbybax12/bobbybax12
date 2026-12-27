import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-row">
        <div>
          <p className="footer-mark">Tomorrow</p>
          <p className="footer-line">News today. Perspective tomorrow.</p>
        </div>
        <p className="footer-note">
          <strong>This is a demo edition.</strong> Every company, product, source, event and market shown here is
          fictional. Probabilities are synthetic and illustrate the design only. Market-implied expectations are not
          forecasts, polls or guarantees.
        </p>
        <nav aria-label="Footer" className="footer-nav">
          <Link href="/">Today</Link>
          <Link href="/explore">Explore</Link>
          <Link href="/outlook">Outlook</Link>
          <Link href="/following">Following</Link>
        </nav>
      </div>
    </footer>
  );
}
