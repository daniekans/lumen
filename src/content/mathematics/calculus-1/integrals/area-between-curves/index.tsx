import { useState } from 'react'
import { clamp, fmt, integrate, type Vec2 } from '@/lib/math'
import { alpha, vc } from '@/styles/viz-colors'
import { Divider } from '@/ui/atoms'
import { LabeledSlider, Readout, ReadoutPanel, SegmentedControl } from '@/ui/molecules'
import {
  Axes,
  FunctionPlot,
  Grid,
  MathLabel,
  Overlay,
  Path,
  Point,
  Segment,
  SignedArea,
  Stage,
  useAnimatedValue,
  useSequence,
  useStepEffect,
  useVizStep,
  VizControls,
} from '@/viz-kit'

type Fn = (x: number) => number
type View = readonly [number, number, number, number]

const VIEWS: Record<string, View> = {
  slices: [-0.8, 6.2, -0.9, 4.9],
  shift: [-0.8, 6.2, -3.9, 4.9],
  crossing: [-2.9, 5.2, -2.7, 2.7],
  'split-x': [-1, 6.6, -2.6, 3.1],
  'slices-y': [-1, 6.6, -2.6, 3.1],
  lorenz: [-0.2, 2.1, -0.15, 1.15],
}

/** Slices: f(x) = 4x - x² above g(x) = x on [0, 3]; the area is 9/2. */
const f1: Fn = (x) => 4 * x - x * x
const g1: Fn = (x) => x

/** Crossing curves: x³/4 and x meet at -2, 0 and 2. */
const f3: Fn = (x) => (x * x * x) / 4
const g3: Fn = (x) => x

/** The region between x = y² (left) and x = y + 2 (right), for y from -1 to 2. */
const left: Fn = (y) => y * y
const right: Fn = (y) => y + 2
const swap = ([u, v]: Vec2): Vec2 => [v, u]

/** The same region in x: the top is √x; the bottom is -√x up to x = 1, then x - 2. */
const top: Fn = (x) => Math.sqrt(Math.max(0, x))
const bottom: Fn = (x) => (x < 1 ? -Math.sqrt(Math.max(0, x)) : x - 2)

/** A slice from (x0, lo) to (x1, hi), as a closed outline. */
const rect = (x0: number, x1: number, lo: number, hi: number): Vec2[] => [
  [x0, lo],
  [x0, hi],
  [x1, hi],
  [x1, lo],
]

