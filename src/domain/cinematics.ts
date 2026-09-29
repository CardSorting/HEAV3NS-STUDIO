/** The supplied films, in their intended viewing order. */
export const CINEMATICS = [
  { slug: 'intro', videoId: 'hE0DeU8icsA', title: 'GALX EMERGES', label: 'The intro', image: '/images/cinematics/intro.jpg', description: 'Your first encounter with HEAV3NS. Start here.' },
  { slug: 'founders-story', videoId: 'QodPtKa62KQ', title: 'The Emergence', label: 'The founder’s story', image: '/images/cinematics/founders-story.jpg', description: 'Go back to the beginning with the founder’s story.' },
] as const;
export type Cinematic = (typeof CINEMATICS)[number];
export type WatchProgress = { seconds: number; duration: number; complete: boolean; updated: number };
export type WatchHistory = Partial<Record<Cinematic['slug'], WatchProgress>>;
export const WATCH_KEY = 'heav3ns.cinematics.progress.v1';
export function readWatchHistory(): WatchHistory {
  try {
    const data = JSON.parse(localStorage.getItem(WATCH_KEY) || '{}');
    const valid: WatchHistory = {};
    for (const film of CINEMATICS) {
      const value = data?.[film.slug];
      if (value && Number.isFinite(value.seconds) && Number.isFinite(value.duration) && value.seconds >= 0 && value.duration > 0 && value.seconds <= value.duration && typeof value.complete === 'boolean' && Number.isFinite(value.updated)) valid[film.slug] = value;
    }
    return valid;
  } catch { return {}; }
}
export function timestamp(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function watchUrl(film: Cinematic) { return `/cinematics/watch/${film.slug}`; }
