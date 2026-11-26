import { defineItem } from '@/catalog/types'

export const meta = defineItem({
  kind: 'explore',
  title: 'Substitution',
  summary:
    "The chain rule read backward: with $u = g(x)$, a strip of width $dx$ under $f(g(x))\\,g'(x)$ has the same area as a strip of width $du = g'(x)\\,dx$ under $f(u)$. New bounds for definite integrals, a $g$ that turns back, odd and even integrands, a change of units, and an integral no substitution solves.",
  tags: [
    'substitution',
    'u-substitution',
    'chain rule',
    'change of variables',
    'differential',
    'symmetry',
  ],
  level: 'core',
  order: 7,
  skills: ['substitution'],
  steps: [
    {
      id: 'chain',
      title: 'The chain rule backward',
      caption:
        "$\\frac{d}{dx}F(g(x)) = f(g(x))\\,g'(x)$ when $F' = f$. Read backward, $\\int x e^{-x^2/2}\\,dx$ with $u = \\frac{x^2}{2}$ becomes $\\int e^{-u}\\,du$. The purple lines send each $x$ on the upper axis to $u = g(x)$ on the lower one.",
    },
    {
      id: 'strip',
      title: 'A strip and its image',
      caption:
        "The strip from $x$ to $x + dx$ lands on the strip from $g(x)$ to $g(x + dx)$, of width $du \\approx g'(x)\\,dx$. The two strips have exactly the same area: the factor $g'(x)$ in the upper integrand pays for the stretch. Move $x$ and $dx$.",
    },
    {
      id: 'bounds',
      title: 'New bounds',
      caption:
        'For a definite integral, the bounds move with the substitution: $x$ from $0$ to $b$ is $u$ from $g(0) = 0$ to $g(b) = \\frac{b^2}{2}$. The two shaded regions have the same area, $1 - e^{-b^2/2}$, with no need to go back to $x$.',
    },
    {
      id: 'turn-back',
      title: 'A substitution that turns back',
      caption:
        'On $[-1, 2]$, $u = \\frac{x^2}{2}$ runs from $\\frac{1}{2}$ down to $0$ and then up to $2$. On the way down $du < 0$, so that pass counts negative and cancels part of the way up. What is left is $\\int_{1/2}^{2} e^{-u}\\,du$: $g$ need not be one-to-one.',
    },
    {
      id: 'symmetry',
      title: 'Odd and even integrands',
      caption:
        'With $u = -x$, the left half of $[-a, a]$ becomes a copy of the right half. For the odd $x e^{-x^2/2}$ the copy has the opposite sign and the total is $0$; for the even $e^{-x^2/2}$ it is equal and the total is twice the right half.',
    },
    {
      id: 'units',
      title: 'A change of units',
      caption:
        'Water flows in at $r(u)$ liters per minute. In hours, $u = 60t$ and $du = 60\\,dt$, so the rate per hour is $60\\,r(60t)$. The graphs have the same shape on scales $60$ times apart, and both integrals give the same $2400$ liters.',
    },
    {
      id: 'no-formula',
      title: 'When no substitution works',
      caption:
        "$\\int x e^{-x^2}\\,dx = -\\frac{1}{2}e^{-x^2} + C$, but $e^{-x^2}$ alone has no factor $g'(x)$ to match, and no antiderivative built from the usual functions exists. Its accumulation function still exists: the green curve, computed by numerical integration.",
    },
  ],
})
