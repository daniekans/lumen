import { describe, expect, it } from 'vitest'
import { accumulate, integrate, plotBox, signedRegions, stackPlotBoxes, sumOfPowers } from '.'

describe('sumOfPowers', () => {
  it('matches brute-force sums', () => {
    for (const p of [0, 1, 2, 3] as const) {
      for (let n = 0; n <= 40; n++) {
        let s = 0
        for (let k = 1; k <= n; k++) s += k ** p
        expect(sumOfPowers(n, p)).toBe(s)
      }
    }
  })

  it('rejects a fractional n', () => {
    expect(() => sumOfPowers(2.5, 1)).toThrow()
  })
})

describe('accumulate', () => {
  const f = (x: number) => Math.cos(x) + 0.3 * x
  it('matches one integral per point', () => {
    const xs = Array.from({ length: 50 }, (_, k) => -1 + k * 0.13)
    const values = accumulate(f, 0.7, xs)
    xs.forEach((x, i) => expect(values[i]).toBeCloseTo(integrate(f, 0.7, x), 9))
  })

  it('is zero at the lower bound and grows like the antiderivative', () => {
    const [atA, atPi] = accumulate((x) => Math.sin(x), 0, [0, Math.PI])
    expect(atA).toBe(0)
    expect(atPi).toBeCloseTo(2, 9)
  })

  it('rejects descending points', () => {
    expect(() => accumulate(f, 0, [1, 0.5])).toThrow()
  })
})

describe('signedRegions', () => {
  it('splits x - 1 on [0, 3] at the root', () => {
    const r = signedRegions((x) => x - 1, undefined, 0, 3)
    expect(r.map((p) => p.sign)).toEqual([-1, 1])
    expect(r[0]!.to).toBeCloseTo(1, 9)
    expect(r[1]!.from).toBeCloseTo(1, 9)
  })

  it('gives polygons whose areas are the integrals of |f - g|', () => {
    const f = (x: number) => Math.sin(x)
    const g = (x: number) => 0.2 * x - 0.3
    const r = signedRegions(f, g, 0, 7, 600)
    const shoelace = (pts: readonly (readonly [number, number])[]) =>
      Math.abs(
        pts.reduce((s, [x, y], i) => {
          const [x2, y2] = pts[(i + 1) % pts.length]!
          return s + x * y2 - x2 * y
        }, 0),
      ) / 2
    const signed = r.reduce((s, p) => s + p.sign * shoelace(p.points), 0)
    expect(signed).toBeCloseTo(
      integrate((x) => f(x) - g(x), 0, 7),
      3,
    )
    for (const p of r) {
      const mid = (p.from + p.to) / 2
      expect(Math.sign(f(mid) - g(mid))).toBe(p.sign)
    }
  })

  it('returns nothing for an empty interval', () => {
    expect(signedRegions((x) => x, undefined, 2, 2)).toEqual([])
  })
})

describe('plotBox.invert', () => {
  it('undoes map', () => {
    const box = plotBox({ at: [10, 2], size: [8, 4], x: [0, 4], y: [0, 100] })
    expect(box.invert(box.map([3, 25]))).toEqual([3, 25])
  })
})

describe('stackPlotBoxes', () => {
  it('stacks rows top first with a shared x scale', () => {
    const [top, bottom] = stackPlotBoxes({
      x: [0, 6],
      bottom: -5,
      gap: 1,
      rows: [
        { y: [-2, 2], height: 3 },
        { y: [0, 10], height: 4 },
      ],
    })
    expect(bottom!.map([0, 0])).toEqual([0, -5])
    expect(top!.map([0, -2])).toEqual([0, 0])
    expect(top!.map([4, 0])[0]).toBe(bottom!.map([4, 7])[0])
    expect(top!.map([6, 2])).toEqual([6, 3])
  })
})
