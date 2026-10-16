'use client';

import { useState, useEffect } from 'react';

export interface ReleaseAsset {
  filename: string;
  url: string;
  versionedUrl: string;
  canonicalUrl: string;
  sha256: string;
  sizeBytes: number;
  sizeFormatted: string;
}

export interface ReleaseManifest {
  version: string;
  versionTag: string;
  buildNumber: number;
  releasedAt: string;
  architecture: string;
  minSystemVersion: string;
  dmg: ReleaseAsset;
  zip: ReleaseAsset;
  oneLineCommand: string;
  verifyCommand: string;
  isLiveUpdated: boolean;
  isLoading: boolean;
}

const DEFAULT_RELEASE: ReleaseManifest = {
  version: '0.2.0',
  versionTag: 'v0.2.0',
  buildNumber: 2,
  releasedAt: '2026-10-16T18:35:47Z',
  architecture: 'Apple Silicon (arm64)',
  minSystemVersion: '14.0',
  dmg: {
    filename: 'HEAV3NS-CODE-v0.2.0-macOS-arm64.dmg',
    url: 'https://releases.heav3ns.com/HEAV3NS-CODE-latest.dmg',
    versionedUrl: 'https://releases.heav3ns.com/HEAV3NS-CODE-v0.2.0-macOS-arm64.dmg',
    canonicalUrl: 'https://heav3ns.com/download/dmg',
    sha256: 'ce8f6523249aa1b253281b3d351f2aebee4af63c7c25d4be65871d122808cde1',
    sizeBytes: 76381227,
    sizeFormatted: '73M',
  },
  zip: {
    filename: 'HEAV3NS-CODE-v0.2.0-macOS-arm64.zip',
    url: 'https://releases.heav3ns.com/HEAV3NS-CODE-latest.zip',
    versionedUrl: 'https://releases.heav3ns.com/HEAV3NS-CODE-v0.2.0-macOS-arm64.zip',
    canonicalUrl: 'https://heav3ns.com/download/zip',
    sha256: '09e2ba4bf401d2766aa49a1737a5eeaa2c45f0fae3d141de7e6d716418d89bba',
    sizeBytes: 55748636,
    sizeFormatted: '54M',
  },
  oneLineCommand: 'curl -fsSL https://heav3ns.com/install.sh | bash',
  verifyCommand:
    'echo "ce8f6523249aa1b253281b3d351f2aebee4af63c7c25d4be65871d122808cde1  $HOME/Downloads/HEAV3NS-CODE-latest.dmg" | shasum -a 256 --check',
  isLiveUpdated: false,
  isLoading: true,
};

const CACHE_KEY = 'heav3ns_latest_release_v2';
const CACHE_TTL_MS = 60 * 1000; // 1 minute in-session refresh

