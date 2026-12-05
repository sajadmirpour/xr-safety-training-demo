# Day 1 on Site: XR Safety Training Demo

INFT-3103 Emerging Technologies, Presentation 3 (Demo Showcase), Group 1.

A 2D, browser-based prototype of our XR safety training concept for hazardous workplaces.
The player is **Alex**, an apprentice on their first day at a construction site.

## The flow

1. **Start screen**, with an optional "traditional training" briefing for contrast.
2. **Knowledge check, round one:** 3 quick safety questions (skippable).
3. **Hazard hunt:** find 7 hidden hazards in an illustrated site. The audience can call them out while the presenter clicks. Every find shows *why it's dangerous* and *how to fix it*.
4. **Two decision moments:** a crane load swinging over a coworker, then a coworker about to climb an unsafe ladder. Each has a best, a risky and a poor answer.
5. **Knowledge check, round two:** the same 3 questions again, with the right answers explained.
6. **Results:** score, rating, and a before/after comparison of the two knowledge checks.
7. **"From this demo to VR":** how each part of the demo maps to a headset version, plus a realistic path and the risks from our poster.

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
| `index.html` | Page structure and the inline SVG construction-site scene |
| `style.css` | Styling, matched to the poster (purple/green, neon headings) |
| `app.js` | Game logic: hazards, hints, scoring, decisions, quiz, sound, results |

## Presenting tips

- **Presenter view** (on by default) enlarges text for a projector. Untick it for solo play.
- **Hint** shows a yellow dashed outline for 4 seconds and costs 25 points.
- **Sound** is generated in the browser (no audio files). Use the button at bottom-right to mute it.
- **Scoring (max 1000):** 100 per hazard, up to 150 per decision (150 best, 50 risky, 0 poor), minus 25 per hint and 5 per wrong click.
- The before/after quiz is a quick illustration for the demo, **not a study**. Say so when you present it.

## Editing the content

Hazards, feedback text, decisions and quiz questions are plain data at the top of `app.js` (`HAZARDS`, `DECISIONS`, `QUIZ`, `TRAD`).
Each hazard's clickable area is an invisible rectangle in the `#hits` group at the bottom of the SVG in `index.html`.

## Sharing

The project is static files, so it can be hosted anywhere that serves static pages, for example GitHub Pages (repo Settings > Pages > deploy from the `main` branch, root folder).
Note that GitHub Pages sites are public even when the repo is private on most plans.
