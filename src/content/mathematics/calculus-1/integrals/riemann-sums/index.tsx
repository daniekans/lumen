import { useState } from 'react'
import { fmt, integrate, riemannPieces, riemannSum, type RiemannRule } from '@/lib/math'
import { alpha, vc } from '@/styles/viz-colors'
import { Divider } from '@/ui/atoms'
import { LabeledSlider, Readout, ReadoutPanel, SegmentedControl, ToggleField } from '@/ui/molecules'
import {
  Axes,
  FunctionPlot,
  Grid,
  HoverGroup,
  MathLabel,
  Overlay,
  Path,
  Point,
  Stage,
  useAnimatedValue,
  useHighlight,
  useStepEffect,
  useVizStep,
  VizControls,
} from '@/viz-kit'
import type { Vec2 } from '@/lib/math'

interface Scene {
  f: (x: number) => number
  a: number
  b: number
  exact: number
  area: Vec2[]
}

const sceneOf = (f: (x: number) => number, a: number, b: number): Scene => ({
  f,
  a,
  b,
  exact: integrate(f, a, b),
  area: [
    [a, 0],
    ...Array.from({ length: 121 }, (_, k): Vec2 => {
      const x = a + ((b - a) * k) / 120
      return [x, f(x)]
    }),
    [b, 0],
  ],
})

const AREA = sceneOf((x) => 1.2 + 0.8 * Math.sin(x) + 0.1 * x, 0.5, 5.5)

/**
 * The trip: speed v(t) = 90(1 - e^(-t/2)) km/h over 10 minutes, drawn at 2 minutes and 30 km/h
 * per stage unit. A strip of width Δx and height y then stands for (30y km/h)(2Δx/60 h) = yΔx km,
 * so stage areas read directly in kilometers.
 */
const TRIP = sceneOf((x) => 3 * (1 - Math.exp(-x)), 0, 5)
const MINUTES_PER_UNIT = 2
const KMH_PER_UNIT = 30

const RULES = [
  { value: 'left', label: 'Left' },
  { value: 'midpoint', label: 'Midpoint' },
  { value: 'right', label: 'Right' },
  { value: 'trapezoid', label: 'Trapezoid' },
] as const

/**
 * Each rule expressed as weights over (f at left edge, f at midpoint, f at right edge), once for
 * the top-left corner of a strip and once for the top-right corner. Blending these vectors morphs
 * one rule into another.
 */
const RULE_WEIGHTS: Record<RiemannRule, readonly number[]> = {
  left: [1, 0, 0, 1, 0, 0],
  midpoint: [0, 1, 0, 0, 1, 0],
  right: [0, 0, 1, 0, 0, 1],
  trapezoid: [1, 0, 0, 0, 0, 1],
}

