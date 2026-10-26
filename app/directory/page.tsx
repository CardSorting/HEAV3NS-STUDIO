import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '../../src/components/navigation/SiteFooter';
import './directory.css';

export const metadata: Metadata = {
  title: 'Site Directory & Sitemap — HEAV3NS',
  description:
    'Complete layered sitemap and searchable directory of HEAV3NS. 37 destination nodes across compositions, software, doctrine, cinematics, and Utah laboratory protocols.',
  openGraph: {
    title: 'Site Directory & Sitemap — HEAV3NS',
    description:
      'Complete layered sitemap and searchable directory of HEAV3NS. 37 destination nodes across compositions, software, doctrine, cinematics, and Utah laboratory protocols.',
    type: 'website',
  },
};

export default function DirectoryPage() {
  return (
    <main className="heav3ns-experience heav3ns-directory-surface">
      {/* HUD: Masthead Header */}
      <header className="masthead" role="banner">
        <div className="masthead__brand-group">
          <Link href="/" className="wordmark" aria-label="Return to HEAV3NS main surface">
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash">∕</span>
          <span className="masthead__route-tag">DIRECTORY ∕∕ SITEMAP</span>
        </div>

        <div className="masthead__status" aria-live="polite">
          <span className="status-dot status-dot--active" />
          <span className="status-label">
            41 DESTINATION NODES // SLC, UTAH // 432.00 MHz
          </span>
        </div>

        <div className="masthead__actions">
          <Link href="/governance" className="masthead__nav-link" style={{ color: '#d4af37', fontWeight: 700 }}>
            👑 GOVERNANCE
          </Link>
          <Link href="/practitioners" className="masthead__nav-link">
            PRACTITIONERS
          </Link>
          <Link href="/code" className="masthead__nav-link">
            CODE
          </Link>
          <Link href="/board" className="masthead__nav-link">
            BOARD
          </Link>
          <Link href="/manifesto" className="masthead__nav-link">
            MANIFESTO
          </Link>
          <Link href="/amendments" className="masthead__nav-link">
            AMENDMENTS
          </Link>
          <Link href="/cinematics" className="masthead__nav-link">
            CINEMATICS
          </Link>
          <Link href="/contact" className="masthead__nav-link">
            CONTACT
          </Link>
          <Link href="/" className="masthead__nav-link masthead__nav-link--accent">
            ← THE WORLD
          </Link>
        </div>
      </header>

      {/* Hero Header */}
      <section className="directory-hero">
        <div className="directory-hero__inner">
          <div className="directory-hero__label">
            <span className="directory-hero__dot" />
            <span>SYSTEM INDEX ∕∕ ALL ARTIFACTS</span>
          </div>

          <h1 className="directory-hero__title">
            HEAV3NS COMPLETE DIRECTORY & SITEMAP
          </h1>

          <p className="directory-hero__desc">
            Explore 37 layered destination nodes across continuous compositions, developer software,
            constitutional doctrine, film cinematics, and Utah laboratory protocols. Search, filter,
            or jump directly into any substrate layer below.
          </p>
        </div>
      </section>

      {/* The full interactive SiteFooter is rendered natively by RootLayout */}
    </main>
  );
}
