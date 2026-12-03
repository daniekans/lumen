import { describe, expect, it } from 'vitest'
import { testProblemSet } from '@/lib/practice/testing'
import { problems } from './problems'

// The picked generators are verified independently in their practice sets.
describe('Checkpoint: integrals problems', () => {
  it('has fourteen generators', () => expect(problems).toHaveLength(14))
  it('generate valid problems', () => testProblemSet(problems, undefined, 40))
})
