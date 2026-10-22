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
const REQUEST_TIMEOUT_MS = 7000;

let liveReleaseRequest: Promise<Record<string, unknown> | null> | null = null;
let liveReleaseCache: { data: Record<string, unknown>; timestamp: number } | null = null;
let releaseRetryAfter = 0;

async function fetchReleaseData(url: string): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      cache: 'no-cache',
      signal: controller.signal,
    });
    if (!response.ok) return null;

    const data: unknown = await response.json();
    return data && typeof data === 'object' && !Array.isArray(data)
      ? (data as Record<string, unknown>)
      : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

function getLiveReleaseData(): Promise<Record<string, unknown> | null> {
  if (liveReleaseCache && Date.now() - liveReleaseCache.timestamp < CACHE_TTL_MS) {
    return Promise.resolve(liveReleaseCache.data);
  }
  if (Date.now() < releaseRetryAfter) return Promise.resolve(null);

  if (!liveReleaseRequest) {
    liveReleaseRequest = (async () => {
      const edgeData = await fetchReleaseData('/api/releases/latest');
      const data = edgeData || (await fetchReleaseData('https://releases.heav3ns.com/latest.json'));
      if (data) {
        liveReleaseCache = { data, timestamp: Date.now() };
        releaseRetryAfter = 0;
      } else {
        // Avoid retrying a known outage every time another page component mounts.
        releaseRetryAfter = Date.now() + CACHE_TTL_MS;
      }
      return data;
    })().finally(() => {
      liveReleaseRequest = null;
    });
  }

  return liveReleaseRequest;
}

function parseManifestData(data: Record<string, unknown>): ReleaseManifest | null {
  if (!data || typeof data !== 'object') return null;

  if (typeof data.version !== 'string' || !data.version.trim()) return null;
  const version = data.version;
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
 * Keeps download mirrors, checksums, install commands, and version badges
 * synchronized with live R2 releases. Concurrent consumers share one request.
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
              if (parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data)) {
                liveReleaseCache = { data: parsed.data, timestamp: parsed.timestamp };
              }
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

    // The live release API is provided by the Cloudflare Worker in production.
    // `next dev` serves the static frontend without that Worker, so keep the
    // bundled release baseline and avoid guaranteed 404s and failed CDN retries.
    if (process.env.NODE_ENV === 'development') {
      setRelease((prev) => ({ ...prev, isLoading: false }));
      return () => {
        isMounted = false;
      };
    }

    async function syncRelease() {
      const data = await getLiveReleaseData();
      if (!isMounted) return;

      const manifest = data ? parseManifestData(data) : null;
      if (manifest) {
        setRelease(manifest);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
        } catch {}
      } else {
        setRelease((prev) => ({ ...prev, isLoading: false }));
      }
    }

    syncRelease();

    return () => {
      isMounted = false;
    };
  }, []);

  return release;
}
