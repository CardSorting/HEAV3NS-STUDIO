# NOVA distribution strategy

Status as of 2026-10-25: **2.0.0 is published at [GitHub Releases](https://github.com/CardSorting/NOVA-Releases/releases/tag/v2.0.0).**

## Completed release preparation

NOVA 2.0.0 is signed, notarized, and stapled. The Apple Silicon and Intel builds both pass Gatekeeper verification. Apple’s app and DMG notarization logs for both architectures report `Accepted`.

The release artifacts live in `/Users/bozoegg/Downloads/NOVAV2-main/build/release`:

| Mac | Primary download | Alternate download |
| --- | --- | --- |
| Apple Silicon | `v2.0.0-arm64/Nova-macOS-arm64.dmg` | `v2.0.0-arm64/Nova-macOS-arm64.zip` |
| Intel | `v2.0.0-x86_64/Nova-macOS-x86_64.dmg` | `v2.0.0-x86_64/Nova-macOS-x86_64.zip` |

Each architecture directory contains `SHA256SUMS.txt`, `app-notarization.json`, and `dmg-notarization.json`. The release root also contains a combined checksum manifest. Preserve these artifacts and logs as release evidence. Use checksums of the final stapled archives; notarization submission hashes can differ from final archive hashes.

## Distribution channels

- GitHub Releases in public `CardSorting/NOVA-Releases` hosts versioned release files and release notes.
- HEAV3NS `/nova` is the discovery and download page. It resolves public stable releases from GitHub, offers an explicit architecture choice, and uses the DMG as the primary download with ZIP as an alternative.
- The terminal installer remains a secondary option. The page pins it to the displayed semantic version and shows it only when the matching ZIP and checksum manifest are attached.

Normal installation is: download the matching DMG, open it, drag `Nova.app` to Applications, and launch normally. NOVA distribution instructions should not prescribe quarantine removal or a Gatekeeper bypass for these notarized builds.

## Publication and verification procedure

1. Confirm the intended `v2.0.0` source tag, clean source checkout, and matching remote tag in the NOVAV2 repository. Preserve existing work; resolve any mismatch before publishing.
2. From that repository, run `bash scripts/macos/publish_release.sh` when publication is authorized. The existing publisher rechecks checksums, DMG staples, app signatures, Gatekeeper assessment, app staples, version, and architectures. It stages both DMGs, both ZIPs, `install.sh`, and one combined `SHA256SUMS.txt` in a draft, checks asset names, and then makes the release public. Running this script publishes online.
3. Review the published release notes and retain the Apple notarization logs with the release record. The publisher uploads archives, the version-specific installer, and checksums; notarization logs remain in the local release evidence.
4. Download all four public archives and compare them with the combined checksum manifest. Validate installation and launch for each architecture on an appropriate Mac, including a browser-downloaded copy subject to quarantine.
5. Verify `/nova` discovers the public release, both processor selections resolve to the correct DMG and ZIP, checksum links work, and the version-pinned terminal installer source exists at the published tag. Deploy the HEAV3NS changes through its normal release process.

## Website discovery and failure states

The page can report completed signing and notarization while clearly separating package readiness from public availability. Download URLs come from actual public GitHub assets. If none are found, explain that the prepared release is awaiting publication and link to GitHub Releases. Lookup failures retain retry and direct-release-page actions.

## Verified updates

The source repository `CardSorting/NOVAV2` stays private. The public distribution
repository has its own release tag, documentation, and installer; its tag does not
identify an application-source commit. The notarization record identifies original
build-source commit `a4978ab61ddae4e5f38511903bcc427426494157` with local packaging
changes. The completed tooling is recorded in the private source `v2.0.0` tag.
The previously notarized app packages are published unchanged.

`install.sh --check` discovers the highest complete stable semantic version without
changing the app. Normal installation verifies checksums, archive version, native
architecture, bundle identity, Apple Developer Team `C35F6CCNLU`, and Gatekeeper
acceptance. It updates the existing app location, prevents downgrades and concurrent
replacement, refuses a running app, and keeps the prior bundle for rollback.
The website also selects the highest complete stable semantic version, so partial
uploads and newly published older versions cannot displace the current release.

NOVA 2.0.0 has no built-in automatic app updater. A future signed/notarized release
can introduce Sparkle 2 with a separate Ed25519 signing key, a public HTTPS appcast,
opt-in checks, a manual check command, and user-approved installation after work is
saved. See the public [update strategy](https://github.com/CardSorting/NOVA-Releases/blob/main/UPDATES.md).

Publication verification: all four public archives and the installer were downloaded
without credentials and passed the public SHA-256 manifest. The downloaded Apple Silicon and Intel apps passed the pinned Developer Team and
bundle-identity requirement and Gatekeeper assessment. Both public DMG staples
validated.

HEAV3NS production deployment on 2026-10-25:

- Website source: `94a6299` in `CardSorting/HEAV3NS-STUDIO`.
- Cloudflare Worker version: `1defcc04-1ba7-4525-939a-ec5afefe0ba7`.
- Both `https://heav3ns.com/nova` and `https://www.heav3ns.com/nova` serve the new page.
- Live Chrome verification passed release discovery, both architecture choices,
  DMG/ZIP/checksum links, the version-pinned installer, desktop/mobile layout,
  and absence of browser runtime errors.
- Local production-build checks also passed empty-release recovery, GitHub rate-limit
  recovery, and highest-complete-version selection. Production build, project type
  and formatting checks, and the deployment dry run passed.

A complete installation from the public installer into a temporary Applications
directory passed. A second run skipped the already-installed version without
replacement. Nine focused installer tests, three bundle-installation tests, and
56 Studio JavaScript tests passed. The source and distribution repositories retain
the tested update policy; native auto-updates remain a documented future release.
