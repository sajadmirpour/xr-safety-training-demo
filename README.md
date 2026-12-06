# Day 1 on Site: XR Safety Training Demo

INFT-3103 Emerging Technologies, Presentation 3 (Demo Showcase), Group 1.

A 2D, browser-based prototype of our XR safety training concept for hazardous workplaces.

## The flow

The player is **Alex**, a new hire with a staffing agency, on two placements in one day.

1. **Start screen**, with an optional "traditional training" briefing for contrast, and a picker to jump straight to one site.
2. **Shift 1: Construction site.** Find 7 hidden hazards (the audience can call them out while the presenter clicks). Every find shows *why it's dangerous* and *how to fix it*. Then two decisions: a crane load swinging over a coworker, and a coworker about to climb an unsafe ladder.
3. **Shift complete** screen with that shift's score.
4. **Shift 2: Warehouse.** Find 7 more hazards (forklift blind spot, overloaded racking, climbing on boxes, blocked fire exit, oil spill, unsafe lifting, damaged pallet). Then one decision: a forklift reversing toward a coworker wearing earbuds.
5. **Results:** combined score out of 2000, a card per shift, and any missed hazards with their fixes.
6. **"From this demo to VR":** reachable from the results screen or the start screen. It has a section menu and covers: today vs VR, flip cards showing how each hazard would work in a headset, what VR adds, a VR session step by step, a realistic path, hardware options, how a pilot would be measured, and risks plus things to get right (privacy, accessibility, keeping content current).

## Run it

No install and no build step. Open `index.html` in any modern browser (double-click it). It works offline.

Optional, to test on a phone on the same network:

```powershell
python -m http.server 8123
```

then open `http://localhost:8123` in a browser.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and the two inline SVG scenes (construction site, warehouse) |
| `style.css` | Styling, matched to the poster (purple/green, neon headings) |
| `app.js` | Game logic: both scenarios, hints, scoring, decisions, sound, results |

## Presenting tips

- **Presenter view** (on by default) enlarges text for a projector. Untick it for solo play.
- **Hint** shows a yellow dashed outline for 4 seconds and costs 25 points.
- **Sound** is generated in the browser (no audio files). Use the button at bottom-right to mute it.
- **Scoring:** each site is worth up to 1000: 100 per hazard plus 300 from its decisions (construction: two decisions of 150/50/0; warehouse: one decision of 300/100/0), minus 25 per hint and 5 per wrong click. Both shifts together: up to 2000.
- **Short on time?** Use the picker on the start screen to run just one site.

## Editing the content

Each site's hazards, feedback text and decisions are plain data in the `SCENARIOS` list at the top of `app.js` (the slide-style briefing is `TRAD`).
Each hazard's clickable area is an invisible rectangle in the `hits` group at the bottom of that site's SVG in `index.html`.

## Sharing

The project is static files, so it can be hosted anywhere that serves static pages, for example GitHub Pages (repo Settings > Pages > deploy from the `main` branch, root folder).
Note that GitHub Pages sites are public even when the repo is private on most plans.
