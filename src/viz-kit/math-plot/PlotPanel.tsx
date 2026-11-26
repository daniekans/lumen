import type { ReactNode } from 'react'
import { fmt, stepDigits, ticks, type PlotBox } from '@/lib/math'
import { vc } from '@/styles/viz-colors'
import { useCoords } from '../stage'
import { MathLabel } from './MathLabel'

interface PlotPanelProps {
  box: PlotBox
  /** Grid spacing in data units along each axis. */
  xStep?: number
  yStep?: number
  /** Tick labels; null hides one. By default the value. */
  formatX?: (v: number) => ReactNode
  formatY?: (v: number) => ReactNode
  /** TeX names of the axes, drawn at the right end of the x-axis and the top of the y-axis. */
  xLabel?: string
  yLabel?: string
  /** Show the x tick labels (off for an upper panel whose x values the lower one repeats). */
  xLabels?: boolean
}

/**
 * Grid and axes of one graph inside a `plotBox`, for stages that show two graphs with their own
 * y scales, such as f above and its accumulation function below (`stackPlotBoxes`). The x-axis
 * runs at y = 0 when 0 is in range, else along the bottom; the y-axis at x = 0 or the left edge.
 */
export function PlotPanel({
  box,
  xStep = 1,
  yStep = 1,
  formatX,
  formatY,
  xLabel,
  yLabel,
  xLabels = true,
}: PlotPanelProps) {
  const c = useCoords()
  const [x0, x1] = box.x
  const [y0, y1] = box.y
  const px = (u: number) => c.x(box.map([u, 0])[0])
  const py = (v: number) => c.y(box.map([0, v])[1])
  const ax = x0 <= 0 && 0 <= x1 ? 0 : x0
  const ay = y0 <= 0 && 0 <= y1 ? 0 : y0
  const xs = ticks(x0, x1, xStep).filter((u) => u >= x0 - 1e-9 && u <= x1 + 1e-9)
  const ys = ticks(y0, y1, yStep).filter((v) => v >= y0 - 1e-9 && v <= y1 + 1e-9)
  const xd = stepDigits(xStep)
  const yd = stepDigits(yStep)
  return (
    <g pointerEvents="none">
      <g style={{ stroke: vc.grid }} strokeWidth={1}>
        {xs.map((u, i) => (
          <line key={`gx${i}`} x1={px(u)} x2={px(u)} y1={py(y0)} y2={py(y1)} />
        ))}
        {ys.map((v, i) => (
          <line key={`gy${i}`} x1={px(x0)} x2={px(x1)} y1={py(v)} y2={py(v)} />
        ))}
      </g>
      <g style={{ stroke: vc.axis }}>
        <line x1={px(x0)} x2={px(x1)} y1={py(ay)} y2={py(ay)} strokeWidth={1.25} />
        <line x1={px(ax)} x2={px(ax)} y1={py(y0)} y2={py(y1)} strokeWidth={1.25} />
        {xs.map((u, i) => (
          <line key={`tx${i}`} x1={px(u)} x2={px(u)} y1={py(ay) - 4} y2={py(ay) + 4} />
        ))}
        {ys.map((v, i) => (
          <line key={`ty${i}`} x1={px(ax) - 4} x2={px(ax) + 4} y1={py(v)} y2={py(v)} />
        ))}
      </g>
      <g
        style={{ fill: vc.axis, fontFamily: 'var(--font-mono)', fontSize: 10.5 }}
        pointerEvents="none"
      >
        {xLabels &&
          xs
            .filter((u) => u !== ax)
            .map((u, i) => (
              <text key={`lx${i}`} x={px(u)} y={py(ay) + 18} textAnchor="middle">
                {formatX ? formatX(u) : fmt(u, xd)}
              </text>
            ))}
        {ys
          .filter((v) => v !== ay)
          .map((v, i) => (
            <text key={`ly${i}`} x={px(ax) - 9} y={py(v) + 3.5} textAnchor="end">
              {formatY ? formatY(v) : fmt(v, yd)}
            </text>
          ))}
      </g>
      {xLabel && (
        <MathLabel at={box.map([x1, ay])} tex={xLabel} anchor="e" offset={10} color={vc.muted} />
      )}
      {yLabel && (
        <MathLabel at={box.map([ax, y1])} tex={yLabel} anchor="n" offset={6} color={vc.muted} />
      )}
    </g>
  )
}
