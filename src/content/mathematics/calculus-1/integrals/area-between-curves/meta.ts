import { defineItem } from '@/catalog/types'

export const meta = defineItem({
  kind: 'explore',
  title: 'Area between curves',
  summary:
    'Slices of height $f - g$ and width $dx$ add up to the area between two graphs. Curves that cross, where the signed parts would cancel; slices in $y$ when the region is bounded by $x = y^2$; and the Gini coefficient, twice the area between the line of equality and a Lorenz curve.',
  tags: ['area between curves', 'slices', 'Leibniz notation', 'Lorenz curve', 'Gini coefficient'],
  level: 'core',
  order: 10,
  skills: ['area-between-curves'],
  steps: [
    {
      id: 'slices',
      title: 'Slices between two graphs',
      caption:
        'A thin slice at $x$ reaches from $g(x)$ up to $f(x)$, so its area is $dA = \\bigl(f(x) - g(x)\\bigr)\\,dx$. Adding the slices and letting them thin out gives $\\int_a^b \\bigl(f(x) - g(x)\\bigr)\\,dx$. Drag $n$ or the slice.',
    },
    {
      id: 'shift',
      title: 'The axis does not matter',
      caption:
        'Shift both graphs down by $k$. Part of the region falls below the $x$-axis, and $\\int f$ and $\\int g$ change, but $f - g$ does not: the area between the graphs stays $\\frac{9}{2}$.',
    },
    {
      id: 'crossing',
      title: 'Curves that cross',
      caption:
        '$f(x) = \\frac{x^3}{4}$ and $g(x) = x$ cross at $-2$, $0$ and $2$. $\\int_{-2}^{2} (f - g)\\,dx = 0$: the two parts cancel. The area is $\\int_{-2}^{2} \\lvert f - g \\rvert\\,dx = 2$: split at the crossings and add the parts as positive numbers. Switch between the two and move $b$.',
    },
    {
      id: 'split-x',
      title: 'Slices in x need two formulas',
      caption:
        'The region between $x = y^2$ and $x = y + 2$. A vertical slice runs from $-\\sqrt{x}$ to $\\sqrt{x}$ when $x < 1$, and from $x - 2$ to $\\sqrt{x}$ after: two integrals, split at $x = 1$.',
    },
    {
      id: 'slices-y',
      title: 'Slices in y need one',
      caption:
        'A horizontal slice at height $y$ runs from $x = y^2$ on the left to $x = y + 2$ on the right: $dA = \\bigl((y + 2) - y^2\\bigr)\\,dy$, one formula for $y$ from $-1$ to $2$. The area is $\\frac{9}{2}$.',
    },
    {
      id: 'lorenz',
      title: 'The Gini coefficient',
      caption:
        'A Lorenz curve $L(p)$ gives the share of all income held by the poorest fraction $p$ of people. Equal incomes give $L(p) = p$. The Gini coefficient is twice the area between that line and the curve: $0$ for equality, near $1$ when few people hold almost everything. Drag $k$ in $L(p) = p^k$.',
    },
  ],
})
