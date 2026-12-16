/**
 * Reading a chord chart, the way a musician writes one:
 *
 *   [A] | Fmaj7 Dm7 | Gm7 C7 | Am7 D7 | Gm7 C7 |
 *   [B] | Bbmaj7 | Abm7 Db7 | Gbmaj7 | Em7 A7 |
 *
 * A section is `[X]`, a bar is between `|`, a chord is a symbol, `%` is "same as the bar before", and a bar may hold
 * two chords (split in half when it is played). Everything resolves to numbers, so the page and the agent read the
 * same chart.
 */
import { type ChordSpec, parseChord } from './engine.ts'

/** One bar: the chords it holds, in order, and whether it was a `%`. */
export interface ChartBar {
  readonly chords: ChordSpec[]
  readonly repeat: boolean
  /** The line as written, for the page to show. */
  readonly text: string
  /** The numbered ending this bar belongs to (`[1]`, `[2]`), when the chart writes one. */
  readonly ending?: number
  /** A navigation mark written on its own: `D.S.`, `D.C.`, `Fine`, `To Coda`, `Coda`. */
  readonly directive?: string
}

const DIRECTIVES = ['d.s.', 'd.c.', 'fine', 'to coda', 'coda', 'd.s. al coda', 'd.s. al fine', 'd.c. al fine']
const directiveOf = (text: string): string | undefined => {
  const lower = text.toLowerCase().trim()
  return DIRECTIVES.includes(lower) ? text.trim() : undefined
}

export interface ChartSection {
  readonly label: string
  readonly bars: ChartBar[]
}

export interface Chart {
  readonly sections: ChartSection[]
  readonly bars: number
}

const EMPTY: Chart = { sections: [], bars: 0 }

/**
 * Parse a chart. Text outside `[...]` before the first section belongs to a section labelled "A" only when it has bars;
 * unknown symbols are kept as `text` and left out of `chords`, so a typo costs one chord, not the chart.
 */
export function parseChart(input: string): Chart {
  const text = String(input ?? '')
  if (text.trim() === '') return EMPTY

  const sections: ChartSection[] = []
  let label = 'A'
  let current: ChartBar[] = []
  let previous: ChartBar | null = null
  let repeatFrom = -1
  let ending: number | undefined

  const commit = (): void => {
    if (current.length > 0) sections.push({ label, bars: current })
    current = []
    previous = null
  }

  // A section marker can sit anywhere; split the text around it, keeping the order.
  const parts = text.split(/(\[[^\]]+\])/)
  for (const part of parts) {
    const marker = /^\[([^\]]+)\]$/.exec(part.trim())
    if (marker) {
      // [1], [2] … are numbered endings inside the current section, not new sections.
      if (/^\d+$/.test(marker[1] ?? '')) {
        ending = Number(marker[1])
        continue
      }
      commit()
      label = (marker[1] ?? 'A').trim()
      ending = undefined
      continue
    }
    for (const raw of part.split(/\r?\n|\|/)) {
      let line = raw
      const endingMark = /^\s*\[(\d+)\]\s*/.exec(line)
      if (endingMark) {
        ending = Number(endingMark[1])
        line = line.slice(endingMark[0].length)
      } else if (/^\s*\[(?!\d+\])[^\]]+\]\s*/.test(line)) {
        ending = undefined
      }
      const opens = /^\s*:/.test(line)
      const closes = /:\s*$/.test(raw)
      const bar = line.replace(/\|:/g, '').replace(/:\|/g, '').replace(/^:+|:+$/g, '').trim()
      if (bar === '') {
        if (opens) repeatFrom = current.length
        continue
      }
      if (bar === '%') {
        if (previous !== null) current.push({ chords: previous.chords, repeat: true, text: '%' })
        continue
      }
      if (opens) repeatFrom = current.length
      const symbols = bar.split(/[\s,]+/).filter(Boolean)
      const chords = symbols.map((symbol) => parseChord(symbol)).filter((chord): chord is ChordSpec => chord !== null)
      const directive = directiveOf(bar)
      const built: ChartBar = { chords: directive === undefined ? chords : [], repeat: false, text: bar, directive, ending: directive === undefined ? ending : undefined }
      current.push(built)
      previous = built
      if (closes && repeatFrom >= 0) {
        // |: ... :| — play the bars between the markers twice.
        const span = current.slice(repeatFrom)
        current.push(...span.map((item) => ({ ...item, repeat: true })))
        repeatFrom = -1
      }
    }
  }
  commit()

  return { sections, bars: sections.reduce((sum, section) => sum + section.bars.length, 0) }
}
