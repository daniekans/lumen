import { useMemo } from 'react'
import { signedRegions, type Fn, type Vec2 } from '@/lib/math'
import { vc } from '@/styles/viz-colors'
import { Path } from './Path'

interface SignedAreaProps {
  f: Fn
  /** The lower graph; the x-axis when left out. */
  g?: Fn
  from: number
  to: number
  /** Fill where f is above g. */
  color?: string
  /** Fill where f is below g: the part that counts negative. */
  negativeColor?: string
  opacity?: number
  /** Data point to stage point, such as `box.map` of a `plotBox`; identity by default. */
  map?: (p: Vec2) => Vec2
  samples?: number
  /** Draw the outline of each piece in its color. */
  outline?: boolean
}

/**
 * The region between y = f(x) and y = g(x) (or the x-axis) on [from, to], filled in `color`
 * where f is on top and in `negativeColor` where it is below, as a signed area reads. Sign is
 * never shown by color alone: label the negative parts with a minus sign in the item.
 */
export function SignedArea({
  f,
  g,
  from,
  to,
  color = vc.teal,
  negativeColor = vc.red,
  opacity = 0.3,
  map,
  samples = 240,
  outline = false,
}: SignedAreaProps) {
  const regions = useMemo(
    () => (to > from ? signedRegions(f, g, from, to, samples) : []),
    [f, g, from, to, samples],
  )
  return (
    <g pointerEvents="none">
      {regions.map((r, i) => {
        const c = r.sign > 0 ? color : negativeColor
        return (
          <Path
            key={i}
            points={map ? r.points.map(map) : r.points}
            closed
            color={outline ? c : 'none'}
            width={1}
            fill={c}
            fillOpacity={opacity}
          />
        )
      })}
    </g>
  )
}
