import { useMemo, useState } from 'react'
import {
  accumulate,
  clamp,
  fmt,
  integrate,
  stackPlotBoxes,
  type PlotBox,
  type Vec2,
} from '@/lib/math'
import { alpha, vc } from '@/styles/viz-colors'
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
  useSequence,
  useStepEffect,
  useVizStep,
  VizControls,
} from '@/viz-kit'

interface Scene {
  f: (t: number) => number
  /** The t range drawn, shared by both panels. */
  x: readonly [number, number]
  /** y ranges of the f panel and the A panel, and their grid steps. */
  fy: readonly [number, number]
  ay: readonly [number, number]
  xStep: number
  fStep: number
  aStep: number
}

const BASE: Scene = {
  f: (t) => 1.4 * Math.cos(0.9 * t) + 0.35,
  x: [0, 6.5],
  fy: [-1.3, 1.9],
  ay: [-2.5, 2.5],
  xStep: 1,
  fStep: 1,
  aStep: 1,
}

/** A jump at t = 3: from 1 down to -0.7. */
const JUMP_AT = 3
const JUMP: Scene = { ...BASE, f: (t) => (t < JUMP_AT ? 1 : -0.7), ay: [-0.5, 3.5] }

/**
 * The logistic outbreak of Applications of derivatives: 10 thousand cases in all, rate 0.2 per
 * day, midpoint at day 30. f is new cases per day, in thousands.
 */
const K = 10
const RATE = 0.2
const T0 = 30
const total = (t: number) => K / (1 + Math.exp(-RATE * (t - T0)))
const CASES: Scene = {
  f: (t) => RATE * total(t) * (1 - total(t) / K),
  x: [0, 60],
  fy: [0, 0.6],
  ay: [0, 10.5],
  xStep: 10,
  fStep: 0.1,
  aStep: 2,
}

/** Where 1.4 cos(0.9t) + 0.35 = 0 on [0, 6.5]: A has a local maximum, then a local minimum. */
const ROOT1 = Math.acos(-0.25) / 0.9
const ROOT2 = (2 * Math.PI - Math.acos(-0.25)) / 0.9

const WIDTH = 6.5
const boxesFor = (s: Scene) =>
  stackPlotBoxes({
    x: s.x,
    left: 0,
    width: WIDTH,
    bottom: -4.3,
    gap: 1,
    rows: [
      { y: s.fy, height: 3.1 },
      { y: s.ay, height: 3.6 },
    ],
  }) as [PlotBox, PlotBox]

const SAMPLES = 260

/** The upper bound of the chain-rule step. */
const g = (x: number) => x * x

