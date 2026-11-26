import { defineProblems, tex } from '@/lib/practice'

const { frac, num, poly, term } = tex

/** Problem data as a plain record, for branches that store different parameters. */
const rec = (o: Record<string, number>): Readonly<Record<string, number>> => o

/** A fraction p/q as a coefficient before a term: 1 is dropped, -1 becomes a minus sign. */
const coef = (p: number, q: number, t: string) => {
  const c = frac(p, q)
  return c === '1' ? t : c === '-1' ? `-${t}` : `${c}${t}`
}

/** mx + c in TeX. */
const lin = (m: number, c: number) => poly([m, c])

/** The answer of an indefinite integral, accepted up to a constant. */
const upTo = (t: string, x: readonly [number, number] = [-1.5, 1.5]) =>
  ({ kind: 'expression', tex: t, ranges: { x }, upToConstant: true }) as const

export const CHOICES = [
  {
    integral: '\\int 2x \\cos(x^2)\\,dx',
    options: ['u = x^2', 'u = \\cos(x^2)', 'u = 2x', 'u = \\cos x'],
  },
  {
    integral: '\\int \\frac{\\cos x}{1 + \\sin x}\\,dx',
    options: ['u = 1 + \\sin x', 'u = \\cos x', 'u = \\frac{1}{1 + \\sin x}', 'u = x'],
  },
  {
    integral: '\\int \\frac{e^{\\sqrt{x}}}{\\sqrt{x}}\\,dx',
    options: ['u = \\sqrt{x}', 'u = e^{\\sqrt{x}}', 'u = \\frac{1}{\\sqrt{x}}', 'u = e^x'],
  },
  {
    integral: '\\int x^2 (x^3 + 1)^5\\,dx',
    options: ['u = x^3 + 1', 'u = x^2', 'u = (x^3 + 1)^5', 'u = x^3'],
  },
  {
    integral: '\\int \\frac{\\ln x}{x}\\,dx',
    options: ['u = \\ln x', 'u = \\frac{1}{x}', 'u = x', 'u = \\frac{\\ln x}{x}'],
  },
] as const

