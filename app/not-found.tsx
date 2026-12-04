import Link from 'next/link';
export default function NotFound() {
  return <main className="system-page"><Link className="system-brand" href="/">HEAV3NS</Link><h1>This page isn’t here.</h1><p>The link may have changed or been retired. Pick up the work from the lab, studio, or directory.</p><div><Link href="/">Return home</Link><Link href="/code">HEAV3NS-CODE</Link><Link href="/download">Downloads</Link><Link href="/directory">Directory</Link></div></main>;
}
