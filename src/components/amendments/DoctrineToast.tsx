'use client';

/** [LAYER: UI] Tactile notification toast for doctrine citations and permalinks */

import React, { useEffect } from 'react';

export interface DoctrineToastMessage {
  id: string;
  icon?: string;
  message: string;
}

interface DoctrineToastProps {
  toast: DoctrineToastMessage | null;
  onDismiss: () => void;
}

export function DoctrineToast({ toast, onDismiss }: DoctrineToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, 2800);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div className="doctrine-toast-wrapper" role="status" aria-live="polite">
      <div className="doctrine-toast">
        <span className="doctrine-toast__icon">{toast.icon || '✓'}</span>
        <span className="doctrine-toast__msg">{toast.message}</span>
        <button
          type="button"
          className="doctrine-toast__close"
          onClick={onDismiss}
          aria-label="Dismiss toast notification"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
