import { defineItem } from '@/catalog/types'

export const meta = defineItem({
  kind: 'lesson',
  title: 'Net change and average value',
  summary:
    "The integral of a rate is the net change of the quantity: $\\int_a^b F'(t)\\,dt = F(b) - F(a)$. Bikes at a station, an elevator's displacement against the distance it travels, energy from power, a day's average temperature, and the mean value theorem for integrals.",
  tags: [
    'net change',
    'displacement',
    'distance',
    'average value',
    'mean value theorem for integrals',
    'energy',
  ],
  level: 'core',
  order: 9,
  skills: ['net-change-and-average'],
  steps: [
    {
      id: 'net-change',
      title: 'A rate adds up to a net change',
      caption:
        "Bikes arrive at a station at $r(t)$ bikes per hour, negative when more leave than arrive. $r = B'$, where $B(t)$ counts the bikes, so the signed area from $a$ to $b$ is $B(b) - B(a)$. Drag $a$ and $b$.",
      check: {
        kind: 'number',
        prompt:
          "A tank's volume changes at $r(t) = 3t^2 - 12$ liters per minute. It holds $50$ liters at $t = 0$. How many liters does it hold at $t = 3$?",
        answer: 41,
        tolerance: 0.005,
        explanation:
          '$\\int_0^3 (3t^2 - 12)\\,dt = \\left[t^3 - 12t\\right]_0^3 = 27 - 36 = -9$: a net loss of $9$ liters, so $50 - 9 = 41$.',
      },
    },
    {
      id: 'elevator',
      title: 'Displacement and distance',
      caption:
        'An elevator rises $24$ m, waits, then goes down $9$ m. $\\int v\\,dt$ is the displacement, $15$ m: the trip down counts negative. $\\int \\lvert v \\rvert\\,dt$ is the distance traveled, $33$ m.',
      check: {
        kind: 'number',
        prompt:
          'A cart moves with velocity $v(t) = t - 2$ m/s for $0 \\le t \\le 4$. What distance does it travel, in meters?',
        answer: 4,
        tolerance: 0.005,
        explanation:
          '$v < 0$ on $[0, 2)$ and $v > 0$ on $(2, 4]$, so split at $t = 2$: $\\int_0^2 (2 - t)\\,dt + \\int_2^4 (t - 2)\\,dt = 2 + 2 = 4$. The displacement $\\int_0^4 v\\,dt$ is $0$: the cart ends where it started.',
      },
    },
    {
      id: 'energy',
      title: 'Energy from power',
      caption:
        "A home draws power $P(t)$ in kilowatts. Energy is power times time, so the area under $P$ is energy in kWh, and the meter's reading $E(t)$ is its accumulation function. Drag $a$ and $b$ to read the use of any part of the day.",
      check: {
        kind: 'number',
        prompt:
          'A heater draws $P(t) = 2 - 0.25t$ kW for $t$ from $0$ to $4$ hours. How much energy does it use, in kWh?',
        answer: 6,
        tolerance: 0.005,
        explanation:
          '$\\int_0^4 (2 - 0.25t)\\,dt = \\left[2t - 0.125t^2\\right]_0^4 = 8 - 2 = 6$ kWh.',
      },
    },
    {
      id: 'average',
      title: 'The average of infinitely many readings',
      caption:
        'The mean of $n$ equally spaced readings of the temperature is a Riemann sum divided by $b - a$. As $n$ grows it tends to $\\frac{1}{b - a}\\int_a^b T(t)\\,dt$, the average value: the height of the rectangle with the same area.',
      check: {
        kind: 'number',
        prompt: 'What is the average value of $f(x) = x^2$ on $[0, 3]$?',
        answer: 3,
        tolerance: 0.005,
        explanation: '$\\frac{1}{3}\\int_0^3 x^2\\,dx = \\frac{1}{3} \\cdot 9 = 3$.',
      },
    },
    {
      id: 'mvt',
      title: 'The mean value theorem for integrals',
      caption:
        'A continuous $T$ reaches its own average somewhere: at some time $c$ in $[a, b]$, $T(c) = \\bar{T}$. Drag $a$ and $b$; the points $c$ move, but there is always at least one.',
      check: {
        kind: 'number',
        prompt:
          'Find the $c$ in $[0, 3]$ with $f(c)$ equal to the average value of $f(x) = x^2$ on $[0, 3]$.',
        answer: Math.sqrt(3),
        tolerance: 0.005,
        explanation:
          'The average value is $3$, and $c^2 = 3$ gives $c = \\sqrt{3} \\approx 1.732$, inside $[0, 3]$.',
      },
    },
    {
      id: 'secant',
      title: 'Average velocity, two ways',
      caption:
        'The average of $v$ on $[a, b]$ is $\\frac{s(b) - s(a)}{b - a}$, the slope of the secant of $s$. Where $v(c)$ equals it, the tangent of $s$ is parallel to the secant: the mean value theorem for $s$ and the one for integrals of $v$ name the same $c$.',
      check: {
        kind: 'choice',
        prompt:
          'An elevator rises $15$ m in $30$ s, with a continuous velocity. Which statement must be true?',
        options: [
          'At some moment its velocity is exactly $0.5$ m/s',
          'Its velocity is $0.5$ m/s at every moment',
          'Its speed never exceeds $0.5$ m/s',
          'It travels a distance of exactly $15$ m',
        ],
        answer: 0,
        explanation:
          'The average velocity is $\\frac{15}{30} = 0.5$ m/s, and a continuous $v$ takes its average value at some $c$. Nothing stops it from going faster at other times, or from going down and up again, which makes the distance larger than $15$ m.',
      },
    },
  ],
})
