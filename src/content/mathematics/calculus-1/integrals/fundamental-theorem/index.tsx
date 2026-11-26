import { useState } from 'react'
import { clamp, fmt, integrate, riemannPieces, type Vec2 } from '@/lib/math'
import { vc } from '@/styles/viz-colors'
import { Divider } from '@/ui/atoms'
import { LabeledSlider, Readout, ReadoutPanel } from '@/ui/molecules'
import {
  Axes,
  FunctionPlot,
  Grid,
  MathLabel,
  Overlay,
  Point,
  Segment,
  SignedArea,
  Stage,
  Strips,
  useAnimatedValue,
  useSequence,
  useStepEffect,
  useVizStep,
  VizControls,
} from '@/viz-kit'

type View = readonly [number, number, number, number]

const VIEWS: Record<string, View> = {
  proof: [-0.7, 3.4, -0.9, 5.3],
  evaluate: [-0.9, 3.9, -1.9, 4.2],
  sums: [-0.5, 3.4, -0.6, 4.6],
  indefinite: [-3.6, 6.8, -3.3, 3.3],
  trap: [-2.6, 2.6, -2.8, 8.4],
  moving: [-0.4, 5.4, -0.6, 2.6],
}

/** Part 2 from part 1: f(x) = x², A(x) = (x³ - a³)/3, F(x) = x³/3 + 1. */
const sq = (x: number) => x * x
const F1 = (x: number) => (x * x * x) / 3 + 1

/** Signed evaluation: f(x) = x² - 2x and F(x) = x³/3 - x². */
const f2 = (x: number) => x * x - 2 * x
const F2 = (x: number) => (x * x * x) / 3 - x * x

/** Moving bounds: f(t) = 1/t from x to x². */
const inv = (t: number) => 1 / t

const cube = (b: number) => (b * b * b) / 3

/**
 * The rise of a graph from (from, y0) to (x, y1), drawn as a vertical bar at `at` (x by default)
 * with dashed leaders from both points, so two rises ending at the same x can sit side by side.
 */
function Rise({
  from,
  x,
  at = x,
  y0,
  y1,
  color,
}: {
  from: number
  x: number
  at?: number
  y0: number
  y1: number
  color: string
}) {
  return (
    <>
      <Segment from={[from, y0]} to={[at, y0]} color={vc.muted} width={1} dash="3 4" />
      {at !== x && <Segment from={[x, y1]} to={[at, y1]} color={vc.muted} width={1} dash="3 4" />}
      <Segment from={[at, y0]} to={[at, y1]} color={color} width={3} />
    </>
  )
}

