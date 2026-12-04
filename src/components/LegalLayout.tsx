import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "./Footer";

interface LegalLayoutProps {
  eyebrow: string;
  lead: string;
  em: string;
  updated: string;
  summary: string;
  children: ReactNode;
}

export function LegalLayout({
  eyebrow,
  lead,
  em,
  updated,
  summary,
  children,
}: LegalLayoutProps) {
  return (
    <>
      <header className="legal-nav">
        <div className="wrap">
          <Link href="/" aria-label="NIRVAECO Home">
            <img src="/images/nirvaeco-transparent.png" alt="NIRVAECO" />
          </Link>
          <Link className="btn o" href="/">
            ← Back to home
          </Link>
        </div>
      </header>
      <main className="legal">
        <div className="wrap">
          <div className="legal-head">
            <span className="mono">{eyebrow}</span>
            <h1>
              {lead} <em>{em}</em>
            </h1>
            <p>{summary}</p>
            <span className="mono legal-date">Last updated · {updated}</span>
          </div>
          <div className="legal-body">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
