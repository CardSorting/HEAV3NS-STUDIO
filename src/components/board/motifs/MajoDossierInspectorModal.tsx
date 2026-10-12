'use client';

import { majoGallery } from '../../../domain/majo-world';
import { MajoArtworkViewer } from '../MajoArtworkViewer';

const references = majoGallery.filter((item) => item.category === 'Character references');
const referenceIds = {
  dossier: 'character-sheet',
  banner: 'institutional-banner',
  avatar: 'official-portrait',
} as const;

/** Directory reference actions share the gallery's accessible viewer. */
export function MajoDossierInspectorModal({
  isOpen,
  initialAsset = 'dossier',
  onClose,
}: {
  isOpen: boolean;
  initialAsset?: keyof typeof referenceIds;
  onClose: () => void;
}) {
  if (!isOpen) return null;
  return (
    <MajoArtworkViewer
      key={initialAsset}
      items={references}
      initial={references.findIndex((item) => item.id === referenceIds[initialAsset])}
      onClose={onClose}
    />
  );
}
