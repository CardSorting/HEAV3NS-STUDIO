import Link from 'next/link';
export default function NotFound() {
  return <main className="system-page"><Link className="system-brand" href="/">HEAV3NS</Link><h1>This page isn’t here.</h1><p>The link may have changed. Pick up the work from the lab, the catalog, or the screening room.</p><div><Link href="/">Return home</Link><Link href="/commerce">Browse the catalog</Link><Link href="/cinematics">Watch the films</Link></div></main>;
}
