# Plate Spotter

A license plate puzzle arcade for passengers and parked players. Puzzle serials are fictional; State Road Trip also includes covered reference photos. No account, backend, or external runtime dependencies.

- **Plate Spotter:** read all four digits from left to right and identify the pattern; letters supply a light word or acronym clue.
- **Hidden Equation:** ignore letters for the math and use exactly four digits, once each and in order. For example, `1236AR` hides `1 + 2 + 3 = 6`. Multi-digit numbers and standard order of operations are allowed.
- **Plate Connections:** group 16 plates into four full-digit pattern families. A near miss tells you if three plates belong together.
- **Odd Plate Out:** identify the plate that breaks the shared four-digit rule.
- **State Road Trip:** match passenger formats from all 50 states or guess the design from 10 sourced plate examples with the state names covered. See [image credits](PHOTO-CREDITS.md). Earn state stamps, revisit misses, and open a source for each answer. Not a registry of every current format or specialty plate. The opening round follows the [California DMV’s 2026 sequence bulletin](https://www.dmv.ca.gov/portal/file/25vin12-pdf/).
- **Daily Drive:** three shared, date-seeded puzzles with one attempt each and a spoiler-free share card. A new drive starts at midnight Pacific.

Practice points, streaks, pattern discoveries, state stamps, and today's Daily Drive progress are saved only in this browser. Daily answers don't affect practice scores. Reset scores clears only practice points and streaks.

## Run locally

Open `index.html` from the full project folder (keep `state-photos.js` alongside it), or serve the repository with `python3 -m http.server 8000` and visit `http://localhost:8000`. The static site can be served directly from the root of `main` on GitHub Pages.

## Tests

Run `node --test tests/game.test.cjs` to check puzzle math, uniqueness, Daily Drive determinism, and all 50 state quiz entries.