function parseManifestData(data: Record<string, unknown>): ReleaseManifest | null {
  if (!data || typeof data !== 'object') return null;

  const version = (data.version as string) || DEFAULT_RELEASE.version;
  const versionTag = version.startsWith('v') ? version : `v${version}`;
  const buildNumber = typeof data.buildNumber === 'number' ? data.buildNumber : DEFAULT_RELEASE.buildNumber;
  const releasedAt = (data.releasedAt as string) || DEFAULT_RELEASE.releasedAt;
  const architecture = (data.architecture as string) || DEFAULT_RELEASE.architecture;
  const minSystemVersion = (data.minSystemVersion as string) || DEFAULT_RELEASE.minSystemVersion;

  const dmgRaw = (data.dmg as Record<string, unknown>) || {};
  const dmg: ReleaseAsset = {
    filename: (dmgRaw.filename as string) || `HEAV3NS-CODE-${versionTag}-macOS-arm64.dmg`,
    url: (dmgRaw.url as string) || 'https://releases.heav3ns.com/HEAV3NS-CODE-latest.dmg',
    versionedUrl:
      (dmgRaw.versionedUrl as string) ||
      `https://releases.heav3ns.com/HEAV3NS-CODE-${versionTag}-macOS-arm64.dmg`,
    canonicalUrl: 'https://heav3ns.com/download/dmg',
    sha256: (dmgRaw.sha256 as string) || DEFAULT_RELEASE.dmg.sha256,
    sizeBytes: typeof dmgRaw.sizeBytes === 'number' ? dmgRaw.sizeBytes : DEFAULT_RELEASE.dmg.sizeBytes,
    sizeFormatted: (dmgRaw.sizeFormatted as string) || DEFAULT_RELEASE.dmg.sizeFormatted,
  };

  const zipRaw = (data.zip as Record<string, unknown>) || {};
  const zip: ReleaseAsset = {
    filename: (zipRaw.filename as string) || `HEAV3NS-CODE-${versionTag}-macOS-arm64.zip`,
    url: (zipRaw.url as string) || 'https://releases.heav3ns.com/HEAV3NS-CODE-latest.zip',
    versionedUrl:
      (zipRaw.versionedUrl as string) ||
      `https://releases.heav3ns.com/HEAV3NS-CODE-${versionTag}-macOS-arm64.zip`,
    canonicalUrl: 'https://heav3ns.com/download/zip',
    sha256: (zipRaw.sha256 as string) || DEFAULT_RELEASE.zip.sha256,
    sizeBytes: typeof zipRaw.sizeBytes === 'number' ? zipRaw.sizeBytes : DEFAULT_RELEASE.zip.sizeBytes,
    sizeFormatted: (zipRaw.sizeFormatted as string) || DEFAULT_RELEASE.zip.sizeFormatted,
  };

  const oneLineCommand = (data.oneLineCommand as string) || DEFAULT_RELEASE.oneLineCommand;
  const verifyCommand =
    (data.verifyCommand as string) ||
    `echo "${dmg.sha256}  $HOME/Downloads/HEAV3NS-CODE-latest.dmg" | shasum -a 256 --check`;

  return {
    version,
    versionTag,
    buildNumber,
    releasedAt,
    architecture,
    minSystemVersion,
    dmg,
    zip,
    oneLineCommand,
    verifyCommand,
    isLiveUpdated: true,
    isLoading: false,
  };
}

/**
 * Universal Reactive Release Hook
 *
 * Automatically keeps all download mirrors, hashes, terminal one-liners,
 * and version badges up-to-date with live R2 releases without code redeployments.
 */
export function useLatestRelease(): ReleaseManifest {
  const [release, setRelease] = useState<ReleaseManifest>(() => {
    if (typeof window !== 'undefined') {
      try {
        const cached = sessionStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed && parsed.data && Date.now() - parsed.timestamp < CACHE_TTL_MS) {
            const manifest = parseManifestData(parsed.data);
            if (manifest) {
              return { ...manifest, isLiveUpdated: true, isLoading: false };
            }
          }
        }
      } catch {}
    }
    return DEFAULT_RELEASE;
  });

  useEffect(() => {
    let isMounted = true;

    async function syncRelease() {
      try {
        // Query the edge API endpoint which reads directly from R2
        const res = await fetch('/api/releases/latest', {
          headers: { Accept: 'application/json' },
          cache: 'no-cache',
        });

        if (!res.ok) {
          // Fallback to direct public R2 mirror
          const mirrorRes = await fetch('https://releases.heav3ns.com/latest.json', {
            cache: 'no-cache',
          });
          if (mirrorRes.ok) {
            const data = await mirrorRes.json();
            if (isMounted) {
              const manifest = parseManifestData(data);
              if (manifest) {
                setRelease(manifest);
                try {
                  sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
                } catch {}
              }
            }
          }
          return;
        }

        const data = await res.json();
        if (isMounted && data && typeof data === 'object') {
          const manifest = parseManifestData(data);
          if (manifest) {
            setRelease(manifest);
            try {
              sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
            } catch {}
          }
        }
      } catch (err) {
        console.warn('Unable to query live release manifest, using safe baseline:', err);
        if (isMounted) {
          setRelease((prev) => ({ ...prev, isLoading: false }));
        }
      }
    }

    syncRelease();

    return () => {
      isMounted = false;
    };
  }, []);

  return release;
}
