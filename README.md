# RF Engineering: Complete Mastery Roadmap

A static website for a six-level RF engineering curriculum. It covers RF fundamentals, transmission lines, S-parameters, amplifiers, filters, mixers, PLLs, antennas, RF systems, RFIC/MMIC design, electromagnetic simulation, measurement, and research topics. Topics 55–79 add DSP, SDR, radar, acoustic-wave devices, MEMS, packaging, OTA testing, and other specialties.

## Structure

- `index.html`: single-page app shell.
- `js/roadmap-data.js`: all curriculum content as data (levels, sections 1–54, supplementary topics 55–79, specializations, projects, references, targets).
- `js/app.js`: renders the data. Routes use the URL hash (`#/level/1` through `#/level/6`, `#/supplementary`, `#/resources`).
- `css/style.css`: layout and styling.

No build step or dependencies are needed.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server, for example:

```
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing content

Change `js/roadmap-data.js`. Each section has a `no`, a `title`, and an `items` array. Supplementary sections also have `levels` and `priority`.

## Notes

This is a study guide. Verify design values against datasheets, simulation, and measurement. The reference links point to publisher home pages; check them before relying on them.
