'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { MajoArtwork } from '../../domain/majo-world';
import styles from './MajoArtworkViewer.module.css';

export function MajoGalleryArrow({ direction }: { direction: 'previous' | 'next' | 'expand' }) {
  const path =
    direction === 'previous'
      ? 'M17 10H3m6-6-6 6 6 6'
      : direction === 'next'
        ? 'M3 10h14m-6-6 6 6-6 6'
        : 'M5 15 15 5M5 5h10v10';
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MajoArtworkViewer({
  items,
  initial,
  onClose,
}: {
  items: MajoArtwork[];
  initial: number;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(initial);
  const current = items[index];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  function move(direction: number) {
    setIndex((position) => (position + direction + items.length) % items.length);
  }

  return (
    <dialog
      ref={dialog}
      className={styles.viewer}
      aria-labelledby="majo-art-title"
      aria-describedby="majo-art-caption"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Tab') {
          const controls = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]'),
          );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }
        if (
          !event.metaKey &&
          !event.ctrlKey &&
          !event.altKey &&
          (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
        ) {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div className={styles.content}>
        <header>
          <h2 id="majo-art-title">{current.title}</h2>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close image viewer"
            autoFocus
          >
            Close
          </button>
        </header>
        <div className={styles.canvas}>
          <Image
            key={current.id}
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="(max-width: 760px) 94vw, 1100px"
            loading="eager"
          />
        </div>
        <p id="majo-art-caption">{current.caption}</p>
        <div className={styles.controls}>
          <div className={styles.paging}>
            <button type="button" onClick={() => move(-1)} aria-label="Previous image">
              <MajoGalleryArrow direction="previous" />
            </button>
            <span role="status" aria-live="polite">
              {index + 1} of {items.length}
            </span>
            <button type="button" onClick={() => move(1)} aria-label="Next image">
              <MajoGalleryArrow direction="next" />
            </button>
          </div>
          <a href={current.original} target="_blank" rel="noreferrer">
            Open full resolution
          </a>
          <a href={current.original} download>
            Download image
          </a>
        </div>
      </div>
    </dialog>
  );
}
