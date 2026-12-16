# Tasks: Tonal.js parity

The full descriptions live in `specs/001-composer-refactor-improvements-and-tech-debt/tasks.md`; this is the
milestone view. Proofs are unchanged.

## Adopted

- [x] **T072** Walking bass — root, third, fifth and a chromatic approach; a tick in the transport.
- [x] **T020** Chord finder — identify both directions (numbers ↔ chord); inversion cycling still open.

## Partial, in dependency order

1. [ ] **T063** Scale chords: any of 92 scales, triads/sevenths/quartal/second stacks, filter by type. *Proof: table test; screenshot.*
2. [ ] **T064** Key explorer: secondary and substitute dominants with their ii, chord scales, major + three minors. *Proof: tests on C major and A harmonic minor.*
3. [ ] **T067** Scale families side by side, and which modes fit a chord. *Proof: tests over major/harmonic minor.*
4. [ ] **T070** Rhythm patterns: claves and the remaining metrics. *Proof: tests for the metrics; screenshot.*
5. [ ] **T068** Harmonies in thirds, sixths and tenths under a melody. *Proof: interval tests; screenshot.*
6. [ ] **T069** Progression voicings: voice leading, tensions, rootless, So What, spread. *Proof: no voice moves more than a fifth; screenshot.*
7. [ ] **T073** Chart-level reharmonization heard in sequence, melody following. *Proof: ii–V–I and modal tune tests.*
8. [ ] **T065** Chart repeats `|: :|` done; numbered endings and D.S. al Coda remain. *Proof: playback order asserted.*
9. [ ] **T066** Chart analysis: notes, family, complexity and numeral per symbol. *Proof: table on the standard chart.*
10. [ ] **T074** Song roadmap: iReal playlists, key areas over time, pivots, named progressions. *Proof: two playlists; screenshot.*
11. [ ] **T071** Note patterns: arpeggios and cells through a chart. *Proof: 8 bars asserted; screenshot.*

## Done in 001 (carried)

T005b search · T006 inspector · T010 chart bar editing · T013 voicings · T014 alternatives · T016 per-note
harmonisation · T037–T039 timing · T041 loop · T042 prompter · T046 tracks · T047 mixer first cut · T048
instruments · T070 Euclidean generator · T072 walking bass · T065 repeats.
