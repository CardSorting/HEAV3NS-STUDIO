# HEAV3NS sound chip

Five original motifs now unfold over 32 bars each. The form is Arrival → Gathering → First light → Counterpoint → Open space → Rebuild → Together → Carry onward. Four-bar movements change orchestration, density, drum accents, and register; the original two-bar melodic identity remains recognizable.

- **The Return, 128 BPM:** open, bright pulse lead, restrained arrival, dotted-eighth echoes.
- **Joyzoning, 154 BPM:** bright arpeggios, syncopated kicks, sixteenth-note swing.
- **Open Systems, 136 BPM:** filtered pulse, interlocking parts, restrained swing.
- **ACI Synapse, 118 BPM:** softer triangle lead, half-time snare, wider echo space.
- **The Mandate, 144 BPM:** stronger triangle bass, marching kicks, a denser final ensemble.

Signal path: per-note envelopes and stereo panning → track low-pass filter → dry output plus tempo-synced delay with bounded feedback → master volume → gentle compressor → destination. Pitch and tempo warp remain a deliberately coupled experiment. The old “432 Hz” track title was removed because the score uses standard tuning.

Playback uses a 25ms scheduler with a 100ms lookahead on the AudioContext clock. If a tab is throttled, the scheduler skips missed wall-clock time rather than emitting a catch-up burst. Sources disconnect after ending; pause and switching apply a short de-click ramp and release scheduled voices. Pause preserves musical position. Volume and repeat preference persist when storage is available; playback never starts automatically.

The deck subscribes to engine state instead of maintaining a second playback state. It pauses on component unmount/pagehide and coordinates with mandate audio. Unsupported or blocked audio exposes a retry message. Track changes preserve paused/playing state; choosing a named track starts it. Previous restarts after the opening passage, otherwise selects the previous track. Play all cycles through the five-track score; Repeat one holds the current track. The desktop presentation features an ergonomic hardware cartridge pill with live carrier LED, 4-bar dynamic equalizer, and a worldclass hovercard popover (including 16-bar spectrum analyzer, movement timeline, quick volume/mute, and 5-movement queue navigation). On mobile devices (≤ 768px), the soundtrack deck is cleanly hidden from view to eliminate visual clutter and ensure flawless editorial hierarchy. Keyboard-accessible controls (`[SPACE]` Play, `[ESC]` Close), 44px hit targets, and Escape/minimize focus return support everyday use.

References: [MDN Web Audio best practices](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) for user-initiated playback and native controls; [Spotify track transitions](https://support.spotify.com/lr/article/tracks-transitions/) for continuity between selections. The engine uses short de-click transitions, not a simulated multi-second crossfade.

Verification: `scripts/check-chiptune.cjs` renders all five full arrangements using the shared synthesis graph into `.impeccable/review/chiptune-1.wav` through `chiptune-5.wav`. It checks finite, nonzero, non-clipping stereo output and arrangement density; real AudioContext scheduling, resume, rapid changes, album/repeat boundaries; desktop player controls at 1440px; and verifies mobile exclusion at 390/320px. Rendered audio is a technical preview, not a claim of subjective listening approval. Use `PLAYWRIGHT_MODULE` for an external Playwright installation and `BASE_URL` for the running site.

