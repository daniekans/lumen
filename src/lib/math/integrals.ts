import { integrate, type Fn } from './calculus'
import type { Vec2 } from './vec2'

/**
 * The exact sum 1^p + 2^p + ... + n^p for p = 0, 1, 2 or 3, from the closed forms
 * n, n(n + 1)/2, n(n + 1)(2n + 1)/6 and (n(n + 1)/2)^2. n is a whole number; 0 gives 0.
 */
export const sumOfPowers = (n: number, p: 0 | 1 | 2 | 3) => {
  if (!Number.isInteger(n) || n < 0) throw new Error(`sumOfPowers needs a whole n, got ${n}`)
  const t = (n * (n + 1)) / 2
  switch (p) {
    case 0:
      return n
    case 1:
      return t
    case 2:
      return (n * (n + 1) * (2 * n + 1)) / 6
    case 3:
      return t * t
  }
}

/**
 * Values of the accumulation function A(x) = ∫_a^x f(t) dt at each of the ascending points
 * `xs`. Each value adds a Simpson integral over the gap from the previous point, so a grid of
 * hundreds of points costs about as much as one integral (at least 400 Simpson pieces per unit of x). Points left of `a` give negative
 * integrals of positive f, as the reversed bounds say.
 */
export const accumulate = (f: Fn, a: number, xs: readonly number[], perGap = 4): number[] => {
  const out: number[] = []
  let prevX = a
  let total = 0
  for (let i = 0; i < xs.length; i++) {
    const x = xs[i]!
    if (i > 0 && x < prevX) throw new Error('accumulate needs ascending points')
    const n = Math.max(perGap, Math.ceil(Math.abs(x - prevX) * 400))
    total += x === prevX ? 0 : integrate(f, prevX, x, n)
    out.push(total)
    prevX = x
  }
  return out
}

/** A piece of the region between two graphs where one stays on top. */
export interface SignedRegion {
  /** +1 where f is above g (positive area), -1 where it is below. */
  sign: 1 | -1
  /** The piece's interval, from crossing to crossing (or to an end). */
  from: number
  to: number
  /** A closed outline: along f from left to right, then back along g. */
  points: Vec2[]
}

/**
 * Splits the region between y = f(x) and y = g(x) on [a, b] into pieces where f - g keeps one
 * sign, cutting at the crossings (found by linear interpolation between samples, then refined by
 * bisection). With g = 0 the pieces are the parts above and below the axis.
 */
export const signedRegions = (
  f: Fn,
  g: Fn = () => 0,
  a: number,
  b: number,
  samples = 240,
): SignedRegion[] => {
  if (!(b > a)) return []
  const d = (x: number) => f(x) - g(x)
  const xs = Array.from({ length: samples + 1 }, (_, k) => a + ((b - a) * k) / samples)
  // The cut points: both ends and every sign change of f - g.
  const cuts = [a]
  for (let k = 0; k < samples; k++) {
    const x0 = xs[k]!
    const x1 = xs[k + 1]!
    const d0 = d(x0)
    const d1 = d(x1)
    if (d0 === 0 && k > 0) cuts.push(x0)
    else if (d0 * d1 < 0) {
      let lo = x0
      let hi = x1
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2
        if (d(lo) * d(mid) <= 0) hi = mid
        else lo = mid
      }
      cuts.push((lo + hi) / 2)
    }
  }
  cuts.push(b)
  const regions: SignedRegion[] = []
  for (let i = 0; i + 1 < cuts.length; i++) {
    const from = cuts[i]!
    const to = cuts[i + 1]!
    if (to - from < 1e-12) continue
    const inner = xs.filter((x) => x > from && x < to)
    const run = [from, ...inner, to]
    const mid = d((from + to) / 2)
    if (mid === 0) continue
    regions.push({
      sign: mid > 0 ? 1 : -1,
      from,
      to,
      points: [...run.map((x): Vec2 => [x, f(x)]), ...run.reverse().map((x): Vec2 => [x, g(x)])],
    })
  }
  return regions
}
