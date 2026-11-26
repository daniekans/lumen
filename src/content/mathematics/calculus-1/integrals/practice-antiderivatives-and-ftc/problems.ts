import { defineProblems, tex } from '@/lib/practice'

const { frac, num, paren, poly, term } = tex

/** Problem data as a plain record, for branches that store different parameters. */
const rec = (o: Record<string, number>): Readonly<Record<string, number>> => o

/** Signed parts joined into one expression: [[1, 'x^2'], [-1, '3\\cos x']] -> 'x^2 - 3\\cos x'. */
const join = (parts: readonly (readonly [number, string])[]) =>
  parts
    .map(([sign, body], i) =>
      i === 0 ? (sign < 0 ? `-${body}` : body) : sign < 0 ? ` - ${body}` : ` + ${body}`,
    )
    .join('')

/** A coefficient times a term, the coefficient a reduced fraction p/q: (3, 4, 'x^{4}') -> '\\frac{3}{4}x^{4}'. */
const coef = (p: number, q: number, t: string) => {
  const c = frac(Math.abs(p), q)
  return c === '1' ? t : `${c}${t}`
}

/**
 * Integrand kinds for the antiderivative problems, each with its TeX for a coefficient c, and
 * one antiderivative for that coefficient as [sign, body]. All are defined for x in [0.3, 1.4].
 */
export const KINDS = [
  'x2',
  'x3',
  'sqrt',
  'inv2',
  'inv',
  'exp',
  'sin',
  'cos',
  'sec2',
  'atan',
] as const

const integrand = (kind: number, c: number): [number, string] => {
  const a = Math.abs(c)
  const t = (body: string) => [Math.sign(c), term(a, body)] as [number, string]
  switch (KINDS[kind]) {
    case 'x2':
      return t('x^{2}')
    case 'x3':
      return t('x^{3}')
    case 'sqrt':
      return t('\\sqrt{x}')
    case 'inv2':
      return [Math.sign(c), `\\frac{${a}}{x^{2}}`]
    case 'inv':
      return [Math.sign(c), `\\frac{${a}}{x}`]
    case 'exp':
      return t('e^{x}')
    case 'sin':
      return t('\\sin x')
    case 'cos':
      return t('\\cos x')
    case 'sec2':
      return t('\\sec^{2} x')
    default:
      return [Math.sign(c), `\\frac{${a}}{1 + x^{2}}`]
  }
}

const antiderivative = (kind: number, c: number): [number, string] => {
  const a = Math.abs(c)
  const s = Math.sign(c)
  switch (KINDS[kind]) {
    case 'x2':
      return [s, coef(a, 3, 'x^{3}')]
    case 'x3':
      return [s, coef(a, 4, 'x^{4}')]
    case 'sqrt':
      return [s, coef(2 * a, 3, 'x\\sqrt{x}')]
    case 'inv2':
      return [-s, `\\frac{${a}}{x}`]
    case 'inv':
      return [s, term(a, '\\ln x')]
    case 'exp':
      return [s, term(a, 'e^{x}')]
    case 'sin':
      return [-s, term(a, '\\cos x')]
    case 'cos':
      return [s, term(a, '\\sin x')]
    case 'sec2':
      return [s, term(a, '\\tan x')]
    default:
      return [s, term(a, '\\arctan x')]
  }
}

/** The options of the "does the theorem apply" problem: integrand, interval, continuous there. */
export const FTC_POOL = [
  { tex: '\\int_{-1}^{2} \\frac{1}{x}\\,dx', ok: false },
  { tex: '\\int_{0}^{2} \\frac{1}{(x - 1)^2}\\,dx', ok: false },
  { tex: '\\int_{0}^{\\pi} \\sec^2 x\\,dx', ok: false },
  { tex: '\\int_{-2}^{1} \\frac{1}{x^3}\\,dx', ok: false },
  { tex: '\\int_{1}^{4} \\frac{1}{x}\\,dx', ok: true },
  { tex: '\\int_{0}^{\\pi/4} \\sec^2 x\\,dx', ok: true },
  { tex: '\\int_{2}^{3} \\frac{1}{(x - 1)^2}\\,dx', ok: true },
  { tex: '\\int_{0}^{4} \\sqrt{x}\\,dx', ok: true },
] as const

