---
name: MAJO Character Profile
description: The existing ink, bone, and antique gold profile system, extended into illustrated fiction and a native media collection.
colors:
  antique-gold: "#dfc16c"
  antique-gold-hover: "#f0d791"
  ink: "#070807"
  ink-soft: "#121411"
  bone: "#f4f3ec"
  silver-light: "#dde0d6"
  muted: "#b2b2a6"
  rule: "#34362e"
  artwork-canvas: "#11120f"
typography:
  display:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(64px, 7vw, 96px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  story-display:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(48px, 6vw, 72px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  gallery-display:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(48px, 6vw, 64px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "17px"
    lineHeight: 1.85
  biography-body:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "16px"
    lineHeight: 1.85
  label:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  action:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  control: "4px"
  action: "6px"
  portrait: "16px"
spacing:
  "8": "8px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "64": "64px"
components:
  primary-link:
    backgroundColor: "{colors.antique-gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.action}"
    padding: "11px 18px"
  primary-link-hover:
    backgroundColor: "{colors.antique-gold-hover}"
  text-action:
    textColor: "{colors.antique-gold}"
    padding: "10px 0"
  profile-navigation:
    textColor: "{colors.muted}"
    padding: "14px 0"
  profile-navigation-current:
    textColor: "{colors.antique-gold}"
  film-start:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
  film-start-hover:
    backgroundColor: "{colors.antique-gold}"
  gallery-filter:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  gallery-filter-selected:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
  film-chapter:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    padding: "18px 0"
  disclosure:
    textColor: "{colors.antique-gold}"
    padding: "10px 0"
  viewer-close:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    padding: "10px 12px"
  viewer-paging:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    width: "44px"
---

# Design System: MAJO Character Profile

## Overview

**Creative North Star: "The MAJO profile"**

This is a scoped record of the visual system built for `/board/majo`, `/board/majo/story`, and `/board/majo/gallery`. It extends the incumbent character profile: near-black ink, warm bone, antique gold, Barlow Condensed headings, and Manrope reading type. The identity is ceremonial but approachable. Quiet rules, generous reading space, and visible character artwork carry its warmth without competing with the text.

The biography reads as a document; the story gives paintings and prose room; the collection uses familiar page links, a native video player, and a single image dialog. This document records their shared vocabulary. It does not redefine the wider HEAV3NS identity. Page strategy and the direction contract remain in the [surface brief](../../../.impeccable/majo-world-brief.json); durable product truth remains in [PRODUCT.md](../../../PRODUCT.md).

**Key Characteristics:**

- Ink and bone establish the field; antique gold identifies navigation, links, and focus.
- Condensed headings introduce the character and chapters; Manrope supports sustained reading.
- Full-width paintings and captioned artworks supply the visual richness.
- Flat sections and restrained rules organize the document and collection.
- Familiar native controls preserve direct access to film and images.

## Colors

The interface uses one antique gold accent against warm light type and an ink field. The frontmatter records the extracted values; source custom properties remain in [global styles](../../globals.css), [biography styles](biography.css), and the [viewer styles](../../../src/components/board/MajoArtworkViewer.module.css).

### Primary

- **Antique gold:** Current profile navigation, action links, chapter timestamps, list markers, the original-fiction label, selection, and keyboard focus. Its lighter hover variant belongs to the biography's filled chat link.

### Neutral

- **Ink:** Page ground, image-viewer surface, and dark text on filled controls.
- **Bone:** Headings, principal text, and the filled film-start and selected-filter surfaces.
- **Silver light:** Biography summary and long-form biography text.
- **Muted:** Breadcrumbs, navigation at rest, metadata, captions, and supporting notes.
- **Rule:** Thin section dividers, image frames, and control outlines.
- **Ink soft:** Expanded mobile biography contents and clipboard feedback.
- **Artwork canvas:** The shared dark ground behind contained reference images and the viewer image.

**The Action Accent Rule.** Keep antique gold tied to the profile's observed links, current states, and focus treatment; let the artwork supply additional color.

## Typography

**Display font:** Barlow Condensed, with Impact and sans-serif fallbacks. **Body font:** Manrope, with system sans-serif fallbacks. DM Mono appears only in biography record code and fingerprints.

The narrow display face gives names and chapter headings a strong silhouette. The wider body face keeps facts, captions, and narrative passages clear. The frontmatter distinguishes the biography name, story title, and compact gallery title because their implemented scales differ.

- **Display:** The biography identity; below the narrowest biography breakpoint its size is fixed at 64px.
- **Story display / gallery display:** Route titles. The story keeps its authored two-line heading; gallery uses the compact variant.
- **Headline:** Story chapter, film, and collection headings. The viewer title uses a fixed 28px variant. Biography section headings use Manrope at `clamp(25px, 3vw, 32px)`, weight 650, and line-height 1.25.
- **Title:** Artwork names beneath thumbnails. Captions use 14px type with line-height 1.65.
- **Body:** Story prose, limited to 65ch. At 760px and below it becomes 16px with line-height 1.8. Biography prose uses its separate 16px role and a 74ch limit.
- **Label / action:** Small collection filters and the film-start control. Breadcrumbs, page links, and chapter links remain ordinary mixed-case text.

**The Reading Measure Rule.** Preserve the story's 65ch prose measure and its mobile type adjustment; expanding the painting does not expand the reading line.

## Layout

The site header and page share a centered outer limit of 1200px. Desktop page padding is 32px 40px 80px; at 760px and below it becomes 24px 24px 64px. Breadcrumbs wrap, and the three profile links sit in one horizontal row above a thin rule.

The biography uses a 320px portrait beside the introduction, then a 200px contents column beside the document. At 1000px these become 240px and 175px, with tighter gaps. At 760px the contents become a sticky expandable strip and the document becomes one column. At 520px the introduction becomes one column with a 104px portrait positioned beside the name.

Story paintings occupy the content width. Below each painting, the desktop reading grid uses a 1:2 title-to-prose split and a 64px gap; the gap becomes 36px at 950px. At 760px it stacks with a 24px gap. Chapter spacing changes from 72px to 48px. The opening uses compact spacing so its chapter links remain visible in the supplied 1312×644 capture.

The collection has three columns with gaps of 36px vertically and 24px horizontally, two columns at 950px, and one at 600px. Its image frame is 16:10. Scene thumbnails fill that frame; character references are contained. Full story paintings and the native film retain their landscape proportions.

The viewer is limited to `min(1160px, calc(100vw - 32px))`, with a maximum height of `calc(100dvh - 32px)` and internal scrolling. Content padding changes from 24px to 16px at 760px. Image height is capped at 64dvh on desktop and 55dvh on mobile; controls wrap and paging takes a full row on mobile.

## Elevation & Depth

The scoped interface has no authored shadow vocabulary. Thin rules, subtle surface changes, and whitespace separate sections. The native image dialog enters the top layer above an 85% black backdrop; its image remains on the same dark canvas used by collection references.

**The Flat Surface Rule.** Preserve the profile's observed tonal separation and rules rather than introducing shadowed containers into its reading and artwork surfaces.

## Shapes

Most document sections, image frames, chapter rows, and viewer controls have square corners. Collection filters and the film-start action use small corners (4px); the biography's filled chat link and copy feedback use 6px corners. Only the biography portrait has the larger 16px image radius. Borders are one pixel; the current page marker is a two-pixel underline.

The shared keyboard treatment is an antique gold outline (2px) offset from the control (5px). Buttons have a minimum height of 44px; the biography chat link has a 46px minimum. Artwork expansion and paging use small inline arrow icons, not additional text panels over the images.

## Components

### Navigation

Biography, Story, and Gallery are ordinary page links with `aria-current="page"`. At rest they are muted; hover becomes bone; the current link is gold with a gold underline. Breadcrumbs and skip links keep the page and document hierarchy explicit. Story chapter navigation uses ordinary fragment links. Biography contents are a sticky side index on desktop and an expandable sticky strip on mobile.

### Actions and filters

The biography chat link is gold with dark text; its lighter gold hover changes over 160ms. Utility links are underlined gold text and turn bone on hover. The film-start button is bone with dark text and turns gold on hover. Collection filters are transparent outlined buttons; selection fills them with bone and dark text. The active filter is exposed through `aria-pressed`, and the visible image count is a status message.

The reduced-motion rule removes scoped transitions and animation and changes document scrolling to automatic. Print styles retain document content while hiding navigation and interactive media controls.

### Native film

Same Sky uses one native video element with controls, inline playback, a 16:9 poster, `preload="none"`, and no autoplay. A visible **Play film** action sits beside the title. It focuses and reveals the existing player after user intent, resumes its current position, and becomes hidden while playing without collapsing its space. Playback also pauses the site's soundtrack. Chapter buttons seek this same player to 0, 20, and 36 seconds.

English captions, an expandable descriptive transcript, MP4 and transcript downloads, and visible load/playback error recovery accompany the player. Without JavaScript, the native video, transcript, and downloads remain usable; the start and seek buttons are hidden.

Shared story and film data live in [majo-world.json](../../../src/domain/majo-world.json). The delivered [54-second illustrated MP4](../../../public/media/majo/same-sky.mp4) uses three paintings with camera movement and authored lettering. Exact illustration prompts and production provenance live in [production.json](../../../public/media/majo/production.json). The [renderer](../../../scripts/render-majo-film.py) requires ffmpeg and ImageMagick. Its body-lettering font defaults to macOS Arial through the Python `BODY` Path constant; other platforms must edit that constant to a readable sans font. This is separate from the website's Manrope typography.

### Captioned collection

One six-image collection contains three scenes and three established character references. **All images**, **Scenes**, and **Character references** are the available filters. Each artwork is a figure with its own title, caption, meaningful alternative text, and a link to the original image. With JavaScript, that link opens the shared viewer; without JavaScript it opens the image directly and the filter buttons are hidden.

The image surface has a subtle frame and an expansion arrow in its lower-right corner. Scene previews crop to the common frame; reference previews preserve the whole artifact. The same distinction carries into the collection's responsive grid.

### Shared artwork viewer

The collection and directory integration use the same native dialog component. It has an image title, contained artwork, caption, previous/next buttons, live position count, a Close button, full-resolution access, and image download. Paging wraps within the currently supplied image set; unmodified left/right arrow keys page it. Escape, Close, and a click on the dialog's outer surface dismiss it. Focus stays inside while open and returns to the opening link on dismissal; body scrolling is restored.

### Disclosures

Native `details` and `summary` reveal biography context, responsibility scope, commission records, and the film transcript. The summary is a gold text control with a 44px minimum height; hover becomes bone. The expanded content stays in the document flow.

## Do's and Don'ts

### Do:

- **Do** reuse the scoped ink, bone, antique gold, Barlow Condensed, and Manrope system.
- **Do** keep ordinary page links and fragment links with clear current-page and current-location states.
- **Do** preserve the story's 65ch reading measure and the mobile stacking of headings and prose.
- **Do** keep captions, original-image access, downloads, keyboard focus, and meaningful native fallbacks with their media.
- **Do** preserve MAJO's established character references and keep original fiction visibly labeled.

### Don't:

- **Don't** replace the scoped reading and collection surfaces with a new visual identity or ornamental containers.
- **Don't** autoplay the film, preload its media before intent, or make the visible start action create a second player or rewind resumed playback.
- **Don't** crop full-resolution viewer artwork or character-reference previews to the scene-thumbnail treatment.
- **Don't** turn fictional vignettes or the imagined night archive into institutional records.
- **Don't** promote this scoped profile vocabulary into a global HEAV3NS design policy.