export const problems = defineProblems([
  {
    id: 'power-linear',
    title: 'Powers of a linear function',
    skills: ['substitution'],
    difficulty: 1,
    generate: (rng) => {
      const m = rng.pick([2, 3, 4, 5, -2, -3])
      const c = rng.pick([-4, -3, -1, 1, 2, 5])
      const n = rng.int(2, 6)
      const inside = lin(m, c)
      const answer = `${coef(1, m * (n + 1), '')}(${inside})^{${n + 1}}`
      return {
        prompt: `Find $\\int (${inside})^{${n}}\\,dx$.`,
        answer: upTo(answer),
        hints: [`Let $u = ${inside}$. Then $du = ${m}\\,dx$, so $dx = \\frac{1}{${m}}\\,du$.`],
        solution: [
          `$\\int u^{${n}} \\cdot \\frac{1}{${m}}\\,du = \\frac{1}{${m}} \\cdot \\frac{u^{${n + 1}}}{${n + 1}} + C$.`,
          `So the integral is $${answer} + C$.`,
        ],
        data: rec({ m, c, n }),
      }
    },
  },
  {
    id: 'power-inside',
    title: 'A power of an inner function',
    skills: ['substitution'],
    difficulty: 2,
    generate: (rng) => {
      const deg = rng.pick([2, 3])
      const k = rng.int(1, 4) * deg
      const c = rng.pick([1, 2, 3, -1])
      const n = rng.int(2, 5)
      const inner = poly(deg === 2 ? [1, 0, c] : [1, 0, 0, c])
      const outer = deg === 2 ? `${term(k, 'x')}` : `${term(k, 'x^2')}`
      // k x^{deg-1} dx = (k / deg) du.
      const answer = `${coef(k, deg * (n + 1), '')}(${inner})^{${n + 1}}`
      return {
        prompt: `Find $\\int ${outer}(${inner})^{${n}}\\,dx$.`,
        answer: upTo(answer, [-1.2, 1.2]),
        hints: [
          `Let $u = ${inner}$, so $du = ${deg === 2 ? '2x' : '3x^2'}\\,dx$.`,
          `Then $${outer}\\,dx = ${frac(k, deg)}\\,du$.`,
        ],
        solution: [
          `$\\int ${frac(k, deg)}\\,u^{${n}}\\,du = ${frac(k, deg)} \\cdot \\frac{u^{${n + 1}}}{${n + 1}} + C$.`,
          `So the integral is $${answer} + C$.`,
        ],
        data: rec({ deg, k, c, n }),
      }
    },
  },
  {
    id: 'exponential',
    title: 'Exponentials',
    skills: ['substitution'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 2)
      if (fam === 0) {
        const a = rng.pick([1, 2, 3, -1, -2])
        const k = rng.int(1, 4)
        const answer = `${coef(k, 2 * a, '')}e^{${term(a, 'x^2')}}`
        return {
          prompt: `Find $\\int ${term(k, 'x')} e^{${term(a, 'x^2')}}\\,dx$.`,
          answer: upTo(answer, [-1, 1]),
          hints: [`Let $u = ${term(a, 'x^2')}$, so $du = ${term(2 * a, 'x')}\\,dx$.`],
          solution: [
            `$${term(k, 'x')}\\,dx = ${frac(k, 2 * a)}\\,du$, so the integral is $${frac(k, 2 * a)}\\int e^u\\,du = ${answer} + C$.`,
          ],
          data: rec({ fam, a, k }),
        }
      }
      if (fam === 1) {
        const m = rng.pick([2, 3, 4, -2, -3])
        const c = rng.int(-3, 3)
        const answer = `${coef(1, m, '')}e^{${lin(m, c)}}`
        return {
          prompt: `Find $\\int e^{${lin(m, c)}}\\,dx$.`,
          answer: upTo(answer, [-1, 1]),
          hints: [`Let $u = ${lin(m, c)}$, so $dx = \\frac{1}{${m}}\\,du$.`],
          solution: [`$\\frac{1}{${m}}\\int e^u\\,du = ${answer} + C$.`],
          data: rec({ fam, m, c }),
        }
      }
      const trig = rng.pick(['sin', 'cos'] as const)
      const other = trig === 'sin' ? '\\cos x' : '\\sin x'
      const answer = trig === 'sin' ? `e^{\\sin x}` : `-e^{\\cos x}`
      return {
        prompt: `Find $\\int e^{\\${trig} x}\\,${other}\\,dx$.`,
        answer: upTo(answer, [-3, 3]),
        hints: [`Let $u = \\${trig} x$. What is $du$?`],
        solution: [
          trig === 'sin'
            ? '$u = \\sin x$, $du = \\cos x\\,dx$: $\\int e^u\\,du = e^{\\sin x} + C$.'
            : '$u = \\cos x$, $du = -\\sin x\\,dx$: $-\\int e^u\\,du = -e^{\\cos x} + C$.',
        ],
        data: rec({ fam, trig: trig === 'sin' ? 0 : 1 }),
      }
    },
  },
  {
    id: 'trigonometric',
    title: 'Trigonometric integrands',
    skills: ['substitution'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 3)
      if (fam === 0) {
        const n = rng.int(2, 5)
        const answer = `\\frac{\\sin^{${n + 1}} x}{${n + 1}}`
        return {
          prompt: `Find $\\int \\sin^{${n}} x \\cos x\\,dx$.`,
          answer: upTo(answer, [-3, 3]),
          hints: ['Let $u = \\sin x$.'],
          solution: [`$du = \\cos x\\,dx$, so $\\int u^{${n}}\\,du = ${answer} + C$.`],
          data: rec({ fam, n }),
        }
      }
      if (fam === 1) {
        const m = rng.int(2, 6)
        const k = rng.int(1, 4)
        const answer = `${coef(-k, m, '')}\\cos ${m}x`
        return {
          prompt: `Find $\\int ${term(k, `\\sin ${m}x`)}\\,dx$.`,
          answer: upTo(answer, [-3, 3]),
          hints: [`Let $u = ${m}x$, so $dx = \\frac{1}{${m}}\\,du$.`],
          solution: [`$\\frac{${k}}{${m}}\\int \\sin u\\,du = ${answer} + C$.`],
          data: rec({ fam, m, k }),
        }
      }
      if (fam === 2) {
        const k = rng.int(1, 3)
        const answer = `${coef(k, 2, '')}\\sin(x^2)`
        return {
          prompt: `Find $\\int ${term(k, 'x')} \\cos(x^2)\\,dx$.`,
          answer: upTo(answer, [-2, 2]),
          hints: ['Let $u = x^2$, so $x\\,dx = \\frac{1}{2}\\,du$.'],
          solution: [`$\\frac{${k}}{2}\\int \\cos u\\,du = ${answer} + C$.`],
          data: rec({ fam, k }),
        }
      }
      return {
        prompt: 'Find $\\int \\tan x\\,dx$ on $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$.',
        answer: upTo('-\\ln(\\cos x)', [-1.4, 1.4]),
        hints: ['Write $\\tan x = \\frac{\\sin x}{\\cos x}$ and let $u = \\cos x$.'],
        solution: [
          '$du = -\\sin x\\,dx$, so $\\int \\frac{\\sin x}{\\cos x}\\,dx = -\\int \\frac{du}{u} = -\\ln\\lvert u \\rvert + C$.',
          'On this interval $\\cos x > 0$, so the answer is $-\\ln(\\cos x) + C$.',
        ],
        data: rec({ fam }),
      }
    },
  },
  {
    id: 'logarithmic',
    title: 'Logarithms',
    skills: ['substitution'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 2)
      if (fam === 0) {
        const b = rng.int(-2, 2)
        const c = b * b + rng.int(1, 4)
        const q = poly([1, b, c])
        const k = rng.int(1, 3)
        const top = poly([2 * k, b * k])
        const K = k === 1 ? '' : String(k)
        return {
          prompt: `Find $\\int \\frac{${top}}{${q}}\\,dx$.`,
          answer: upTo(`${K}\\ln(${q})`, [-3, 3]),
          hints: [`Let $u = ${q}$. Compare $du = (${poly([2, b])})\\,dx$ with the numerator.`],
          solution: [
            `The numerator times $dx$ is $${K}\\,du$, so the integral is $${K}\\int \\frac{du}{u} = ${K}\\ln\\lvert u \\rvert + C$.`,
            `$${q} > 0$ for every $x$ (its discriminant is negative), so the answer is $${K}\\ln(${q}) + C$.`,
          ],
          data: rec({ fam, b, c, k }),
        }
      }
      if (fam === 1) {
        const n = rng.int(1, 3)
        return {
          prompt: `Find $\\int \\frac{(\\ln x)^{${n}}}{x}\\,dx$ for $x > 0$.`,
          answer: upTo(`\\frac{(\\ln x)^{${n + 1}}}{${n + 1}}`, [0.3, 4]),
          hints: ['Let $u = \\ln x$, so $du = \\frac{1}{x}\\,dx$.'],
          solution: [
            `$\\int u^{${n}}\\,du = \\frac{u^{${n + 1}}}{${n + 1}} + C = \\frac{(\\ln x)^{${n + 1}}}{${n + 1}} + C$.`,
          ],
          data: rec({ fam, n }),
        }
      }
      return {
        prompt: 'Find $\\int \\frac{1}{x \\ln x}\\,dx$ for $x > 1$.',
        answer: upTo('\\ln(\\ln x)', [1.2, 5]),
        hints: ['Let $u = \\ln x$.'],
        solution: [
          '$du = \\frac{dx}{x}$, so $\\int \\frac{du}{u} = \\ln\\lvert u \\rvert + C$. For $x > 1$, $\\ln x > 0$: the answer is $\\ln(\\ln x) + C$.',
        ],
        data: rec({ fam }),
      }
    },
  },
  {
    id: 'definite',
    title: 'Definite integrals with new bounds',
    skills: ['substitution'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 3)
      if (fam === 0) {
        const n = rng.int(1, 3)
        const b = rng.int(1, 2)
        const B = b * b + 1
        const value = (B ** (n + 1) - 1) / (2 * (n + 1))
        return {
          prompt: `Find $\\int_0^{${b}} x (x^2 + 1)^{${n}}\\,dx$.`,
          answer: { kind: 'number', value },
          hints: ['Let $u = x^2 + 1$. The bounds become $u(0)$ and $u(b)$.'],
          solution: [
            `$u$ runs from $1$ to $${B}$ and $x\\,dx = \\frac{1}{2}\\,du$.`,
            `$\\frac{1}{2}\\int_1^{${B}} u^{${n}}\\,du = \\frac{1}{2} \\cdot \\frac{${B}^{${n + 1}} - 1}{${n + 1}} = ${num(value)}$.`,
          ],
          data: rec({ fam, n, b }),
        }
      }
      if (fam === 1) {
        const n = rng.int(2, 5)
        return {
          prompt: `Find $\\int_0^{\\frac{\\pi}{2}} \\sin^{${n}} x \\cos x\\,dx$.`,
          answer: { kind: 'number', value: 1 / (n + 1) },
          hints: ['Let $u = \\sin x$. What are $u(0)$ and $u\\left(\\frac{\\pi}{2}\\right)$?'],
          solution: [`$\\int_0^1 u^{${n}}\\,du = \\frac{1}{${n + 1}}$.`],
          data: rec({ fam, n }),
        }
      }
      if (fam === 2) {
        const n = rng.int(1, 4)
        return {
          prompt: `Find $\\int_1^{e} \\frac{(\\ln x)^{${n}}}{x}\\,dx$.`,
          answer: { kind: 'number', value: 1 / (n + 1) },
          hints: ['Let $u = \\ln x$: from $\\ln 1 = 0$ to $\\ln e = 1$.'],
          solution: [`$\\int_0^1 u^{${n}}\\,du = \\frac{1}{${n + 1}}$.`],
          data: rec({ fam, n }),
        }
      }
      const k = rng.int(1, 3)
      const value = (Math.E ** k - 1) / 2
      return {
        prompt: `Find $\\int_0^{${k === 1 ? '1' : `\\sqrt{${k}}`}} x e^{x^2}\\,dx$. (Exactly, with $e$, or to three decimals.)`,
        answer: { kind: 'number', value, tolerance: 0.001 },
        hints: ['Let $u = x^2$, so $x\\,dx = \\frac{1}{2}\\,du$.'],
        solution: [
          `$u$ runs from $0$ to $${k}$: $\\frac{1}{2}\\int_0^{${k}} e^u\\,du = \\frac{e^{${k}} - 1}{2} \\approx ${value.toFixed(4)}$.`,
        ],
        data: rec({ fam, k }),
      }
    },
  },
  {
    id: 'choose-u',
    title: 'Choosing u',
    skills: ['substitution'],
    difficulty: 1,
    generate: (rng) => {
      const i = rng.int(0, CHOICES.length - 1)
      const c = CHOICES[i]!
      const order = rng.shuffle([0, 1, 2, 3])
      return {
        prompt: `Which substitution turns $${c.integral}$ into an integral from the table?`,
        answer: {
          kind: 'choice',
          options: order.map((k) => `$${c.options[k]!}$`),
          correct: order.indexOf(0),
        },
        hints: [
          'Look for an inner function whose derivative appears as a factor, up to a constant.',
        ],
        solution: [
          `$${c.options[0]}$: its differential is a factor of the integrand, up to a constant, and what remains is a function of $u$ alone.`,
        ],
        data: rec({ i, o0: order[0]!, o1: order[1]!, o2: order[2]!, o3: order[3]! }),
      }
    },
  },
  {
    id: 'symmetry',
    title: 'Odd and even integrands',
    skills: ['substitution'],
    difficulty: 2,
    generate: (rng) => {
      const a = rng.int(1, 3)
      const p = rng.int(1, 4)
      const q = rng.pick([1, 2, 3])
      const odd = rng.pick(['x^3 \\cos x', 'x e^{x^2}', 'x^5', '\\sin x', '\\frac{x}{1 + x^4}'])
      const value = (2 * q * a ** (p === 1 ? 1 : 3)) / (p === 1 ? 1 : 3)
      const even = p === 1 ? String(q) : term(q, 'x^2')
      return {
        prompt: `Find $\\int_{-${a}}^{${a}} \\left(${odd} + ${even}\\right)dx$.`,
        answer: { kind: 'number', value },
        hints: [
          `$${odd}$ is odd: its integral over $[-${a}, ${a}]$ is $0$. The other term is even.`,
        ],
        solution: [
          `$\\int_{-${a}}^{${a}} ${odd}\\,dx = 0$ by symmetry ($u = -x$).`,
          `$\\int_{-${a}}^{${a}} ${even}\\,dx = 2\\int_0^{${a}} ${even}\\,dx = ${num(value)}$.`,
        ],
        data: rec({
          a,
          p,
          q,
          odd: ['x^3 \\cos x', 'x e^{x^2}', 'x^5', '\\sin x', '\\frac{x}{1 + x^4}'].indexOf(odd),
        }),
      }
    },
  },
  {
    id: 'units',
    title: 'A change of units',
    skills: ['substitution'],
    difficulty: 2,
    generate: (rng) => {
      const p = rng.int(2, 6) * 5
      const q = rng.pick([0.1, 0.2, 0.5])
      const T = rng.pick([1, 2, 3])
      const fam = rng.int(0, 1)
      if (fam === 0) {
        const value = 60 * T * p + (q * (60 * T) ** 2) / 2
        return {
          prompt: `A pump fills a tank at $r(u) = ${p} + ${q}u$ liters per minute, with $u$ in minutes. How many liters does it pump in the first $${T}$ hour${T === 1 ? '' : 's'}?`,
          answer: { kind: 'number', value },
          hints: [`$${T}$ hour${T === 1 ? '' : 's'} is $u$ from $0$ to $${60 * T}$ minutes.`],
          solution: [
            `$\\int_0^{${60 * T}} (${p} + ${q}u)\\,du = ${p} \\cdot ${60 * T} + ${q / 2} \\cdot ${60 * T}^2 = ${num(value)}$ liters.`,
          ],
          data: rec({ fam, p, q, T }),
        }
      }
      const t0 = rng.pick([0.5, 1, 1.5])
      const value = 60 * (p + q * 60 * t0)
      return {
        prompt: `A pump fills a tank at $r(u) = ${p} + ${q}u$ liters per minute, with $u$ in minutes. With $t$ in hours, the volume is $\\int_0^{T} R(t)\\,dt$. What is $R(${t0})$, in liters per hour?`,
        answer: { kind: 'number', value },
        hints: ['Substitute $u = 60t$, $du = 60\\,dt$: $R(t) = 60\\,r(60t)$.'],
        solution: [
          `$R(${t0}) = 60\\,r(${60 * t0}) = 60(${p} + ${q} \\cdot ${60 * t0}) = ${num(value)}$ liters per hour.`,
        ],
        data: rec({ fam, p, q, t0 }),
      }
    },
  },
  {
    id: 'proof-odd',
    title: 'Prove: odd integrands',
    skills: ['substitution'],
    difficulty: 3,
    generate: () => ({
      prompt:
        'Let $f$ be continuous on $[-a, a]$ and odd: $f(-x) = -f(x)$. Prove that $\\int_{-a}^{a} f(x)\\,dx = 0$.',
      answer: { kind: 'self' },
      hints: [
        'Split the integral at $0$.',
        'On $[-a, 0]$, substitute $u = -x$ and use that $f$ is odd.',
      ],
      solution: [
        '$\\int_{-a}^{a} f(x)\\,dx = \\int_{-a}^{0} f(x)\\,dx + \\int_0^a f(x)\\,dx$.',
        'In the first, $u = -x$ has $du = -dx$, and $u$ runs from $a$ to $0$: $\\int_{-a}^{0} f(x)\\,dx = \\int_a^0 f(-u)(-du) = \\int_0^a f(-u)\\,du$. The substitution rule applies, since $-x$ has a continuous derivative and $f$ is continuous.',
        'Since $f$ is odd, $f(-u) = -f(u)$, so the first integral is $-\\int_0^a f(u)\\,du$. It cancels the second, and the total is $0$. $\\blacksquare$',
      ],
    }),
  },
])
