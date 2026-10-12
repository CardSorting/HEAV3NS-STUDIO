import type { Metadata } from 'next';
import Link from 'next/link';
import { MajoWorldShell } from '../../../../src/components/board/MajoWorldShell';
import { MajoFilm } from '../../../../src/components/board/MajoFilm';
import { MajoGallery } from '../../../../src/components/board/MajoGallery';
import { majoWorld } from '../../../../src/domain/majo-world';
import '../biography.css';
import '../world.css';

export const metadata: Metadata = {
  title: 'MAJO — Film & Gallery | HEAV3NS',
  description:
    'Watch Same Sky, an original illustrated character film, and explore MAJO’s story scenes, character sheet, portrait, and institutional banner.',
  openGraph: {
    title: 'MAJO — Same Sky & Visual Gallery',
    description: majoWorld.description,
    images: [{ url: majoWorld.poster, width: 1672, height: 941, alt: majoWorld.scenes[0].alt }],
  },
};

export default function MajoGalleryPage() {
  return (
    <MajoWorldShell current="gallery">
      <header className="majo-world-intro majo-world-intro--gallery">
        <h1>Gallery</h1>
        <p>Meet her beyond the portrait. Three places, one familiar presence.</p>
      </header>
      <MajoFilm />
      <MajoGallery />
      <aside className="majo-world-note" aria-label="About this collection">
        <p>{majoWorld.sourceNote}</p>
        <Link href="/board/majo/story">Explore the story behind the scenes</Link>
      </aside>
    </MajoWorldShell>
  );
}
