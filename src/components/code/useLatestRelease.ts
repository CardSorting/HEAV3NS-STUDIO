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
  architectures?: Partial<Record<'arm64' | 'x86_64', { dmg: ReleaseAsset; zip: ReleaseAsset }>>;
  dmg: ReleaseAsset;
  zip: ReleaseAsset;
  oneLineCommand: string;
  verifyCommand: string;
  isLiveUpdated: boolean;
  isLoading: boolean;
}

const DEFAULT_RELEASE: ReleaseManifest = {
  "version": "15.0.2",
  "versionTag": "v15.0.2",
  "buildNumber": 1502,
  "releasedAt": "2026-10-25T09:45:38Z",
  "architecture": "Apple Silicon (arm64)",
  "minSystemVersion": "14.0",
  "dmg": {
    "filename": "HEAV3NS-CODE-macOS-arm64.dmg",
    "url": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.dmg",
    "versionedUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.dmg",
    "canonicalUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.dmg",
    "sha256": "59f74f4c8d0a1d4e6eab03f86a154c660113c3c5ad08fbcb88f59eceea0fa5a1",
    "sizeBytes": 76371869,
    "sizeFormatted": "73M"
  },
  "zip": {
    "filename": "HEAV3NS-CODE-macOS-arm64.zip",
    "url": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.zip",
    "versionedUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.zip",
    "canonicalUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.zip",
    "sha256": "ab21e594240d527cdd8e7b73220aba9e0cfafedc567edabd5636677f4bbfb7fd",
    "sizeBytes": 55803077,
    "sizeFormatted": "53M"
  },
  "architectures": {
    "arm64": {
      "dmg": {
        "filename": "HEAV3NS-CODE-macOS-arm64.dmg",
        "url": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.dmg",
        "versionedUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.dmg",
        "canonicalUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.dmg",
        "sha256": "59f74f4c8d0a1d4e6eab03f86a154c660113c3c5ad08fbcb88f59eceea0fa5a1",
        "sizeBytes": 76371869,
        "sizeFormatted": "73M"
      },
      "zip": {
        "filename": "HEAV3NS-CODE-macOS-arm64.zip",
        "url": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.zip",
        "versionedUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.zip",
        "canonicalUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-arm64.zip",
        "sha256": "ab21e594240d527cdd8e7b73220aba9e0cfafedc567edabd5636677f4bbfb7fd",
        "sizeBytes": 55803077,
        "sizeFormatted": "53M"
      }
    },
    "x86_64": {
      "dmg": {
        "filename": "HEAV3NS-CODE-macOS-x86_64.dmg",
        "url": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-x86_64.dmg",
        "versionedUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-x86_64.dmg",
        "canonicalUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-x86_64.dmg",
        "sha256": "6136710c5c90539e3348a8f426645dff6eca758439f591af86f5779a60dfb9f4",
        "sizeBytes": 79495437,
        "sizeFormatted": "76M"
      },
      "zip": {
        "filename": "HEAV3NS-CODE-macOS-x86_64.zip",
        "url": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-x86_64.zip",
        "versionedUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-x86_64.zip",
        "canonicalUrl": "https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/HEAV3NS-CODE-macOS-x86_64.zip",
        "sha256": "c4f0c8b32b76ae727f350f73f25b1ad0501237055d500eb6e8ed3a847178c73f",
        "sizeBytes": 57751149,
        "sizeFormatted": "55M"
      }
    }
  },
  "oneLineCommand": "curl --proto '=https' --proto-redir '=https' -fsSL https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/v15.0.2/install.sh | bash -s -- v15.0.2",
  "verifyCommand": "printf '%s  %s\\n' '59f74f4c8d0a1d4e6eab03f86a154c660113c3c5ad08fbcb88f59eceea0fa5a1' \"$HOME/Downloads/HEAV3NS-CODE-macOS-arm64.dmg\" | shasum -a 256 --check",
  "isLiveUpdated": false,
  "isLoading": true
};

const CACHE_KEY = 'heav3ns_latest_release_v3';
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

  if (typeof data.version !== 'string' || !/^v?\d+\.\d+\.\d+$/.test(data.version)) return null;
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

  const architectures: ReleaseManifest['architectures'] = {};
  const rawArchitectures = data.architectures as Record<string, Record<string, unknown>> | undefined;
  for (const arch of ['arm64', 'x86_64'] as const) {
    const raw = rawArchitectures?.[arch];
    if (!raw) continue;
    const parsed: Partial<Record<'dmg' | 'zip', ReleaseAsset>> = {};
    for (const kind of ['dmg', 'zip'] as const) {
      const value = raw[kind] as Record<string, unknown> | undefined;
      if (!value || typeof value.filename !== 'string' || value.filename !== `HEAV3NS-CODE-macOS-${arch}.${kind}`
          || typeof value.sha256 !== 'string' || !/^[a-f0-9]{64}$/i.test(value.sha256)
          || typeof value.url !== 'string' || value.url !== `https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/download/${versionTag}/${value.filename}`) continue;
      parsed[kind] = {
        filename: value.filename, url: value.url, versionedUrl: value.url, canonicalUrl: value.url,
        sha256: value.sha256, sizeBytes: Number(value.sizeBytes) || 0, sizeFormatted: String(value.sizeFormatted || ''),
      };
    }
    if (parsed.dmg && parsed.zip) architectures[arch] = { dmg: parsed.dmg, zip: parsed.zip };
  }

  const oneLineCommand = (data.oneLineCommand as string) || DEFAULT_RELEASE.oneLineCommand;
  const verifyCommand =
    (data.verifyCommand as string) ||
    `echo "${dmg.sha256}  $HOME/Downloads/HEAV3NS-CODE-latest.dmg" | shasum -a 256 --check`;

  return {
    architectures,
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

export function selectReleaseArchitecture(release: ReleaseManifest, architecture: 'arm64' | 'x86_64'): ReleaseManifest {
  const assets = release.architectures?.[architecture];
  if (!assets) return release;
  return {
    ...release, ...assets,
    architecture: architecture === 'arm64' ? 'Apple Silicon (arm64)' : 'Intel (x86_64)',
    verifyCommand: `printf '%s  %s\\n' '${assets.dmg.sha256}' "$HOME/Downloads/${assets.dmg.filename}" | shasum -a 256 --check`,
  };
}
