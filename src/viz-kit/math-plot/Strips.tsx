import { alpha, vc } from '@/styles/viz-colors'
import type { Vec2 } from '@/lib/math'
import { Path } from './Path'

interface StripsProps {
  /** n + 1 strip edges along x, ascending. */
  edges: readonly number[]
  /** n heights, one per strip (negative ones hang below the axis). */
  heights: readonly number[]
  color?: string
  /** Fill opacity of the color. */
  fill?: number
  dash?: string
  /** Data point to stage point, such as `box.map` of a `plotBox`; identity by default. */
  map?: (p: Vec2) => Vec2
}

/** The rectangles of a Riemann sum: strip k spans edges k to k + 1 with height heights[k]. */
export function Strips({ edges, heights, color = vc.yellow, fill = 0.16, dash, map }: StripsProps) {
  const width = edges.length > 24 ? 0.75 : 1.25
  return (
    <>
      {heights.map((h, k) => {
        const pts: Vec2[] = [
          [edges[k]!, 0],
          [edges[k]!, h],
          [edges[k + 1]!, h],
          [edges[k + 1]!, 0],
        ]
        return (
          <Path
            key={k}
            points={map ? pts.map(map) : pts}
            closed
            color={color}
            width={width}
            dash={dash}
            fill={alpha(color, fill)}
          />
        )
      })}
    </>
  )
}
