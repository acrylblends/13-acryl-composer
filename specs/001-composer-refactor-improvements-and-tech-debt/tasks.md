# Tasks: Composer UX refactor and debt

Legend: **P0** must ship for 0.10.0 · **P1** next · **P2** after · proof is what closes the item.

## P0 — one document, one context

- [ ] **T001** `document.js`: pure model `{ key, mode, sections, melody, style, bpm }`, `serialize`/`parse`, versioned. *Proof: unit tests, round-trip.*
- [ ] **T002** Migrate the Compose progression, Chart text, Hook takes and melody into the document; delete `state.progression`/`state.melody` duplicates. *Proof: switching screens keeps an edit; Playwright assertion.*
- [ ] **T003** Persist the document on every change (debounced), restore on load. *Proof: reload test in `acceptance/`.*
- [ ] **T004** Context bar: key, mode, tempo, style, in the shell above the screens; every screen reads it. *Proof: screenshot of each screen with the bar.*
- [ ] **T005** Focus mode: a toggle that collapses the wheel/key panels and gives the roll the height; remembered per user. *Proof: screenshot of both states; no layout JS.*

## P0.5 — global search

- [ ] **T005b** Global search in the shell: the title and description of every screen, plus the chord symbols and numbers of the current document; `/` focuses it, ↑/↓ moves, Enter opens, Esc closes. *Proof: keyboard script; a screenshot of the open results.*

## P1 — inspector and keyboard

- [ ] **T006** Inspector rail: the selected chord's numbers, function, voicings, alternatives. *Proof: screenshot + one test of the data it shows.*
- [ ] **T007** Inspector actions: revoice (drop-2, open), substitute (tritone, relative), borrow. *Proof: tests per action on the chord model; screenshot.*
- [ ] **T008** Command palette (`/` or `cmd-k`): screens, transport, generate, export. *Proof: palette command table tested; keyboard walkthrough.*
- [ ] **T009** Shortcuts: `space` play/stop, `1`–`5` screens, `esc` closes palette/inspector. *Proof: Playwright keyboard script.*

## P2 — editing and drag

- [ ] **T010** Chart: click a bar, edit its chords in place, insert/delete bars, hear the bar. *Proof: interaction test; screenshot.*
- [ ] **T011** Drag a chord from Pack onto a bar/flight. *Proof: Playwright drag test.*
- [ ] **T012** Undo/redo over document actions. *Proof: unit tests on the history stack.*

## P3 — the generators Tonal.js has and we lack

- [ ] **T013** Voicings: drop-2, open, shell, quartal, from any chord. *Proof: tests against known voicings; inspector.*
- [ ] **T014** Reharmonizer: per-bar suggestions ranked by function distance. *Proof: tests on a ii–V–I and a modal tune.*
- [ ] **T015** Walking bass: quarter notes, approach notes, chromatic. *Proof: tests; style menu.*
- [ ] **T016** Scale harmonizer: melody → chord per note with voices. *Proof: tests; Hook screen.*

## P4 — the surface

- [ ] **T017** Refresh demo (MP4 + GIF) and all store screenshots to the new shell. *Proof: live assets.*
- [ ] **T018** Docs: Inspector, Focus mode, Keyboard, Voicings pages. *Proof: docs portal build.*
- [ ] **T019** Acceptance walkthrough script for a clean profile. *Proof: `acceptance/walkthrough.md` run twice.*

## Debt ledger (append-only)

- [ ] **D001** `app.js` is ~1,300 lines; split into `screens/`, `transport.js`, `inspector.js`. *Proof: no behaviour change, tests green.*
- [ ] **D002** `index.ts` shell is one template string; move screens to `screens/*.html` or JSX. *Proof: same DOM ids, tests green.*
- [ ] **D003** The `state` cell `composer.command` has no schema; add validation at the boundary.
- [ ] **D004** No e2e in CI; add the Playwright walkthrough as a job (headless Chrome).
- [ ] **D005** Version drift: a release touches `blend.yaml`, `package.json`, lock, registry, tag — script it (`scripts/release.mjs`).