export default function FundamentalTheorem() {
  const { id } = useVizStep()
  const seq = useSequence()
  const [a, setA] = useState(0.5)
  const [b, setB] = useState(2)
  const [n, setN] = useState(4)
  const [eps, setEps] = useState(0.5)
  const [x, setX] = useState(1.5)

  const tweenTo = (set: (v: number) => void, from: number, to: number, duration = 2) =>
    void seq.run(({ tween }) => tween(from, to, { duration, onUpdate: set }))

  useStepEffect({
    proof: () => {
      setA(0.5)
      tweenTo(setB, 1, 2)
    },
    evaluate: () => {
      setA(0)
      tweenTo(setB, 1, 3, 3)
    },
    sums: () => {
      setB(2)
      void seq.run(({ tween }) =>
        tween(2, 60, { duration: 3, ease: 'linear', onUpdate: (v) => setN(Math.round(v)) }),
      )
    },
    indefinite: () => tweenTo(setA, 0, Math.PI / 2, 2),
    trap: () => tweenTo(setEps, 0.6, 0.12, 3),
    moving: () => tweenTo(setX, 1.1, 2.1, 3),
  })

  const manual = (set: (v: number) => void) => (v: number) => {
    seq.cancel()
    set(v)
  }

  const [vx0, vx1, vy0, vy1] = useAnimatedValue(VIEWS[id ?? 'proof'] ?? VIEWS.proof!, {
    duration: 1,
  })

  let picture = null
  let readouts = null
  let controls = null

  if (id === 'proof') {
    const A = (u: number) => cube(u) - cube(a)
    const area = A(b)
    picture = (
      <>
        <SignedArea f={sq} from={a} to={b} />
        <FunctionPlot f={sq} domain={[-0.6, 2.25]} color={vc.blue} />
        <FunctionPlot f={A} domain={[-0.6, 2.3]} color={vc.green} />
        <FunctionPlot f={F1} domain={[-0.6, 2.3]} color={vc.green} dash="6 5" width={2} />
        <Rise from={a} x={b} y0={0} y1={area} color={vc.teal} />
        <Rise from={a} x={b} at={b + 0.22} y0={F1(a)} y1={F1(b)} color={vc.teal} />
        <Point at={[a, A(a)]} color={vc.green} r={4} coords={false} />
        <Point at={[a, F1(a)]} color={vc.green} r={4} hollow coords={false} />
        <Point at={[b, A(b)]} color={vc.green} r={4.5} coords={false} />
        <Point at={[b, F1(b)]} color={vc.green} r={4.5} hollow coords={false} />
        <MathLabel
          at={[2.25, sq(2.25)]}
          tex="f(x) = x^2"
          color={vc.blue}
          anchor="w"
          offset={8}
          size={15}
        />
        <MathLabel at={[2.3, A(2.3)]} tex="A" color={vc.green} anchor="e" offset={8} size={16} />
        <MathLabel
          at={[-0.6, F1(-0.6)]}
          tex="F = \frac{x^3}{3} + 1"
          color={vc.green}
          anchor="n"
          offset={10}
          size={15}
        />
        <MathLabel
          at={[b, area * 0.15]}
          tex="A(b) - A(a)"
          color={vc.teal}
          anchor="w"
          offset={8}
          size={14}
        />
        <MathLabel
          at={[b + 0.22, (F1(a) + F1(b)) / 2]}
          tex="F(b) - F(a)"
          color={vc.teal}
          anchor="e"
          offset={8}
          size={14}
        />
        <Point
          at={[a, 0]}
          color={vc.fg}
          r={5.5}
          label="a"
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setA(clamp(p[0], 0, b - 0.2))
          }}
        />
        <Point
          at={[b, 0]}
          color={vc.fg}
          r={5.5}
          label="b"
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setB(clamp(p[0], a + 0.2, 2.2))
          }}
        />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout
          label="area $\int_a^b x^2\,dx$"
          value={fmt(integrate(sq, a, b), 4)}
          color={vc.teal}
          hint="Measured by numerical integration."
        />
        <Readout label="$A(b) - A(a)$" value={fmt(area, 4)} color={vc.green} />
        <Readout label="$F(b) - F(a)$" value={fmt(F1(b) - F1(a), 4)} color={vc.green} />
        <Readout
          label="$F(x) - A(x)$"
          value={fmt(1 + cube(a), 4)}
          hint="The same at every $x$: a constant, $1 + \frac{a^3}{3}$."
        />
      </ReadoutPanel>
    )
  } else if (id === 'evaluate') {
    const above = integrate((u) => Math.max(0, f2(u)), a, b)
    const below = integrate((u) => Math.min(0, f2(u)), a, b)
    picture = (
      <>
        <SignedArea f={f2} from={a} to={b} />
        <FunctionPlot f={f2} domain={[-0.8, 3.45]} color={vc.blue} />
        <FunctionPlot f={F2} domain={[-0.8, 3.8]} color={vc.green} />
        <Rise from={a} x={b} y0={F2(a)} y1={F2(b)} color={vc.teal} />
        <Point at={[a, F2(a)]} color={vc.green} r={4} coords={false} />
        <Point at={[b, F2(b)]} color={vc.green} r={4.5} coords={false} />
        {b > 2.15 && below < -0.05 && (
          <MathLabel at={[1, -0.45]} tex="-" color={vc.red} size={18} />
        )}
        <MathLabel
          at={[3.45, f2(3.45)]}
          tex="x^2 - 2x"
          color={vc.blue}
          anchor="e"
          offset={8}
          size={15}
        />
        <MathLabel
          at={[3.8, F2(3.8)]}
          tex="F = \frac{x^3}{3} - x^2"
          color={vc.green}
          anchor="nw"
          offset={6}
          size={15}
        />
        <MathLabel
          at={[-0.75, 3.7]}
          tex={`\\left[\\frac{x^3}{3} - x^2\\right]_{${fmt(a, 2)}}^{${fmt(b, 2)}} = ${fmt(F2(b) - F2(a), 3)}`}
          anchor="e"
          size={16}
        />
        <Point
          at={[a, 0]}
          color={vc.fg}
          r={5.5}
          label="a"
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setA(clamp(p[0], -0.6, b - 0.1))
          }}
        />
        <Point
          at={[b, 0]}
          color={vc.fg}
          r={5.5}
          label="b"
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setB(clamp(p[0], a + 0.1, 3.4))
          }}
        />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="area above the axis" value={fmt(above, 3)} color={vc.teal} />
        <Readout label="area below the axis" value={fmt(-below, 3)} color={vc.red} />
        <Readout label="above $-$ below" value={fmt(above + below, 4)} />
        <Readout label="$F(b) - F(a)$" value={fmt(F2(b) - F2(a), 4)} color={vc.green} />
      </ReadoutPanel>
    )
  } else if (id === 'sums') {
    const pieces = riemannPieces(sq, 0, b, n, 'right')
    const edges = [0, ...pieces.map((p) => p.x1)]
    const sum = pieces.reduce((s, p) => s + p.y1 * (p.x1 - p.x0), 0)
    picture = (
      <>
        <Strips edges={edges} heights={pieces.map((p) => p.y1)} />
        <SignedArea f={sq} from={0} to={b} opacity={0.25} />
        <FunctionPlot f={sq} domain={[-0.4, 2.1]} color={vc.blue} />
        <MathLabel
          at={[2.1, sq(2.1)]}
          tex="y = x^2"
          color={vc.blue}
          anchor="w"
          offset={8}
          size={15}
        />
        <MathLabel
          at={[-0.45, 4.6]}
          tex={`\\int_0^{b} x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^{b} = \\frac{b^3}{3}`}
          anchor="e"
          size={16}
        />
        <Point
          at={[b, 0]}
          color={vc.fg}
          r={5.5}
          label="b"
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setB(clamp(p[0], 0.5, 2.05))
          }}
        />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$n$" value={String(n)} />
        <Readout label="right sum" value={fmt(sum, 4)} color={vc.yellow} />
        <Readout label="$\frac{b^3}{3}$" value={fmt(cube(b), 4)} color={vc.teal} />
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
  } else if (id === 'indefinite') {
    const C = -Math.sin(a)
    picture = (
      <>
        {[-2, -1, 0, 1, 2].map((k, i) => (
          <FunctionPlot
            key={i}
            f={(u) => Math.sin(u) + k}
            color={vc.green}
            width={1.5}
            opacity={0.35}
          />
        ))}
        <FunctionPlot f={Math.cos} color={vc.blue} width={1.75} opacity={0.7} />
        <SignedArea f={Math.cos} from={Math.min(a, 5.2)} to={Math.max(a, 5.2)} opacity={0.18} />
        <FunctionPlot f={(u) => Math.sin(u) + C} color={vc.green} width={2.75} />
        <Point
          at={[a, 0]}
          color={vc.fg}
          r={5.5}
          label="a"
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setA(clamp(p[0], -3, 5))
          }}
        />
        <Point at={[5.2, Math.sin(5.2) + C]} color={vc.green} r={4.5} coords={false} />
        <MathLabel
          at={[6.3, Math.sin(6.3) + 2]}
          tex="\sin x + 2"
          color={vc.green}
          anchor="w"
          offset={6}
          size={14}
        />
        <MathLabel
          at={[-3.4, 2.75]}
          tex="\int \cos x\,dx = \sin x + C"
          color={vc.green}
          anchor="e"
          size={16}
        />
        <MathLabel at={[4.4, -1.3]} tex="\cos x" color={vc.blue} anchor="n" size={14} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$a$" value={fmt(a, 3)} />
        <Readout
          label="$C = -\sin a$"
          value={fmt(C, 3)}
          color={vc.green}
          hint="The constant of the area function from $a$: always between $-1$ and $1$."
        />
        <Readout
          label="$\int_a^{5.2} \cos t\,dt$"
          value={fmt(integrate(Math.cos, a, 5.2), 3)}
          color={vc.teal}
        />
      </ReadoutPanel>
    )
  } else if (id === 'trap') {
    const area = 2 * (1 / eps - 1)
    const g = (u: number) => 1 / (u * u)
    picture = (
      <>
        <SignedArea f={g} from={-1} to={-eps} />
        <SignedArea f={g} from={eps} to={1} />
        <FunctionPlot f={g} breaks={[0]} color={vc.blue} />
        <FunctionPlot f={(u) => -1 / u} breaks={[0]} color={vc.green} width={2} dash="6 5" />
        <Segment from={[-1, 1]} to={[1, 1]} color={vc.muted} width={1} dash="3 4" />
        <Segment from={[1, -1]} to={[1, 1]} color={vc.red} width={3} />
        <Point at={[-1, 1]} color={vc.green} r={4} hollow coords={false} />
        <Point at={[1, -1]} color={vc.green} r={4} hollow coords={false} />
        <MathLabel at={[1, -0.5]} tex="-2" color={vc.red} anchor="e" offset={8} size={15} />
        <MathLabel
          at={[0.5, 4]}
          tex="\dfrac{1}{x^2}"
          color={vc.blue}
          anchor="e"
          offset={8}
          size={15}
        />
        <MathLabel
          at={[0.4, -2.5]}
          tex="-\dfrac{1}{x}"
          color={vc.green}
          anchor="e"
          offset={8}
          size={15}
        />
        {eps >= 0.2 && (
          <MathLabel at={[eps, 0]} tex="\varepsilon" anchor="se" offset={6} size={14} />
        )}
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$\varepsilon$" value={fmt(eps, 3)} />
        <Readout
          label="area outside $(-\varepsilon, \varepsilon)$"
          value={fmt(area, 2)}
          color={vc.teal}
          hint="$2\left(\frac{1}{\varepsilon} - 1\right)$: it grows without bound as $\varepsilon \to 0$."
        />
        <Readout label="$\left[-\frac{1}{x}\right]_{-1}^{1}$" value="-2" color={vc.red} />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider
        label="$\varepsilon$"
        value={eps}
        onChange={manual(setEps)}
        min={0.05}
        max={0.9}
        step={0.01}
      />
    )
  } else if (id === 'moving') {
    const up = x * x
    const dx = 0.12
    const gain: Vec2[] = [
      [up, 0],
      [up, inv(up)],
      [(x + dx) ** 2, inv(up)],
      [(x + dx) ** 2, 0],
    ]
    const loss: Vec2[] = [
      [x, 0],
      [x, inv(x)],
      [x + dx, inv(x)],
      [x + dx, 0],
    ]
    const measured = (Math.log(x + 1e-4) - Math.log(x - 1e-4)) / 2e-4
    picture = (
      <>
        <SignedArea f={inv} from={x} to={up} />
        <Strips edges={[loss[0]![0], loss[2]![0]]} heights={[inv(x)]} color={vc.red} fill={0.3} />
        <Strips
          edges={[gain[0]![0], gain[2]![0]]}
          heights={[inv(up)]}
          color={vc.yellow}
          fill={0.35}
        />
        <FunctionPlot f={inv} domain={[0.4, 5.4]} color={vc.blue} />
        <MathLabel
          at={[0.55, inv(0.55)]}
          tex="f(t) = \frac{1}{t}"
          color={vc.blue}
          anchor="w"
          offset={10}
          size={15}
        />
        <MathLabel at={[x, 0]} tex="x" anchor="s" offset={12} size={15} />
        <MathLabel at={[up, 0]} tex="x^2" anchor="s" offset={12} size={15} color={vc.purple} />
        <Point
          at={[x, 0]}
          color={vc.fg}
          r={5.5}
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setX(clamp(p[0], 1, 2.2))
          }}
        />
        <Point at={[up, 0]} color={vc.purple} r={4.5} coords={false} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$x$" value={fmt(x, 3)} />
        <Readout
          label="$\int_x^{x^2} \frac{1}{t}\,dt$"
          value={fmt(integrate(inv, x, up), 4)}
          color={vc.teal}
        />
        <Readout
          label="gained at the top, $f(x^2) \cdot 2x$"
          value={fmt(inv(up) * 2 * x, 4)}
          color={vc.yellow}
        />
        <Readout label="lost at the bottom, $f(x) \cdot 1$" value={fmt(inv(x), 4)} color={vc.red} />
        <Readout
          label="measured rate"
          value={fmt(measured, 4)}
          hint="A difference quotient of the integral, which here is $\ln x$."
        />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider label="$x$" value={x} onChange={manual(setX)} min={1} max={2.2} step={0.01} />
    )
  }

  if (id === 'proof' || id === 'evaluate') {
    controls = (
      <>
        <LabeledSlider
          label="$a$"
          value={a}
          onChange={manual((v) => setA(Math.min(v, b - 0.1)))}
          min={id === 'proof' ? 0 : -0.6}
          max={2}
          step={0.01}
        />
        <Divider />
        <LabeledSlider
          label="$b$"
          value={b}
          onChange={manual((v) => setB(Math.max(v, a + 0.1)))}
          min={0.3}
          max={id === 'proof' ? 2.2 : 3.4}
          step={0.01}
        />
      </>
    )
  } else if (id === 'indefinite') {
    controls = (
      <LabeledSlider label="$a$" value={a} onChange={manual(setA)} min={-3} max={5} step={0.01} />
    )
  }

  return (
    <>
      <Stage
        zoomable
        domain={{ x: [vx0, vx1], y: [vy0, vy1] }}
        ariaLabel="The fundamental theorem of calculus: an antiderivative rises between a and b by exactly the area under f, which evaluates definite integrals"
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
