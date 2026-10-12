import world from './majo-world.json';

export const majoWorld = world;

export type MajoArtwork = {
  id: string;
  title: string;
  category: 'Scenes' | 'Character references';
  src: string;
  original: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const majoGallery: MajoArtwork[] = [
  ...world.scenes.map((scene) => ({
    id: scene.id,
    title: scene.place,
    category: 'Scenes' as const,
    src: scene.image,
    original: scene.original,
    width: 1672,
    height: 941,
    alt: scene.alt,
    caption: scene.caption,
  })),
  {
    id: 'character-sheet',
    title: 'Character sheet',
    category: 'Character references',
    src: '/images/board/majo-character-dossier.png',
    original: '/images/board/majo-character-dossier.png',
    width: 1199,
    height: 1312,
    alt: 'MAJO’s character sheet, with expressions, institutional and everyday clothing, personal objects, and notes on her authority.',
    caption:
      'The established character reference: expressions, silhouettes, clothing, and personal objects.',
  },
  {
    id: 'official-portrait',
    title: 'Official portrait',
    category: 'Character references',
    src: '/images/majo-avatar.png',
    original: '/images/majo-avatar.png',
    width: 1024,
    height: 1024,
    alt: 'MAJO in black and gold institutional regalia, wearing gold glasses, a crown ornament, pearl earring, and white sampaguita flower, with a playful wink.',
    caption:
      'Warmth and ceremony in one portrait. The visual anchor for the new story illustrations.',
  },
  {
    id: 'institutional-banner',
    title: 'Institutional banner',
    category: 'Character references',
    src: '/images/board/celestial-banner.png',
    original: '/images/board/celestial-banner.png',
    width: 1536,
    height: 1024,
    alt: 'HEAV3NS institutional banner with ivory, obsidian, and crimson fields, compass stars, a celestial crown, and ruby star.',
    caption:
      'The institutional setting for her regalia: ivory, obsidian, crimson, and celestial gold.',
  },
];
