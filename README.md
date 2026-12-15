# Plate Spotter

A license plate puzzle arcade for passengers and parked players. The plates are fictional. No account, backend, or external dependencies.

- **Plate Spotter:** identify the pattern in the last three digits.
- **Hidden Equation:** ignore letters and use every digit exactly once, in order. For example, `1236AR` hides `1 + 2 + 3 = 6`. Multi-digit numbers and standard order of operations are allowed.
- **Plate Connections:** group 16 plates into four pattern families. A near miss tells you if three plates belong together.
- **Odd Plate Out:** identify the plate that breaks the shared rule.
- **State Road Trip:** guess the state or match the serial format for a documented passenger issue from each of the 50 states. Earn state stamps, revisit misses, and open a source for each answer. Not a registry of every current format or specialty plate. The opening round follows the [California DMV’s 2026 sequence bulletin](https://www.dmv.ca.gov/portal/file/25vin12-pdf/).
- **Daily Drive:** three shared, date-seeded puzzles with one attempt each and a spoiler-free share card. A new drive starts at midnight Pacific.

Practice points, streaks, pattern discoveries, state stamps, and today's Daily Drive progress are saved only in this browser. Daily answers don't affect practice scores. Reset scores clears only practice points and streaks.

## Run locally

Open `index.html`, or serve the repository with `python3 -m http.server 8000` and visit `http://localhost:8000`. The static site can be served directly from the root of `main` on GitHub Pages.

## Tests

Run `node --test tests/game.test.cjs` to check puzzle math, uniqueness, Daily Drive determinism, and all 50 state quiz entries.
