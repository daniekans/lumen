import { useMemo, useState } from 'react'
import {
  accumulate,
  clamp,
  fmt,
  integrate,
  signChanges,
  signedRegions,
  stackPlotBoxes,
  type PlotBox,
  type Vec2,
} from '@/lib/math'
import { vc } from '@/styles/viz-colors'
import { Divider } from '@/ui/atoms'
import { LabeledSlider, Readout, ReadoutPanel } from '@/ui/molecules'
import {
  MathLabel,
  Overlay,
  Path,
  PlotPanel,
  Point,
  Segment,
  SignedArea,
  Stage,
  Strips,
  useSequence,
  useStepEffect,
  useVizStep,
  VizControls,
} from '@/viz-kit'

type Fn = (t: number) => number

interface Scene {
  /** The rate (top panel). */
  f: Fn
  /** The quantity at the left end of the range, where the accumulation starts. */
  F0: number
  x: readonly [number, number]
  fy: readonly [number, number]
  /** y range of the bottom panel; null draws the rate alone, in one taller panel. */
  Fy: readonly [number, number] | null
  xStep: number
  fStep: number
  FStep: number
  /** TeX names: the variable, the rate, the quantity. */
  t: string
  fName: string
  FName: string
}

/** Bikes at a station from 6:00 to 22:00: arrivals minus departures, 20 bikes at 6:00. */
const BIKES: Scene = {
  f: (t) => 12 * Math.sin((2 * Math.PI * (t - 6)) / 16),
  F0: 20,
  x: [6, 22],
  fy: [-14, 14],
  Fy: [0, 90],
  xStep: 2,
  fStep: 5,
  FStep: 20,
  t: '\\text{hour}',
  fName: 'r(t)',
  FName: 'B(t)',
}

/**
 * An elevator: up 24 m in 12 s (v = π sin(πt/12)), 4 s at the floor, then down 9 m in 8 s
 * (v = -(9π/16) sin(π(t - 16)/8)). Each bump integrates to 2·amplitude·length/π.
 */
const elevatorV: Fn = (t) =>
  t < 12
    ? Math.PI * Math.sin((Math.PI * t) / 12)
    : t < 16
      ? 0
      : -((9 * Math.PI) / 16) * Math.sin((Math.PI * (t - 16)) / 8)
const ELEVATOR: Scene = {
  f: elevatorV,
  F0: 0,
  x: [0, 24],
  fy: [-2.2, 3.6],
  Fy: [-2, 27],
  xStep: 4,
  fStep: 1,
  FStep: 5,
  t: 't',
  fName: 'v(t)',
  FName: 's(t)',
}

/** A home's power in kW over a day: a base load, a morning peak and a larger evening peak. */
const ENERGY: Scene = {
  f: (t) =>
    0.35 + 1.6 * Math.exp(-(((t - 7.5) / 1) ** 2)) + 2.4 * Math.exp(-(((t - 19) / 1.5) ** 2)),
  F0: 0,
  x: [0, 24],
  fy: [0, 3.2],
  Fy: [0, 20],
  xStep: 4,
  fStep: 1,
  FStep: 5,
  t: '\\text{hour}',
  fName: 'P(t)',
  FName: 'E(t)',
}

/** A day's temperature in °C: coldest (8) at 3:00, warmest (20) at 15:00. */
const TEMP: Scene = {
  f: (t) => 14 - 6 * Math.cos((2 * Math.PI * (t - 3)) / 24),
  F0: 0,
  x: [0, 24],
  fy: [0, 23],
  Fy: null,
  xStep: 4,
  fStep: 5,
  FStep: 1,
  t: '\\text{hour}',
  fName: 'T(t)',
  FName: '',
}

const SCENES: Record<string, Scene> = {
  'net-change': BIKES,
  elevator: ELEVATOR,
  energy: ENERGY,
  average: TEMP,
  mvt: TEMP,
  secant: ELEVATOR,
}

const WIDTH = 6.5
const boxesFor = (s: Scene): [PlotBox, PlotBox | null] => {
  if (!s.Fy) {
    const [box] = stackPlotBoxes({
      x: s.x,
      left: 0,
      width: WIDTH,
      bottom: -4.3,
      gap: 0,
      rows: [{ y: s.fy, height: 7.7 }],
    })
    return [box!, null]
  }
  const [top, bottom] = stackPlotBoxes({
    x: s.x,
    left: 0,
    width: WIDTH,
    bottom: -4.3,
    gap: 1,
    rows: [
      { y: s.fy, height: 3.1 },
      { y: s.Fy, height: 3.6 },
    ],
  })
  return [top!, bottom!]
}

const SAMPLES = 300

