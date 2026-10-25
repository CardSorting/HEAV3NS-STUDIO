'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import styles from './nova.module.css';

const releaseEndpoint = 'https://api.github.com/repos/CardSorting/NOVA-Releases/releases?per_page=100';
const releasesUrl = 'https://github.com/CardSorting/NOVA-Releases/releases';
const sourceUrl = 'https://github.com/CardSorting/NOVA-Releases';

type Asset = {
  name: string;
  browser_download_url: string;
  size: number;
  digest?: string | null;
};

type Release = {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  assets: Asset[];
};

type ReleaseState =
  | { kind: 'loading' }
  | { kind: 'ready'; release: Release }
  | { kind: 'empty' }
  | { kind: 'error'; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isRelease(value: unknown): value is Release {
  if (!isRecord(value) || typeof value.tag_name !== 'string' || typeof value.html_url !== 'string'
      || value.tag_name.length === 0 || value.tag_name.length > 128
      || (value.name !== null && typeof value.name !== 'string')
      || (value.published_at !== null && typeof value.published_at !== 'string')
      || value.draft !== false || value.prerelease !== false || !Array.isArray(value.assets)) return false;
  try {
    const releaseUrl = new URL(value.html_url);
    if (releaseUrl.protocol !== 'https:' || releaseUrl.hostname !== 'github.com'
        || releaseUrl.pathname.split('/').slice(1, 3).join('/') !== 'CardSorting/NOVA-Releases') return false;
  } catch {
    return false;
  }
  return value.assets.every((asset) => {
    if (!isRecord(asset) || typeof asset.name !== 'string' || typeof asset.browser_download_url !== 'string'
        || typeof asset.size !== 'number' || !Number.isFinite(asset.size)
        || (asset.digest !== undefined && asset.digest !== null && typeof asset.digest !== 'string')) return false;
    try {
      const assetUrl = new URL(asset.browser_download_url);
      return assetUrl.protocol === 'https:' && assetUrl.hostname === 'github.com'
        && assetUrl.pathname.split('/').slice(1, 5).join('/') === 'CardSorting/NOVA-Releases/releases/download';
    } catch {
      return false;
    }
  });
}

function isMacAsset(asset: Asset) {
  return /^Nova-macOS-(?:arm64|aarch64|x86_64|universal)\.(?:zip|dmg)$/i.test(asset.name);
}

function installerCommandFor(tag: string) {
  // Public releases use semantic version tags. Pinning the script to the exact
  // release shown prevents a page loaded for one version from running mutable
  // installer code from the default branch.
  if (!/^v?\d+\.\d+\.\d+$/.test(tag)) return null;
  const tagPath = encodeURIComponent(tag);
  const scriptUrl = `https://github.com/CardSorting/NOVA-Releases/releases/download/${tagPath}/install.sh`;
  return `curl --proto '=https' --proto-redir '=https' --fail --silent --show-error --location ${scriptUrl} | bash -s -- ${tag}`;
}

function architectureFor(asset: Asset) {
  const match = asset.name.match(/Nova-macOS-(arm64|aarch64|x86_64|universal)\./i);
  if (!match) return null;
  const value = match[1].toLowerCase();
  if (value === 'arm64' || value === 'aarch64') return 'Apple Silicon';
  if (value === 'x86_64') return 'Intel';
  return 'Universal';
}

function formatBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  return `${(bytes / 1024 / 1024).toFixed(0)} MB`;
}

function formatDate(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return null;
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date);
}

