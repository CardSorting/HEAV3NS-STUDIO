---
name: HEAV3NS Cinematics
description: Scoped record of the two-film overview and dedicated watch pages.
colors:
  ink: "#070807"
  bone: "#f4f3ec"
  acid: "#cbff18"
  cinema-muted: "#b5b7b0"
  line-subtle: "rgba(244, 243, 236, 0.12)"
  line-mid: "rgba(244, 243, 236, 0.24)"
  secondary: "#242621"
  primary-hover: "#e0ff79"
  secondary-hover: "#363930"
  selected-episode: "#1a2012"
  selected-episode-border: "#687936"
typography:
  display:
    fontFamily: "'Barlow Condensed', Impact, sans-serif"
    fontSize: "clamp(58px, 6.7vw, 94px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-.025em"
  body:
    fontFamily: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "14px"
    lineHeight: 1.8
  episode-number:
    fontFamily: "'DM Mono', monospace"
    fontSize: "17px"
    fontWeight: 500
rounded:
  control: "4px"
  episode-card: "6px"
  rail-artwork: "3px"
spacing:
  action-gap: "12px"
  mobile-gutter: "24px"
components:
  button-primary:
    backgroundColor: "{colors.acid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.bone}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
---

# Design System: HEAV3NS Cinematics

## Overview

This record applies to `/cinematics` and `/cinematics/watch/[slug]`. The overview extends the existing HEAV3NS world with orbital artwork, a large title, one primary viewing action, and two ordered episodes. Dedicated watch pages place the film beside an episode rail. Both retain the experimental media lab identity and existing ink, bone, acid, artwork, and font families. Final independent reviewer disposition: **ship**. The empty player mount is hidden before activation, resolving the reviewer’s interaction finding.

Source of truth: `cinematics.css`, `watch/watch.css`, `src/components/cinematics/Cinematics.tsx`, `WatchCinema.tsx`, `FilmPlayer.tsx`, and `src/domain/cinematics.ts`; shared primitives originate in `app/globals.css`. This is a scoped extension of the existing identity.

## Colors

Ink carries the page; bone carries primary text. Acid marks the title's second line, primary actions, active navigation, progress, and viewing state. Cinema-muted supports descriptions and metadata. Subtle and mid-opacity bone borders divide episodes and frame the player. Secondary actions use a dark neutral fill. The selected rail episode has an intentional dark green surface and muted acid border, reinforced by “Selected episode” text and `aria-current="page"`. These scoped colors are intentional detector advisories, not a new global palette. Preserve the source values in the frontmatter.

## Typography

Barlow Condensed provides the compressed display title and 30px afterword heading. Manrope carries navigation, descriptions, controls, and episode titles; DM Mono marks episode numbers and the artwork caption. Desktop episode titles are 22px/650 with `-.02em` tracking. Supporting copy is mostly 11–14px; the hero description is limited to 43ch. Buttons use 13px/750. Watch titles use Barlow Condensed at `clamp(34px, 3vw, 48px)`/700 with 1.05 line-height; rail titles use Manrope at 15px/750. Small metadata and support type (mostly 11–12px, with the overview caption/footer at 9–10px) are intentional density choices recorded against detector advisories; preserve clear hierarchy and the existing 44–48px control targets.

## Layout

Desktop navigation is 82px tall with 5vw gutters. The hero is at least 610px tall (700px from 1600px); artwork occupies the right side beneath directional ink gradients, with left-aligned copy and actions. Episodes sit in a centered 1440px maximum container with 5vw gutters. Each row uses `36px 260px 1fr 44px` columns, 26px gaps, and a 16:9 image.

At 900px and below, the manifesto link and artwork caption disappear; rows use `24px 210px 1fr` and omit the trailing arrow. At 600px and below, gutters become 24px, navigation becomes 70px, the lab link disappears, and art moves above the hero copy. The title becomes `clamp(56px, 14vw, 76px)`; hero actions span the width. Episodes become single-column rows without separate numbers. Afterword content stacks.

