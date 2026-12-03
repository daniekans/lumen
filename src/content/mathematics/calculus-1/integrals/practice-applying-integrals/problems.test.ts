import { describe, expect, it } from 'vitest'
import { integrate } from '@/lib/math'
import { testProblemSet } from '@/lib/practice/testing'
import { problems, QUINTILES, SLICE_OPTIONS, SLICINGS } from './problems'

type Fn = (x: number) => number

const N = 200000

/** Integral of f over [a, b], numerically, for the checks below. */
const I = (f: Fn, a: number, b: number) => integrate(f, a, b, N)

/** The x where f(x) = target on [a, b] for increasing f, by bisection. */
const solveIncreasing = (f: Fn, target: number, a: number, b: number) => {
  let [lo, hi] = [a, b]
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (f(mid) < target) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

describe('Practice: applying integrals', () => {
  it('generate valid problems with independently verified answers', () => {
    testProblemSet(problems, (g, p) => {
      const d = p.data ?? {}
      const a = p.answer
      if (g.id === 'proof-mvt-integrals') {
        expect(a.kind).toBe('self')
        return
      }
      if (g.id === 'choose-variable') {
        if (a.kind !== 'choice') throw new Error('expected a choice')
        expect(a.options).toEqual([...SLICE_OPTIONS])
        // Count the curve switches along each slicing, apart from the stored answer: a slicing
        // with no switch is one integral.
        const SWITCHES: readonly (readonly [number, number])[] = [
          [1, 0],
          [0, 1],
          [1, 0],
          [0, 0],
          [0, 0],
        ]
        const [inX, inY] = SWITCHES[d.i!]!
        const want = inX === 0 && inY === 0 ? 2 : inX === 0 ? 0 : 1
        expect(a.correct).toBe(want)
        expect(SLICINGS[d.i!]!.answer).toBe(want)
        return
      }
      if (a.kind !== 'number') throw new Error('expected a number')
      const near = (want: number, digits = 6) => expect(a.value).toBeCloseTo(want, digits)
      switch (g.id) {
        case 'displacement-distance': {
          const v: Fn = (t) => d.sgn! * d.m! * (t - d.r!)
          near(d.fam === 0 ? I(v, 0, d.T!) : I((t) => Math.abs(v(t)), 0, d.T!), 5)
          break
        }
        case 'net-change':
          if (d.fam === 0) near(d.V0! + I((t) => d.a! - d.b! * t, 0, d.T!))
          else near(d.C0! + I((t) => d.a! - d.b! * t * t, 0, d.T!))
          break
        case 'energy': {
          const E = I((t) => d.a! + d.b! * t, 0, d.T!)
          near(d.fam === 0 ? E : E / d.T!)
          break
        }
        case 'average-value': {
          const [f, lo, hi]: [Fn, number, number] = [
            [(x: number) => d.c! * x * x + d.d!, 0, d.b!],
            [(x: number) => d.A! * Math.sin(x), 0, Math.PI],
            [(t: number) => d.a! + d.b! * t - d.c! * t * t, 0, d.H!],
          ][d.fam!] as [Fn, number, number]
          near(I(f, lo, hi) / (hi - lo))
          break
        }
        case 'mvt-c': {
          // c from f(c) = average, solved apart from the generator, and inside the interval.
          const [f, lo, hi]: [Fn, number, number] = [
            [(x: number) => x * x, d.a!, d.b!],
            [(x: number) => x ** 3, 0, d.b!],
            [(x: number) => d.m! * x + d.n!, d.a!, d.b!],
          ][d.fam!] as [Fn, number, number]
          const avg = I(f, lo, hi) / (hi - lo)
          const sign = d.fam === 2 && d.m! < 0 ? -1 : 1
          const c = solveIncreasing((x) => sign * f(x), sign * avg, lo, hi)
          expect(c).toBeGreaterThanOrEqual(lo)
          expect(c).toBeLessThanOrEqual(hi)
          near(c, 4)
          break
        }
        case 'area-x': {
          const f: Fn = (x) =>
            -d.k! * x * x + (d.k! * (d.r1! + d.r2!) + d.m!) * x + d.c! - d.k! * d.r1! * d.r2!
          const gl: Fn = (x) => d.m! * x + d.c!
          // The curves meet at r1 and r2, and the area is the integral of |f - g| between.
          expect(f(d.r1!) - gl(d.r1!)).toBeCloseTo(0, 9)
          expect(f(d.r2!) - gl(d.r2!)).toBeCloseTo(0, 9)
          near(I((x) => Math.abs(f(x) - gl(x)), d.r1!, d.r2!))
          break
        }
        case 'area-y': {
          const left: Fn = (y) => y * y + d.s!
          const right: Fn = (y) => (d.r1! + d.r2!) * y + d.s! - d.r1! * d.r2!
          expect(left(d.r1!)).toBeCloseTo(right(d.r1!), 9)
          expect(left(d.r2!)).toBeCloseTo(right(d.r2!), 9)
          near(I((y) => Math.abs(right(y) - left(y)), d.r1!, d.r2!))
          break
        }
        case 'crossing': {
          const [f, gl, lo, hi]: [Fn, Fn, number, number] = [
            [(x: number) => x ** 3, (x: number) => d.k! ** 2 * x, -d.k!, d.k!],
            [Math.sin, Math.cos, 0, Math.PI],
            [(x: number) => x * x, (x: number) => x, 0, d.b!],
          ][d.fam!] as [Fn, Fn, number, number]
          near(
            I((x) => Math.abs(f(x) - gl(x)), lo, hi),
            d.fam === 1 ? 2 : 5,
          )
          break
        }
        case 'gini-table': {
          // Five equal groups: G = sum |s_i - s_j| / (2 n^2 mean), the mean absolute difference.
          const sh = QUINTILES[d.i!]!.map((v) => v / 100)
          const mean = sh.reduce((x, y) => x + y, 0) / sh.length
          let total = 0
          for (const x of sh) for (const y of sh) total += Math.abs(x - y)
          near(total / (2 * sh.length ** 2 * mean), 9)
          break
        }
        case 'gini': {
          const L: Fn = d.fam === 0 ? (q) => q ** d.k! : (q) => d.a! * q + (1 - d.a!) * q * q
          near(2 * I((q) => q - L(q), 0, 1))
          break
        }
        default:
          throw new Error(`No verification for ${g.id}`)
      }
    })
  })
})
