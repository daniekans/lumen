import { matrixCells, type Answer, type CheckResult, type Response } from './answers'
import { createRng } from './rng'
import { evaluate, parseTex, variablesOf, type Node } from './texEval'

const parse = (tex: string): Node | undefined => {
  const trimmed = tex.trim()
  if (!trimmed) return undefined
  try {
    // A decimal comma (as typed in Portuguese, for example) reads as a decimal point.
    return parseTex(trimmed.replace(/(\d),(\d)/g, '$1.$2'))
  } catch {
    return undefined
  }
}

const value = (node: Node, values: Record<string, number> = {}) => {
  try {
    const v = evaluate(node, values)
    return Number.isFinite(v) ? v : undefined
  } catch {
    return undefined
  }
}

const toNumber = (node: Node | undefined) =>
  node && variablesOf(node).size === 0 ? value(node) : undefined

const close = (a: number, b: number, tolerance?: number) =>
  Math.abs(a - b) <= (tolerance ?? Math.max(1e-9, 1e-9 * Math.abs(b)))

/**
 * Two expressions are equivalent when they agree at enough random points of their common domain.
 * Points where either side is undefined (division by zero, log of a negative) are skipped. With
 * `upToConstant`, they must differ by the same constant at every point instead, and `given` may
 * name that constant C (read as 0).
 */
export const equivalent = (
  expected: Node,
  given: Node,
  ranges: Readonly<Record<string, readonly [number, number]>> = {},
  upToConstant = false,
): boolean | 'unknown-variable' => {
  // Variables of the expected answer, plus any declared in `ranges` (e.g. when the answer is a
  // constant but an equivalent form may still mention x).
  const vars = [...new Set([...variablesOf(expected), ...Object.keys(ranges)])]
  const extra = upToConstant && !vars.includes('C') ? ['C'] : []
  if ([...variablesOf(given)].some((v) => !vars.includes(v) && !extra.includes(v)))
    return 'unknown-variable'
  const rng = createRng(1234)
  const namesC = extra.length > 0 && variablesOf(given).has('C')
  const apart = (u: number, v: number) => Math.abs(u - v) > 1e-6 * Math.max(1, Math.abs(u))
  let agreed = 0
  let offset: number | undefined
  let stepC: number | undefined
  for (let i = 0; i < 60 && agreed < 8; i++) {
    const point: Record<string, number> = Object.fromEntries(
      vars.map((v) => {
        const [lo, hi] = ranges[v] ?? [-3, 3]
        return [v, rng.float(lo, hi)]
      }),
    )
    const a = value(expected, point)
    const b = value(given, extra.length ? { ...point, C: 0 } : point)
    // C must enter as a constant: changing it shifts the answer by the same amount everywhere.
    const b1 = namesC ? value(given, { ...point, C: 1 }) : b
    if (a === undefined || b === undefined || b1 === undefined) continue
    offset ??= upToConstant ? b - a : 0
    stepC ??= b1 - b
    if (apart(a + offset, b) || apart(stepC, b1 - b)) return false
    agreed++
  }
  return agreed >= 5
}

/** Evaluates a TeX expression at the given variable values (used by tests and checks). */
export const evaluateTex = (tex: string, values: Record<string, number> = {}) => {
  const node = parse(tex)
  return node ? value(node, values) : undefined
}

/** Answers may start with "y =" (e.g. a tangent line); only the right-hand side is compared. */
const stripLhs = (tex: string) => tex.replace(/^\s*y\s*=/, '')

const unreadable: CheckResult = { verdict: 'invalid', issue: { kind: 'unreadable' } }

/**
 * The components of a vector typed as (3, -1), [3, -1], 3, -1 or a column matrix, in order.
 * Undefined entries stand for components that could not be read.
 */
export const vectorComponents = (tex: string): (number | undefined)[] => {
  const s = tex
    .trim()
    .replace(/^\\begin\{[pb]?matrix\}([\s\S]*)\\end\{[pb]?matrix\}$/, '$1')
    .replace(
      /^(?:\\left)?(?:\(|\[|\\lbrack|\\lparen)([\s\S]*?)(?:\\right)?(?:\)|\]|\\rbrack|\\rparen)$/,
      '$1',
    )
  return s
    .split(/,|;|\\\\|&/)
    .filter((part) => part.trim())
    .map((part) => toNumber(parse(part)))
}