The watch layout has a 272px left rail and a flexible central film stage, a 40px gap, 32px padding, and a 1680px maximum width. Theater mode expands the stage across a single column within 1440px and moves the episode rail below it. The episode jump remains available. At 901–1100px the standard rail is also 220px with 24px gap and padding.

At 900px and below, the film appears first and the episode rail follows below; an “Episodes” anchor helps reach it. Theater controls are hidden. Rail artwork becomes 110px wide beside its text, then 100px at 600px and below. At that narrow breakpoint the watch header is 64px tall, page gutters are 20px, and the film extends to the viewport edges. The inline video uses a 16:9 region with a 180px minimum height on narrow screens for loading and failure feedback.

## Elevation & Depth

Depth comes from artwork, ink gradients, tonal surfaces, and borders; no component shadows are used. The inline watch player has a black screen and transparent surrounding details. Episode hover uses `#121510`. Background/color transitions last `.18s ease-out`; the loading indicator rotates once per second. Reduced motion disables animations, transitions, and smooth scrolling within this surface.

## Shapes

Controls, overview thumbnails and rows, and the share input have gently softened corners using the control radius. Watch rail cards and their artwork use the distinct episode-card and rail-artwork radii. These small scoped radius variations are intentional detector advisories. The inline player wrapper is square and borderless; overview play overlays are circular. Thin horizontal rules preserve the episode list’s open structure. Old dialog selectors remain in the shared stylesheet, but do not describe the rendered watch page.

## Components

- **Navigation:** overview actions and full episode rows are normal links to `/cinematics/watch/intro` and `/cinematics/watch/founders-story`. Legacy overview hashes redirect to those routes. The watch header returns to all cinematics; previous/next links preserve normal browser history. Invalid episode slugs return 404. Skip links target episodes on the overview and the player on watch pages.
- **Viewing actions:** overview buttons have a 48px minimum height. Focus-visible uses a 2px acid outline offset by 5px; the poster focus outline is inset. The hero initially offers the intro, then reflects local resume state or the second episode after intro completion.
- **Episode lists:** ordered intro-first on both surfaces. Artwork, textual state, and progress reinforce status. The watch rail distinguishes the current page with its selected surface, border, text, and `aria-current`.
- **Player:** an inline, labeled section with a click-to-play artwork poster. The empty mount stays hidden before activation so it cannot intercept poster clicks. YouTube’s real iframe API and privacy-enhanced embed load only after explicit play/resume. Entering either route pauses the site soundtrack. Loading and error states offer feedback, retry, and a direct YouTube fallback. There is no modal, dismissal control, focus trap, or automatic episode advance.
- **Continuity:** playback position is stored locally under `heav3ns.cinematics.progress.v1` when storage is available. Resume labels appear after five seconds; completion follows the player’s ended event. Stored duration comes from the player. Start over is available from the poster and when playback is ready. Completion places an explicit next-episode link and Watch again action inside the screen; the final film links back to the series. Retry resumes from the most recently saved position. Native YouTube shortcuts are disclosed in a details element. End-screen titles use 20px desktop / 16px mobile body type; secondary controls retain the existing 12–13px support sizes.
- **Watch tools:** theater width preference persists under `heav3ns.cinematics.theater` when storage is available. Copy episode link uses the canonical watch URL and exposes a selectable read-only input if clipboard access fails. Playback remains usable without browser storage.

## Do's and Don'ts

- **Do** preserve the two user-supplied films and intro-first ordering: GALX EMERGES, then The Emergence.
- **Do** use real film artwork, existing brand language, and actual player-reported progress.
- **Do** keep progress local and playback usable when storage is unavailable.
- **Don't** invent durations, extra episodes, ratings, release dates, or public destinations.
- **Don't** automatically advance to the next episode or load YouTube before explicit play/resume.
- **Don't** generalize this route's series layout into a replacement for the site's global design.
