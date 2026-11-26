import { defineItem } from '@/catalog/types'

export const meta = defineItem({
  kind: 'lesson',
  title: 'The fundamental theorem of calculus',
  summary:
    'Part 2 of the fundamental theorem: if $f$ is continuous on $[a, b]$ and $F$ is any antiderivative, then $\\int_a^b f(x)\\,dx = F(b) - F(a)$. Proved from part 1, used to evaluate integrals in one line, with the indefinite integral, a case where the formula fails, and integrals whose bounds move.',
  tags: [
    'fundamental theorem of calculus',
    'antiderivative',
    'indefinite integral',
    'definite integral',
    'evaluation',
    'chain rule',
  ],
  level: 'core',
  order: 5,
  skills: ['fundamental-theorem', 'antiderivatives'],
  steps: [
    {
      id: 'proof',
      title: 'Any antiderivative will do',
      caption:
        'The area function $A(x) = \\int_a^x f(t)\\,dt$ and another antiderivative $F$ have the same derivative, so they differ by a constant. A constant cancels in a difference: $F$ rises by exactly as much as $A$ from $a$ to $b$, and $A$ rises by the area. Drag $a$ and $b$.',
      check: {
        kind: 'number',
        prompt:
          '$F(x) = \\frac{x^3}{3} + 7$ is an antiderivative of $x^2$. What is $\\int_1^2 x^2\\,dx$?',
        answer: 7 / 3,
        tolerance: 0.005,
        explanation:
          '$F(2) - F(1) = \\left(\\frac{8}{3} + 7\\right) - \\left(\\frac{1}{3} + 7\\right) = \\frac{7}{3} \\approx 2.333$. The $7$ cancels, as any constant does.',
      },
    },
    {
      id: 'evaluate',
      title: 'Evaluation gives the signed area',
      caption:
        '$\\left[F(x)\\right]_a^b$ means $F(b) - F(a)$. With $F(x) = \\frac{x^3}{3} - x^2$, an antiderivative of $x^2 - 2x$, the difference counts the part below the axis as negative, as the definite integral does. At $b = 3$ the two parts cancel.',
      check: {
        kind: 'number',
        prompt: 'What is $\\int_1^3 (x^2 - 2x)\\,dx$?',
        answer: 2 / 3,
        tolerance: 0.005,
        explanation:
          '$\\left[\\frac{x^3}{3} - x^2\\right]_1^3 = (9 - 9) - \\left(\\frac{1}{3} - 1\\right) = \\frac{2}{3}$: the part above the axis on $[2, 3]$ is larger than the part below on $[1, 2]$.',
      },
    },
    {
      id: 'sums',
      title: 'The sums in one line',
      caption:
        'In the lesson on the definite integral, $\\int_0^b x^2\\,dx = \\frac{b^3}{3}$ took a formula for $1^2 + \\dots + n^2$ and a limit. The theorem gives it at once: $\\left[\\frac{x^3}{3}\\right]_0^b$. The right sums still tend to the same number as $n$ grows.',
      check: {
        kind: 'number',
        prompt: 'What is $\\int_1^4 \\sqrt{x}\\,dx$?',
        answer: 14 / 3,
        tolerance: 0.005,
        explanation:
          '$\\sqrt{x} = x^{1/2}$ has the antiderivative $\\frac{2}{3}x^{3/2}$ (power rule, $n = \\frac{1}{2}$). So $\\frac{2}{3}(8 - 1) = \\frac{14}{3} \\approx 4.667$.',
      },
    },
    {
      id: 'indefinite',
      title: 'The indefinite integral',
      caption:
        '$\\int \\cos x\\,dx = \\sin x + C$ names the whole family of antiderivatives. Each area function $\\int_a^x \\cos t\\,dt = \\sin x - \\sin a$ is one member. Drag $a$: its constant $-\\sin a$ stays between $-1$ and $1$, so members such as $\\sin x + 2$ are antiderivatives that no area function reaches.',
      check: {
        kind: 'choice',
        prompt: 'Which is $\\int (3x^2 + \\cos x)\\,dx$?',
        options: [
          '$x^3 + \\sin x + C$',
          '$6x - \\sin x + C$',
          '$x^3 - \\sin x + C$',
          '$\\frac{x^3}{3} + \\sin x + C$',
        ],
        answer: 0,
        explanation:
          'Differentiate each option: only $x^3 + \\sin x + C$ gives $3x^2 + \\cos x$. The second is the derivative of the integrand, not an antiderivative.',
      },
    },
    {
      id: 'trap',
      title: 'When the formula does not apply',
      caption:
        '$-\\frac{1}{x}$ has derivative $\\frac{1}{x^2}$, and $\\left[-\\frac{1}{x}\\right]_{-1}^{1} = -2$, a negative number for a positive function. The theorem needs $f$ continuous on $[a, b]$, and $\\frac{1}{x^2}$ is not even bounded near $0$. Shrink $\\varepsilon$: the area outside $(-\\varepsilon, \\varepsilon)$ grows without bound.',
      check: {
        kind: 'choice',
        prompt:
          'Why is $\\left[-\\frac{1}{x}\\right]_{-1}^{1} = -2$ not the value of $\\int_{-1}^{1} \\frac{1}{x^2}\\,dx$?',
        options: [
          '$\\frac{1}{x^2}$ is not continuous on $[-1, 1]$: it is unbounded near $0$',
          '$-\\frac{1}{x}$ is not an antiderivative of $\\frac{1}{x^2}$',
          'The bounds must be reversed when the integrand is even',
          'The area on the left cancels the area on the right',
        ],
        answer: 0,
        explanation:
          '$-\\frac{1}{x}$ is an antiderivative on each side of $0$, but not on an interval containing $0$, and $\\frac{1}{x^2}$ is not continuous there. The theorem does not apply. The area near $0$ is infinite; such improper integrals come in Calculus 2.',
      },
    },
    {
      id: 'moving',
      title: 'Both bounds move',
      caption:
        'For $\\int_{x}^{x^2} \\frac{1}{t}\\,dt$, the upper end moves at rate $2x$ and adds area at height $f(x^2)$; the lower end moves at rate $1$ and removes area at height $f(x)$. So the derivative is $f(x^2) \\cdot 2x - f(x) \\cdot 1$. Drag $x$ and compare with the measured rate.',
      check: {
        kind: 'number',
        prompt: 'What is $\\frac{d}{dx} \\int_{x}^{x^3} \\frac{1}{t}\\,dt$ at $x = 2$?',
        answer: 1,
        tolerance: 0.005,
        explanation:
          '$\\frac{1}{x^3} \\cdot 3x^2 - \\frac{1}{x} \\cdot 1 = \\frac{3}{x} - \\frac{1}{x} = \\frac{2}{x}$, which is $1$ at $x = 2$. Check: the integral is $\\ln x^3 - \\ln x = 2\\ln x$, whose derivative is $\\frac{2}{x}$.',
      },
    },
  ],
})