export default function RiemannSums() {
  const { id } = useVizStep()
  const trip = id === 'trip'
  const { f, a: A, b: B, exact: EXACT, area: exactArea } = trip ? TRIP : AREA
  const [n, setN] = useState(1)
  const [rule, setRule] = useState<RiemannRule>('left')
  const [showExact, setShowExact] = useState(false)
  const [nDuration, setNDuration] = useState(0.6)
  const hl = useHighlight()

  // n is animated on a log scale so going from 1 to 64 spends equal time on each doubling.
  const nSmooth = 2 ** useAnimatedValue(Math.log2(n), { duration: nDuration })
  const w = useAnimatedValue(RULE_WEIGHTS[rule], { duration: 0.7 })
  const exactOpacity = useAnimatedValue(showExact ? 1 : 0, { duration: 0.6 })

  const changeN = (next: number, duration = 0.6) => {
    setNDuration(duration)
    setN(next)
  }

  useStepEffect({
    one: () => {
      changeN(1)
      setRule('left')
      setShowExact(false)
    },
    sigma: () => {
      changeN(4, 1)
      setRule('left')
      setShowExact(false)
    },
    more: () => {
      changeN(8, 1.2)
      setRule('left')
      setShowExact(false)
    },
    rules: () => {
      changeN(8)
      setRule('midpoint')
      setShowExact(false)
    },
    limit: () => {
      changeN(64, 3)
      setShowExact(true)
    },
    trip: () => {
      changeN(10, 1)
      setRule('left')
      setShowExact(false)
    },
  })

  // Strips for a continuous n: the last strip is clipped at b while new strips slide in.
  const dx = (B - A) / nSmooth
  const count = Math.ceil(nSmooth - 1e-6)
  const strips = Array.from({ length: count }, (_, k) => {
    const x0 = A + k * dx
    const x1 = Math.min(B, x0 + dx)
    const fl = f(x0)
    const fm = f(Math.min(B, x0 + dx / 2))
    const fr = f(Math.min(B, x0 + dx))
    const y0 = w[0]! * fl + w[1]! * fm + w[2]! * fr
    const y1 = w[3]! * fl + w[4]! * fm + w[5]! * fr
    const s0 = x0 + (w[1]! * dx) / 2 + w[2]! * dx
    const s1 = x0 + (w[4]! * dx) / 2 + w[5]! * dx
    return { x0, x1, y0, y1: x1 < x0 + dx ? y0 + ((y1 - y0) * (x1 - x0)) / dx : y1, s0, s1 }
  })

  const sum = riemannSum(riemannPieces(f, A, B, n, rule))
  const error = sum - EXACT
  const strokeWidth = n > 24 ? 0.75 : 1.25

  return (
    <>
      <Stage
        zoomable
        highlight={hl}
        domain={{ x: [-0.4, 6.4], y: [-0.7, 3.2] }}
        ariaLabel="Area under a curve approximated by strips"
        overlay={
          <Overlay corner="top-right">
            {trip ? (
              <ReadoutPanel>
                <Readout label="readings $n$" value={n} />
                <Readout
                  label="$\Delta t$ (min)"
                  value={fmt(((B - A) / n) * MINUTES_PER_UNIT, 3)}
                />
                <Readout
                  label="distance, estimate (km)"
                  value={fmt(sum, 3)}
                  color={vc.yellow}
                  hint="Each reading in km/h times $\Delta t$ in hours, added up."
                  {...hl.bind('sum')}
                />
                <Readout
                  label="distance, exact (km)"
                  value={fmt(EXACT, 3)}
                  color={vc.teal}
                  hint="$\int_0^{10} v(t)\,dt$ with $t$ in minutes, divided by $60$ to turn minutes into hours."
                  {...hl.bind('exact')}
                />
              </ReadoutPanel>
            ) : (
              <ReadoutPanel>
                <Readout label="$n$" value={n} />
                <Readout label="$\Delta x$" value={fmt((B - A) / n, 3)} />
                <Readout
                  label="Riemann sum"
                  value={fmt(sum, 4)}
                  color={vc.yellow}
                  {...hl.bind('sum')}
                />
                <Readout
                  label="$\int_a^b f(x)\,dx$"
                  value={fmt(EXACT, 4)}
                  color={vc.teal}
                  {...hl.bind('exact')}
                />
                <Readout label="error" value={fmt(error, 4)} />
              </ReadoutPanel>
            )}
          </Overlay>
        }
      >
        <Grid />
        {trip ? (
          <Axes
            formatX={(x) => (x < 0 ? null : fmt(x * MINUTES_PER_UNIT, 0))}
            formatY={(y) => (y < 0 ? null : fmt(y * KMH_PER_UNIT, 0))}
          />
        ) : (
          <Axes />
        )}

        <HoverGroup hoverKey="sum">
          {strips.map((s, k) => (
            <Path
              key={k}
              points={[
                [s.x0, 0],
                [s.x0, s.y0],
                [s.x1, s.y1],
                [s.x1, 0],
              ]}
              closed
              color={vc.yellow}
              width={strokeWidth}
              fill={alpha(vc.yellow, 0.16)}
            />
          ))}
        </HoverGroup>

        <HoverGroup hoverKey="exact">
          <Path
            points={exactArea}
            closed
            color="none"
            fill={vc.teal}
            fillOpacity={0.3 * exactOpacity}
          />
        </HoverGroup>

        <HoverGroup hoverKey="f">
          <FunctionPlot f={f} color={vc.blue} />
        </HoverGroup>

        {n <= 16 &&
          strips.map((s, k) => (
            <g key={k} style={{ opacity: Math.max(0, 1 - (nSmooth - 8) / 8) }}>
              <Point at={[s.s0, f(s.s0)]} color={vc.yellow} r={3.5} />
              {Math.abs(s.s1 - s.s0) > 1e-3 && (
                <Point at={[s.s1, f(s.s1)]} color={vc.yellow} r={3.5} />
              )}
            </g>
          ))}

        {id === 'sigma' && n === 4 && (
          <>
            {[0, 1, 2, 3, 4].map((k) => (
              <MathLabel
                key={k}
                at={[A + k * dx, 0]}
                tex={k === 0 ? 'a = x_0' : k === 4 ? 'x_4 = b' : `x_${k}`}
                anchor="s"
                offset={22}
                size={15}
              />
            ))}
            {strips.map((s, k) => (
              <MathLabel
                key={k}
                at={[(s.x0 + s.x1) / 2, s.y0 / 2]}
                tex={`f(x_${k})\\,\\Delta x`}
                color={vc.yellow}
                size={14}
              />
            ))}
            <MathLabel
              at={[0.1, 2.9]}
              tex="S_4 = \sum_{k=0}^{3} f(x_k)\,\Delta x"
              anchor="e"
              size={17}
            />
          </>
        )}
        {id === 'limit' && (
          <MathLabel
            at={[0.1, 2.9]}
            tex="\sum_{k} f(x_k^*)\,\Delta x \;\longrightarrow\; \int_a^b f(x)\,dx"
            anchor="e"
            size={17}
          />
        )}
        {id !== 'sigma' && !trip && (
          <>
            <MathLabel at={[A, 0]} tex="a" anchor="s" offset={22} />
            <MathLabel at={[B, 0]} tex="b" anchor="s" offset={22} />
          </>
        )}
        {trip ? (
          <>
            <MathLabel at={[5.6, f(5.6)]} tex="v(t)" color={vc.blue} anchor="n" offset={14} />
            <MathLabel at={[6.3, 0]} tex="t\ (\text{min})" anchor="n" color={vc.muted} />
            <MathLabel at={[0, 3.1]} tex="\text{km/h}" anchor="e" offset={10} color={vc.muted} />
          </>
        ) : (
          <MathLabel at={[6.1, f(6.1)]} tex="f(x)" color={vc.blue} anchor="n" offset={14} />
        )}
      </Stage>

      <VizControls>
        <LabeledSlider
          label="$n$"
          value={n}
          onChange={(v) => changeN(Math.round(v), 0.35)}
          min={1}
          max={64}
          step={1}
          color={vc.yellow}
          format={(v) => String(Math.round(v))}
        />
        <Divider />
        <SegmentedControl label="Sampling rule" value={rule} onChange={setRule} options={RULES} />
        <Divider />
        <ToggleField
          label="Exact area"
          checked={showExact}
          onChange={setShowExact}
          color={vc.teal}
        />
      </VizControls>
    </>
  )
}
