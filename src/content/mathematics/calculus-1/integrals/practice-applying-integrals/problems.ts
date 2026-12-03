import { defineProblems, tex } from '@/lib/practice'

const { frac, num, poly, term } = tex

/** Problem data as a plain record, for branches that store different parameters. */
const rec = (o: Record<string, number>): Readonly<Record<string, number>> => o

/** Irrational answers: accepted to three decimals. */
const approx = (value: number) => ({ kind: 'number', value, tolerance: 0.001 }) as const

/** A decimal parameter as TeX: 0.25 -> '0.25'. */
const dec = (v: number) => String(+v.toFixed(4))

/** Answer options of the slicing problems, in a fixed order. */
export const SLICE_OPTIONS = [
  'Vertical slices, in $x$',
  'Horizontal slices, in $y$',
  'Either: both give one integral',
] as const

/** Regions for the slicing problems, with the index of the right option and the reason. */
export const SLICINGS = [
  {
    region: 'enclosed by $x = y^2$ and $x = y + 2$',
    answer: 1,
    why: 'In $y$ every slice runs from $x = y^2$ to $x = y + 2$. In $x$ the bottom switches from $y = -\\sqrt{x}$ to $y = x - 2$ at $x = 1$, so two integrals are needed.',
  },
  {
    region: 'enclosed by $y = x^2$ and $y = x + 2$',
    answer: 0,
    why: 'In $x$ every slice runs from $y = x^2$ up to $y = x + 2$, for $x$ from $-1$ to $2$. In $y$ the left end switches from $x = -\\sqrt{y}$ to $x = y - 2$ at $y = 1$.',
  },
  {
    region: 'between $y = \\sqrt{x}$, the line $y = x - 2$ and the $x$-axis',
    answer: 1,
    why: 'In $y$, from $0$ to $2$, every slice runs from $x = y^2$ to $x = y + 2$. In $x$ the bottom is the axis up to $x = 2$ and the line after.',
  },
  {
    region: 'enclosed by $x = 4 - y^2$ and the $y$-axis',
    answer: 2,
    why: 'In $y$ the slices run from $x = 0$ to $x = 4 - y^2$; in $x$ from $y = -\\sqrt{4 - x}$ to $y = \\sqrt{4 - x}$. One integral either way (both give $\\frac{32}{3}$).',
  },
  {
    region: 'enclosed by $y = x^3$ and $y = x$ for $0 \\le x \\le 1$',
    answer: 2,
    why: 'In $x$ the slices run from $y = x^3$ to $y = x$; in $y$ from $x = y$ to $x = \\sqrt[3]{y}$. One integral either way (both give $\\frac{1}{4}$).',
  },
] as const

/** Income shares of the five fifths, in percent, poorest first. */
export const QUINTILES = [
  [5, 10, 15, 25, 45],
  [8, 13, 17, 22, 40],
  [4, 9, 14, 21, 52],
  [6, 11, 16, 23, 44],
  [7, 12, 18, 24, 39],
] as const

