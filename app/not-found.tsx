import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Vevek Pandian",
  description: "This page is not on vevekpandian.com. Return to the home page.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="notfound">
      <div className="wrap">
        <span className="kicker">
          <span className="dot" />
          404
        </span>
        <h1>This page is not here.</h1>
        <p>The address may have changed, or the page never existed. The home page has the full profile.</p>
        <div className="cta">
          <Link className="btn primary" href="/">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
