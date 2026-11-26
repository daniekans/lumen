import { defineItem } from '@/catalog/types'

export const meta = defineItem({
  kind: 'lesson',
  title: 'The definite integral',
  summary:
    'The definite integral $\\int_a^b f(x)\\,dx$ is a signed area: parts below the axis count negative. Which functions have one, two exact integrals computed from sums of $k$ and $k^2$, and the rules that follow from the definition: adding intervals, reversed bounds, linearity and bounds by the least and greatest value.',
  tags: [
    'definite integral',
    'signed area',
    'integrable',
    'riemann sum',
    'sum of squares',
    'net change',
  ],
  level: 'core',
  order: 2,
  skills: ['definite-integral'],
  steps: [
    {
      id: 'signed',
      title: 'Signed area',
      caption:
        'Where $f$ is negative, a strip has height $f(x_k^*) < 0$, so its term $f(x_k^*)\\,\\Delta x$ is negative. The integral adds the area above the axis and subtracts the area below. Drag $b$ past $1$.',
      check: {
        kind: 'number',
        prompt: 'What is $\\int_0^3 (x - 1)\\,dx$?',
        answer: 1.5,
        tolerance: 0.005,
        explanation:
          'Below the axis, a triangle of area $\\frac{1}{2} \\cdot 1 \\cdot 1 = \\frac{1}{2}$ on $[0, 1]$; above, a triangle of area $\\frac{1}{2} \\cdot 2 \\cdot 2 = 2$ on $[1, 3]$. The integral is $2 - \\frac{1}{2} = 1.5$.',
      },
    },
    {
      id: 'tank',
      title: 'Water in a tank',
      caption:
        'Water flows into a tank at $r(t) = 20 - 4t$ liters per minute. After $5$ minutes the rate turns negative: the tank drains. The integral of the rate is the net change in liters: what flowed in minus what drained.',
      check: {
        kind: 'number',
        prompt:
          'By how many liters does the water in the tank change from $t = 0$ to $t = 8$ minutes?',
        answer: 32,
        tolerance: 0.05,
        explanation:
          'In: the triangle on $[0, 5]$, $\\frac{1}{2} \\cdot 5 \\cdot 20 = 50$ liters. Out: the triangle on $[5, 8]$, $\\frac{1}{2} \\cdot 3 \\cdot 12 = 18$ liters. Net change $50 - 18 = 32$ liters.',
      },
    },
    {
      id: 'integrable',
      title: 'Which functions have an integral',
      caption:
        'Strips need not be equal, and sample points can be anywhere in their strips. For a continuous $f$, or a bounded one with finitely many jumps like this one, the sums tend to the same number as the widest strip shrinks to $0$.',
      check: {
        kind: 'choice',
        prompt: 'Which of these functions has no Riemann integral on $[0, 1]$?',
        options: [
          '$f(x) = 1$ for $x < \\frac{1}{2}$ and $3$ for $x \\ge \\frac{1}{2}$',
          '$f(x) = \\frac{1}{1 + x}$',
          '$f(x) = 1$ when $x$ is rational and $0$ when it is not',
          '$f(x) = \\lvert 2x - 1 \\rvert$',
        ],
        answer: 2,
        explanation:
          'Every strip contains rational and irrational numbers, so sample points can make every height $1$ (sum $1$) or every height $0$ (sum $0$), however thin the strips. The sums have no single limit. The others are continuous or have one jump.',
      },
    },
    {
      id: 'staircase',
      title: 'An exact area from a sum',
      caption:
        'Under $y = x$ on $[0, b]$, the right sum is a staircase of $\\left(\\frac{b}{n}\\right)^2(1 + 2 + \\dots + n)$. Two staircases make a rectangle of $n$ by $n + 1$ squares, so $1 + \\dots + n = \\frac{n(n + 1)}{2}$ and the sum is $\\frac{b^2}{2} \\cdot \\frac{n + 1}{n} \\to \\frac{b^2}{2}$.',
      check: {
        kind: 'number',
        prompt: 'What is $\\int_0^6 x\\,dx$?',
        answer: 18,
        tolerance: 0.005,
        explanation:
          '$\\frac{b^2}{2}$ with $b = 6$ gives $\\frac{36}{2} = 18$, the area of the triangle.',
      },
    },
    {
      id: 'squares',
      title: 'Under a parabola',
      caption:
        'Under $y = x^2$ the right sum is $\\left(\\frac{b}{n}\\right)^3(1^2 + 2^2 + \\dots + n^2)$, and $1^2 + \\dots + n^2 = \\frac{n(n + 1)(2n + 1)}{6}$. As $n \\to \\infty$ the sum tends to $\\frac{b^3}{3}$: a curved region with an exact area.',
      check: {
        kind: 'number',
        prompt: 'What is $\\int_0^3 x^2\\,dx$?',
        answer: 9,
        tolerance: 0.005,
        explanation: '$\\frac{b^3}{3}$ with $b = 3$ gives $\\frac{27}{3} = 9$.',
      },
    },
    {
      id: 'properties',
      title: 'Adding intervals',
      caption:
        'Cut $[a, b]$ at $c$: the strips split into two sums, so $\\int_a^c f + \\int_c^b f = \\int_a^b f$. Running from $b$ back to $a$ makes every $\\Delta x$ negative, so $\\int_b^a f = -\\int_a^b f$.',
      check: {
        kind: 'number',
        prompt:
          'If $\\int_0^2 f(x)\\,dx = 3$ and $\\int_2^5 f(x)\\,dx = -1$, what is $\\int_5^0 f(x)\\,dx$?',
        answer: -2,
        tolerance: 0.005,
        explanation:
          '$\\int_0^5 f = 3 + (-1) = 2$, and reversing the bounds flips the sign: $\\int_5^0 f = -2$.',
      },
    },
    {
      id: 'bounds',
      title: 'Bounds from the least and greatest value',
      caption:
        'If $m \\le f(x) \\le M$ on $[a, b]$, every Riemann sum lies between $m(b - a)$ and $M(b - a)$, and so does the integral. The area sits between the two dashed rectangles.',
      check: {
        kind: 'choice',
        prompt:
          '$f$ is continuous on $[1, 4]$ with $2 \\le f(x) \\le 5$ there. What can you say about $\\int_1^4 f(x)\\,dx$?',
        options: [
          'It is between $2$ and $5$',
          'It is between $6$ and $15$',
          'It is between $8$ and $20$',
          'It is exactly $10.5$',
        ],
        answer: 1,
        explanation:
          'The interval has length $b - a = 3$, so $2 \\cdot 3 \\le \\int_1^4 f \\le 5 \\cdot 3$: between $6$ and $15$.',
      },
    },
    {
      id: 'geometry',
      title: 'Areas from geometry',
      caption:
        'When the region is a shape we know, the integral is its area. $y = \\sqrt{r^2 - x^2}$ is the upper half of a circle of radius $r$, so $\\int_{-r}^{r} \\sqrt{r^2 - x^2}\\,dx = \\frac{\\pi r^2}{2}$.',
      check: {
        kind: 'number',
        prompt: 'What is $\\int_{-3}^{3} \\sqrt{9 - x^2}\\,dx$? Give three decimals.',
        answer: 14.137,
        tolerance: 0.005,
        explanation:
          'Half of a disk of radius $3$: $\\frac{\\pi \\cdot 9}{2} = 4.5\\pi \\approx 14.137$.',
      },
    },
  ],
})
