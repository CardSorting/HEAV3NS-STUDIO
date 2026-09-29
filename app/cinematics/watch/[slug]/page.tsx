import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CINEMATICS } from '../../../../src/domain/cinematics';
import { WatchCinema } from '../../../../src/components/cinematics/WatchCinema';
import '../../cinematics.css';
import '../watch.css';

export function generateStaticParams() { return CINEMATICS.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const film = CINEMATICS.find(item => item.slug === slug);
  return { title: film ? `${film.title} — Watch HEAV3NS` : 'Film not found — HEAV3NS', description: film?.description };
}
export default async function WatchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const film = CINEMATICS.find(item => item.slug === slug);
  if (!film) notFound();
  return <WatchCinema key={film.slug} film={film} />;
}
