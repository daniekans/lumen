import { defineItem } from '@/catalog/types'

export const meta = defineItem({
  title: 'Riemann sums',
  summary:
    'The area under a curve, approximated by thin strips and written in sigma notation. As the strips get narrower the sum of their areas tends to the definite integral $\\int_a^b f(x)\\,dx$, and the same sum turns speedometer readings into a distance.',
  tags: [
    'integral',
    'riemann sum',
    'sigma notation',
    'area',
    'trapezoid rule',
    'midpoint rule',
    'limit',
    'distance',
  ],
  level: 'intro',
  skills: ['riemann-sums'],
  order: 1,
  steps: [
    {
      id: 'one',
      title: 'One rectangle',
      caption:
        'Estimate the area under $f$ on $[a, b]$ with a single rectangle of width $b - a$ and height $f(a)$. The estimate is rough.',
    },
    {
      id: 'sigma',
      title: 'Sigma notation',
      caption:
        'Split $[a, b]$ into $4$ strips of width $\\Delta x = \\frac{b - a}{4}$, with edges $x_0 = a$ to $x_4 = b$. Strip $k$ has area $f(x_k)\\,\\Delta x$, and $\\sum_{k=0}^{3}$ means: add these terms for $k = 0, 1, 2, 3$.',
    },
    {
      id: 'more',
      title: 'More strips',
      caption:
        'With $n$ strips, $\\Delta x = \\frac{b - a}{n}$ and the total $\\sum_{k=0}^{n-1} f(x_k)\\,\\Delta x$ follows the curve more closely.',
    },
    {
      id: 'rules',
      title: 'Where to sample',
      caption:
        'Each strip takes its height from a sample point $x_k^*$: the left edge, the midpoint or the right edge. The trapezoid rule joins both edges with a slanted top.',
    },
    {
      id: 'limit',
      title: 'The limit',
      caption:
        'As $n \\to \\infty$ every rule tends to the same number, the definite integral $\\int_a^b f(x)\\,dx$. The sign $\\int$ is a long S, for sum, and $dx$ stands where $\\Delta x$ stood.',
    },
    {
      id: 'trip',
      title: 'Distance from a speedometer',
      caption:
        'A car pulls away and reads its speedometer at the start of every minute. Each reading in km/h times $\\frac{1}{60}$ hour is the distance of that minute, if the speed held: a strip. The Riemann sum estimates the trip, and the area under $v(t)$ is the distance.',
    },
  ],
})
