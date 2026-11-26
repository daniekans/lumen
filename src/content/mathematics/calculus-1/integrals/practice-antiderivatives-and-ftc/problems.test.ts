import { describe, expect, it } from 'vitest'
import { derivative, integrate } from '@/lib/math'
import { evaluateTex } from '@/lib/practice'
import { testProblemSet } from '@/lib/practice/testing'
import { accF, FTC_POOL, KINDS, problems } from './problems'

type Fn = (x: number) => number

/** The integrand of each kind with coefficient 1, written apart from the generators. */
const KIND_FN: Record<(typeof KINDS)[number], Fn> = {
  x2: (x) => x * x,
  x3: (x) => x ** 3,
  sqrt: Math.sqrt,
  inv2: (x) => 1 / (x * x),
  inv: (x) => 1 / x,
  exp: Math.exp,
  sin: Math.sin,
  cos: Math.cos,
  sec2: (x) => 1 / Math.cos(x) ** 2,
  atan: (x) => 1 / (1 + x * x),
}

/** The integrands of the "theorem applies" options, with their intervals. */
const POOL_FN: [Fn, number, number][] = [
  [(x) => 1 / x, -1, 2],
  [(x) => 1 / (x - 1) ** 2, 0, 2],
  [(x) => 1 / Math.cos(x) ** 2, 0, Math.PI],
  [(x) => 1 / x ** 3, -2, 1],
  [(x) => 1 / x, 1, 4],
  [(x) => 1 / Math.cos(x) ** 2, 0, Math.PI / 4],
  [(x) => 1 / (x - 1) ** 2, 2, 3],
  [Math.sqrt, 0, 4],
]

/** The largest |f| on a fine grid of [a, b]: finite and small exactly when f is bounded there. */
const peak = (f: Fn, a: number, b: number) => {
  let m = 0
  for (let k = 0; k <= 2000; k++) {
    const v = Math.abs(f(a + ((b - a) * k) / 2000))
    m = Math.max(m, Number.isFinite(v) ? v : Infinity)
  }
  return m
}

