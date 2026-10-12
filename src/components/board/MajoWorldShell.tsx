import type { ReactNode } from 'react';
import Link from 'next/link';
import { MajoProfileNavigation } from './MajoProfileNavigation';

export function MajoWorldShell({
  current,
  children,
}: {
  current: 'story' | 'gallery';
  children: ReactNode;
}) {
  return (
    <div className="bio-surface">
      <a className="bio-skip-link" href="#majo-content">
        Skip to {current}
      </a>
      <header className="bio-site-header">
        <Link href="/" className="bio-wordmark" aria-label="HEAV3NS home">
          HEAV<span>3</span>NS
        </Link>
        <Link href="/about" className="bio-header-link">
          About the lab
        </Link>
      </header>
      <main className="bio-page majo-world-page" id="majo-content" tabIndex={-1}>
        <nav className="bio-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/board">Board of Directors</Link>
            </li>
            <li>
              <Link href="/board/majo">MAJO</Link>
            </li>
            <li aria-current="page">{current === 'story' ? 'Story' : 'Gallery'}</li>
          </ol>
        </nav>
        <MajoProfileNavigation current={current} />
        {children}
        <footer className="majo-world-close">
          <p>Get to know María José de la Cruz.</p>
          <Link href="/board/majo">Read the biography</Link>
          <Link href="/majo">Chat with MAJO</Link>
        </footer>
      </main>
    </div>
  );
}
