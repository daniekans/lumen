import { defineItem } from '@/catalog/types'

export const meta = defineItem({
  kind: 'explore',
  title: 'Accumulation functions',
  summary:
    "Fix the lower end of an integral and let the upper end move: $A(x) = \\int_a^x f(t)\\,dt$ is a new function, the area so far. It grows where $f > 0$, falls where $f < 0$, and its rate of change is $f$ itself: $A'(x) = f(x)$, the first part of the fundamental theorem of calculus.",
  tags: [
    'accumulation function',
    'fundamental theorem of calculus',
    'area so far',
    'variable of integration',
    'chain rule',
    'cumulative',
  ],
  level: 'core',
  order: 3,
  codeCorner: 'bottom-right',
  skills: ['fundamental-theorem'],
  steps: [
    {
      id: 'area',
      title: 'The area so far',
      caption:
        'Start at $a$ and stop at $x$. The signed area from $a$ to $x$ depends on $x$, so it is a function: $A(x) = \\int_a^x f(t)\\,dt$, drawn below on the same $x$-axis. Drag the point on $f$.',
    },
    {
      id: 'falls',
      title: 'A falls where f is negative',
      caption:
        'Moving $x$ to the right adds a strip of height $f(x)$. Where $f > 0$ the area grows; where $f < 0$ the new strips count negative and $A$ falls. Where $f$ crosses $0$, $A$ turns: a local maximum, then a local minimum.',
    },
    {
      id: 'strip',
      title: 'The rate of A is f',
      caption:
        "$A(x + h) - A(x)$ is the strip from $x$ to $x + h$, squeezed between rectangles of height least $f$ and greatest $f$ on it. Divide by $h$ and let $h \\to 0$: both heights tend to $f(x)$, so $A'(x) = f(x)$. The tangent to $A$ has slope $f(x)$.",
    },
    {
      id: 'jump',
      title: 'A jump in f, a corner in A',
      caption:
        'This $f$ jumps from $1$ to $-0.7$ at $t = 3$. $A$ still exists and is continuous, but its slope changes from $1$ to $-0.7$ at once: a corner, with no derivative at $3$. The theorem needs $f$ continuous.',
    },
    {
      id: 'move-a',
      title: 'Moving the lower end',
      caption:
        'Move $a$ to the right. $A$ loses the area from $0$ to $a$, the same amount for every $x$, so the whole graph shifts down or up and keeps its shape. Every choice of $a$ gives a function with derivative $f$.',
    },
    {
      id: 'chain',
      title: 'A moving upper end',
      caption:
        "Let the upper end be $g(x) = x^2$. The area $\\int_a^{x^2} f(t)\\,dt$ is $A(g(x))$, and the chain rule gives its derivative $f(g(x))\\,g'(x) = 2x\\,f(x^2)$: the strip is added at $x^2$, at a speed $2x$.",
    },
    {
      id: 'cases',
      title: 'Cumulative cases',
      caption:
        'In the outbreak of Applications of derivatives, new cases per day are the top graph. Added up from day $0$, they give the cumulative cases below: an accumulation function, rising fastest on the day with the most new cases.',
    },
  ],
})
