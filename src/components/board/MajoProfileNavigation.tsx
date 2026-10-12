import Link from 'next/link';

const pages = [
  { id: 'biography', title: 'Biography', href: '/board/majo' },
  { id: 'story', title: 'Story', href: '/board/majo/story' },
  { id: 'gallery', title: 'Gallery', href: '/board/majo/gallery' },
] as const;

export function MajoProfileNavigation({ current }: { current: 'biography' | 'story' | 'gallery' }) {
  return (
    <nav className="majo-profile-nav" aria-label="MAJO profile">
      {pages.map((page) => (
        <Link
          key={page.id}
          href={page.href}
          aria-current={page.id === current ? 'page' : undefined}
        >
          {page.title}
        </Link>
      ))}
    </nav>
  );
}
