import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MajoWorldShell } from '../../../../src/components/board/MajoWorldShell';
import { majoWorld } from '../../../../src/domain/majo-world';
import '../biography.css';
import '../world.css';

export const metadata: Metadata = {
  title: 'MAJO — Same Sky, a Character Story | HEAV3NS',
  description:
    'Discover MAJO’s world through three original vignettes: the founding lab in the Salt Basin, the London residence, and an imagined night archive.',
  openGraph: {
    title: 'MAJO — Same Sky',
    description: majoWorld.description,
    images: [{ url: majoWorld.poster, width: 1672, height: 941, alt: majoWorld.scenes[0].alt }],
  },
};

export default function MajoStoryPage() {
  return (
    <MajoWorldShell current="story">
      <header className="majo-world-intro majo-world-intro--story">
        <h1>
          Same sky.
          <br />
          Different paths.
        </h1>
        <p className="majo-story-label">An original MAJO story</p>
        <p>
          A notebook, an open chair, a page left for tomorrow. This is how she carries the work
          forward.
        </p>
        <Link href="/board/majo/gallery#majo-film-title">Watch the 54-second film</Link>
      </header>
      <nav className="majo-story-contents" aria-label="Story chapters">
        {majoWorld.scenes.map((scene) => (
          <a key={scene.id} href={`#${scene.id}`}>
            {scene.place}
          </a>
        ))}
      </nav>
      <article className="majo-story" aria-label="Same Sky character story">
        {majoWorld.scenes.map((scene, index) => (
          <section
            key={scene.id}
            id={scene.id}
            className="majo-story__chapter"
            aria-labelledby={`${scene.id}-title`}
          >
            <figure>
              <Image
                src={scene.image}
                alt={scene.alt}
                width={1672}
                height={941}
                sizes="(max-width: 760px) 94vw, 1100px"
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
              />
              <figcaption>{scene.place}</figcaption>
            </figure>
            <div className="majo-story__reading">
              <div className="majo-story__chapter-title">
                <h2 id={`${scene.id}-title`}>{scene.title}</h2>
              </div>
              <div className="majo-story__prose">
                {scene.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>
        ))}
        <section className="majo-story__motifs" aria-labelledby="majo-motifs-title">
          <h2 id="majo-motifs-title">The things she carries</h2>
          <dl>
            {majoWorld.motifs.map((motif) => (
              <div key={motif.title}>
                <dt>{motif.title}</dt>
                <dd>{motif.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
      <aside className="majo-world-note" aria-label="Story sources">
        <p>
          {majoWorld.sourceNote} The night archive is an imagined setting; the Salt Basin lab and
          London residence come from her institutional profile.
        </p>
        <Link href="/board/majo#origins">Read her origins</Link>
        <Link href="/board/majo/gallery">Explore all six images</Link>
      </aside>
    </MajoWorldShell>
  );
}