/**
 * Each entry of a typed matrix against the answer, in the answer's shape: true when right, false
 * when wrong, undefined when empty or not a number.
 */
export const matrixEntries = (
  answer: Extract<Answer, { kind: 'matrix' }>,
  tex: string,
): (boolean | undefined)[][] => {
  const cells = matrixCells(tex)
  return answer.rows.map((row, i) =>
    row.map((expected, j) => {
      const v = toNumber(parse(cells[i]?.[j] ?? ''))
      return v === undefined ? undefined : close(v, expected, answer.tolerance)
    }),
  )
}

export const checkAnswer = (answer: Answer, response: Response): CheckResult => {
  switch (answer.kind) {
    case 'choice':
      return 'choice' in response
        ? { verdict: response.choice === answer.correct ? 'correct' : 'incorrect' }
        : unreadable
    case 'self':
      return 'self' in response ? { verdict: response.self ? 'correct' : 'incorrect' } : unreadable
    case 'number': {
      if (!('tex' in response)) return unreadable
      const node = parse(response.tex)
      if (!node) return unreadable
      const v = toNumber(node)
      if (v === undefined)
        return variablesOf(node).size
          ? { verdict: 'invalid', issue: { kind: 'not-a-number' } }
          : { verdict: 'invalid', issue: { kind: 'undefined-value' } }
      return { verdict: close(v, answer.value, answer.tolerance) ? 'correct' : 'incorrect' }
    }
    case 'list': {
      if (!('tex' in response)) return unreadable
      const items = response.tex
        .split(/,|;|\\,/)
        .filter((s) => s.trim())
        .map((s) => toNumber(parse(s)))
      if (items.length === 0 || items.some((v) => v === undefined))
        return { verdict: 'invalid', issue: { kind: 'list-format' } }
      const remaining = [...answer.values]
      for (const v of items as number[]) {
        const i = remaining.findIndex((r) => close(v, r, answer.tolerance))
        if (i < 0) return { verdict: 'incorrect' }
        remaining.splice(i, 1)
      }
      return remaining.length === 0
        ? { verdict: 'correct' }
        : {
            verdict: 'incorrect',
            issue: { kind: 'more-to-find', remaining: remaining.length },
          }
    }
    case 'vector': {
      if (!('tex' in response)) return unreadable
      const items = vectorComponents(response.tex)
      if (items.length === 0 || items.some((v) => v === undefined))
        return { verdict: 'invalid', issue: { kind: 'list-format' } }
      if (items.length !== answer.values.length)
        return {
          verdict: 'invalid',
          issue: { kind: 'vector-length', expected: answer.values.length },
        }
      return {
        verdict: items.every((v, i) => close(v!, answer.values[i]!, answer.tolerance))
          ? 'correct'
          : 'incorrect',
      }
    }
    case 'matrix': {
      if (!('tex' in response)) return unreadable
      const entries = matrixEntries(answer, response.tex)
      for (const [i, row] of entries.entries()) {
        const j = row.indexOf(undefined)
        if (j >= 0)
          return { verdict: 'invalid', issue: { kind: 'matrix-entry', row: i + 1, col: j + 1 } }
      }
      const wrong = entries.flat().filter((ok) => !ok).length
      return wrong === 0
        ? { verdict: 'correct' }
        : { verdict: 'incorrect', issue: { kind: 'wrong-entries', count: wrong } }
    }
    case 'expression': {
      if (!('tex' in response)) return unreadable
      const expected = parse(answer.tex)
      if (!expected) throw new Error(`Invalid expected answer: ${answer.tex}`)
      const given = parse(stripLhs(response.tex))
      if (!given) return unreadable
      const result = equivalent(expected, given, answer.ranges, answer.upToConstant)
      if (result === 'unknown-variable') {
        const allowed = [
          ...new Set([
            ...variablesOf(expected),
            ...Object.keys(answer.ranges ?? {}),
            ...(answer.upToConstant ? ['C'] : []),
          ]),
        ]
        return {
          verdict: 'incorrect',
          issue: { kind: 'unknown-variable', allowed },
        }
      }
      return { verdict: result ? 'correct' : 'incorrect' }
    }
  }
}
