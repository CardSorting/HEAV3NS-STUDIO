# Cinematics

`/cinematics` is the two-film HEAV3NS overview. Each film has a dedicated watch page using the existing identity. See [DESIGN.md](./DESIGN.md) for the scoped design record.

Supplied films, in viewing order:

1. [GALX EMERGES — the intro](https://www.youtube.com/watch?v=hE0DeU8icsA): `/cinematics/watch/intro`.
2. [The Emergence — the founder’s story](https://www.youtube.com/watch?v=QodPtKa62KQ): `/cinematics/watch/founders-story`.

Overview actions, episode rows, rail items, and previous/next controls are normal links. Legacy `/cinematics#intro` and `/cinematics#founders-story` links redirect to the corresponding watch routes. Unknown episode slugs return 404.

Desktop watch pages place the episode rail on the left and the film in the central stage. On mobile, the film comes first and the rail follows below. The artwork poster requires explicit play/resume before loading the real YouTube iframe API. The empty player mount is hidden until activation. There is no playback modal or automatic episode advance.

Implemented: loading/error/retry states, direct YouTube links, local progress and resume, start over, completion feedback, normal Back/Forward navigation, persisted theater width preference, episode URL copying with selectable-input fallback, focus indicators, and reduced-motion support. Durations come from the player; no ratings, release dates, or other metadata are invented. Browser storage is optional. Entering cinematics pauses the site soundtrack.

Build and serve at `http://localhost:3000`:

```sh
npm run build
npm run start
```

With Playwright and Google Chrome installed, run the browser checks in a second terminal. The script explicitly launches Playwright’s `chrome` channel:

```sh
node scripts/check-cinematics.cjs
```

If Playwright is installed outside this project, set `PLAYWRIGHT_MODULE` to its module path:

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright node scripts/check-cinematics.cjs
```

The mocked YouTube checks cover dedicated routes, inline playback, reload/resume, start over, theater mode, completion, episode navigation, Back/Forward, retry, URL copying, legacy links, invalid routes, corrupt storage, responsive overflow, mobile film-first ordering, and page errors. Synthetic duration is test data only. The script also opens an unmocked page and checks that the real YouTube iframe becomes ready after explicit play; this requires network access to YouTube’s iframe API and `youtube-nocookie.com` and an embeddable video. Iframe readiness alone does not prove audible or visible playback.

Verification: typecheck, production build, and mocked browser checks passed, including a click near the artwork corner. A separate real YouTube probe verified iframe readiness after clicking the central Play control; full audiovisual playback was not verified. Final reviewer disposition: **ship**. The pre-activation mount interaction finding is resolved. Small support type and scoped selected colors/radii are intentional advisories documented in DESIGN.md.

Watch refinement: theater mode now places episodes below an expanded film stage. Start over works before resume; retry uses the latest saved playback position. Completion offers Play next episode and Watch again inside the screen, with no automatic advance. A disclosure documents native YouTube keyboard controls. Browser coverage includes theater expansion, end-screen fit at 320/390/1440px, replay and retry position.

Pattern references: [YouTube keyboard controls](https://support.google.com/youtube/answer/7631406?hl=en) inform the shortcut disclosure; [Netflix continuation preferences](https://help.netflix.com/en/node/121518) inform keeping episode continuation an explicit viewer choice. The page retains HEAV3NS artwork, type and colors.
