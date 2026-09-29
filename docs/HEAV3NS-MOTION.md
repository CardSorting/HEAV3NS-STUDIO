# HEAV3NS Motion System — Horizon acquisition

The institution reveals itself through registration. A carrier arrives; type takes physical space; a photographic field opens; one survey crosses it; the composition holds. The three descending signal bars, acid survey line, paired shutters, and desert evidence are the recognisable grammar even without the wordmark.

## Inspection and scope

- Preserve: the ink/bone/acid palette, Barlow Condensed typography, machine labels, archival markings, real route structure, Utah image artifacts, soundtrack, and the interactive compositions.
- Meaningful surfaces: the opening identification, environmental observation, navigation through the nine compositions, and physical-object selection. Avoid an entrance animation on every section.
- Constraints: Next.js 14 / React 18 / TypeScript; no animation dependency; shared global CSS used by other routes; image assets originally around 1 MB; existing audio is opt-in. The homepage previously had no semantic h1 and its chapter controls had no layout styles.
- The refinement is scoped to home. Existing story routes and their aesthetic are preserved. The home retains the brand's confirmed category, “experimental media lab.”

## Vocabulary

| Primitive | Meaning | Duration |
| --- | --- | --- |
| Cut | A signal changes state, with no dissolve | 120 ms |
| Index | A selected material moves into its inspection position | 320 ms |
| Register | A line or registration mark establishes a boundary | 640 ms |
| Weight | Monumental typography arrives against a fixed baseline | 960 ms |
| Acquire | Paired shutters open around the photographic horizon | 1440 ms |
| Hold | The evidence remains still so people can look | Final 2.45 seconds, then indefinitely |

The canonical easing is `cubic-bezier(0.16, 1, 0.3, 1)`. The wordmark uses a slightly heavier deceleration. The survey and progress line are linear. No bounce, elastic settling, or hover levitation.

## The 7.2-second score

1. 0–0.64 s: listening; the carrier establishes a horizontal axis.
2. 0.52–1.67 s: the wordmark arrives with a tightly grouped, 192 ms optical sequence.
3. 1.55–2.99 s: the aperture opens; the landscape settles very slowly inside it.
4. 2.15–3.95 s: a single acid line surveys the field.
5. 2.80–4.20 s: corners register; the evidence label resolves; the transmission is online.
6. 4.75–7.20 s: still image and type; only the score's progress finishes.
7. Afterward: hold. A small masthead carrier acknowledges the observation cadence once per 12 seconds. The hero never loops automatically.

The labels describe the authored visual sequence, not a live backend, measured network latency, or live camera feed. Coordinates are the Utah reference already used by the About route. The image is an existing HEAV3NS artifact. The sequence is intentionally deterministic so a capture is repeatable.

## Implementation

- `src/domain/motion.ts`: timing tokens, phase boundaries, and reusable native-animation tracks.
- `src/components/motion/MotionSystem.tsx`: system preference, persisted pause, document visibility, shared control.
- `src/components/motion/useMotionSequence.ts`: one native timeline, in-view suspension, replay, and cleanup. No per-frame React state, animation library, scroll handler, canvas, or WebGL.
- `src/components/motion/HorizonSequence.tsx`: the same composition on the homepage and broadcast surface.
- `app/home.css`: homepage navigation, rhythm, and material-selection feedback.

All content is visible in server-rendered HTML. Reduced motion shows a composed final frame. Pause freezes the current native timeline and all homepage CSS loops; a saved pause preference opens on the readable final frame. Animation suspends while the sequence is offscreen or the document is hidden. Native scroll remains available throughout. Sound is never started by motion.

The black Barlow face is served locally so identification does not depend on a font service. The photographic source is reused as a 211 KB WebP, down from a 904 KB JPEG.

## Broadcast and export

- `/broadcast`: standalone landscape score, with replay and pause.
- `/broadcast?frame=portrait`: composition adapted to vertical media.
- `/broadcast?brand=0`: inspect the visual grammar without the wordmark.
- Append `&capture=1` (or `?capture=1`) for a clean frame that fills the viewport.

`scripts/export-broadcast.cjs` samples the native timeline deterministically and pipes frames into ffmpeg. It accepts `--portrait`, `--unmarked`, and `--output path.mp4`. Set `BASE_URL` for a different local server or `PLAYWRIGHT_MODULE` for an existing Playwright installation. No production dependency is added. Default output is an 8-second, 1280 × 720, 30 fps H.264 MP4; portrait is 720 × 1280. All typography is live browser type, so future broadcasts can extend the score rather than recreate it in a film editor.

Future sequence: mechanically indexed artifacts could pass across the same survey axis, with one hard-cut human trace before the institutional statement. Keep it a separate score, with the same acquisition/registration/hold primitives.

## Verification

- Production build and TypeScript validation pass. First-load JavaScript: home 119 KB; broadcast 97.9 KB, including the shared Next.js runtime. No runtime dependency was added.
- Chrome checks pass at 1440 × 900, 768 × 1024, 390 × 844, and 320 × 740. They cover pause/resume/replay, persisted pause, offscreen suspension, reduced motion, navigation, artifact selection, soundtrack focus restoration, horizontal overflow, and content with JavaScript disabled.
- Landscape and portrait capture frames fit their target viewports. Keyframe screenshots and final homepage views are in `.impeccable/review/motion/`.
- The soundtrack sits in document flow during the opening and docks after the visitor enters another composition, so it does not cover the opening text or action.
