# VIPS Campus Walk

A 3D model of the VIPS-TC campus that runs in any web browser. Walk around the
campus, enter A, B and C blocks, change floors, and jump to any room from the
"Go to" menu.

## Files

| File | What it is |
|------|------------|
| `index.html` | The whole app (3D scene, controls, menu). Uses three.js from a CDN. |
| `data/campus.js` | **Your data.** Buildings, rooms and outdoor spots. Edit this to add real classrooms. |

## Try it on your computer (Windows)

1. Unzip the folder anywhere.
2. Double-click `index.html`. It opens in your browser (needs internet for three.js).

## Put it online (pick one)

### Option 1: Netlify Drop (easiest, about 1 minute, no account needed to try)
1. Open https://app.netlify.com/drop in your browser.
2. Drag the whole `college-3d` folder onto the page.
3. You get a link like `https://something.netlify.app`. Sign up (free) to keep it permanently and rename it.

### Option 2: GitHub Pages (free, good if you want version history)
1. Create a new public repository on github.com, e.g. `vips-campus-3d`.
2. Click **Add file → Upload files**, drag in `index.html` and the `data` folder, then **Commit changes**.
3. Go to **Settings → Pages**, set *Source* to **Deploy from a branch**, branch **main**, folder **/ (root)**, and **Save**.
4. After a minute your site is at `https://<your-username>.github.io/vips-campus-3d/`.

To update later, upload the changed `data/campus.js` again; the site refreshes in a minute.

## Controls

- Drag with the mouse (or finger) to look around
- `W A S D` or arrow keys to walk, `Shift` to run
- `E` / `Q` to go up / down a floor
- `F` fly mode (pass through walls; `Space` up, `C` down)
- `B` bird's-eye view
- Click the minimap to walk to that spot
- Links to a room work too: `.../index.html#C-101`

## Adding a real room

Open `data/campus.js` and add a line to `rooms`:

```js
{ id: "C-305", name: "Data Structures Lab", block: "C", floor: 3, side: "outer", slot: 2, type: "lab" },
```

- `block`: A, B or C. `floor`: 0 is the ground floor.
- `slot`: position along the building (see the comments next to each block).
- `side`: `front`/`back` in B block, `outer`/`inner` in C block (A block has no side).
- `type`: classroom, lab, office, hall, studio or library.
- Optional `width` / `depth` in metres for a bigger room.

## What is a guess

All building sizes, floor counts, positions, and every room name are estimates
from one aerial photo. Real floor plans, a room list per floor, or a few photos
inside each block will make it accurate.
