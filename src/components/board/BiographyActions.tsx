'use client';

import { useEffect, useRef, useState } from 'react';

export function BiographyCopyButton({ label, value }: { label: string; value?: string }) {
  const [message, setMessage] = useState('');
  const [copying, setCopying] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );

  async function copy() {
    if (timeout.current) clearTimeout(timeout.current);
    setCopying(true);
    setMessage('');
    try {
      const profileUrl = new URL(window.location.href);
      profileUrl.hash = '';
      await navigator.clipboard.writeText(value ?? profileUrl.href);
      setMessage('Copied to clipboard.');
    } catch {
      setMessage(
        value
          ? 'Copy failed. Select the text below to copy it.'
          : 'Copy failed. Copy the address from your browser.',
      );
    } finally {
      setCopying(false);
    }
    timeout.current = setTimeout(() => setMessage(''), 5000);
  }

  return (
    <span className="bio-copy-control">
      <button className="bio-text-button" type="button" onClick={copy} disabled={copying}>
        {copying ? 'Copying…' : label}
      </button>
      <span className="bio-copy-feedback" role="status">
        {message}
      </span>
    </span>
  );
}

export function BiographyUtilities() {
  return (
    <div className="bio-utilities" aria-label="Profile actions">
      <BiographyCopyButton label="Copy profile link" />
      <button className="bio-text-button" type="button" onClick={() => window.print()}>
        Print biography
      </button>
    </div>
  );
}
