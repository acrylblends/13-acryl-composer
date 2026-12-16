# Feature Specification: Tonal.js parity

**Feature Directory**: `specs/002-tonal-parity/`
**Status**: Active
**Authority**: `specs/001-.../constitution.md`, the Tonal apps index (https://tonaljs.github.io/tonal/apps/)
**Input**: the twelve apps of the Tonal collection and the audit of 2026-12-16 in `specs/001-.../tasks.md`.

## Objective

Recover every capability the reference collection offers, expressed in the twelve-number system (1 = C … 12 = B,
sharps only). The measure is parity of capability, not of code: a Tonal app is adopted when the composer can do the
same musical work, from the UI and from the agent, in numbers.

## Status of the twelve apps

| App | State | Task |
|---|---|---|
| Chord finder | adopted (Identify, both directions) | — |
| Scale chords | adopted — 92 scales, thirds/fourths/seconds, sizes 3–5 | — |
| Key explorer | adopted — four key types, secondary dominants with their ii, substitutes, chord scales | — |
| Chart reader | partial — repeats, endings, D.S. and Coda play; per-symbol analysis remains | T066 |
| Scale families | adopted — nine families, 63 modes side by side, chord-fit filter | — |
| Scale harmonizer | partial — stacked chords per note; interval harmonies missing | T068 |
| Voicings | partial — per-chord; no progression voice leading or tensions | T069 |
| Rhythm patterns | adopted — Euclidean, claves, metrics, meters | — |
| Note patterns | partial — Hook contours only | T071 |
| Walking bass | adopted — root/third/fifth/approach line | — |
| Reharmonizer | partial — per-chord alternatives; chart-level missing | T073 |
| Song roadmap | partial — sections, bars, pivots as a module | T074 |

**Adopted: 7 / 12.** Partial: 5. Missing: 0 apps, but their depth is the work.

## In scope

- Each row above, with the proof named in `tasks.md`.
- The catalogue of scales (T063) is a prerequisite for T064, T067 and T068.
- The chart reader's repeats and endings (T065) are a prerequisite for T071 and T074.

## Out of scope

- Code or data copied from Tonal (the MIT package may be consulted; nothing is vendored).
- Audio → chords (a separate milestone).
- A DAW: mixing, automation, multiple songs at once.

## Acceptance

Every task in `tasks.md` closed with its proof; the docs have a section and a screenshot per adopted app; the parity
table above shows 12 adopted.
