# Smart Campus Room Availability Checker

A single-page web app where a student checks whether room **B-201** is free
for a requested time slot. All data is fictional and read-only.

## Layout

- `index.html`, `src/style.css`, `src/main.ts`: page, styles, and wiring
- `src/lib/validate.ts`: input validation (AC6, AC1, AC2)
- `src/lib/availability.ts`: availability check against bookings (AC4, AC3, AC5)
- `src/data.ts`: frozen fictional room data
- `src/ui/render.ts`: UI rendering helpers (textContent only)
- `tests/availability.test.ts`, `tests/overlap.test.ts`: unit tests

## Setup

Requirements: Node.js 18+ and npm. No API keys, accounts or secrets are needed.

```bash
git clone https://github.com/ainiddin/smart-campus-room-availability.git
cd smart-campus-room-availability
npm install
```

## Commands

```bash
npm install      # install dependencies
npm test         # run the test suite
npm run dev      # start the local dev server
npm run build    # produce a production build in dist/
```

## Running tests

```bash
npm test         # runs Vitest once: tests/*.test.ts
```

Expected baseline result: `2 test files, 18 tests passed`.
The page also has a **Run tests** button (in-app runner, cases T1-T8).

## Team workflow (Practice #13)

- Every change starts with an issue (problem, expected behaviour, acceptance criteria, owner).
- Work happens on a feature branch (e.g. `fix/duration-feedback`), never directly on `main`.
- Commits reference the issue (`Refs #1`).
- A pull request is reviewed and approved by a teammate before merge; the author never self-approves.
- Merge only when `npm test` passes.

Team: Yessirkep Ainiddin (author), Sanzhar Saparkhan (reviewer).

## Project rules

See [AGENTS.md](AGENTS.md) for acceptance criteria and workflow rules.