export const problems = defineProblems([
  {
    id: 'displacement-distance',
    title: 'Displacement and distance',
    skills: ['net-change-and-average'],
    difficulty: 2,
    generate: (rng) => {
      const m = rng.int(1, 3)
      const sgn = rng.pick([1, -1])
      const T = rng.int(3, 6)
      const r = rng.int(1, T - 1)
      const fam = rng.int(0, 1)
      const v = poly([sgn * m, -sgn * m * r], 't')
      const disp = sgn * m * ((T * T) / 2 - r * T)
      const dist = (m * (r * r + (T - r) * (T - r))) / 2
      const ask = fam === 0 ? 'displacement' : 'the distance it travels'
      return {
        prompt: `A particle moves along a line with velocity $v(t) = ${v}$ m/s for $0 \\le t \\le ${T}$ s. Find ${fam === 0 ? 'its displacement' : ask}, in meters.`,
        answer: { kind: 'number', value: fam === 0 ? disp : dist },
        hints:
          fam === 0
            ? ['Displacement is $\\int_0^T v(t)\\,dt$: motion backward counts negative.']
            : [
                `Distance is $\\int_0^{${T}} \\lvert v(t) \\rvert\\,dt$. Where does $v$ change sign?`,
                `Split at $t = ${r}$ and add the absolute values of the two parts.`,
              ],
        solution:
          fam === 0
            ? [
                `$\\int_0^{${T}} (${v})\\,dt = \\left[${lead(sgn * m)}\\left(\\frac{t^2}{2} - ${term(r, 't')}\\right)\\right]_0^{${T}} = ${num(disp)}$ m.`,
              ]
            : [
                `$v = 0$ at $t = ${r}$, and $v$ has opposite signs on $[0, ${r}]$ and $[${r}, ${T}]$.`,
                `On each part the graph of $\\lvert v \\rvert$ is a triangle: $\\frac{1}{2} \\cdot ${r} \\cdot ${m * r} + \\frac{1}{2} \\cdot ${T - r} \\cdot ${m * (T - r)} = ${num(dist)}$ m.`,
                `The displacement is $${num(disp)}$ m, smaller in size: the trips in opposite directions cancel there.`,
              ],
        data: rec({ m, sgn, T, r, fam }),
      }
    },
  },
  {
    id: 'net-change',
    title: 'Net change in context',
    skills: ['net-change-and-average'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 1)
      if (fam === 0) {
        const a = rng.pick([20, 30, 40])
        const b = rng.pick([2, 4, 5])
        const T = rng.pick([5, 10, 15])
        const V0 = rng.pick([300, 400, 500])
        const value = V0 + a * T - (b * T * T) / 2
        return {
          prompt: `Water flows into a tank at $r(t) = ${poly([-b, a], 't')}$ liters per minute (negative when it drains). The tank holds $${V0}$ liters at $t = 0$. How many liters does it hold at $t = ${T}$ minutes?`,
          answer: { kind: 'number', value },
          hints: ["$V(T) = V(0) + \\int_0^T r(t)\\,dt$, the net change theorem with $V' = r$."],
          solution: [
            `$\\int_0^{${T}} (${poly([-b, a], 't')})\\,dt = \\left[${term(a, 't')} - ${frac(b, 2)}t^2\\right]_0^{${T}} = ${num(a * T - (b * T * T) / 2)}$ liters.`,
            `So $V(${T}) = ${V0} + (${num(a * T - (b * T * T) / 2)}) = ${num(value)}$ liters.`,
          ],
          data: rec({ fam, a, b, T, V0 }),
        }
      }
      const a = rng.pick([6, 9, 12])
      const b = rng.pick([1, 2])
      const T = rng.pick([2, 3])
      const C0 = rng.pick([20, 30, 40, 50])
      const change = a * T - (b * T ** 3) / 3
      const value = C0 + change
      return {
        prompt: `A phone's battery charge changes at $r(t) = ${poly([-b, 0, a], 't')}$ percentage points per hour. It is at $${C0}\\%$ at $t = 0$. What is the charge after $${T}$ hours, in percent?`,
        answer: { kind: 'number', value },
        hints: ['Charge at $T$ = charge at $0$ + $\\int_0^T r(t)\\,dt$.'],
        solution: [
          `$\\int_0^{${T}} (${poly([-b, 0, a], 't')})\\,dt = \\left[${term(a, 't')} - ${frac(b, 3)}t^3\\right]_0^{${T}} = ${num(change)}$.`,
          `So the charge is $${C0} + (${num(change)}) = ${num(value)}\\%$.`,
        ],
        data: rec({ fam, a, b, T, C0 }),
      }
    },
  },
  {
    id: 'energy',
    title: 'Energy from power',
    skills: ['net-change-and-average'],
    difficulty: 1,
    generate: (rng) => {
      const a = rng.pick([0.5, 1, 1.5, 2])
      const b = rng.pick([0.25, 0.5])
      const T = rng.pick([2, 4, 6])
      const fam = rng.int(0, 1)
      const P = `${dec(a)} + ${dec(b)}t`
      const E = a * T + (b * T * T) / 2
      return {
        prompt:
          fam === 0
            ? `A machine draws $P(t) = ${P}$ kW for $0 \\le t \\le ${T}$ hours. How much energy does it use, in kWh?`
            : `A machine draws $P(t) = ${P}$ kW for $0 \\le t \\le ${T}$ hours. What is its average power over that time, in kW?`,
        answer: { kind: 'number', value: fam === 0 ? E : E / T },
        hints:
          fam === 0
            ? ['Energy is the integral of power: kW times hours gives kWh.']
            : ['Average power is energy divided by time: $\\frac{1}{T}\\int_0^T P(t)\\,dt$.'],
        solution: [
          `$\\int_0^{${T}} (${P})\\,dt = ${dec(a)} \\cdot ${T} + ${dec(b)} \\cdot \\frac{${T}^2}{2} = ${num(E)}$ kWh.`,
          ...(fam === 1 ? [`Divided by $${T}$ hours: $${num(E / T)}$ kW.`] : []),
        ],
        data: rec({ a, b, T, fam }),
      }
    },
  },
  {
    id: 'average-value',
    title: 'Average value',
    skills: ['net-change-and-average'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 2)
      if (fam === 0) {
        const c = rng.int(1, 3)
        const d = rng.int(-2, 3)
        const b = rng.int(1, 3)
        const value = (c * b * b) / 3 + d
        const f = poly([c, 0, d])
        return {
          prompt: `Find the average value of $f(x) = ${f}$ on $[0, ${b}]$.`,
          answer: { kind: 'number', value },
          hints: ['$\\bar{f} = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$.'],
          solution: [
            `$\\int_0^{${b}} (${f})\\,dx = \\left[${coefTex(c, 3)}x^3${d === 0 ? '' : d > 0 ? ` + ${d}x` : ` - ${-d}x`}\\right]_0^{${b}} = ${num(value * b)}$.`,
            `Divided by $${b}$: $\\bar{f} = ${num(value)}$.`,
          ],
          data: rec({ fam, c, d, b }),
        }
      }
      if (fam === 1) {
        const A = rng.int(1, 5)
        const value = (2 * A) / Math.PI
        return {
          prompt: `Find the average value of $f(x) = ${term(A, '\\sin x')}$ on $[0, \\pi]$, to three decimals.`,
          answer: approx(value),
          hints: ['$\\int_0^{\\pi} \\sin x\\,dx = 2$.'],
          solution: [
            `$\\frac{1}{\\pi}\\int_0^{\\pi} ${term(A, '\\sin x')}\\,dx = \\frac{${2 * A}}{\\pi} \\approx ${value.toFixed(4)}$.`,
          ],
          data: rec({ fam, A }),
        }
      }
      const a = rng.pick([6, 8, 10])
      const b = rng.pick([1, 2])
      const c = rng.pick([0.1, 0.2])
      const H = rng.pick([6, 9, 12])
      const value = a + (b * H) / 2 - (c * H * H) / 3
      return {
        prompt: `The temperature $t$ hours after 6:00 is $T(t) = ${a} + ${term(b, 't')} - ${dec(c)}t^2$ °C. What is the average temperature over the first $${H}$ hours?`,
        answer: { kind: 'number', value, tolerance: 1e-6 },
        hints: [`$\\bar{T} = \\frac{1}{${H}}\\int_0^{${H}} T(t)\\,dt$.`],
        solution: [
          `$\\int_0^{${H}} T(t)\\,dt = ${a} \\cdot ${H} + ${b} \\cdot \\frac{${H}^2}{2} - ${dec(c)} \\cdot \\frac{${H}^3}{3} = ${dec(value * H)}$.`,
          `Divided by $${H}$: $\\bar{T} = ${dec(value)}$ °C.`,
        ],
        data: rec({ fam, a, b, c, H }),
      }
    },
  },
  {
    id: 'mvt-c',
    title: 'The point of the mean value theorem for integrals',
    skills: ['net-change-and-average'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 2)
      if (fam === 0) {
        const a = rng.int(0, 2)
        const b = a + rng.int(1, 3)
        const avg = (a * a + a * b + b * b) / 3
        return {
          prompt: `Find the $c$ in $[${a}, ${b}]$ where $f(x) = x^2$ equals its average value on $[${a}, ${b}]$. Give $c$ to three decimals.`,
          answer: approx(Math.sqrt(avg)),
          hints: [
            'Find the average value $\\bar{f}$ first, then solve $c^2 = \\bar{f}$ in the interval.',
          ],
          solution: [
            `$\\bar{f} = \\frac{1}{${b - a}}\\left[\\frac{x^3}{3}\\right]_{${a}}^{${b}} = \\frac{${b ** 3 - a ** 3}}{${3 * (b - a)}} = ${num(avg)}$.`,
            `$c^2 = ${num(avg)}$ gives $c = \\sqrt{${num(avg)}} \\approx ${Math.sqrt(avg).toFixed(4)}$, which lies in $[${a}, ${b}]$.`,
          ],
          data: rec({ fam, a, b }),
        }
      }
      if (fam === 1) {
        const b = rng.int(1, 4)
        const c = b / Math.cbrt(4)
        return {
          prompt: `Find the $c$ in $[0, ${b}]$ where $f(x) = x^3$ equals its average value on $[0, ${b}]$. Give $c$ to three decimals.`,
          answer: approx(c),
          hints: ['$\\bar{f} = \\frac{1}{b}\\int_0^b x^3\\,dx = \\frac{b^3}{4}$.'],
          solution: [
            `$\\bar{f} = \\frac{${b}^3}{4} = ${num(b ** 3 / 4)}$, and $c^3 = ${num(b ** 3 / 4)}$ gives $c = \\frac{${b}}{\\sqrt[3]{4}} \\approx ${c.toFixed(4)}$.`,
          ],
          data: rec({ fam, b }),
        }
      }
      const m = rng.pick([2, 3, -1, -2])
      const n = rng.int(-3, 3)
      const a = rng.int(-2, 1)
      const b = a + rng.int(2, 5)
      return {
        prompt: `Find the $c$ in $[${a}, ${b}]$ where $f(x) = ${poly([m, n])}$ equals its average value on $[${a}, ${b}]$.`,
        answer: { kind: 'number', value: (a + b) / 2 },
        hints: ['For a linear function the average of $f$ is $f$ at the average of $x$.'],
        solution: [
          `$\\bar{f} = \\frac{1}{${b - a}}\\int_{${a}}^{${b}} (${poly([m, n])})\\,dx = ${num(m * ((a + b) / 2) + n)}$, which is $f\\left(\\frac{${a} + ${b}}{2}\\right)$.`,
          `$f$ is one-to-one, so $c = ${num((a + b) / 2)}$.`,
        ],
        data: rec({ fam, m, n, a, b }),
      }
    },
  },
  {
    id: 'area-x',
    title: 'Area between a parabola and a line',
    skills: ['area-between-curves'],
    difficulty: 2,
    generate: (rng) => {
      const r1 = rng.int(-2, 1)
      const d = rng.int(1, 4)
      const r2 = r1 + d
      const k = rng.int(1, 2)
      const m = rng.int(-1, 2)
      const c = rng.int(-2, 2)
      const f = poly([-k, k * (r1 + r2) + m, c - k * r1 * r2])
      const g = poly([m, c])
      const value = (k * d ** 3) / 6
      return {
        prompt: `Find the area of the region enclosed by $y = ${f}$ and $y = ${g}$.`,
        answer: { kind: 'number', value },
        hints: [
          'Find where the curves meet: solve $f(x) = g(x)$.',
          'Between the crossings, integrate the top minus the bottom.',
        ],
        solution: [
          `$f(x) - g(x) = ${poly([-k, k * (r1 + r2), -k * r1 * r2])} = ${lead(-k)}${factor(r1)}${factor(r2)}$, zero at $x = ${r1}$ and $x = ${r2}$, positive between.`,
          `$\\int_{${r1}}^{${r2}} (f - g)\\,dx = ${num(value)}$. (For $k(x - r_1)(r_2 - x)$ the integral is $\\frac{k(r_2 - r_1)^3}{6}$.)`,
        ],
        data: rec({ r1, r2, k, m, c }),
      }
    },
  },
  {
    id: 'area-y',
    title: 'Area with slices in y',
    skills: ['area-between-curves'],
    difficulty: 3,
    generate: (rng) => {
      const r1 = rng.int(-2, 0)
      const d = rng.int(2, 4)
      const r2 = r1 + d
      const s = rng.int(-1, 2)
      const left = poly([1, 0, s], 'y')
      const right = poly([r1 + r2, s - r1 * r2], 'y')
      const value = d ** 3 / 6
      return {
        prompt: `Find the area of the region enclosed by $x = ${left}$ and $x = ${right}$.`,
        answer: { kind: 'number', value },
        hints: [
          'Both curves are functions of $y$: use horizontal slices, $dA = (\\text{right} - \\text{left})\\,dy$.',
          'The slices run between the values of $y$ where the curves meet.',
        ],
        solution: [
          `They meet where $${left} = ${right}$, that is $${poly([1, -(r1 + r2), r1 * r2], 'y')} = 0$: $y = ${r1}$ and $y = ${r2}$.`,
          `Between them the line is to the right: $\\int_{${r1}}^{${r2}} \\bigl((${right}) - (${left})\\bigr)\\,dy = \\int_{${r1}}^{${r2}} (${poly([-1, r1 + r2, -r1 * r2], 'y')})\\,dy = ${num(value)}$.`,
        ],
        data: rec({ r1, r2, s }),
      }
    },
  },
  {
    id: 'crossing',
    title: 'Curves that cross',
    skills: ['area-between-curves'],
    difficulty: 3,
    generate: (rng) => {
      const fam = rng.int(0, 2)
      if (fam === 0) {
        const k = rng.int(1, 3)
        return {
          prompt: `Find the total area between $y = x^3$ and $y = ${term(k * k, 'x')}$ on $[-${k}, ${k}]$.`,
          answer: { kind: 'number', value: k ** 4 / 2 },
          hints: [
            `The curves cross at $x = -${k}$, $0$ and $${k}$. Which is on top on each part?`,
            'The signed integral over the whole interval is $0$ (an odd integrand): split it.',
          ],
          solution: [
            `On $[-${k}, 0]$, $x^3 \\ge ${term(k * k, 'x')}$; on $[0, ${k}]$, $${term(k * k, 'x')} \\ge x^3$.`,
            `Each part has area $\\int_0^{${k}} (${term(k * k, 'x')} - x^3)\\,dx = ${num(k ** 4 / 2)} - ${num(k ** 4 / 4)} = ${num(k ** 4 / 4)}$, by symmetry, so the total is $${num(k ** 4 / 2)}$.`,
          ],
          data: rec({ fam, k }),
        }
      }
      if (fam === 1) {
        return {
          prompt:
            'Find the total area between $y = \\sin x$ and $y = \\cos x$ on $[0, \\pi]$, to three decimals.',
          answer: approx(2 * Math.SQRT2),
          hints: ['They cross at $x = \\frac{\\pi}{4}$.'],
          solution: [
            '$\\int_0^{\\pi/4} (\\cos x - \\sin x)\\,dx = \\sqrt{2} - 1$ and $\\int_{\\pi/4}^{\\pi} (\\sin x - \\cos x)\\,dx = 1 + \\sqrt{2}$.',
            'The total is $2\\sqrt{2} \\approx 2.8284$.',
          ],
          data: rec({ fam }),
        }
      }
      const b = rng.int(2, 3)
      const value = b ** 3 / 3 - b ** 2 / 2 + 1 / 3
      return {
        prompt: `Find the total area between $y = x^2$ and $y = x$ on $[0, ${b}]$.`,
        answer: { kind: 'number', value },
        hints: ['They cross at $x = 0$ and $x = 1$. Which is on top after $1$?'],
        solution: [
          '$\\int_0^1 (x - x^2)\\,dx = \\frac{1}{6}$.',
          `$\\int_1^{${b}} (x^2 - x)\\,dx = \\left[\\frac{x^3}{3} - \\frac{x^2}{2}\\right]_1^{${b}} = ${num(value - 1 / 6)}$.`,
          `The total is $${num(value)}$.`,
        ],
        data: rec({ fam, b }),
      }
    },
  },
  {
    id: 'gini',
    title: 'A Gini coefficient',
    skills: ['area-between-curves'],
    difficulty: 2,
    generate: (rng) => {
      const fam = rng.int(0, 1)
      if (fam === 0) {
        const k = rng.pick([2, 3, 4, 5, 7])
        return {
          prompt: `A country's Lorenz curve is modeled by $L(p) = p^{${k}}$. Find its Gini coefficient $G = 2\\int_0^1 \\bigl(p - L(p)\\bigr)\\,dp$.`,
          answer: { kind: 'number', value: (k - 1) / (k + 1) },
          hints: ['$\\int_0^1 p\\,dp = \\frac{1}{2}$, so $G = 1 - 2\\int_0^1 L(p)\\,dp$.'],
          solution: [
            `$\\int_0^1 p^{${k}}\\,dp = \\frac{1}{${k + 1}}$, so $G = 1 - \\frac{2}{${k + 1}} = ${frac(k - 1, k + 1)}$.`,
          ],
          data: rec({ fam, k }),
        }
      }
      const a = rng.pick([0.1, 0.25, 0.4, 0.55, 0.7])
      const value = (1 - a) / 3
      return {
        prompt: `A Lorenz curve is $L(p) = ${dec(a)}p + ${dec(1 - a)}p^2$. Find the Gini coefficient $G = 2\\int_0^1 \\bigl(p - L(p)\\bigr)\\,dp$.`,
        answer: { kind: 'number', value, tolerance: 1e-6 },
        hints: [
          '$\\int_0^1 L(p)\\,dp = \\frac{a}{2} + \\frac{1 - a}{3}$ for $L(p) = ap + (1 - a)p^2$.',
        ],
        solution: [
          `$\\int_0^1 L(p)\\,dp = \\frac{${dec(a)}}{2} + \\frac{${dec(1 - a)}}{3} = ${dec(a / 2 + (1 - a) / 3)}$.`,
          `$G = 1 - 2 \\cdot ${dec(a / 2 + (1 - a) / 3)} = ${dec(value)}$.`,
        ],
        data: rec({ fam, a }),
      }
    },
  },
  {
    id: 'choose-variable',
    title: 'Slices in x or in y',
    skills: ['area-between-curves'],
    difficulty: 2,
    generate: (rng) => {
      const i = rng.int(0, SLICINGS.length - 1)
      const c = SLICINGS[i]!
      return {
        prompt: `The region ${c.region}. Which slices give its area as a single integral?`,
        answer: { kind: 'choice', options: [...SLICE_OPTIONS], correct: c.answer },
        hints: [
          'For each choice, ask whether every slice ends on the same two curves. If one end switches curves, the integral must be split there.',
        ],
        solution: [c.why],
        data: rec({ i }),
      }
    },
  },
  {
    id: 'gini-table',
    title: 'A Gini coefficient from data',
    skills: ['area-between-curves'],
    difficulty: 3,
    generate: (rng) => {
      const i = rng.int(0, QUINTILES.length - 1)
      const shares = QUINTILES[i]!
      const L = [0]
      for (const s of shares) L.push(L[L.length - 1]! + s / 100)
      const under = L.slice(1).reduce((acc, l, k) => acc + (0.2 * (L[k]! + l)) / 2, 0)
      const value = 1 - 2 * under
      return {
        prompt: `Sorted by income, the five fifths of a population earn ${shares.map((s) => `$${s}\\%$`).join(', ')} of all income, from the poorest fifth to the richest. Join the points of the Lorenz curve with straight segments and find the Gini coefficient $G = 1 - 2\\int_0^1 L(p)\\,dp$, to three decimals.`,
        answer: { kind: 'number', value, tolerance: 0.001 },
        hints: [
          `The Lorenz curve passes through $(0, 0)$, $(0.2, ${dec(L[1]!)})$, $(0.4, ${dec(L[2]!)})$, and so on: the cumulative shares.`,
          'Under straight segments the area is a sum of trapezoids of width $0.2$ (the trapezoid rule).',
        ],
        solution: [
          `The cumulative shares are $${L.map(dec).join(', ')}$ at $p = 0, 0.2, \\dots, 1$.`,
          `Trapezoids of width $0.2$: $\\int_0^1 L(p)\\,dp = 0.2\\left(\\frac{0}{2} + ${L.slice(1, 5).map(dec).join(' + ')} + \\frac{1}{2}\\right) = ${dec(under)}$.`,
          `$G = 1 - 2 \\cdot ${dec(under)} = ${dec(value)}$.`,
        ],
        data: rec({ i }),
      }
    },
  },
  {
    id: 'proof-mvt-integrals',
    title: 'Prove: the mean value theorem for integrals',
    skills: ['net-change-and-average'],
    difficulty: 3,
    generate: () => ({
      prompt:
        'Let $f$ be continuous on $[a, b]$ with $a < b$. Prove that there is a $c$ in $[a, b]$ with $\\int_a^b f(x)\\,dx = f(c)(b - a)$.',
      answer: { kind: 'self' },
      hints: [
        'A continuous function on a closed interval has a least and a greatest value.',
        'Bound the integral between $m(b - a)$ and $M(b - a)$, then use the intermediate value theorem.',
      ],
      solution: [
        'By the extreme value theorem, $f$ has a least value $m = f(x_m)$ and a greatest value $M = f(x_M)$ on $[a, b]$.',
        'Since $m \\le f(x) \\le M$ on $[a, b]$, $m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a)$. Dividing by $b - a > 0$: $m \\le \\bar{f} \\le M$, where $\\bar{f} = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$.',
        'If $x_m = x_M$, then $m = M$, $f$ is constant, and any $c$ works. Otherwise $f$ is continuous on the closed interval between $x_m$ and $x_M$ and takes the values $m$ and $M$ at its ends.',
        'By the intermediate value theorem it takes the value $\\bar{f}$ at some $c$ between them, so in $[a, b]$: $f(c) = \\bar{f}$, that is $\\int_a^b f(x)\\,dx = f(c)(b - a)$. $\\blacksquare$',
      ],
    }),
  },
])

/** A fraction c/q as a coefficient before a term: 1/3 -> '\\frac{1}{3}', 3/3 -> ''. */
function coefTex(c: number, q: number) {
  const t = frac(c, q)
  return t === '1' ? '' : t
}

/** A coefficient before a parenthesis: 1 -> '', -1 -> '-', 3 -> '3'. */
function lead(c: number) {
  return c === 1 ? '' : c === -1 ? '-' : String(c)
}

/** The factor (x - r) in TeX: 0 -> 'x', 2 -> '(x - 2)', -1 -> '(x + 1)'. */
function factor(r: number) {
  return r === 0 ? 'x' : `(x ${r < 0 ? '+' : '-'} ${Math.abs(r)})`
}
