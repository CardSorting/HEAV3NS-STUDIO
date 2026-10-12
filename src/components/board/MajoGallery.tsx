'use client';

import { useState } from 'react';
import Image from 'next/image';
import { majoGallery } from '../../domain/majo-world';
import { MajoArtworkViewer, MajoGalleryArrow } from './MajoArtworkViewer';

const filters = ['All images', 'Scenes', 'Character references'] as const;
type Filter = (typeof filters)[number];

export function MajoGallery() {
  const [filter, setFilter] = useState<Filter>('All images');
  const [selected, setSelected] = useState<number | null>(null);
  const items = majoGallery.filter((item) => filter === 'All images' || item.category === filter);

  return (
    <section className="majo-gallery" aria-labelledby="majo-gallery-title">
      <noscript>
        <style>{'.majo-gallery__filters { display: none; }'}</style>
      </noscript>
      <div className="majo-gallery__heading">
        <h2 id="majo-gallery-title">The visual collection</h2>
        <p role="status">{items.length} images</p>
      </div>
      <div className="majo-gallery__filters" role="group" aria-label="Filter gallery">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="majo-gallery__grid">
        {items.map((item, index) => (
          <figure key={item.id}>
            <a
              className={`majo-gallery__image ${item.category === 'Scenes' ? 'majo-gallery__image--scene' : ''}`}
              href={item.original}
              aria-label={`View ${item.title}`}
              aria-haspopup="dialog"
              onClick={(event) => {
                event.preventDefault();
                setSelected(index);
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 600px) 94vw, (max-width: 950px) 46vw, 350px"
              />
              <span className="majo-gallery__expand" aria-hidden="true">
                <MajoGalleryArrow direction="expand" />
              </span>
            </a>
            <figcaption>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      {selected !== null && (
        <MajoArtworkViewer items={items} initial={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