export default function AreaBetweenCurves() {
  const { id: stepId } = useVizStep()
  const id = stepId ?? 'slices'
  const seq = useSequence()
  const [n, setN] = useState(6)
  const [at, setAt] = useState(1.2)
  const [k, setK] = useState(0)
  const [b, setB] = useState(2)
  const [mode, setMode] = useState<'signed' | 'area'>('signed')
  const [p, setP] = useState(2)

  const tween = (set: (v: number) => void, from: number, to: number, duration = 3) =>
    void seq.run(({ tween: tw }) => tw(from, to, { duration, onUpdate: set }))
  const tweenN = (to: number) =>
    void seq.run(({ tween: tw }) =>
      tw(2, to, { duration: 3, ease: 'linear', onUpdate: (v) => setN(Math.round(v)) }),
    )

  useStepEffect({
    slices: () => {
      setAt(1.2)
      tweenN(40)
    },
    shift: () => tween(setK, 0, -3),
    crossing: () => {
      setMode('signed')
      tween(setB, -1, 2)
    },
    'split-x': () => tweenN(24),
    'slices-y': () => {
      setAt(0.5)
      tweenN(24)
    },
    lorenz: () => tween(setP, 1, 3),
  })

  const manual = (set: (v: number) => void) => (v: number) => {
    seq.cancel()
    set(v)
  }

  const [vx0, vx1, vy0, vy1] = useAnimatedValue(VIEWS[id] ?? VIEWS.slices!, { duration: 1 })

  let picture = null
  let readouts = null
  let controls = null

  if (id === 'slices' || id === 'shift') {
    const s = id === 'shift' ? k : 0
    const f: Fn = (x) => f1(x) + s
    const g: Fn = (x) => g1(x) + s
    const dx = 3 / n
    const mids = Array.from({ length: n }, (_, i) => (i + 0.5) * dx)
    const sum = mids.reduce((acc, x) => acc + (f(x) - g(x)) * dx, 0)
    const ax = clamp(at, 0.05, 2.95)
    const w = 0.12
    picture = (
      <>
        <SignedArea f={f} g={g} from={0} to={3} opacity={id === 'shift' ? 0.3 : 0.16} />
        {id === 'slices' &&
          mids.map((x, i) => (
            <Path
              key={i}
              points={rect(x - dx / 2, x + dx / 2, g(x), f(x))}
              closed
              color={vc.yellow}
              width={n > 24 ? 0.6 : 1}
              fill={alpha(vc.yellow, 0.14)}
            />
          ))}
        {id === 'slices' && (
          <>
            <Path
              points={rect(ax - w / 2, ax + w / 2, g(ax), f(ax))}
              closed
              color={vc.yellow}
              width={2}
              fill={alpha(vc.yellow, 0.55)}
            />
            <MathLabel
              at={[ax + w / 2, (f(ax) + g(ax)) / 2]}
              tex="dA = (f - g)\,dx"
              color={vc.yellow}
              anchor="e"
              offset={8}
              size={14}
            />
          </>
        )}
        {id === 'shift' && (
          <>
            <MathLabel
              at={[1.5, (f(1.5) + g(1.5)) / 2]}
              tex={`\\tfrac{9}{2}`}
              color={vc.teal}
              size={16}
            />
          </>
        )}
        <FunctionPlot f={f} domain={[-0.4, 4.2]} color={vc.blue} />
        <FunctionPlot f={g} domain={[-0.4, 4.6]} color={vc.orange} />
        <MathLabel
          at={[4.2, f(4.2)]}
          tex="f(x) = 4x - x^2"
          color={vc.blue}
          anchor="e"
          offset={8}
          size={14}
        />
        <MathLabel
          at={[3.6, g(3.6)]}
          tex="g(x) = x"
          color={vc.orange}
          anchor="se"
          offset={8}
          size={14}
        />
        {id === 'slices' && (
          <Point
            at={[ax, g(ax)]}
            color={vc.yellow}
            r={5}
            coords={false}
            onDrag={(q) => {
              seq.cancel()
              setAt(clamp(q[0], 0.05, 2.95))
            }}
          />
        )}
      </>
    )
    readouts =
      id === 'slices' ? (
        <ReadoutPanel>
          <Readout label="$n$ slices" value={String(n)} />
          <Readout label="sum of slices" value={fmt(sum, 4)} color={vc.yellow} />
          <Readout
            label="$\int_0^3 (f - g)\,dx$"
            value={fmt(
              integrate((x) => f(x) - g(x), 0, 3),
              4,
            )}
            color={vc.teal}
          />
          <Readout label="slice height $f - g$" value={fmt(f(ax) - g(ax), 3)} color={vc.yellow} />
        </ReadoutPanel>
      ) : (
        <ReadoutPanel>
          <Readout label="$k$" value={fmt(s, 2)} />
          <Readout label="$\int_0^3 f\,dx$" value={fmt(integrate(f, 0, 3), 3)} color={vc.blue} />
          <Readout label="$\int_0^3 g\,dx$" value={fmt(integrate(g, 0, 3), 3)} color={vc.orange} />
          <Readout
            label="$\int_0^3 (f - g)\,dx$"
            value={fmt(
              integrate((x) => f(x) - g(x), 0, 3),
              3,
            )}
            color={vc.teal}
            hint="The shift cancels in $f - g$."
          />
        </ReadoutPanel>
      )
    controls =
      id === 'slices' ? (
        <LabeledSlider
          label="$n$"
          value={n}
          onChange={manual(setN)}
          min={1}
          max={60}
          step={1}
          color={vc.yellow}
        />
      ) : (
        <LabeledSlider
          label="$k$"
          value={k}
          onChange={manual(setK)}
          min={-3.5}
          max={1}
          step={0.01}
        />
      )
  } else if (id === 'crossing') {
    const signed = mode === 'signed'
    const d: Fn = (x) => f3(x) - g3(x)
    picture = (
      <>
        <SignedArea
          f={f3}
          g={g3}
          from={-2}
          to={b}
          negativeColor={signed ? vc.red : vc.teal}
          opacity={0.3}
        />
        <FunctionPlot f={f3} color={vc.blue} />
        <FunctionPlot f={g3} color={vc.orange} />
        {[-2, 0, 2].map((x, i) => (
          <Point key={i} at={[x, x]} color={vc.fg} r={3.5} coords={false} />
        ))}
        <MathLabel at={[-1, -0.6]} tex="+" color={vc.teal} size={18} />
        {b > 0.6 && (
          <MathLabel
            at={[1, 0.6]}
            tex={signed ? '-' : '+'}
            color={signed ? vc.red : vc.teal}
            size={18}
          />
        )}
        <MathLabel
          at={[-2.4, f3(-2.4)]}
          tex="f(x) = \frac{x^3}{4}"
          color={vc.blue}
          anchor="e"
          offset={8}
          size={14}
        />
        <MathLabel
          at={[2.6, g3(2.6)]}
          tex="g(x) = x"
          color={vc.orange}
          anchor="e"
          offset={8}
          size={14}
        />
        <Point
          at={[b, 0]}
          color={vc.fg}
          r={5.5}
          label="b"
          coords={false}
          onDrag={(q) => {
            seq.cancel()
            setB(clamp(q[0], -1.9, 2.6))
          }}
        />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$b$" value={fmt(b, 2)} />
        <Readout
          label="$\int_{-2}^{b} (f - g)\,dx$"
          value={fmt(integrate(d, -2, b, 2000), 3)}
          color={signed ? vc.teal : undefined}
          hint="Signed: where $g$ is on top the slices count negative."
        />
        <Readout
          label="area $\int_{-2}^{b} \lvert f - g \rvert\,dx$"
          value={fmt(
            integrate((x) => Math.abs(d(x)), -2, b, 2000),
            3,
          )}
          color={signed ? undefined : vc.teal}
        />
      </ReadoutPanel>
    )
    controls = (
      <>
        <SegmentedControl
          label="Integrand"
          value={mode}
          onChange={(v) => {
            seq.cancel()
            setMode(v)
          }}
          options={[
            { value: 'signed', label: '$f - g$' },
            { value: 'area', label: '$\\lvert f - g \\rvert$' },
          ]}
        />
        <Divider />
        <LabeledSlider
          label="$b$"
          value={b}
          onChange={manual(setB)}
          min={-1.9}
          max={2.6}
          step={0.01}
        />
      </>
    )
  } else if (id === 'split-x' || id === 'slices-y') {
    const inY = id === 'slices-y'
    // Curves drawn as paths in y: x = y² and x = y + 2, a little past the region.
    const ys = Array.from({ length: 121 }, (_, i) => -1.6 + (3.4 * i) / 120)
    const parabola = ys.map((y): Vec2 => [left(y), y])
    const line: Vec2[] = [
      [right(-2.4), -2.4],
      [right(2.9), 2.9],
    ]
    let slices: Vec2[][]
    let sum = 0
    if (inY) {
      const dy = 3 / n
      slices = Array.from({ length: n }, (_, i) => {
        const y = -1 + (i + 0.5) * dy
        sum += (right(y) - left(y)) * dy
        return rect(-1 + i * dy, -1 + (i + 1) * dy, left(y), right(y)).map(swap)
      })
    } else {
      const dx = 4 / n
      slices = Array.from({ length: n }, (_, i) => {
        const x = (i + 0.5) * dx
        sum += (top(x) - bottom(x)) * dx
        return rect(i * dx, (i + 1) * dx, bottom(x), top(x))
      })
    }
    const hy = clamp(at, -0.95, 1.95)
    const hw = 0.1
    picture = (
      <>
        <SignedArea f={right} g={left} from={-1} to={2} map={swap} opacity={0.16} />
        {slices.map((pts, i) => (
          <Path
            key={i}
            points={pts}
            closed
            color={vc.yellow}
            width={n > 20 ? 0.6 : 1}
            fill={alpha(vc.yellow, 0.14)}
          />
        ))}
        <Path points={parabola} color={vc.blue} width={2.5} />
        <Path points={line} color={vc.orange} width={2.5} />
        <MathLabel
          at={[left(-1.6), -1.6]}
          tex="x = y^2"
          color={vc.blue}
          anchor="w"
          offset={6}
          size={14}
        />
        <MathLabel
          at={[right(2.6), 2.6]}
          tex="x = y + 2"
          color={vc.orange}
          anchor="e"
          offset={8}
          size={14}
        />
        <Point at={[1, -1]} color={vc.fg} r={3.5} coords={false} />
        <Point at={[4, 2]} color={vc.fg} r={3.5} coords={false} />
        {!inY && (
          <>
            <Segment from={[1, -2.2]} to={[1, 2.6]} color={vc.purple} width={1.5} dash="5 5" />
            <MathLabel at={[0.5, -1.55]} tex="-\sqrt{x}" color={vc.blue} size={13} />
            <MathLabel
              at={[3.3, 1.3]}
              tex="x - 2"
              color={vc.orange}
              anchor="e"
              offset={4}
              size={13}
            />
            <MathLabel
              at={[1, 2.6]}
              tex="x = 1"
              color={vc.purple}
              anchor="e"
              offset={6}
              size={13}
            />
          </>
        )}
        {inY && (
          <>
            <Path
              points={rect(hy - hw / 2, hy + hw / 2, left(hy), right(hy)).map(swap)}
              closed
              color={vc.yellow}
              width={2}
              fill={alpha(vc.yellow, 0.55)}
            />
            <MathLabel
              at={[right(hy), hy]}
              tex="dA = \bigl((y + 2) - y^2\bigr)\,dy"
              color={vc.yellow}
              anchor="e"
              offset={10}
              size={14}
            />
            <Point
              at={[left(hy), hy]}
              color={vc.yellow}
              r={5}
              coords={false}
              onDrag={(q) => {
                seq.cancel()
                setAt(clamp(q[1], -0.95, 1.95))
              }}
            />
          </>
        )}
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$n$ slices" value={String(n)} />
        <Readout label="sum of slices" value={fmt(sum, 4)} color={vc.yellow} />
        {inY ? (
          <Readout
            label="$\int_{-1}^{2} \bigl((y + 2) - y^2\bigr)\,dy$"
            value={fmt(4.5, 4)}
            color={vc.teal}
          />
        ) : (
          <Readout
            label="$\int_0^1 2\sqrt{x}\,dx + \int_1^4 \bigl(\sqrt{x} - x + 2\bigr)\,dx$"
            value={fmt(
              integrate((x) => 2 * Math.sqrt(x), 0, 1) +
                integrate((x) => Math.sqrt(x) - x + 2, 1, 4),
              4,
            )}
            color={vc.teal}
          />
        )}
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider
        label="$n$"
        value={n}
        onChange={manual(setN)}
        min={1}
        max={60}
        step={1}
        color={vc.yellow}
      />
    )
  } else if (id === 'lorenz') {
    const L: Fn = (q) => Math.pow(Math.max(0, q), p)
    const area = integrate((q) => q - L(q), 0, 1)
    picture = (
      <>
        <Path
          points={[
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1],
          ]}
          closed
          color={vc.muted}
          width={1}
        />
        <SignedArea f={(q) => q} g={L} from={0} to={1} opacity={0.3} />
        <Segment from={[0, 0]} to={[1, 1]} color={vc.orange} width={2} dash="6 5" />
        <FunctionPlot f={L} domain={[0, 1]} color={vc.blue} />
        <Segment from={[0.5, 0]} to={[0.5, L(0.5)]} color={vc.muted} width={1} dash="2 4" />
        <Point at={[0.5, L(0.5)]} color={vc.blue} r={4.5} coords={false} />
        <MathLabel
          at={[0.55, 0.55]}
          tex="L(p) = p"
          color={vc.orange}
          anchor="nw"
          offset={6}
          size={14}
        />
        <MathLabel
          at={[0.8, L(0.8)]}
          tex="L(p) = p^k"
          color={vc.blue}
          anchor="se"
          offset={6}
          size={14}
        />
        <MathLabel at={[1, 0]} tex="p" anchor="se" offset={8} size={15} />
        <MathLabel at={[0, 1]} tex="\text{share}" anchor="nw" offset={6} size={13} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$k$" value={fmt(p, 2)} />
        <Readout label="area between" value={fmt(area, 4)} color={vc.teal} />
        <Readout
          label="Gini $G = 2 \times$ area"
          value={fmt(2 * area, 4)}
          color={vc.teal}
          hint="For $L(p) = p^k$: $G = \frac{k - 1}{k + 1}$."
        />
        <Readout
          label="share of the poorest half, $L(0.5)$"
          value={`${fmt(100 * L(0.5), 1)}%`}
          color={vc.blue}
        />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider label="$k$" value={p} onChange={manual(setP)} min={1} max={8} step={0.01} />
    )
  }

  return (
    <>
      <Stage
        zoomable
        domain={{ x: [vx0, vx1], y: [vy0, vy1] }}
        ariaLabel="The area between two curves as a sum of thin slices, in x or in y, with curves that cross and a Lorenz curve"
        overlay={<Overlay corner="top-right">{readouts}</Overlay>}
      >
        <Grid />
        <Axes />
        {picture}
      </Stage>
      {controls && <VizControls>{controls}</VizControls>}
    </>
  )
}