/** Integrands with no elementary antiderivative, for derivatives of accumulation functions. */
const ACC = [
  { tex: (t: string) => `\\sqrt{1 + ${t}^3}` },
  { tex: (t: string) => `\\frac{1}{1 + ${t}^4}` },
  { tex: (t: string) => `\\cos(${t}^2)` },
] as const
export const accF = [
  (t: number) => Math.sqrt(1 + t ** 3),
  (t: number) => 1 / (1 + t ** 4),
  (t: number) => Math.cos(t * t),
]

export const problems = defineProblems([
  {
    id: 'riemann-table',
    title: 'Distance from speed readings',
    skills: ['definite-integral'],
    difficulty: 1,
    generate: (rng) => {
      const n = rng.int(4, 6)
      const v = Array.from({ length: n + 1 }, () => 10 * rng.int(4, 11))
      const rule = rng.int(0, 2)
      const name = ['left', 'right', 'trapezoid'][rule]!
      const dt = 0.1
      const left = v.slice(0, n).reduce((s, x) => s + x, 0)
      const right = v.slice(1).reduce((s, x) => s + x, 0)
      const value = (rule === 0 ? left : rule === 1 ? right : (left + right) / 2) * dt
      const head = Array.from({ length: n + 1 }, (_, k) => 6 * k).join(' & ')
      const grid = `\\begin{array}{r|${'c'.repeat(n + 1)}} t \\text{ (min)} & ${head} \\\\ \\hline v \\text{ (km/h)} & ${v.join(' & ')} \\end{array}`
      const used = rule === 0 ? v.slice(0, n) : rule === 1 ? v.slice(1) : v
      return {
        prompt: `A car's speedometer is read every $6$ minutes: $$${grid}$$ Estimate the distance traveled, in km, with the ${name} rule.`,
        answer: { kind: 'number', value, tolerance: 0.001 },
        hints: [
          '$6$ minutes is $0.1$ hours, so each strip has width $\\Delta t = 0.1$ and each term is km/h times hours: km.',
          rule === 2
            ? 'The trapezoid rule is the average of the left and right sums.'
            : `The ${name} rule uses the reading at the ${name} end of each $6$-minute interval.`,
        ],
        solution:
          rule === 2
            ? [
                `Left sum: $0.1(${v.slice(0, n).join(' + ')}) = ${num(left * dt)}$. Right sum: $0.1(${v.slice(1).join(' + ')}) = ${num(right * dt)}$.`,
                `Trapezoid: their average, $${num(value)}$ km.`,
              ]
            : [
                `$0.1(${used.join(' + ')}) = 0.1 \\cdot ${rule === 0 ? left : right} = ${num(value)}$ km.`,
              ],
        data: rec({ n, rule, ...Object.fromEntries(v.map((x, k) => [`v${k}`, x])) }),
      }
    },
  },
  {
    id: 'sum-to-limit',
    title: 'From a sum to the integral',
    skills: ['definite-integral'],
    difficulty: 3,
    generate: (rng) => {
      const p = rng.int(1, 3)
      const q = rng.pick([-3, -2, -1, 1, 2, 3])
      const b = rng.int(1, 3)
      const f = poly([p, q, 0])
      const value = (p * b ** 3) / 3 + (q * b * b) / 2
      return {
        prompt: `Write the right Riemann sum $S_n$ of $f(x) = ${f}$ on $[0, ${b}]$ with $n$ equal strips, use $\\sum_{k=1}^{n} k = \\frac{n(n + 1)}{2}$ and $\\sum_{k=1}^{n} k^2 = \\frac{n(n + 1)(2n + 1)}{6}$, and find $\\lim_{n \\to \\infty} S_n$.`,
        answer: { kind: 'number', value },
        hints: [
          `$\\Delta x = \\frac{${b}}{n}$ and $x_k = \\frac{${b}k}{n}$, so $S_n = \\sum_{k=1}^{n} f\\left(\\frac{${b}k}{n}\\right) \\frac{${b}}{n}$.`,
          'Split the sum into a $\\sum k^2$ part and a $\\sum k$ part, then let $n \\to \\infty$: $\\frac{(n + 1)(2n + 1)}{n^2} \\to 2$ and $\\frac{n + 1}{n} \\to 1$.',
        ],
        solution: [
          `$S_n = ${term(p, `\\frac{${b ** 3}}{n^3}`)} \\sum k^2 ${q < 0 ? '-' : '+'} ${term(Math.abs(q), `\\frac{${b * b}}{n^2}`)} \\sum k = ${term(p, `\\frac{${b ** 3}}{n^3}`)} \\cdot \\frac{n(n + 1)(2n + 1)}{6} ${q < 0 ? '-' : '+'} ${term(Math.abs(q), `\\frac{${b * b}}{n^2}`)} \\cdot \\frac{n(n + 1)}{2}$.`,
          `As $n \\to \\infty$: $${frac(p * b ** 3, 3)} ${q < 0 ? '-' : '+'} ${frac(Math.abs(q) * b * b, 2)} = ${num(value)}$.`,
          `Check with the fundamental theorem: $\\left[${coef(p, 3, 'x^3')} ${q < 0 ? '-' : '+'} ${coef(Math.abs(q), 2, 'x^2')}\\right]_0^{${b}} = ${num(value)}$.`,
        ],
        data: rec({ p, q, b }),
      }
    },
  },
  {
    id: 'signed-geometry',
    title: 'Signed areas from geometry',
    skills: ['definite-integral'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 2)
      if (fam === 0) {
        const c = rng.int(-2, 3)
        const a = c - rng.int(1, 3)
        const b = c + rng.int(1, 4)
        const value = ((b - c) ** 2 - (a - c) ** 2) / 2
        const f = poly([1, -c])
        return {
          prompt: `Find $\\int_{${a}}^{${b}} (${f})\\,dx$ from the areas of triangles.`,
          answer: { kind: 'number', value },
          hints: [
            `The line $y = ${f}$ crosses the axis at $x = ${c}$. The part on the left is below the axis and counts negative.`,
          ],
          solution: [
            `Below the axis on $[${a}, ${c}]$: a triangle of area $\\frac{1}{2} \\cdot ${c - a} \\cdot ${c - a} = ${num((c - a) ** 2 / 2)}$.`,
            `Above on $[${c}, ${b}]$: $\\frac{1}{2} \\cdot ${b - c} \\cdot ${b - c} = ${num((b - c) ** 2 / 2)}$.`,
            `The integral is $${num((b - c) ** 2 / 2)} - ${num((c - a) ** 2 / 2)} = ${num(value)}$.`,
          ],
          data: rec({ fam, a, b, c }),
        }
      }
      if (fam === 1) {
        const r = rng.int(1, 4)
        const half = rng.bool()
        const value = (Math.PI * r * r) / (half ? 2 : 4)
        return {
          prompt: `Find $\\int_{${half ? -r : 0}}^{${r}} \\sqrt{${r * r} - x^2}\\,dx$. (Give the exact value, with $\\pi$, or a decimal to three places.)`,
          answer: { kind: 'number', value, tolerance: 0.001 },
          hints: [
            `$y = \\sqrt{${r * r} - x^2}$ is the upper half of the circle $x^2 + y^2 = ${r * r}$.`,
          ],
          solution: [
            `The region is ${half ? 'a half disk' : 'a quarter disk'} of radius $${r}$.`,
            `Its area is $\\frac{\\pi \\cdot ${r * r}}{${half ? 2 : 4}} = ${num(value, 1)}$, about $${value.toFixed(3)}$.`,
          ],
          data: rec({ fam, r, half: half ? 1 : 0 }),
        }
      }
      const c = rng.int(1, 3)
      const b = c + rng.int(1, 3)
      const value = (c * c + (b - c) ** 2) / 2
      return {
        prompt: `Find $\\int_{0}^{${b}} \\lvert x - ${c} \\rvert\\,dx$.`,
        answer: { kind: 'number', value },
        hints: ['The graph is a V with its corner at the axis. Both parts are above the axis.'],
        solution: [
          `Two triangles: $\\frac{1}{2} \\cdot ${c} \\cdot ${c} = ${num((c * c) / 2)}$ on $[0, ${c}]$ and $\\frac{1}{2} \\cdot ${b - c} \\cdot ${b - c} = ${num((b - c) ** 2 / 2)}$ on $[${c}, ${b}]$.`,
          `Total: $${num(value)}$.`,
        ],
        data: rec({ fam, b, c }),
      }
    },
  },
  {
    id: 'properties',
    title: 'Rules of the definite integral',
    skills: ['definite-integral'],
    difficulty: 2,
    generate: (rng) => {
      const a = rng.int(1, 3)
      const b = a + rng.int(2, 4)
      const P = rng.int(-6, 9)
      const Q = rng.int(-6, 9)
      const R = rng.int(-5, 8)
      const ask = rng.int(0, 3)
      const al = rng.pick([2, 3, -2])
      const be = rng.pick([1, -1, 4])
      const k = rng.int(1, 3)
      const given = `$\\int_0^{${a}} f(x)\\,dx = ${P}$, $\\int_{${a}}^{${b}} f(x)\\,dx = ${Q}$ and $\\int_0^{${b}} g(x)\\,dx = ${R}$`
      const target = [
        `\\int_0^{${b}} \\bigl(${term(al, 'f(x)')} ${be < 0 ? '-' : '+'} ${term(Math.abs(be), 'g(x)')}\\bigr)\\,dx`,
        `\\int_{${b}}^{${a}} f(x)\\,dx`,
        `\\int_0^{${b}} \\bigl(f(x) - ${k}\\bigr)\\,dx`,
        `\\int_{${a}}^{0} ${al}f(x)\\,dx`,
      ][ask]!
      const value = [al * (P + Q) + be * R, -Q, P + Q - k * b, -al * P][ask]!
      const steps = [
        `Adding intervals: $\\int_0^{${b}} f = ${P} + ${Q < 0 ? `(${Q})` : Q} = ${P + Q}$. Linearity: $${al} \\cdot ${P + Q < 0 ? `(${P + Q})` : P + Q} ${be < 0 ? '-' : '+'} ${Math.abs(be)} \\cdot ${R < 0 ? `(${R})` : R} = ${value}$.`,
        `Reversed bounds change the sign: $-\\int_{${a}}^{${b}} f = ${value}$.`,
        `$\\int_0^{${b}} f = ${P + Q}$ and $\\int_0^{${b}} ${k}\\,dx = ${k * b}$, a rectangle. So $${P + Q} - ${k * b} = ${value}$.`,
        `Reversed bounds and linearity: $-${paren(al)}\\int_0^{${a}} f = -${paren(al)} \\cdot ${paren(P)} = ${value}$.`,
      ][ask]!
      return {
        prompt: `Given ${given}, find $${target}$.`,
        answer: { kind: 'number', value },
        hints: [
          'The rules: $\\int_a^c = \\int_a^b + \\int_b^c$, $\\int_b^a = -\\int_a^b$, and constants and sums come out of the integral.',
        ],
        solution: [steps],
        data: rec({ a, b, P, Q, R, ask, al, be, k }),
      }
    },
  },
  {
    id: 'antiderivative',
    title: 'Indefinite integrals',
    skills: ['antiderivatives'],
    difficulty: 2,
    generate: (rng) => {
      const kinds = rng.shuffle(KINDS.map((_, i) => i)).slice(0, rng.int(2, 3))
      const cs = kinds.map(() => rng.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]))
      const f = join(kinds.map((k, i) => integrand(k, cs[i]!)))
      const F = join(kinds.map((k, i) => antiderivative(k, cs[i]!)))
      return {
        prompt: `Find $\\int \\left(${f}\\right)dx$ for $x > 0$.`,
        answer: { kind: 'expression', tex: F, ranges: { x: [0.3, 1.4] }, upToConstant: true },
        hints: [
          'Take each term separately (linearity) and read the table of antiderivatives backward.',
          'Check your answer by differentiating it.',
        ],
        solution: [`Term by term: $${F} + C$.`, `Differentiating gives back $${f}$.`],
        data: rec({
          terms: kinds.length,
          ...Object.fromEntries(
            kinds.flatMap((k, i) => [
              [`k${i}`, k],
              [`c${i}`, cs[i]!],
            ]),
          ),
        }),
      }
    },
  },
  {
    id: 'initial-value',
    title: 'Initial value problems',
    skills: ['antiderivatives'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 2)
      if (fam < 2) {
        // Motion: a(t) = p t + q, v(0) = v0, s(0) = s0.
        const p = rng.pick([0, 0, 6, -6, 12])
        const q = rng.pick([-10, -4, -2, 2, 4])
        const v0 = rng.int(-3, 12)
        const s0 = rng.int(0, 20)
        const T = rng.int(1, 4)
        const vT = v0 + (p * T * T) / 2 + q * T
        const sT = s0 + v0 * T + (p * T ** 3) / 6 + (q * T * T) / 2
        const value = fam === 0 ? vT : sT
        const a = poly([p, q], 't')
        const v = poly([p / 2, q, v0], 't')
        const s = poly([p / 6, q / 2, v0, s0], 't')
        return {
          prompt: `A cart moves along a track with acceleration $a(t) = ${a}$ m/s². At $t = 0$ its velocity is $${v0}$ m/s and its position is $${s0}$ m. Find its ${fam === 0 ? 'velocity, in m/s,' : 'position, in m,'} at $t = ${T}$ s.`,
          answer: { kind: 'number', value },
          hints: [
            'Velocity is an antiderivative of acceleration; the initial velocity fixes its constant.',
            fam === 1
              ? 'Position is an antiderivative of velocity; the initial position fixes the second constant.'
              : `Evaluate $v$ at $t = ${T}$.`,
          ],
          solution: [
            `$v(t) = ${v}$, since $v(0) = ${v0}$.`,
            ...(fam === 1 ? [`$s(t) = ${s}$, since $s(0) = ${s0}$.`] : []),
            `At $t = ${T}$: $${num(value)}$ ${fam === 0 ? 'm/s' : 'm'}.`,
          ],
          data: rec({ fam, p, q, v0, s0, T }),
        }
      }
      const m = rng.int(1, 3)
      const c = rng.pick([-3, -2, 2, 3, 4])
      const x0 = rng.pick([0, 1])
      const y0 = rng.int(-5, 6)
      // F' = 3m x^2 + c cos x... kept polynomial plus cosine.
      const f = `${term(3 * m, 'x^{2}')} ${c < 0 ? '-' : '+'} ${term(Math.abs(c), '\\cos x')}`
      const base = (x: number) => m * x ** 3 + c * Math.sin(x)
      const C = y0 - base(x0)
      const F = `${term(m, 'x^{3}')} ${c < 0 ? '-' : '+'} ${term(Math.abs(c), '\\sin x')}${C === 0 ? '' : C < 0 ? ` - ${num(-C)}` : ` + ${num(C)}`}`
      const exactC =
        x0 === 0 ? String(y0) : `${y0 - m} ${c < 0 ? '+' : '-'} ${term(Math.abs(c), '\\sin 1')}`
      const base0 = `${term(m, 'x^{3}')} ${c < 0 ? '-' : '+'} ${term(Math.abs(c), '\\sin x')}`
      return {
        prompt: `Find $F$ with $F'(x) = ${f}$ and $F(${x0}) = ${y0}$.`,
        answer: {
          kind: 'expression',
          tex: x0 === 0 ? F : `${base0} + \\left(${exactC}\\right)`,
        },
        hints: [
          `Every antiderivative is $${term(m, 'x^{3}')} ${c < 0 ? '-' : '+'} ${term(Math.abs(c), '\\sin x')} + C$.`,
          `Set $x = ${x0}$ and solve for $C$.`,
        ],
        solution: [
          `$F(x) = ${term(m, 'x^{3}')} ${c < 0 ? '-' : '+'} ${term(Math.abs(c), '\\sin x')} + C$, and $F(${x0}) = ${x0 === 0 ? 'C' : `${m} ${c < 0 ? '-' : '+'} ${term(Math.abs(c), '\\sin 1')} + C`} = ${y0}$.`,
          `So $C = ${exactC}$${x0 === 0 ? '' : ` \\approx ${C.toFixed(4)}`}.`,
        ],
        data: rec({ fam, m, c, x0, y0 }),
      }
    },
  },
  {
    id: 'evaluate',
    title: 'Definite integrals by the theorem',
    skills: ['fundamental-theorem'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 4)
      if (fam === 0) {
        const cs = [rng.int(-2, 3) || 1, rng.int(-4, 4), rng.int(-5, 5)]
        const a = rng.int(-2, 1)
        const b = a + rng.int(1, 3)
        const F = (x: number) => (cs[0]! * x ** 3) / 3 + (cs[1]! * x * x) / 2 + cs[2]! * x
        const value = F(b) - F(a)
        return {
          prompt: `Find $\\int_{${a}}^{${b}} (${poly(cs)})\\,dx$.`,
          answer: { kind: 'number', value },
          hints: ['Find an antiderivative term by term, then evaluate $\\left[F(x)\\right]_a^b$.'],
          solution: [
            `$F(x) = ${cs[0]! < 0 ? '-' : ''}${coef(Math.abs(cs[0]!), 3, 'x^3')}${cs[1] === 0 ? '' : ` ${cs[1]! < 0 ? '-' : '+'} ${coef(Math.abs(cs[1]!), 2, 'x^2')}`}${cs[2] === 0 ? '' : ` ${cs[2]! < 0 ? '-' : '+'} ${term(Math.abs(cs[2]!), 'x')}`}$.`,
            `$F(${b}) - F(${a}) = ${num(F(b))} - ${a === 0 ? '0' : `(${num(F(a))})`} = ${num(value)}$.`,
          ],
          data: rec({ fam, a, b, c0: cs[0]!, c1: cs[1]!, c2: cs[2]! }),
        }
      }
      if (fam === 1) {
        const k = rng.int(1, 4)
        const c = rng.int(1, 5)
        return {
          prompt: `Find $\\int_{1}^{e^{${k}}} \\frac{${c}}{x}\\,dx$.`,
          answer: { kind: 'number', value: c * k },
          hints: ['An antiderivative of $\\frac{1}{x}$ for $x > 0$ is $\\ln x$.'],
          solution: [
            `$\\left[${term(c, '\\ln x')}\\right]_1^{e^{${k}}} = ${c} \\cdot ${k} - 0 = ${c * k}$.`,
          ],
          data: rec({ fam, k, c }),
        }
      }
      if (fam === 2) {
        const c = rng.int(1, 4)
        const which = rng.int(0, 1)
        const value = which === 0 ? 2 * c : c
        return {
          prompt:
            which === 0
              ? `Find $\\int_{0}^{\\pi} ${term(c, '\\sin x')}\\,dx$.`
              : `Find $\\int_{0}^{\\frac{\\pi}{2}} ${term(c, '\\cos x')}\\,dx$.`,
          answer: { kind: 'number', value },
          hints: [
            which === 0
              ? 'An antiderivative of $\\sin x$ is $-\\cos x$.'
              : 'An antiderivative of $\\cos x$ is $\\sin x$.',
          ],
          solution: [
            which === 0
              ? `$\\left[-${term(c, '\\cos x')}\\right]_0^{\\pi} = ${c} - (-${c}) = ${value}$.`
              : `$\\left[${term(c, '\\sin x')}\\right]_0^{\\frac{\\pi}{2}} = ${c} - 0 = ${value}$.`,
          ],
          data: rec({ fam, c, which }),
        }
      }
      if (fam === 3) {
        const b = rng.pick([4, 9, 16])
        const c = rng.pick([3, 6, 9])
        const value = (2 * c * b ** 1.5) / 3
        return {
          prompt: `Find $\\int_{0}^{${b}} ${term(c, '\\sqrt{x}')}\\,dx$.`,
          answer: { kind: 'number', value },
          hints: ['$\\sqrt{x} = x^{1/2}$; the power rule gives $\\frac{2}{3}x^{3/2}$.'],
          solution: [
            `$\\left[${coef(2 * c, 3, 'x^{3/2}')}\\right]_0^{${b}} = ${frac(2 * c, 3)} \\cdot ${b ** 1.5} = ${num(value)}$.`,
          ],
          data: rec({ fam, b, c }),
        }
      }
      const a = rng.int(1, 2)
      const b = a + rng.int(1, 3)
      const value = 1 / a - 1 / b
      return {
        prompt: `Find $\\int_{${a}}^{${b}} \\frac{1}{x^2}\\,dx$.`,
        answer: { kind: 'number', value },
        hints: [
          'An antiderivative of $x^{-2}$ is $-x^{-1}$. The integrand is continuous on the interval, so the theorem applies.',
        ],
        solution: [
          `$\\left[-\\frac{1}{x}\\right]_{${a}}^{${b}} = -\\frac{1}{${b}} + ${frac(1, a)} = ${num(value)}$.`,
        ],
        data: rec({ fam, a, b }),
      }
    },
  },
  {
    id: 'accumulation-derivative',
    title: 'Derivatives of accumulation functions',
    skills: ['fundamental-theorem'],
    difficulty: 3,
    generate: (rng) => {
      const fi = rng.int(0, 2)
      const shape = rng.int(0, 2)
      const x0 = rng.pick([1, 2])
      const fx = (t: string) => ACC[fi]!.tex(t)
      const f = accF[fi]!
      const k = rng.int(2, 3)
      let integral: string
      let value: number
      let work: string
      if (shape === 0) {
        integral = `\\int_{0}^{x^{${k}}} ${fx('t')}\\,dt`
        value = f(x0 ** k) * k * x0 ** (k - 1)
        work = `$f(x^{${k}}) \\cdot ${k === 2 ? '2x' : '3x^{2}'}$ with $f(t) = ${fx('t')}$; at $x = ${x0}$ this is $f(${x0 ** k}) \\cdot ${k * x0 ** (k - 1)}$.`
      } else if (shape === 1) {
        integral = `\\int_{x}^{${k + 1}} ${fx('t')}\\,dt`
        value = -f(x0)
        work = `Reversed: $-\\int_{${k + 1}}^{x}$, so the derivative is $-f(x)$; at $x = ${x0}$, $-f(${x0})$.`
      } else {
        integral = `\\int_{x}^{${k}x} ${fx('t')}\\,dt`
        value = f(k * x0) * k - f(x0)
        work = `Both bounds move: $f(${k}x) \\cdot ${k} - f(x) \\cdot 1$; at $x = ${x0}$, $${k}f(${k * x0}) - f(${x0})$.`
      }
      return {
        prompt: `Let $G(x) = ${integral}$. Find $G'(${x0})$ (to three decimal places, or exactly).`,
        answer: { kind: 'number', value, tolerance: 0.001 },
        hints: [
          'No formula for the integral is needed: part 1 of the fundamental theorem gives the derivative of $\\int_a^x f(t)\\,dt$, and the chain rule handles a bound that is a function of $x$.',
        ],
        solution: [work, `$G'(${x0}) \\approx ${value.toFixed(4)}$.`],
        data: rec({ fi, shape, x0, k }),
      }
    },
  },
  {
    id: 'theorem-applies',
    title: 'When the theorem applies',
    skills: ['fundamental-theorem'],
    difficulty: 2,
    generate: (rng) => {
      const good = rng.pick([4, 5, 6, 7])
      const pool = rng.shuffle([0, 1, 2, 3]).slice(0, 3)
      const order = rng.shuffle([good, ...pool])
      return {
        prompt:
          'For which of these integrals does $\\int_a^b f(x)\\,dx = F(b) - F(a)$ (with an antiderivative $F$ of the integrand) give the right value?',
        answer: {
          kind: 'choice',
          options: order.map((i) => `$${FTC_POOL[i]!.tex}$`),
          correct: order.indexOf(good),
        },
        hints: [
          'The theorem needs the integrand continuous on the whole interval $[a, b]$. Look for points where it is undefined.',
        ],
        solution: [
          `$${FTC_POOL[good]!.tex}$: the integrand is continuous on the interval.`,
          'Each of the others has a point inside the interval where the integrand is undefined and unbounded ($x = 0$, $x = 1$ or $x = \\frac{\\pi}{2}$), so the theorem does not apply.',
        ],
        data: rec({ o0: order[0]!, o1: order[1]!, o2: order[2]!, o3: order[3]! }),
      }
    },
  },
  {
    id: 'proof-chain',
    title: 'Prove: an accumulation function with a moving bound',
    skills: ['fundamental-theorem'],
    difficulty: 3,
    generate: () => ({
      prompt:
        "Let $f$ be continuous on an interval $I$ containing $a$, and let $g$ be differentiable with values in $I$. Prove that $\\frac{d}{dx} \\int_a^{g(x)} f(t)\\,dt = f(g(x))\\,g'(x)$.",
      answer: { kind: 'self' },
      hints: [
        'Write the integral as $A(g(x))$ with $A(u) = \\int_a^u f(t)\\,dt$.',
        "Which theorem gives $A'$, and which rule differentiates a composition?",
      ],
      solution: [
        'Let $A(u) = \\int_a^u f(t)\\,dt$ for $u$ in $I$. Then $\\int_a^{g(x)} f(t)\\,dt = A(g(x))$.',
        "Since $f$ is continuous on $I$, part 1 of the fundamental theorem says $A$ is differentiable with $A'(u) = f(u)$.",
        "$g$ is differentiable, so by the chain rule $\\frac{d}{dx} A(g(x)) = A'(g(x))\\,g'(x) = f(g(x))\\,g'(x)$. $\\blacksquare$",
      ],
    }),
  },
])
