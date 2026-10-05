'use client';

import { useEffect } from 'react';

export interface ToastMessage {
  id: string;
  icon?: string;
  message: string;
}

interface CodeToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function CodeToast({ toast, onDismiss }: CodeToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, 2800);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div className="store-toast-wrapper" role="status" aria-live="polite">
      <div className="store-toast">
        <span className="store-toast__icon">{toast.icon || '✓'}</span>
        <span className="store-toast__msg">{toast.message}</span>
        <button
          type="button"
          className="store-toast__close"
          onClick={onDismiss}
          aria-label="Dismiss notification"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
