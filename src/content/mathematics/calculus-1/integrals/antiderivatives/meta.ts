import { defineItem } from '@/catalog/types'

export const meta = defineItem({
  kind: 'explore',
  title: 'Antiderivatives',
  summary:
    "An antiderivative of $f$ is a function $F$ with $F' = f$. On an interval they form a family $F + C$ of vertical shifts with equal slopes, and one known value picks one member. The derivative rules read backward give a table, and motion runs backward: from acceleration to velocity to position.",
  tags: [
    'antiderivative',
    'initial value',
    'constant of integration',
    'natural logarithm',
    'motion',
    'power rule',
  ],
  level: 'core',
  order: 4,
  skills: ['antiderivatives'],
  steps: [
    {
      id: 'family',
      title: 'A family of curves',
      caption:
        '$\\frac{x^3}{3} - x$ has derivative $x^2 - 1$, and so does $\\frac{x^3}{3} - x + C$ for every constant $C$: adding a constant moves the graph up or down without changing any slope. At each $x$, all the tangents are parallel.',
    },
    {
      id: 'initial',
      title: 'One value picks one curve',
      caption:
        'On an interval, these are all the antiderivatives: two functions with the same derivative differ by a constant. So one known value $F(x_0) = y_0$ fixes $C$. Drag the point; exactly one curve of the family passes through it.',
    },
    {
      id: 'ln',
      title: 'Two pieces, two constants',
      caption:
        '$\\ln\\lvert x \\rvert$ has derivative $\\frac{1}{x}$ on both sides of $0$. The domain is two intervals, so each piece gets its own constant: $C_1$ on the left, $C_2$ on the right, set independently.',
    },
    {
      id: 'table',
      title: 'The derivative rules backward',
      caption:
        'Every derivative rule, read backward, is an antiderivative. The power rule gives $\\frac{x^{n+1}}{n + 1}$ for $n \\ne -1$; at $n = -1$ it would divide by $0$, and $\\ln\\lvert x \\rvert$ takes over. Pick a rule: the slope of the green $F$ at $x$ is the value of the blue $f$.',
    },
    {
      id: 'motion',
      title: 'Motion backward',
      caption:
        'Gravity gives $a = -9.8$ m/s². Its antiderivatives are $v = -9.8t + C$, and the initial velocity fixes $C = v_0$. Going back once more, $s = s_0 + v_0 t - 4.9t^2$: two antiderivatives, two constants, two initial values.',
    },
  ],
})
