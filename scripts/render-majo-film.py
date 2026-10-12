#!/usr/bin/env python3
"""Render Same Sky from its shared story manifest. Requires ffmpeg and ImageMagick.

The original score is synthesized here; no external music or speech is used.
Generated character paintings stay unchanged. ImageMagick only authors typography.
Run from any directory: python3 scripts/render-majo-film.py
"""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
WORLD = json.loads((ROOT / "src/domain/majo-world.json").read_text())
DEST = PUBLIC / "media/majo"
DISPLAY = ROOT / "public/fonts/barlow-condensed-black.ttf"
BODY = Path("/System/Library/Fonts/Supplemental/Arial.ttf")
FPS = 24


def run(args):
    subprocess.run([str(value) for value in args], check=True)


def overlay(path, title, lines=(), intro=False):
    args = ["magick", "-size", "1920x1080", "xc:transparent"]
    if intro:
        args += ["-fill", "rgba(7,8,7,0.38)", "-draw", "rectangle 0,0 1919,1079",
                 "-font", DISPLAY, "-fill", "#f4f3ec", "-pointsize", "144",
                 "-annotate", "+110+235", title,
                 "-font", BODY, "-pointsize", "38", "-annotate", "+114+302", "MAJO · An illustrated character film"]
    else:
        args += ["(", "-size", "1920x460", "gradient:rgba(0,0,0,0)-rgba(0,0,0,0.9)", ")",
                 "-geometry", "+0+620", "-composite", "-font", DISPLAY,
                 "-fill", "#f4f3ec", "-pointsize", "72", "-annotate", "+110+830", title,
                 "-font", BODY, "-pointsize", "38"]
        for index, line in enumerate(lines):
            args += ["-annotate", f"+114+{905 + index * 58}", line]
    run(args + [path])


def score(path):
    # Six open, slowly changing chords. Every note has a smooth attack/release.
    chords = [(146.832, 174.614, 220, 329.628), (116.541, 146.832, 174.614, 220),
              (130.813, 174.614, 220, 293.665), (130.813, 146.832, 195.998, 261.626),
              (146.832, 174.614, 220, 329.628), (130.813, 174.614, 220, 293.665)]
    terms = []
    for block, chord in enumerate(chords):
        start = block * 9
        envelope = f"if(between(t,{start},{start+9}),pow(sin(PI*(t-{start})/9),2),0)"
        for frequency in chord:
            terms.append(f"0.042*{envelope}*(sin(2*PI*{frequency}*t)+0.12*sin(2*PI*{frequency*2}*t))")
        for beat in range(6):
            note_start = start + beat * 1.5
            frequency = chord[beat % len(chord)] * 2
            decay = f"if(between(t,{note_start},{note_start+1.5}),(1-exp(-25*(t-{note_start})))*exp(-2.8*(t-{note_start})),0)"
            terms.append(f"0.065*{decay}*(sin(2*PI*{frequency}*t)+0.18*sin(2*PI*{frequency*3}*t))")
    expression = "+".join(terms)
    run(["ffmpeg", "-hide_banner", "-loglevel", "warning", "-y", "-f", "lavfi",
         "-i", f"aevalsrc='{expression}':s=48000:d={WORLD['duration']}",
         "-af", "aecho=0.8:0.6:180|360:0.15|0.07,afade=t=in:d=2,afade=t=out:st=50:d=4,loudnorm=I=-20:TP=-3:LRA=8",
         "-t", WORLD["duration"], "-ar", "48000", "-ac", "2", path])


