# erictliu.com

Static personal site. No build step — `index.html` and `support.js` are served
as-is. (`draw.js`/`draw.css` are a prebuilt vendored bundle; see Draw mode.)
`isola/` is the island world behind the ENTER door; see The door. `vendor/` is React
18.3.1 (MIT), the same files unpkg.com serves, which `support.js` loads: the page is
blank until it runs, so it comes from here.

## Draw mode

The `DRAW` button in the panel closes it and lays a transparent
[drawesome](https://github.com/benjitaylor/drawesome) canvas over the whole
page — the site itself is the paper, and the portrait keeps tracking the pen.
`SAVE MASTERPIECE ↓` exports a PNG of the page as it looks that instant
(background, portrait mid-pose, name) with the drawing on top. `DONE` or `Esc`
leaves; minimizing the toolbar hides the pills with it.

`draw.js` + `draw.css` are React + drawesome (MIT) bundled by
`tools/draw-bundle/build.sh`, lazy-loaded on first use so the page itself stays
light. To change the overlay (tools, placement, export), edit
`tools/draw-bundle/entry.jsx`, run the build script, and bump the `V` constant
in `openDraw()` in `index.html` — that string busts the old cached bundle.

## Local preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Background music

`DANCE MODE` plays `music.mp3`, and falls back to the built-in synth beat if
that file is missing or will not play.

Current track: **Back To You (UK Garage)** by JayStacksBeats, from Pixabay
under the [Pixabay Content License](https://pixabay.com/service/license-summary/)
(free for commercial use, no attribution required). Re-encoded from 256 kbps to
128 kbps to halve the download.

To swap it out:

1. Drop the file in this folder (`.mp3`, `.m4a`, and `.ogg` all work), and
   re-encode if it is much over ~3 MB:
   `ffmpeg -i in.mp3 -b:a 128k -ar 44100 music.mp3`
2. In `index.html`, update the `MUSIC` config near the top of the script.
   `bpm` and `offset` place the beat grid the head bobs on — `offset` is where
   the first beat lands, in seconds. Getting these right is what makes the
   bop land on the beat rather than near it.

The animation reads the audio element's own clock, so it stays locked to the
track for its full length instead of drifting.

Use something you have the rights to — the repo and the site are both public.

## Deploying

Pushing to `main` publishes to GitHub Pages, live at https://erictliu.com.

## Icons and link preview

`icon.svg`, `favicon.ico`, `apple-touch-icon.png` and `og.png` are all
generated from the portrait already in `index.html` by `make-icons.mjs`,
which renders the real page in Chrome (puppeteer from `../isola-quieta`):

```bash
node make-icons.mjs
```

The favicons pose the head a little to its left; `og.png`, the link preview
(1200 x 630), is the page at its resting angle with the door, the icon row
and the links hidden. Re-run it after changing the drawing. The older
`make-icons.py` (rsvg + ImageMagick) drew a heavier, three-quarter portrait
and is no longer what ships.

## Domain

Registered at Cloudflare, which also serves the DNS. The apex has four A
records pointing at GitHub Pages (`185.199.108.153`, `.109.153`, `.110.153`,
`.111.153`) and `www` is a CNAME to `ericlucb.github.io`; `www` redirects to
the apex. All of them are **DNS only** (grey cloud) — turning Cloudflare's
proxy on stops GitHub from renewing its Let's Encrypt certificate.

`CNAME` in this repo is what binds the domain to the site. Deleting it
unbinds the domain, so leave it in place.

## The door (ENTER → Isola Quieta)

The little door with `ENTER` under it (right edge; bottom centre on a
phone) opens onto Isola Quieta, Kazuo Oga's island cottage rebuilt as a
walkable three.js world. A click swaps the word for a ring that fills with
the real download and a count; at 100 the door turns open on its hinge (a 3D
turn under the icon's own perspective, the lit room behind it) and, as the
turn ends, the world fades in over the page. The world lives in `isola/`, a
verbatim copy of the `web/` folder of
[ericlucb/isola-quieta](https://github.com/ericlucb/isola-quieta) (private).
To update it after the viewer changes, run `npm run site` in isola-quieta: it
builds the viewer, rsyncs `web/` here (README and .DS_Store excluded) and
stamps the world's tag and raw size into this page's door (`static WORLD_TAG`
/ `WORLD_BYTES`, and the phone's `WORLD_TAG_PHONE` / `WORLD_BYTES_PHONE`, in
the `Component` class), then commit `isola/` and `index.html` together.
`static MEADOW_TAG` beside them is the meadow's tag, which the door uses
only to evict older meadows from the cache; `npm run site` does not stamp
it yet, so update it when the meadow changes.

Nothing else needs bumping — the viewer cache-busts its own files with its
`BUILD` constant, and the world by its own content hash. The world is three
files: `isola/island_world.glb`, the core (~43 MB raw; the door downloads
it with the ring), `isola/island_world_phone.glb`, the same core with
halved KTX2 textures (~41 MB raw; what the door downloads on a touch
device), and `isola/island_meadow.glb`, the grass (~25 MB raw; the viewer
fetches it once the door is open and the blades grow in over a second).
Pages gzips all three; GitHub warns above 50 MB but Pages serves files up
to 100 MB. The files stay in this repo (moving them to Cloudflare R2 was
considered and rejected).

The icon row under the portrait (dance, draw, shuffle, and the gear
for the sliders and swatches) shows a word under the icon you hover; on a
phone the glyphs stand alone, the face fills the width, and DRAW's bar runs
along the bottom (draw.js no longer picks the left side in portrait; the
page scales the bar to fit). The favicons and the link preview come from `make-icons.mjs` (Chrome; the
favicons posed a little to the head's left, the preview at the page's
resting angle).

How the door works (`openDoor()` in `index.html`): nothing is fetched until
the click. Then the ENTER link becomes a small door with a ring around it
and the page starts downloading the world file that instant, from the tag
stamped in the page, while the viewer starts in an iframe at
`isola/?embed=1` behind the page. The ring counts the world's bytes against
its raw size (the host gzips it, so content-length is not the file). The
viewer's first act is to post `{isola:'v1', type:'hello', glb, bytes}` with
the exact URL it will ask for; the page answers `{isola:'ack'}` so the viewer
waits, stores the file in the Cache API (`isola-world`) under that URL for
the next visit, and hands the bytes over as a Blob with `{isola:'go'}`. (A
hello naming a different URL - the stamp here behind the viewer - restarts
the download from the viewer's URL.) The viewer decodes the file while the
ring creeps through its stages, and posts `ready`, at which point the ring holds
at 100 for a moment, the little door swings open, and once it stands open
the world fades in over the page (about three seconds in all); the
portrait's animation loop pauses and the iframe takes focus. The open door is a history
entry, so the browser's Back (or the phone's back gesture) closes it,
aborts a download still running, and restores ENTER; there is no LEAVE
button and Esc is left to the world (it pauses the mouse look). If the page
never acks, the viewer loads the world itself after
2.5 s, so `isola/` also works on its own — ENTER links there, so a cmd- or
middle-click opens the viewer in a tab of its own.

What can go wrong at the door: a browser without WebGL 2 is told at the
click (`COULD NOT OPEN`, the reason in the link's title) and nothing
downloads; an `error` from the viewer before `ready`, or 20 s with neither
a hello nor a byte of the world, shows `COULD NOT OPEN` and closes the door
once, by one Back; an `error` after the world is shown (a lost WebGL
context) is left to the viewer's own panel. While the door loads, the tab's
title carries the count. The door keeps one core and one meadow in the
cache, the current ones.
