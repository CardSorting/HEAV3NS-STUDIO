'use client';
import Link from 'next/link';
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="system-page"><Link className="system-brand" href="/">HEAV3NS</Link><h1>This page hit a problem.</h1><p>Try loading the page again, or return to the catalog.</p><div><button onClick={reset}>Try again</button><Link href="/commerce">Open catalog</Link><Link href="/">Return home</Link></div></main>;
}
