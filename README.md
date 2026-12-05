# Day 1 on Site: XR Safety Training Demo

INFT-3103 Emerging Technologies, Presentation 3 (Demo Showcase), Group 1.

A 2D, browser-based prototype of our XR safety training concept for hazardous workplaces.
The player is **Alex**, an apprentice on their first day at a construction site. They:

1. Hunt for 7 hidden hazards in an illustrated site (the audience can call them out while the presenter clicks).
2. Get an instant **why it's dangerous** and **how to fix it** for each one.
3. Make a split-second decision when a crane load swings over a coworker.
4. See a score, a rating and how the experience ties back to the poster.

There is also an optional "traditional training" screen at the start, for contrast with the interactive version.

## Run it

No install and no build step. Open `index.html` in any modern browser (double-click it).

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
| `app.js` | Game logic: hazards, hints, scoring, decision, results |

## Presenting tips

- **Presenter view** (on by default) enlarges text for a projector. Untick it for solo play.
- **Hint** shows a yellow dashed outline for 4 seconds and costs 25 points.
- **Scoring:** 100 per hazard, up to 300 for the crane decision, minus 25 per hint and 5 per wrong click. Maximum 1000.

## Editing the content

Hazards, feedback text, the decision and its outcomes are plain data at the top of `app.js` (`HAZARDS`, `DECISION`, `TRAD`).
Each hazard's clickable area is an invisible rectangle in the `#hits` group at the bottom of the SVG in `index.html`.