function sha256For(asset: Asset) {
  const value = typeof asset.digest === 'string'
    ? asset.digest.match(/^sha256:([\da-f]{64})$/i)?.[1]
    : null;
  return value?.toLowerCase() ?? null;
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [feedback, setFeedback] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback(`${label} copied`);
    } catch {
      setFeedback('Clipboard access is unavailable. Select the command to copy it.');
    }
    window.setTimeout(() => setFeedback(''), 2400);
  }

  return (
    <div className={styles.copyWrap}>
      <button className={styles.copyButton} type="button" onClick={copy} aria-label={`Copy ${label}`} title={`Copy ${label}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></svg>
      </button>
      <span className={styles.copyFeedback} aria-live="polite">{feedback}</span>
    </div>
  );
}

export default function NovaReleasePanel() {
  const [state, setState] = useState<ReleaseState>({ kind: 'loading' });
  const [retry, setRetry] = useState(0);
  const [selectedArchitecture, setSelectedArchitecture] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 9000);
    let active = true;
    setState({ kind: 'loading' });

    fetch(releaseEndpoint, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub returned ${response.status}.`);
        return response.json() as Promise<unknown>;
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('GitHub returned an unexpected release response.');
        const release = data.filter((item): item is Release => isRelease(item)
          && /^v?\d+\.\d+\.\d+$/.test(item.tag_name)
          && ['Nova-macOS-arm64.dmg', 'Nova-macOS-arm64.zip', 'Nova-macOS-x86_64.dmg', 'Nova-macOS-x86_64.zip', 'SHA256SUMS.txt', 'install.sh']
            .every((name) => item.assets.some((asset) => asset.name === name)))
          .sort((a, b) => {
            const left = a.tag_name.replace(/^v/, '').split('.').map(Number);
            const right = b.tag_name.replace(/^v/, '').split('.').map(Number);
            return right[0] - left[0] || right[1] - left[1] || right[2] - left[2];
          })[0];
        setSelectedArchitecture('');
        setState(release ? { kind: 'ready', release } : { kind: 'empty' });
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message = controller.signal.aborted
          ? 'The release lookup timed out.'
          : error instanceof Error && /GitHub returned (403|429)/.test(error.message)
            ? 'GitHub is temporarily limiting release lookups. Open the release page directly or try again in a few minutes.'
            : error instanceof Error ? error.message : 'Unknown release lookup error.';
        setState({ kind: 'error', message });
      })
      .finally(() => window.clearTimeout(timeout));

    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [retry]);

  const release = state.kind === 'ready' ? state.release : null;
  const macAssets = useMemo(() => release?.assets.filter(isMacAsset) ?? [], [release]);
  const architectures = useMemo(() => [...new Set(macAssets.map(architectureFor).filter((value) => value !== null))], [macAssets]);
  const architecture = architectures.length === 1 ? architectures[0] : selectedArchitecture;
  const archAssets = macAssets.filter((asset) => architectureFor(asset) === architecture);
  const dmg = archAssets.find((asset) => asset.name.toLowerCase().endsWith('.dmg'));
  const zip = archAssets.find((asset) => asset.name.toLowerCase().endsWith('.zip'));
  const primaryAsset = dmg ?? zip ?? null;
  const checksumAsset = release?.assets.find((asset) => asset.name.toLowerCase() === 'sha256sums.txt') ?? null;
  const digest = primaryAsset ? sha256For(primaryAsset) : null;

  const installerCommand = release ? installerCommandFor(release.tag_name) : null;
  const verificationCommand = primaryAsset && digest
    ? `printf '%s  %s\\n' '${digest}' "$HOME/Downloads/${primaryAsset.name}" | shasum -a 256 --check`
    : null;
  const date = formatDate(release?.published_at ?? null);
  const releaseLink = release?.html_url || releasesUrl;

  return (
    <section className={styles.releaseSection} id="release" aria-labelledby="release-title">
      <div className={styles.releaseIntro}>
        <p className={styles.eyebrow}>Direct release / no storefront</p>
        <h2 id="release-title">Get NOVA<br /><span>for macOS.</span></h2>
        <p>Signed and notarized builds for Apple Silicon and Intel. Choose your Mac below. NOVA 2.0.1 and later include native automatic update checks.</p>
      </div>

      <div className={styles.releaseCard}>
        <div className={styles.releaseCardHead}>
          <span className={styles.releaseBadge} aria-hidden="true">N</span>
          <div><p>CARDSORTING / NOVA RELEASES</p><h3>NOVA STUDIO · MAC RELEASE</h3></div>
          <span className={`${styles.releaseStatus} ${state.kind === 'ready' ? styles.statusReady : ''}`} role="status" aria-live="polite">
            <i />{state.kind === 'ready' ? 'RELEASE READY' : state.kind === 'loading' ? 'CHECKING RELEASES' : state.kind === 'empty' ? 'AWAITING PUBLICATION' : 'RELEASE LOOKUP FAILED'}
          </span>
        </div>

        <div className={styles.releaseContent}>
          {state.kind === 'loading' && (
            <div className={styles.releaseMessage}><span className={styles.loader} aria-hidden="true" /><p>Checking the 100 most recent public releases for a stable Mac build…</p></div>
          )}

          {state.kind === 'empty' && (
            <div className={styles.releaseMessage}>
              <h4>No complete Mac release found</h4>
              <p>No complete stable Mac release was found in the latest public releases. Open GitHub Releases to check download availability.</p>
              <div className={styles.releaseActions}><Link className={styles.secondaryButton} href={releasesUrl} target="_blank">View all releases <span aria-hidden="true">↗</span></Link><Link className={styles.secondaryButton} href={`${sourceUrl}#installation`}>Installation guide <span aria-hidden="true">↗</span></Link></div>
            </div>
          )}

          {state.kind === 'error' && (
            <div className={styles.releaseMessage}>
              <h4>Release details are unavailable</h4>
              <p>{state.message} Try again or open GitHub Releases directly.</p>
              <div className={styles.releaseActions}><button className={styles.secondaryButton} type="button" onClick={() => setRetry((value) => value + 1)}>Try again</button><Link className={styles.secondaryButton} href={releasesUrl} target="_blank" rel="noreferrer">Open GitHub Releases <span aria-hidden="true">↗</span></Link></div>
            </div>
          )}

          {state.kind === 'ready' && release && (
            <>
              <div className={styles.releaseMeta}>
                <strong>{release.name || release.tag_name}</strong>
                <span>{release.tag_name}</span>
                {date && <span>{date}</span>}
              </div>

              {architectures.length > 1 && (
                <label className={styles.architectureSelect}>
                  <span>Choose your Mac</span>
                  <select value={selectedArchitecture} onChange={(event) => setSelectedArchitecture(event.target.value)}>
                    <option value="">Select processor architecture</option>
                    {architectures.map((item) => <option value={item} key={item}>{item}</option>)}
                  </select>
                </label>
              )}

              {architectures.length === 1 && <p className={styles.architectureNote}>Build for {architecture}</p>}

              {primaryAsset ? (
                <div className={styles.releaseActions}>
                  <a className={styles.primaryButton} href={primaryAsset.browser_download_url}>
                    Download {dmg ? 'DMG' : 'ZIP'} <small>{formatBytes(primaryAsset.size)} · {architecture}</small>
                  </a>
                  {dmg && zip && <a className={styles.secondaryButton} href={zip.browser_download_url}>Download ZIP <small>{formatBytes(zip.size)}</small></a>}
                  <Link className={styles.secondaryButton} href={releaseLink} target="_blank" rel="noreferrer">Release notes <span aria-hidden="true">↗</span></Link>
                </div>
              ) : architectures.length > 1 && !architecture ? (
                <p className={styles.choiceHint}>Choose your processor above to reveal the matching download.</p>
              ) : (
                <p className={styles.choiceHint}>This release is missing a usable Mac archive. Check its release notes.</p>
              )}

              <div className={styles.releaseIntegrity}>
                <div className={styles.integrityHead}><span className={styles.integrityCheck} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 4.5 4.5L19 7" /></svg></span><div><strong>Verify before you open</strong><p>{checksumAsset ? 'Compare the downloaded archive with the published SHA-256 checksum list.' : digest ? 'GitHub reports a SHA-256 asset digest, but this release has no downloadable checksum list.' : 'This release does not provide checksum data. Review the release notes before installing.'}</p></div></div>
                <div className={styles.integrityLinks}>
                  {checksumAsset ? <a href={checksumAsset.browser_download_url}>Download SHA256SUMS.txt <span aria-hidden="true">↓</span></a> : <span className={styles.integrityUnavailable}>No checksum list is attached to this release.</span>}
                  {primaryAsset && digest && <span className={styles.digestValue}>SHA-256 <code>{digest.slice(0, 16)}…</code></span>}
                </div>
                {verificationCommand && <div className={styles.commandRow}><code>{verificationCommand}</code><CopyButton value={verificationCommand} label="verification command" /></div>}
              </div>

              <div className={styles.terminalInstall}>
                <div><strong>One-line installer</strong><p>Downloads the matching ZIP, verifies its checksum, signing identity, and Gatekeeper acceptance, then updates your existing installation or installs to <code>~/Applications</code>. Same or older versions are skipped; the previous app is kept for rollback.</p></div>
                {checksumAsset && zip && installerCommand ? <>
                  <div className={styles.commandRow}><code>{installerCommand}</code><CopyButton value={installerCommand} label="installer command" /></div>
                  <a href={`https://github.com/CardSorting/NOVA-Releases/blob/${encodeURIComponent(release.tag_name)}/install.sh`} target="_blank" rel="noreferrer">Review the installer for {release.tag_name} <span aria-hidden="true">↗</span></a>
                </> : <p className={styles.integrityUnavailable}>The version-pinned terminal installer is available for semantic-version releases that include a matching ZIP and SHA256SUMS.txt.</p>}
              </div>
            </>
          )}
        </div>
        <div className={styles.releaseFoot}>
          <span>MINIMUM SYSTEM · macOS 13</span>
          <Link href={sourceUrl} target="_blank" rel="noreferrer">RELEASE PROJECT <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