export default function NetChangeAndAverageValue() {
  const { id: stepId } = useVizStep()
  const id = stepId ?? 'net-change'
  const seq = useSequence()
  const [a, setA] = useState(8)
  const [b, setB] = useState(18)
  const [n, setN] = useState(4)

  const scene = SCENES[id] ?? BIKES
  const [top, bottom] = useMemo(() => boxesFor(scene), [scene])
  const grid = useMemo(
    () =>
      Array.from(
        { length: SAMPLES + 1 },
        (_, k) => scene.x[0] + ((scene.x[1] - scene.x[0]) * k) / SAMPLES,
      ),
    [scene],
  )
  const values = useMemo(
    () => accumulate(scene.f, scene.x[0], grid).map((v) => v + scene.F0),
    [scene, grid],
  )
  const F = (t: number) => scene.F0 + integrate(scene.f, scene.x[0], t, 600)

  const tween = (set: (v: number) => void, from: number, to: number, duration = 3) =>
    void seq.run(({ tween: tw }) => tw(from, to, { duration, ease: 'linear', onUpdate: set }))

  useStepEffect({
    'net-change': () => {
      setA(8)
      tween(setB, 8, 18)
    },
    elevator: () => {
      setA(0)
      tween(setB, 0, 24, 4)
    },
    energy: () => {
      setA(0)
      tween(setB, 0, 24, 4)
    },
    average: () => {
      setA(6)
      setB(18)
      void seq.run(({ tween: tw }) =>
        tw(1, 48, { duration: 4, ease: 'linear', onUpdate: (v) => setN(Math.round(v)) }),
      )
    },
    mvt: () => {
      setA(6)
      tween(setB, 12, 22, 4)
    },
    secant: () => {
      setA(0)
      tween(setB, 6, 24, 4)
    },
  })

  const manual = (set: (v: number) => void) => (v: number) => {
    seq.cancel()
    set(v)
  }
  const [lo, hi] = scene.x
  const minGap = (hi - lo) / 40
  const setLower = (v: number) => setA(clamp(v, lo, b - minGap))
  const setUpper = (v: number) => setB(clamp(v, a + minGap, hi))

  // Keep the interval inside the scene when the step changes before its handler runs.
  const A0 = clamp(Math.min(a, b), lo, hi)
  const B0 = clamp(Math.max(a, b), lo, hi)
  const width = B0 - A0
  const area = width > 0 ? integrate(scene.f, A0, B0, 800) : 0
  const avg = width > 0 ? area / width : scene.f(A0)
  const up = integrate((t) => Math.max(0, scene.f(t)), A0, B0, 800)
  const down = -integrate((t) => Math.min(0, scene.f(t)), A0, B0, 800)

  // Points where f meets its average on [a, b] (the mean value theorem for integrals).
  const cs =
    id === 'mvt' || id === 'secant'
      ? signChanges((t) => scene.f(t) - avg, A0, B0, 400).filter((c) => c > A0 && c < B0)
      : []

  // Equally spaced readings for the average step: right ends of n equal strips.
  const dx = width / n
  const readings = Array.from({ length: n }, (_, k) => A0 + (k + 1) * dx)
  const mean = readings.reduce((s, t) => s + scene.f(t), 0) / n

  const curveF = (): Vec2[] => (bottom ? grid.map((t, k) => bottom.map([t, values[k]!])) : [])
  const fb = F(B0)
  const fa = F(A0)

  const regionLabels =
    (id === 'net-change' || id === 'elevator') &&
    regionsOf(scene.f, A0, B0).map(([t, sign, size], i) => (
      <MathLabel
        key={i}
        at={top.map([t, (sign > 0 ? scene.fy[1] : scene.fy[0]) * 0.3])}
        tex={`${sign > 0 ? '+' : '-'}${fmt(size, 1)}`}
        color={sign > 0 ? vc.teal : vc.red}
        size={15}
      />
    ))

  const readouts = (
    <ReadoutPanel>
      {id === 'net-change' && (
        <>
          <Readout label="$a$, $b$ (hour)" value={`${fmt(A0, 1)}, ${fmt(B0, 1)}`} />
          <Readout
            label="$\int_a^b r(t)\,dt$"
            value={fmt(area, 2)}
            color={vc.teal}
            hint="Bikes per hour times hours: bikes."
          />
          <Readout label="$B(b) - B(a)$" value={fmt(fb - fa, 2)} color={vc.green} />
          <Readout label="bikes at $b$" value={fmt(fb, 1)} color={vc.green} />
        </>
      )}
      {(id === 'elevator' || id === 'secant') && (
        <>
          <Readout label="$a$, $b$ (s)" value={`${fmt(A0, 1)}, ${fmt(B0, 1)}`} />
          {id === 'elevator' ? (
            <>
              <Readout label="up (m)" value={fmt(up, 2)} color={vc.teal} />
              <Readout label="down (m)" value={fmt(down, 2)} color={vc.red} />
              <Readout
                label="displacement $\int_a^b v\,dt$"
                value={fmt(area, 2)}
                color={vc.green}
                hint="Up minus down: where the elevator ends, relative to where it started."
              />
              <Readout
                label="distance $\int_a^b \lvert v \rvert\,dt$"
                value={fmt(up + down, 2)}
                hint="Up plus down: how far the elevator moved."
              />
            </>
          ) : (
            <>
              <Readout
                label="$\frac{s(b) - s(a)}{b - a}$"
                value={fmt((fb - fa) / width, 3)}
                color={vc.orange}
                hint="The slope of the secant of $s$, in m/s."
              />
              <Readout
                label="$\frac{1}{b - a}\int_a^b v\,dt$"
                value={fmt(avg, 3)}
                color={vc.orange}
                hint="The average value of $v$: the same number."
              />
              <Readout label="$c$" value={cs.length ? cs.map((c) => fmt(c, 2)).join(', ') : '-'} />
            </>
          )}
        </>
      )}
      {id === 'energy' && (
        <>
          <Readout label="$a$, $b$ (hour)" value={`${fmt(A0, 1)}, ${fmt(B0, 1)}`} />
          <Readout label="energy $\int_a^b P(t)\,dt$ (kWh)" value={fmt(area, 2)} color={vc.teal} />
          <Readout label="meter $E(b) - E(a)$" value={fmt(fb - fa, 2)} color={vc.green} />
          <Readout
            label="mean power (kW)"
            value={fmt(avg, 3)}
            hint="Energy divided by time: the average value of $P$."
          />
        </>
      )}
      {id === 'average' && (
        <>
          <Readout label="$n$ readings" value={String(n)} />
          <Readout label="mean of the readings (°C)" value={fmt(mean, 3)} color={vc.yellow} />
          <Readout
            label="$\bar{T} = \frac{1}{b - a}\int_a^b T\,dt$"
            value={fmt(avg, 3)}
            color={vc.orange}
          />
        </>
      )}
      {id === 'mvt' && (
        <>
          <Readout label="$a$, $b$ (hour)" value={`${fmt(A0, 1)}, ${fmt(B0, 1)}`} />
          <Readout label="$\bar{T}$ (°C)" value={fmt(avg, 3)} color={vc.orange} />
          <Readout
            label="$c$ with $T(c) = \bar{T}$"
            value={cs.length ? cs.map((c) => fmt(c, 2)).join(', ') : fmt(A0, 2)}
            color={vc.orange}
          />
        </>
      )}
    </ReadoutPanel>
  )

  const showRise = id === 'net-change' || id === 'elevator' || id === 'energy'

  return (
    <>
      <Stage
        domain={{ x: [-0.9, 9.4], y: [-4.9, 3.6] }}
        ariaLabel="A rate on top and the quantity it changes below, on the same time axis: the signed area under the rate from a to b is the net change of the quantity"
        overlay={<Overlay corner="top-right">{readouts}</Overlay>}
      >
        <PlotPanel
          box={top}
          xStep={scene.xStep}
          yStep={scene.fStep}
          xLabel={bottom ? undefined : scene.t}
          yLabel={scene.fName}
          xLabels={!bottom}
        />
        {bottom && (
          <PlotPanel
            box={bottom}
            xStep={scene.xStep}
            yStep={scene.FStep}
            xLabel={scene.t}
            yLabel={scene.FName}
          />
        )}

        {/* Top: the area from a to b, the rate, and what the step adds. */}
        {id === 'average' ? (
          <Strips
            edges={[A0, ...readings]}
            heights={readings.map(scene.f)}
            map={top.map}
            fill={0.12}
          />
        ) : (
          <SignedArea f={scene.f} from={A0} to={B0} map={top.map} opacity={0.28} />
        )}
        {(id === 'average' || id === 'mvt') && (
          <Path
            points={(
              [
                [A0, 0],
                [A0, avg],
                [B0, avg],
                [B0, 0],
              ] as Vec2[]
            ).map(top.map)}
            color={vc.orange}
            width={1.75}
            dash="6 5"
          />
        )}
        {id === 'secant' && (
          <Segment
            from={top.map([A0, avg])}
            to={top.map([B0, avg])}
            color={vc.orange}
            width={1.75}
            dash="6 5"
          />
        )}
        <Path points={top.curve(scene.f, lo, hi, 500)} color={vc.blue} width={2.5} />
        {regionLabels}
        {id === 'average' &&
          readings.map((t, k) => (
            <Point
              key={k}
              at={top.map([t, scene.f(t)])}
              color={vc.yellow}
              r={n > 24 ? 2.5 : 3.5}
              coords={false}
            />
          ))}
        {id === 'average' && (
          <MathLabel
            at={top.map([B0, avg])}
            tex="\bar{T}"
            color={vc.orange}
            anchor="e"
            offset={8}
            size={16}
          />
        )}
        {(id === 'mvt' || id === 'secant') &&
          cs.map((c, i) => (
            <g key={i}>
              <Segment
                from={top.map([c, 0])}
                to={top.map([c, scene.f(c)])}
                color={vc.orange}
                width={1}
                dash="2 4"
              />
              <Point at={top.map([c, scene.f(c)])} color={vc.orange} r={5} coords={false} />
              <MathLabel
                at={top.map([c, 0])}
                tex={cs.length > 1 ? `c_${i + 1}` : 'c'}
                color={vc.orange}
                anchor="s"
                offset={10}
                size={14}
              />
            </g>
          ))}
        {id === 'mvt' && (
          <MathLabel
            at={top.map([B0, avg])}
            tex="\bar{T}"
            color={vc.orange}
            anchor="e"
            offset={8}
            size={16}
          />
        )}

        {/* Bottom: the quantity, and its change from a to b. */}
        {bottom && (
          <>
            <Path points={curveF()} color={vc.green} width={2.5} />
            {showRise && (
              <>
                <Segment
                  from={bottom.map([A0, fa])}
                  to={bottom.map([B0, fa])}
                  color={vc.muted}
                  width={1}
                  dash="3 4"
                />
                <Segment
                  from={bottom.map([B0, fa])}
                  to={bottom.map([B0, fb])}
                  color={vc.teal}
                  width={3}
                />
              </>
            )}
            {id === 'secant' && (
              <>
                <Segment
                  from={bottom.map([A0, fa])}
                  to={bottom.map([B0, fb])}
                  color={vc.orange}
                  width={1.75}
                  dash="6 5"
                />
                {cs.map((c, i) => {
                  const slope = (fb - fa) / width
                  const half = (hi - lo) / 10
                  const sc = F(c)
                  return (
                    <g key={i}>
                      <Segment
                        from={bottom.map([
                          Math.max(lo, c - half),
                          sc - slope * Math.min(half, c - lo),
                        ])}
                        to={bottom.map([
                          Math.min(hi, c + half),
                          sc + slope * Math.min(half, hi - c),
                        ])}
                        color={vc.orange}
                        width={2}
                      />
                      <Point at={bottom.map([c, sc])} color={vc.orange} r={4.5} coords={false} />
                    </g>
                  )
                })}
              </>
            )}
            <Point at={bottom.map([A0, fa])} color={vc.green} r={4.5} coords={false} />
            <Point at={bottom.map([B0, fb])} color={vc.green} r={5} coords={false} />
            <Segment
              from={top.map([B0, scene.f(B0)])}
              to={bottom.map([B0, fb])}
              color={vc.muted}
              width={1}
              dash="2 4"
            />
            <Segment
              from={top.map([A0, scene.f(A0)])}
              to={bottom.map([A0, fa])}
              color={vc.muted}
              width={1}
              dash="2 4"
            />
          </>
        )}

        {/* The interval's ends, draggable along the rate's axis. */}
        <Point
          at={top.map([A0, 0])}
          color={vc.fg}
          r={5.5}
          label="a"
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setLower(top.invert(p)[0])
          }}
        />
        <Point
          at={top.map([B0, 0])}
          color={vc.fg}
          r={5.5}
          label="b"
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setUpper(top.invert(p)[0])
          }}
        />
      </Stage>

      <VizControls>
        <LabeledSlider
          label="$a$"
          value={A0}
          onChange={manual(setLower)}
          min={lo}
          max={hi}
          step={0.1}
        />
        <Divider />
        <LabeledSlider
          label="$b$"
          value={B0}
          onChange={manual(setUpper)}
          min={lo}
          max={hi}
          step={0.1}
        />
        {id === 'average' && (
          <>
            <Divider />
            <LabeledSlider
              label="$n$"
              value={n}
              onChange={manual(setN)}
              min={1}
              max={48}
              step={1}
              color={vc.yellow}
            />
          </>
        )}
      </VizControls>
    </>
  )
}

/** Each part of [a, b] where f keeps one sign: its middle, its sign and its area. Small parts are skipped. */
function regionsOf(f: Fn, a: number, b: number): [number, 1 | -1, number][] {
  return signedRegions(f, undefined, a, b, 300)
    .filter((r) => r.to - r.from > (b - a) / 12)
    .map((r) => [(r.from + r.to) / 2, r.sign, Math.abs(integrate(f, r.from, r.to, 400))])
}