def render():
    for tool in ("ffmpeg", "magick"):
        if not shutil.which(tool):
            raise SystemExit(f"Install {tool} before rendering.")
    if not BODY.exists():
        raise SystemExit("Set BODY to an available readable sans font before rendering on this platform.")
    DEST.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="majo-film-") as work:
        temp = Path(work)
        opening = temp / "opening.png"
        ending = temp / "ending.png"
        overlay(opening, "SAME SKY", intro=True)
        overlay(ending, "Same sky. Different paths.", ["More tomorrow."])
        clips = []
        for index, scene in enumerate(WORLD["scenes"]):
            card = temp / f"chapter-{index}.png"
            overlay(card, scene["title"], scene["filmLines"])
            frames = scene["duration"] * FPS
            inputs = ["-loop", "1", "-framerate", FPS, "-i", PUBLIC / scene["original"].lstrip("/"),
                      "-loop", "1", "-framerate", FPS, "-i", card]
            # Small, continuous camera movement; no invented character animation.
            position = "iw-iw/zoom" if index == 0 else "(iw-iw/zoom)/2"
            base = f"[0:v]scale=2400:-1,crop=2400:1350,zoompan=z='1.025+0.045*on/{frames}':x='{position}':y='(ih-ih/zoom)/2':d=1:s=1920x1080:fps={FPS},setsar=1[scene];"
            if index == 0:
                inputs += ["-loop", "1", "-framerate", FPS, "-i", opening]
                graph = base + "[scene][1:v]overlay=enable='between(t,4,17)':shortest=1[chapter];[chapter][2:v]overlay=enable='between(t,0,3.5)':shortest=1"
            elif index == 2:
                inputs += ["-loop", "1", "-framerate", FPS, "-i", ending]
                graph = base + "[scene][1:v]overlay=enable='between(t,0,13)':shortest=1[chapter];[chapter][2:v]overlay=enable='between(t,14,18)':shortest=1"
            else:
                graph = base + "[scene][1:v]overlay=enable='between(t,0,13)':shortest=1"
            graph += f",fade=t=in:d=0.6,fade=t=out:st={scene['duration']-0.6}:d=0.6,format=yuv420p[out]"
            clip = temp / f"scene-{index}.mp4"
            run(["ffmpeg", "-hide_banner", "-loglevel", "warning", "-y", *inputs,
                 "-filter_complex", graph, "-map", "[out]", "-t", scene["duration"],
                 "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "21", "-pix_fmt", "yuv420p", clip])
            clips.append(clip)
        listing = temp / "clips.txt"
        listing.write_text("".join(f"file '{clip}'\n" for clip in clips))
        music = temp / "score.wav"
        score(music)
        run(["ffmpeg", "-hide_banner", "-loglevel", "warning", "-y", "-f", "concat", "-safe", "0",
             "-i", listing, "-i", music, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
             "-c:a", "aac", "-b:a", "160k", "-t", WORLD["duration"], "-movflags", "+faststart", DEST / "same-sky.mp4"])
    captions = ["WEBVTT", "", "00:00.000 --> 00:04.000", "[Soft instrumental music]", "Same Sky — MAJO", ""]
    transcript = ["SAME SKY — MAJO", "Illustrated short film · 54 seconds", "", WORLD["description"], "",
                  "Soft instrumental music throughout. No spoken dialogue.", "", "0:00 Opening: Same Sky — MAJO."]
    for scene in WORLD["scenes"]:
        start = 4 if scene["start"] == 0 else scene["start"]
        end = scene["start"] + scene["duration"] - (4 if scene["id"] == "night-archive" else 3)
        captions += [f"00:{start:02d}.000 --> 00:{end:02d}.000", "[Instrumental music]", scene["title"], *scene["filmLines"], ""]
        transcript += ["", f"0:{scene['start']:02d} {scene['title']}", scene["alt"], "On screen: " + " ".join(scene["filmLines"])]
    captions += ["00:50.000 --> 00:54.000", "Same sky. Different paths. More tomorrow.", "[Music fades]", ""]
    transcript += ["", "0:50 Closing: Same sky. Different paths. More tomorrow.", "The lamplight fades and the music settles.", "", WORLD["sourceNote"], ""]
    (DEST / "same-sky.vtt").write_text("\n".join(captions))
    (DEST / "same-sky-transcript.txt").write_text("\n".join(transcript))
    print(f"Rendered {DEST / 'same-sky.mp4'}")


if __name__ == "__main__":
    if "--score-only" in sys.argv:
        # Re-mix an existing render when only the score changes.
        with tempfile.TemporaryDirectory(prefix="majo-score-") as work:
            music = Path(work) / "score.wav"
            film = Path(work) / "same-sky.mp4"
            score(music)
            run(["ffmpeg", "-hide_banner", "-loglevel", "warning", "-y", "-i", DEST / "same-sky.mp4",
                 "-i", music, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac",
                 "-b:a", "160k", "-t", WORLD["duration"], "-movflags", "+faststart", film])
            shutil.copyfile(film, DEST / "same-sky.mp4")
        print("Re-mixed Same Sky with the original score.")
    else:
        render()
