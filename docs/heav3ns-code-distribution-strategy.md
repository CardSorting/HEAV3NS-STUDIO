# HEAV3NS-CODE distribution strategy

## Current release

HEAV3NS-CODE 15.0.2 (native build 1502, bundled engine 15.0.1) is public.
Both Apple Silicon and Intel apps and DMGs are Developer ID signed, notarized,
and stapled. The release requires macOS 14 or later.

- Source: https://github.com/CardSorting/HEAV3NS-CODE/tree/v15.0.2
- Packages, ZIPs, installer and checksums: https://github.com/CardSorting/HEAV3NS-CODE-Releases/releases/tag/v15.0.2
- Website: https://heav3ns.com/code and https://heav3ns.com/download
- Native updates: signed architecture-specific appcasts in the public release repository.
- Legacy Apple Silicon bridge: https://releases.heav3ns.com/appcast.xml
- Compatibility aliases and latest.json: releases.heav3ns.com, backed by R2.

## Download and install

The website selects Apple Silicon or Intel and binds downloads and verification
to that architecture's immutable GitHub release URL and SHA-256. The normal DMG
installation and verified terminal installer keep Gatekeeper enabled.

Canonical `/download/dmg` and `/download/zip` links resolve the current verified
release; add `?arch=x86_64` for Intel. These aliases are handled in `src/worker.ts`.
Do not add static `_redirects` rules for download aliases: static asset redirects
run before the Worker and would bypass architecture selection. `/code/download`,
`/download/latest`, `/download/mac-arm64` and `/releases/latest.{dmg,zip}` remain
compatible aliases. Download redirects are not cached.

The installer is copied from the native source repository's verified installer.
It checks architecture, checksums, app identity, Developer Team and Gatekeeper;
it refuses a running app or downgrade and preserves the previous app.

## Updates and future releases

Release the complete signed app, including Node and the engine, through Sparkle.
The existing Ed25519 signing key remains in the Keychain. Keep old feed clients
working through the signed legacy bridge. Workspaces must be idle and saved before
an update restart. Unsigned engine hot-updates are retired.

Follow `docs/desktop/DISTRIBUTION.md` in the native source repository to prepare,
notarize and publish both architectures. Publish complete verified packages first,
then signed architecture feeds, then the R2 manifest and legacy feed. Refresh the
website's verified fallback metadata and installer, build/check, deploy, and test
the live redirects for both architectures. Never replace existing public assets.

## Verification record

Native source release: b19e458; follow-up tooling and verification: 174e0d2.
Public signed feeds: f348af3. Both native 1501-to-1502 update fixtures installed
the exact release executables; tests covered menus and persisted preferences.
232 native tests and 462 desktop runtime tests passed (one existing pending),
along with 15 installer/feed tests. Intel execution was verified under Rosetta;
physical Intel and macOS 14 were not available for direct testing.

Website production build, type/format checks and download policy checks pass.
Live verification covers architecture-bound download links and SHA-256 commands,
signing instructions, public metadata and installer-byte equality.
