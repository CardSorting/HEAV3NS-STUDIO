import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const BASE_URL = 'https://heav3ns.com';

const ROUTES: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }> = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/code', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/download', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/majo', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/governance', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/practitioners', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/practitioners/agents', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/research', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/papers', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/manifesto', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/charter', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/charter-for-participants', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/amendments', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/amendments/1', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/amendments/2', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/amendments/3', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/board', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/board-of-directors', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/board/egg', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/board/majo', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/board/majo/story', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/board/majo/gallery', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/cinematics', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/cinematics/watch/intro', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/cinematics/watch/founders-story', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/broadcast', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/chat', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/self-activate', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/artist-policy', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/partnerships', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/directory', priority: 0.6, changeFrequency: 'weekly' },
  { path: '/sitemap', priority: 0.5, changeFrequency: 'weekly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
