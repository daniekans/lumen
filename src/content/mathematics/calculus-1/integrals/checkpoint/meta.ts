import { defineItem } from '@/catalog/types'

export const meta = defineItem({
  kind: 'checkpoint',
  title: 'Checkpoint: integrals',
  summary:
    'Fourteen problems across the unit: a Riemann sum from readings, signed areas, an initial value problem, definite integrals, derivatives of accumulation functions, when the fundamental theorem applies, substitution, displacement and distance, net change, average value, areas in $x$ and in $y$, and a proof of the fundamental theorem, part 2.',
  tags: ['checkpoint', 'definite integral', 'fundamental theorem of calculus', 'substitution'],
  level: 'core',
  order: 12,
  skills: [
    'riemann-sums',
    'definite-integral',
    'antiderivatives',
    'fundamental-theorem',
    'substitution',
    'net-change-and-average',
    'area-between-curves',
  ],
  problemCount: 14,
})
