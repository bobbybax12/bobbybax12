import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Tomorrow — Know what’s next", template: "%s — Tomorrow" },
  description: "What happened, what matters and what’s next. Demo edition with fictional content.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