export default function AccumulationFunctions() {
  const { id } = useVizStep()
  const seq = useSequence()
  const [x, setX] = useState(2)
  const [a, setA] = useState(0)
  const [h, setH] = useState(1)
  const [day, setDay] = useState(45)
  const [u, setU] = useState(1.5)

  const scene = id === 'jump' ? JUMP : id === 'cases' ? CASES : BASE
  const [top, bottom] = useMemo(() => boxesFor(scene), [scene])
  const lowerA = id === 'move-a' ? a : 0

  const grid = useMemo(
    () =>
      Array.from(
        { length: SAMPLES + 1 },
        (_, k) => scene.x[0] + ((scene.x[1] - scene.x[0]) * k) / SAMPLES,
      ),
    [scene],
  )
  const values = useMemo(() => accumulate(scene.f, lowerA, grid), [scene, lowerA, grid])
  const values0 = useMemo(() => accumulate(BASE.f, 0, grid), [grid])
  const A = (t: number) => integrate(scene.f, lowerA, t)

  const sweep = (from: number, to: number, seconds: number, set: (v: number) => void) =>
    void seq.run(({ tween }) =>
      tween(from, to, { duration: seconds, ease: 'linear', onUpdate: set }),
    )

  useStepEffect({
    area: () => sweep(0, 6.5, 4, setX),
    falls: () => sweep(0, 6.5, 4, setX),
    strip: () => {
      setX(1.2)
      sweep(1.2, 0.04, 2.4, setH)
    },
    jump: () => sweep(0, 6.5, 3, setX),
    'move-a': () => {
      setX(5)
      sweep(0, 2, 2, setA)
    },
    chain: () => sweep(0.5, 2.4, 3, setU),
    cases: () => sweep(0, 60, 4, setDay),
  })

  const manual = (set: (v: number) => void) => (v: number) => {
    seq.cancel()
    set(v)
  }

  // The moving upper bound, in the scene's units.
  const bound = id === 'cases' ? day : id === 'chain' ? g(u) : x
  const fb = scene.f(bound)
  const Ab = A(bound)
  const P = top.map([bound, fb])

  const curve = (vs: readonly number[], upTo = Infinity): Vec2[] =>
    grid.flatMap((t, k) => (t <= upTo ? [bottom.map([t, vs[k]!])] : []))

  const traced = id === 'area' || id === 'falls' || id === 'jump' || id === 'cases'

  // The strip step: A(x), A(x + h), the squeeze between the least and greatest f on [x, x + h].
  const xh = Math.min(x + h, scene.x[1])
  const hh = xh - x
  const dA = A(xh) - A(x)
  const fs = Array.from({ length: 81 }, (_, k) => scene.f(x + (hh * k) / 80))
  const m = Math.min(...fs)
  const M = Math.max(...fs)
  const rect = (height: number): Vec2[] =>
    (
      [
        [x, 0],
        [x, height],
        [xh, height],
        [xh, 0],
      ] as Vec2[]
    ).map(top.map)
  const tangent = (t: number, slope: number, half: number): [Vec2, Vec2] => [
    bottom.map([t - half, A(t) - slope * half]),
    bottom.map([t + half, A(t) + slope * half]),
  ]

  const dropColor = vc.muted
  const xLabelTop = 't'

  return (
    <>
      <Stage
        domain={{ x: [-0.9, 9.4], y: [-4.9, 3.6] }}
        ariaLabel="A function f on top and its accumulation function A below, on the same horizontal axis: A(x) is the signed area under f from a to x"
        overlay={
          <Overlay corner="top-right">
            <ReadoutPanel>
              {id === 'cases' ? (
                <>
                  <Readout label="day" value={fmt(day, 1)} />
                  <Readout label="new cases per day" value={fmt(fb * 1000, 0)} color={vc.blue} />
                  <Readout
                    label="cases since day 0"
                    value={fmt(Ab * 1000, 0)}
                    color={vc.green}
                    hint="$\int_0^x f(t)\,dt$: new cases per day, added over the days."
                  />
                </>
              ) : id === 'strip' ? (
                <>
                  <Readout label="$h$" value={fmt(hh, 3)} />
                  <Readout label="least $f$ on the strip" value={fmt(m, 3)} color={vc.purple} />
                  <Readout
                    label="$\frac{A(x + h) - A(x)}{h}$"
                    value={fmt(dA / hh, 4)}
                    color={vc.yellow}
                  />
                  <Readout label="greatest $f$" value={fmt(M, 3)} color={vc.orange} />
                  <Readout label="$f(x)$" value={fmt(scene.f(x), 4)} color={vc.blue} />
                </>
              ) : id === 'chain' ? (
                <>
                  <Readout label="$x$" value={fmt(u, 3)} />
                  <Readout label="$g(x) = x^2$" value={fmt(g(u), 3)} color={vc.purple} />
                  <Readout
                    label="$\frac{d}{dx} A(g(x))$"
                    value={fmt((A(g(u + 1e-4)) - A(g(u - 1e-4))) / 2e-4, 4)}
                    color={vc.green}
                    hint="Measured: a difference quotient of $A(g(x))$."
                  />
                  <Readout
                    label="$f(g(x))\,g'(x)$"
                    value={fmt(scene.f(g(u)) * 2 * u, 4)}
                    hint="The chain rule with $A' = f$."
                  />
                </>
              ) : (
                <>
                  {id === 'move-a' && <Readout label="$a$" value={fmt(a, 3)} />}
                  <Readout label="$x$" value={fmt(x, 3)} />
                  <Readout label="$f(x)$" value={fmt(fb, 3)} color={vc.blue} />
                  <Readout label="$A(x) = \int_a^x f(t)\,dt$" value={fmt(Ab, 3)} color={vc.green} />
                  {id === 'move-a' && (
                    <Readout
                      label="shift $-\int_0^a f(t)\,dt$"
                      value={fmt(-integrate(BASE.f, 0, a), 3)}
                      hint="The same for every $x$: moving $a$ moves the whole graph of $A$ up or down."
                    />
                  )}
                </>
              )}
            </ReadoutPanel>
          </Overlay>
        }
      >
        <PlotPanel
          box={top}
          xStep={scene.xStep}
          yStep={scene.fStep}
          formatY={id === 'cases' ? (v) => fmt(v * 1000, 0) : undefined}
          xLabel={id === 'cases' ? undefined : xLabelTop}
          yLabel={id === 'cases' ? '\\text{new per day}' : 'f(t)'}
          xLabels={false}
        />
        <PlotPanel
          box={bottom}
          xStep={scene.xStep}
          yStep={scene.aStep}
          formatY={id === 'cases' ? (v) => fmt(v * 1000, 0) : undefined}
          xLabel={id === 'chain' ? 't' : id === 'cases' ? '\\text{day}' : 'x'}
          yLabel={id === 'cases' ? '\\text{cases so far}' : id === 'chain' ? 'A(t)' : 'A(x)'}
        />

        {/* Top: f and the signed area from a to the bound. */}
        {id === 'strip' ? (
          <>
            <SignedArea f={scene.f} from={0} to={x} map={top.map} opacity={0.22} />
            <SignedArea
              f={scene.f}
              from={x}
              to={xh}
              map={top.map}
              color={vc.yellow}
              negativeColor={vc.yellow}
              opacity={0.45}
            />
            <Path points={rect(M)} closed color={vc.orange} width={1.25} dash="4 4" />
            <Path points={rect(m)} closed color={vc.purple} width={1.25} dash="4 4" />
          </>
        ) : (
          <SignedArea
            f={scene.f}
            from={Math.min(lowerA, bound)}
            to={Math.max(lowerA, bound)}
            map={top.map}
          />
        )}
        <Path
          points={top.curve(scene.f, scene.x[0], scene.x[1], 400)}
          color={vc.blue}
          width={2.5}
        />
        {id === 'jump' && (
          <>
            <Point at={top.map([JUMP_AT, 1])} color={vc.blue} r={4} hollow coords={false} />
            <Point at={top.map([JUMP_AT, -0.7])} color={vc.blue} r={4} coords={false} />
          </>
        )}

        {/* Bottom: A, traced up to the bound or drawn whole. */}
        {id === 'move-a' && (
          <Path points={curve(values0)} color={vc.green} width={1.5} dash="4 5" opacity={0.6} />
        )}
        <Path points={curve(values, traced ? bound : Infinity)} color={vc.green} width={2.5} />

        {id === 'falls' && (
          <>
            {[ROOT1, ROOT2].map((r, i) => (
              <g key={i}>
                <Segment
                  from={top.map([r, scene.fy[1]])}
                  to={bottom.map([r, scene.ay[0]])}
                  color={dropColor}
                  width={1}
                  dash="3 5"
                />
                <Point at={top.map([r, 0])} color={vc.blue} r={4} hollow coords={false} />
                {bound >= r && (
                  <>
                    <Point at={bottom.map([r, A(r)])} color={vc.green} r={4.5} coords={false} />
                    <MathLabel
                      at={bottom.map([r, A(r)])}
                      tex={i === 0 ? '\\text{max}' : '\\text{min}'}
                      anchor={i === 0 ? 'n' : 'se'}
                      offset={10}
                      color={vc.green}
                      size={14}
                    />
                  </>
                )}
              </g>
            ))}
          </>
        )}

        {id === 'strip' && (
          <>
            <Segment
              from={tangent(x, scene.f(x), 1.1)[0]}
              to={tangent(x, scene.f(x), 1.1)[1]}
              color={vc.blue}
              width={1.75}
              dash="6 5"
            />
            <Segment
              from={bottom.map([x, A(x)])}
              to={bottom.map([xh, A(xh)])}
              color={vc.yellow}
              width={2}
            />
            <Point at={bottom.map([xh, A(xh)])} color={vc.yellow} r={4.5} coords={false} />
            <Point at={bottom.map([x, A(x)])} color={vc.green} r={5} coords={false} />
            <MathLabel at={top.map([x, 0])} tex="x" anchor="s" offset={12} size={15} />
            {hh > 0.35 && (
              <MathLabel at={top.map([xh, 0])} tex="x + h" anchor="s" offset={12} size={15} />
            )}
          </>
        )}

        {id === 'chain' && (
          <MathLabel
            at={top.map([bound, 0])}
            tex="g(x) = x^2"
            anchor="s"
            offset={12}
            size={15}
            color={vc.purple}
          />
        )}

        {/* The bound: a dashed line through both panels, the point on f and on A. */}
        {id !== 'strip' && (
          <>
            <Segment from={P} to={bottom.map([bound, Ab])} color={dropColor} width={1} dash="2 4" />
            <Point
              at={P}
              color={vc.blue}
              r={6}
              coords={false}
              onDrag={
                id === 'chain'
                  ? undefined
                  : (p) => {
                      seq.cancel()
                      const t = clamp(top.invert(p)[0], scene.x[0], scene.x[1])
                      if (id === 'cases') setDay(t)
                      else setX(t)
                    }
              }
            />
            <Point at={bottom.map([bound, Ab])} color={vc.green} r={5.5} coords={false} />
          </>
        )}
        {(id === 'move-a' || lowerA === 0) && id !== 'cases' && (
          <MathLabel at={top.map([lowerA, 0])} tex="a" anchor="s" offset={12} size={15} />
        )}
        {id === 'move-a' && (
          <Segment
            from={top.map([a, scene.fy[0]])}
            to={top.map([a, scene.fy[1]])}
            color={alpha(vc.fg, 0.5)}
            width={1}
            dash="2 4"
          />
        )}
      </Stage>

      <VizControls>
        {id === 'cases' ? (
          <LabeledSlider
            label="day"
            value={day}
            onChange={manual(setDay)}
            min={0}
            max={60}
            step={0.1}
          />
        ) : id === 'chain' ? (
          <LabeledSlider
            label="$x$"
            value={u}
            onChange={manual(setU)}
            min={0}
            max={2.5}
            step={0.01}
          />
        ) : (
          <LabeledSlider
            label="$x$"
            value={x}
            onChange={manual(setX)}
            min={0}
            max={6.5}
            step={0.01}
          />
        )}
        {id === 'strip' && (
          <>
            <Divider />
            <LabeledSlider
              label="$h$"
              value={h}
              onChange={manual(setH)}
              min={0.02}
              max={1.5}
              step={0.01}
              color={vc.yellow}
            />
          </>
        )}
        {id === 'move-a' && (
          <>
            <Divider />
            <LabeledSlider
              label="$a$"
              value={a}
              onChange={manual(setA)}
              min={0}
              max={4}
              step={0.01}
            />
          </>
        )}
      </VizControls>
    </>
  )
}
