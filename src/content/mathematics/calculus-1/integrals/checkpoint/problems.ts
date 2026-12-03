import { defineProblems, type ProblemGenerator } from '@/lib/practice'
import { problems as applying } from '../practice-applying-integrals/problems'
import { problems as ftc } from '../practice-antiderivatives-and-ftc/problems'
import { problems as substitution } from '../practice-substitution/problems'

/** Generators from the unit's practice sets, by set, in the order they appear here. */
const pick = (set: readonly ProblemGenerator[], ids: readonly string[]) =>
  ids.map((id) => set.find((p) => p.id === id)!)

export const problems = defineProblems([
  ...pick(ftc, [
    'riemann-table',
    'signed-geometry',
    'initial-value',
    'evaluate',
    'accumulation-derivative',
    'theorem-applies',
  ]),
  ...pick(substitution, ['power-inside', 'definite']),
  ...pick(applying, ['displacement-distance', 'net-change', 'average-value', 'area-x', 'area-y']),
  {
    id: 'proof-ftc2',
    title: 'Prove: the fundamental theorem, part 2',
    skills: ['fundamental-theorem'],
    difficulty: 3,
    generate: () => ({
      prompt:
        "Let $f$ be continuous on $[a, b]$ and let $F$ satisfy $F' = f$ on $[a, b]$. Using part 1 of the fundamental theorem, prove that $\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
      answer: { kind: 'self' },
      hints: [
        'Let $A(x) = \\int_a^x f(t)\\,dt$. What does part 1 say about $A$?',
        'Two antiderivatives of $f$ on one interval differ by a constant. What is $A(a)$?',
      ],
      solution: [
        "Let $A(x) = \\int_a^x f(t)\\,dt$ for $x$ in $[a, b]$. Since $f$ is continuous, part 1 gives $A'(x) = f(x)$.",
        "So $A$ and $F$ are antiderivatives of $f$ on the interval $[a, b]$: $(F - A)' = 0$ there. By the corollary of the mean value theorem, $F - A$ is a constant $C$.",
        'Then $F(b) - F(a) = \\bigl(A(b) + C\\bigr) - \\bigl(A(a) + C\\bigr) = A(b) - A(a)$.',
        '$A(a) = \\int_a^a f(t)\\,dt = 0$ and $A(b) = \\int_a^b f(t)\\,dt$, so $F(b) - F(a) = \\int_a^b f(x)\\,dx$. $\\blacksquare$',
      ],
    }),
  },
])
