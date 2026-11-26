import { describe, expect, it } from 'vitest'
import { derivative, integrate } from '@/lib/math'
import { evaluateTex } from '@/lib/practice'
import { testProblemSet } from '@/lib/practice/testing'
import { CHOICES, problems } from './problems'

type Fn = (x: number) => number

/** The odd terms of the symmetry problem, in the generator's order. */
const ODD: Fn[] = [
  (x) => x ** 3 * Math.cos(x),
  (x) => x * Math.exp(x * x),
  (x) => x ** 5,
  Math.sin,
  (x) => x / (1 + x ** 4),
]

/**
 * The integrand of each indefinite problem, from its data, written apart from the generators.
 * The answer must have it as derivative at sampled points of the answer's range.
 */
const integrandOf = (id: string, d: Readonly<Record<string, number>>): Fn => {
  switch (id) {
    case 'power-linear':
      return (x) => (d.m! * x + d.c!) ** d.n!
    case 'power-inside':
      return d.deg === 2
        ? (x) => d.k! * x * (x * x + d.c!) ** d.n!
        : (x) => d.k! * x * x * (x ** 3 + d.c!) ** d.n!
    case 'exponential':
      return [
        (x: number) => d.k! * x * Math.exp(d.a! * x * x),
        (x: number) => Math.exp(d.m! * x + d.c!),
        d.trig === 0
          ? (x: number) => Math.exp(Math.sin(x)) * Math.cos(x)
          : (x: number) => Math.exp(Math.cos(x)) * Math.sin(x),
      ][d.fam!]!
    case 'trigonometric':
      return [
        (x: number) => Math.sin(x) ** d.n! * Math.cos(x),
        (x: number) => d.k! * Math.sin(d.m! * x),
        (x: number) => d.k! * x * Math.cos(x * x),
        Math.tan,
      ][d.fam!]!
    default:
      return [
        (x: number) => (d.k! * (2 * x + d.b!)) / (x * x + d.b! * x + d.c!),
        (x: number) => Math.log(x) ** d.n! / x,
        (x: number) => 1 / (x * Math.log(x)),
      ][d.fam!]!
  }
}

describe('Practice: substitution', () => {
  it('generate valid problems with independently verified answers', () => {
    testProblemSet(problems, (g, p) => {
      const d = p.data ?? {}
      const a = p.answer
      switch (g.id) {
        case 'power-linear':
        case 'power-inside':
        case 'exponential':
        case 'trigonometric':
        case 'logarithmic': {
          if (a.kind !== 'expression') throw new Error('expected an expression')
          const [lo, hi] = a.ranges!.x!
          const F: Fn = (x) => evaluateTex(a.tex, { x })!
          const f = integrandOf(g.id, d)
          for (let k = 1; k <= 4; k++) {
            const x = lo + ((hi - lo) * k) / 5
            const want = f(x)
            expect(Math.abs(derivative(F, x, 1e-5) - want)).toBeLessThan(
              1e-5 * Math.max(1, Math.abs(want)),
            )
          }
          break
        }
        case 'definite': {
          if (a.kind !== 'number') throw new Error('expected a number')
          const [f, lo, hi]: [Fn, number, number] = [
            [(x: number) => x * (x * x + 1) ** d.n!, 0, d.b!],
            [(x: number) => Math.sin(x) ** d.n! * Math.cos(x), 0, Math.PI / 2],
            [(x: number) => Math.log(x) ** d.n! / x, 1, Math.E],
            [(x: number) => x * Math.exp(x * x), 0, Math.sqrt(d.k!)],
          ][d.fam!] as [Fn, number, number]
          expect(a.value).toBeCloseTo(integrate(f, lo, hi, 200000), 6)
          break
        }
        case 'choose-u': {
          if (a.kind !== 'choice') throw new Error('expected a choice')
          // The correct option is the first of the stored list, wherever it was shuffled to.
          const order = [d.o0!, d.o1!, d.o2!, d.o3!]
          expect(order[a.correct]).toBe(0)
          expect(a.options[a.correct]).toBe(`$${CHOICES[d.i!]!.options[0]}$`)
          break
        }
        case 'symmetry': {
          if (a.kind !== 'number') throw new Error('expected a number')
          const even: Fn = d.p === 1 ? () => d.q! : (x) => d.q! * x * x
          const f: Fn = (x) => ODD[d.odd!]!(x) + even(x)
          expect(a.value).toBeCloseTo(integrate(f, -d.a!, d.a!, 200000), 5)
          break
        }
        case 'units': {
          if (a.kind !== 'number') throw new Error('expected a number')
          const r: Fn = (u) => d.p! + d.q! * u
          if (d.fam === 0) {
            // Integrated in hours: R(t) = 60 r(60t) over [0, T].
            expect(a.value).toBeCloseTo(
              integrate((t) => 60 * r(60 * t), 0, d.T!),
              6,
            )
          } else {
            // R is the rate of the volume in hours: its derivative at t0.
            const V: Fn = (t) => integrate(r, 0, 60 * t)
            expect(Math.abs(derivative(V, d.t0!, 1e-4) - a.value)).toBeLessThan(1e-3)
          }
          break
        }
        case 'proof-odd':
          expect(a.kind).toBe('self')
          break
        default:
          throw new Error(`No verification for ${g.id}`)
      }
    })
  })
})