describe('Practice: antiderivatives and the fundamental theorem', () => {
  it('generate valid problems with independently verified answers', () => {
    testProblemSet(problems, (g, p) => {
      const d = p.data ?? {}
      const value = p.answer.kind === 'number' ? p.answer.value : NaN
      switch (g.id) {
        case 'riemann-table': {
          const v = Array.from({ length: d.n! + 1 }, (_, k) => d[`v${k}`]!)
          // Trapezoids strip by strip, and the left and right sums from the same strips.
          let left = 0
          let right = 0
          let trap = 0
          for (let k = 0; k < d.n!; k++) {
            left += v[k]! * 0.1
            right += v[k + 1]! * 0.1
            trap += ((v[k]! + v[k + 1]!) / 2) * 0.1
          }
          expect(value).toBeCloseTo([left, right, trap][d.rule!]!, 9)
          break
        }
        case 'sum-to-limit': {
          const f: Fn = (x) => d.p! * x * x + d.q! * x
          expect(value).toBeCloseTo(integrate(f, 0, d.b!), 8)
          // A right sum with many strips is close to the limit.
          const n = 20000
          let s = 0
          for (let k = 1; k <= n; k++) s += f((k * d.b!) / n) * (d.b! / n)
          expect(Math.abs(s - value)).toBeLessThan(0.01)
          break
        }
        case 'signed-geometry': {
          const f: Fn =
            d.fam === 0
              ? (x) => x - d.c!
              : d.fam === 1
                ? (x) => Math.sqrt(Math.max(0, d.r! ** 2 - x * x))
                : (x) => Math.abs(x - d.c!)
          const a = d.fam === 0 ? d.a! : d.fam === 1 && d.half ? -d.r! : 0
          const b = d.fam === 1 ? d.r! : d.b!
          expect(value).toBeCloseTo(integrate(f, a, b, 200000), 4)
          break
        }
        case 'properties': {
          // f is constant on [0, a] and on [a, b] with the given integrals, g constant on [0, b];
          // each piece is integrated numerically on its own, so the jump at a never sits inside.
          const a = d.a!
          const b = d.b!
          const fL = d.P! / a
          const fR = d.Q! / (b - a)
          const gv = d.R! / b
          const piece = (h: (fv: number) => number, lo: number, hi: number, fv: number) =>
            integrate(() => h(fv), lo, hi, 200)
          const over0b = (h: (fv: number) => number) => piece(h, 0, a, fL) + piece(h, a, b, fR)
          const expected = [
            () => over0b((fv) => d.al! * fv + d.be! * gv),
            () => -piece((fv) => fv, a, b, fR),
            () => over0b((fv) => fv - d.k!),
            () => -piece((fv) => d.al! * fv, 0, a, fL),
          ][d.ask!]!()
          expect(value).toBeCloseTo(expected, 6)
          break
        }
        case 'antiderivative': {
          if (p.answer.kind !== 'expression') throw new Error('expected an expression')
          const tex = p.answer.tex
          const f: Fn = (x) => {
            let s = 0
            for (let i = 0; i < d.terms!; i++) s += d[`c${i}`]! * KIND_FN[KINDS[d[`k${i}`]!]!](x)
            return s
          }
          const F: Fn = (x) => evaluateTex(tex, { x })!
          for (const x of [0.4, 0.7, 1, 1.3]) expect(derivative(F, x, 1e-5)).toBeCloseTo(f(x), 5)
          break
        }
        case 'initial-value': {
          if (d.fam! < 2) {
            const acc: Fn = (t) => d.p! * t + d.q!
            const vel: Fn = (t) => d.v0! + integrate(acc, 0, t, 200)
            const expected = d.fam === 0 ? vel(d.T!) : d.s0! + integrate(vel, 0, d.T!, 200)
            expect(value).toBeCloseTo(expected, 6)
          } else {
            if (p.answer.kind !== 'expression') throw new Error('expected an expression')
            const tex = p.answer.tex
            const F: Fn = (x) => evaluateTex(tex, { x })!
            expect(F(d.x0!)).toBeCloseTo(d.y0!, 9)
            for (const x of [-1.2, 0.3, 1.7])
              expect(derivative(F, x, 1e-5)).toBeCloseTo(3 * d.m! * x * x + d.c! * Math.cos(x), 5)
          }
          break
        }
        case 'evaluate': {
          const [f, a, b]: [Fn, number, number] = [
            [(x: number) => d.c0! * x * x + d.c1! * x + d.c2!, d.a!, d.b!],
            [(x: number) => d.c! / x, 1, Math.exp(d.k!)],
            [
              d.which ? (x: number) => d.c! * Math.cos(x) : (x: number) => d.c! * Math.sin(x),
              0,
              d.which ? Math.PI / 2 : Math.PI,
            ],
            [(x: number) => d.c! * Math.sqrt(x), 0, d.b!],
            [(x: number) => 1 / (x * x), d.a!, d.b!],
          ][d.fam!] as [Fn, number, number]
          expect(value).toBeCloseTo(integrate(f, a, b, 200000), 4)
          break
        }
        case 'accumulation-derivative': {
          // A symmetric difference quotient of G, where G(x + h) - G(x - h) is the integral over
          // the thin pieces the bounds sweep, integrated finely on their own.
          const f = accF[d.fi!]!
          const k = d.k!
          const x = d.x0!
          const h = 1e-6
          const sweep = (bound: Fn) => integrate(f, bound(x - h), bound(x + h), 200)
          const change = [
            () => sweep((u) => u ** k),
            () => -sweep((u) => u),
            () => sweep((u) => k * u) - sweep((u) => u),
          ][d.shape!]!()
          expect(Math.abs(change / (2 * h) - value)).toBeLessThan(1e-5)
          break
        }
        case 'theorem-applies': {
          const answer = p.answer
          if (answer.kind !== 'choice') throw new Error('expected a choice')
          const order = [d.o0!, d.o1!, d.o2!, d.o3!]
          order.forEach((i, pos) => {
            const [f, a, b] = POOL_FN[i]!
            const bounded = peak(f, a, b) < 100
            expect(bounded, FTC_POOL[i]!.tex).toBe(pos === answer.correct)
          })
          break
        }
        case 'proof-chain':
          expect(p.answer.kind).toBe('self')
          break
        default:
          throw new Error(`No verification for ${g.id}`)
      }
    })
  })
})
