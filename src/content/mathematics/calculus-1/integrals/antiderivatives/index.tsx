import { useState } from 'react'
import { clamp, derivative, fmt, tangentPiece, type Vec2 } from '@/lib/math'
import { vc } from '@/styles/viz-colors'
import { Divider } from '@/ui/atoms'
import { LabeledSlider, Readout, ReadoutPanel, SegmentedControl } from '@/ui/molecules'
import {
  Axes,
  FunctionPlot,
  Grid,
  MathLabel,
  Overlay,
  Point,
  Segment,
  Stage,
  useAnimatedValue,
  useSequence,
  useStepEffect,
  useVizParam,
  useVizStep,
  VizControls,
} from '@/viz-kit'

type View = readonly [number, number, number, number]

/** The family of the first steps: f(x) = x^2 - 1, F(x) = x^3/3 - x + C. */
const f = (x: number) => x * x - 1
const F = (x: number) => (x * x * x) / 3 - x
const SHIFTS = [-2, -1, 0, 1, 2]

/** The rules of the table, each with f, one antiderivative F (C = 0), labels and a domain. */
type RuleId = 'power' | 'exp' | 'sin' | 'cos' | 'sec2' | 'atan'
const RULES = [
  { value: 'power', label: '$x^n$' },
  { value: 'exp', label: '$e^x$' },
  { value: 'sin', label: '$\\sin x$' },
  { value: 'cos', label: '$\\cos x$' },
  { value: 'sec2', label: '$\\sec^2 x$' },
  { value: 'atan', label: '$\\frac{1}{1 + x^2}$' },
] as const

interface Rule {
  f: (x: number) => number
  F: (x: number) => number
  fTex: string
  FTex: string
  /** x range where both are defined; breaks where the graph is cut. */
  domain: readonly [number, number]
  breaks?: number[]
}

const HALF_PI = Math.PI / 2
const powerRule = (n: number): Rule =>
  n === -1
    ? {
        f: (x) => 1 / x,
        F: (x) => Math.log(Math.abs(x)),
        fTex: 'x^{-1} = \\frac{1}{x}',
        FTex: '\\ln\\lvert x \\rvert',
        domain: [-4, 4],
        breaks: [0],
      }
    : {
        f: (x) => (n === 0 ? 1 : x ** n),
        F: (x) => x ** (n + 1) / (n + 1),
        fTex: n === 0 ? 'x^0 = 1' : n === 1 ? 'x' : `x^{${n}}`,
        FTex: n === 0 ? 'x' : `\\frac{x^{${n + 1}}}{${n + 1}}`,
        domain: [-4, 4],
        breaks: n < 0 ? [0] : undefined,
      }

const RULE: Record<Exclude<RuleId, 'power'>, Rule> = {
  exp: { f: Math.exp, F: Math.exp, fTex: 'e^x', FTex: 'e^x', domain: [-4, 4] },
  sin: { f: Math.sin, F: (x) => -Math.cos(x), fTex: '\\sin x', FTex: '-\\cos x', domain: [-4, 4] },
  cos: { f: Math.cos, F: Math.sin, fTex: '\\cos x', FTex: '\\sin x', domain: [-4, 4] },
  sec2: {
    f: (x) => 1 / Math.cos(x) ** 2,
    F: Math.tan,
    fTex: '\\sec^2 x',
    FTex: '\\tan x',
    domain: [-HALF_PI + 0.02, HALF_PI - 0.02],
  },
  atan: {
    f: (x) => 1 / (1 + x * x),
    F: Math.atan,
    fTex: '\\frac{1}{1 + x^2}',
    FTex: '\\arctan x',
    domain: [-4, 4],
  },
}

/** Motion: a = -9.8 m/s², drawn at 2 plot units per second and 5 m (or m/s, m/s²) per unit. */
const G = 9.8
const SX = 2
const SY = 5
const T_END = 4

const VIEWS: Record<string, View> = {
  family: [-3, 3.6, -3.2, 3.2],
  initial: [-3, 3.6, -3.2, 3.2],
  ln: [-4, 4, -3, 3],
  table: [-4, 4, -3, 3],
  motion: [-0.8, 9.2, -5.3, 6.4],
}

export default function Antiderivatives() {
  const { id } = useVizStep()
  const seq = useSequence()
  const [x, setX] = useState(1.5)
  const [p0, setP0] = useState<Vec2>([1.5, 1])
  const [c1, setC1] = useState(0)
  const [c2, setC2] = useState(0)
  const [rule, setRule] = useVizParam<string>('rule', 'power')
  const [n, setN] = useVizParam<number>('n', 2)
  const [v0, setV0] = useState(19.6)
  const [s0, setS0] = useState(0)
  const [t, setT] = useState(1)

  const sweepX = (from: number, to: number) =>
    void seq.run(({ tween }) => tween(from, to, { duration: 2.5, onUpdate: setX }))

  useStepEffect({
    family: () => sweepX(-1.8, 1.5),
    initial: () => {
      seq.cancel()
      setP0([1.5, 1])
    },
    ln: () => {
      setX(1.5)
      void seq.run(async ({ tween }) => {
        setC1(0)
        await tween(0, 1, { duration: 1.2, onUpdate: setC2 })
        await tween(0, -1, { duration: 1.2, onUpdate: setC1 })
      })
    },
    table: () => {
      seq.cancel()
      setX(1)
      setRule('power')
      setN(2)
    },
    motion: () => {
      setV0(19.6)
      void seq.run(async ({ tween }) => {
        setS0(0)
        await tween(0, 2, { duration: 1.5, onUpdate: setT })
        await tween(0, 10, { duration: 1.5, onUpdate: setS0 })
      })
    },
  })

  const manual =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      seq.cancel()
      set(v)
    }

  const [vx0, vx1, vy0, vy1] = useAnimatedValue(VIEWS[id ?? 'family'] ?? VIEWS.family!, {
    duration: 1,
  })

  let picture = null
  let readouts = null
  let controls = null
  let axes = <Axes />

  if (id === 'family' || id === 'initial') {
    const C = id === 'initial' ? p0[1] - F(p0[0]) : 0
    const slope = f(id === 'initial' ? p0[0] : x)
    const at = id === 'initial' ? p0[0] : x
    picture = (
      <>
        {SHIFTS.map((k, i) => (
          <g key={i}>
            <FunctionPlot
              f={(u) => F(u) + k}
              color={vc.green}
              width={id === 'family' && k === 0 ? 2.5 : 1.5}
              opacity={id === 'family' ? (k === 0 ? 1 : 0.55) : 0.3}
            />
            {id === 'family' && (
              <>
                <Segment {...tangentPiece([x, F(x) + k], slope, 0.55)} color={vc.blue} width={2} />
                <Point at={[x, F(x) + k]} color={vc.green} r={3.5} coords={false} />
              </>
            )}
          </g>
        ))}
        {id === 'family' && (
          <>
            <MathLabel at={[0, 2]} tex="C = 2" color={vc.green} anchor="ne" offset={8} size={14} />
            <MathLabel
              at={[0, -2]}
              tex="C = -2"
              color={vc.green}
              anchor="ne"
              offset={8}
              size={14}
            />
            <MathLabel
              at={[-2.9, 2.8]}
              tex="F(x) = \frac{x^3}{3} - x + C"
              color={vc.green}
              anchor="e"
              size={17}
            />
          </>
        )}
        {id === 'initial' && (
          <>
            <FunctionPlot f={(u) => F(u) + C} color={vc.green} width={2.75} />
            <Segment {...tangentPiece(p0, slope, 0.6)} color={vc.blue} width={2} />
            <Point
              at={p0}
              color={vc.fg}
              r={6}
              label="initial value"
              onDrag={(p) => {
                seq.cancel()
                setP0([clamp(p[0], -2.6, 3), clamp(p[1], -3, 3)])
              }}
            />
            <MathLabel
              at={[-2.9, 2.8]}
              tex={`F(x) = \\frac{x^3}{3} - x ${C < 0 ? '-' : '+'} ${fmt(Math.abs(C), 2)}`}
              color={vc.green}
              anchor="e"
              size={17}
            />
          </>
        )}
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$x$" value={fmt(at, 2)} />
        <Readout
          label="$f(x) = x^2 - 1$"
          value={fmt(slope, 3)}
          color={vc.blue}
          hint="The slope of every curve of the family at this $x$."
        />
        {id === 'initial' && (
          <Readout
            label="$C = y_0 - \left(\frac{x_0^3}{3} - x_0\right)$"
            value={fmt(C, 3)}
            color={vc.green}
          />
        )}
      </ReadoutPanel>
    )
    controls =
      id === 'family' ? (
        <LabeledSlider
          label="$x$"
          value={x}
          onChange={manual(setX)}
          min={-2.5}
          max={2.8}
          step={0.01}
        />
      ) : null
  } else if (id === 'ln') {
    const L = (u: number) => Math.log(Math.abs(u)) + (u < 0 ? c1 : c2)
    const xs = [-x, x]
    picture = (
      <>
        <FunctionPlot f={(u) => 1 / u} breaks={[0]} color={vc.blue} width={1.5} opacity={0.6} />
        <FunctionPlot f={L} breaks={[0]} color={vc.green} width={2.75} />
        {xs.map((u, i) => (
          <g key={i}>
            <Segment {...tangentPiece([u, L(u)], 1 / u, 0.6)} color={vc.blue} width={2} />
            <Point at={[u, L(u)]} color={vc.green} r={4.5} coords={false} />
          </g>
        ))}
        <MathLabel
          at={[-3.6, L(-3.6)]}
          tex="\ln\lvert x \rvert + C_1"
          color={vc.green}
          anchor="n"
          offset={12}
          size={15}
        />
        <MathLabel
          at={[3.4, L(3.4)]}
          tex="\ln\lvert x \rvert + C_2"
          color={vc.green}
          anchor="n"
          offset={12}
          size={15}
        />
        <MathLabel
          at={[0.35, 2.85]}
          tex="\frac{1}{x}"
          color={vc.blue}
          anchor="w"
          offset={8}
          size={15}
        />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$C_1$ (left of $0$)" value={fmt(c1, 2)} color={vc.green} />
        <Readout label="$C_2$ (right of $0$)" value={fmt(c2, 2)} color={vc.green} />
        <Readout label="slope at $x$" value={fmt(1 / x, 3)} color={vc.blue} />
        <Readout label="slope at $-x$" value={fmt(-1 / x, 3)} color={vc.blue} />
      </ReadoutPanel>
    )
    controls = (
      <>
        <LabeledSlider
          label="$C_1$"
          value={c1}
          onChange={manual(setC1)}
          min={-2}
          max={2}
          step={0.01}
          color={vc.green}
        />
        <LabeledSlider
          label="$C_2$"
          value={c2}
          onChange={manual(setC2)}
          min={-2}
          max={2}
          step={0.01}
          color={vc.green}
        />
        <Divider />
        <LabeledSlider
          label="$x$"
          value={x}
          onChange={manual(setX)}
          min={0.2}
          max={3.5}
          step={0.01}
        />
      </>
    )
  } else if (id === 'table') {
    const r: Rule = rule === 'power' ? powerRule(n) : RULE[rule as Exclude<RuleId, 'power'>]
    const u = clamp(x, r.domain[0], r.domain[1])
    const defined =
      Number.isFinite(r.F(u)) && Number.isFinite(r.f(u)) && !(r.breaks && Math.abs(u) < 0.12)
    picture = (
      <>
        <FunctionPlot f={r.f} domain={r.domain} breaks={r.breaks} color={vc.blue} width={2} />
        <FunctionPlot f={r.F} domain={r.domain} breaks={r.breaks} color={vc.green} width={2.75} />
        {defined && (
          <>
            <Segment from={[u, r.f(u)]} to={[u, r.F(u)]} color={vc.muted} width={1} dash="2 4" />
            <Segment {...tangentPiece([u, r.F(u)], r.f(u), 0.7)} color={vc.blue} width={2} />
            <Point at={[u, r.f(u)]} color={vc.blue} r={4.5} coords={false} />
            <Point at={[u, r.F(u)]} color={vc.green} r={5} coords={false} />
          </>
        )}
        <MathLabel
          at={[-3.8, 2.75]}
          tex={`f(x) = ${r.fTex}`}
          color={vc.blue}
          anchor="e"
          size={16}
        />
        <MathLabel
          at={[-3.8, 2.1]}
          tex={`F(x) = ${r.FTex}`}
          color={vc.green}
          anchor="e"
          size={16}
        />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$x$" value={fmt(u, 2)} />
        <Readout label="$f(x)$" value={defined ? fmt(r.f(u), 4) : 'undefined'} color={vc.blue} />
        <Readout
          label="slope of $F$"
          value={defined ? fmt(derivative(r.F, u, 1e-5), 4) : 'undefined'}
          color={vc.green}
          hint="Measured from $F$ with a difference quotient. It matches $f(x)$."
        />
      </ReadoutPanel>
    )
    controls = (
      <>
        <SegmentedControl label="Rule" value={rule} onChange={manual(setRule)} options={RULES} />
        {rule === 'power' && (
          <LabeledSlider
            label="$n$"
            value={n}
            onChange={(v) => setN(Math.round(v))}
            min={-3}
            max={3}
            step={1}
            format={(v) => String(Math.round(v))}
          />
        )}
        <Divider />
        <LabeledSlider
          label="$x$"
          value={x}
          onChange={manual(setX)}
          min={-3.5}
          max={3.5}
          step={0.01}
        />
      </>
    )
  } else if (id === 'motion') {
    const v = (u: number) => v0 - G * u
    const s = (u: number) => s0 + v0 * u - (G / 2) * u * u
    const at = (u: number, value: number): Vec2 => [u * SX, value / SY]
    axes = <Axes formatX={(u) => (u < 0 ? null : fmt(u / SX, 1))} formatY={(y) => fmt(y * SY, 0)} />
    picture = (
      <>
        <Segment from={at(0, -G)} to={at(T_END, -G)} color={vc.orange} width={2.5} />
        <FunctionPlot
          f={(u) => v(u / SX) / SY}
          domain={[0, T_END * SX]}
          color={vc.teal}
          width={2.5}
        />
        <FunctionPlot
          f={(u) => s(u / SX) / SY}
          domain={[0, T_END * SX]}
          color={vc.blue}
          width={2.75}
        />
        <MathLabel
          at={at(T_END, -G)}
          tex="a(t) = -9.8"
          color={vc.orange}
          anchor="e"
          offset={8}
          size={15}
        />
        <MathLabel
          at={at(T_END, v(T_END))}
          tex="v(t) = v_0 - 9.8t"
          color={vc.teal}
          anchor="e"
          offset={8}
          size={15}
        />
        <MathLabel
          at={at(3.3, s(3.3))}
          tex="s(t) = s_0 + v_0 t - 4.9t^2"
          color={vc.blue}
          anchor="e"
          offset={10}
          size={15}
        />
        <MathLabel at={[T_END * SX + 0.5, 0]} tex="t" anchor="n" color={vc.muted} />
        <Segment from={at(t, 0)} to={at(t, s(t))} color={vc.muted} width={1} dash="2 4" />
        <Point at={at(t, s(t))} color={vc.blue} r={5} coords={false} />
        <Point at={at(t, v(t))} color={vc.teal} r={5} coords={false} />
        <Point at={at(0, s0)} color={vc.blue} r={4} hollow coords={false} />
        <Point at={at(0, v0)} color={vc.teal} r={4} hollow coords={false} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$t$ (s)" value={fmt(t, 2)} />
        <Readout label="$a$ (m/s²)" value={fmt(-G, 1)} color={vc.orange} />
        <Readout label="$v$ (m/s)" value={fmt(v(t), 2)} color={vc.teal} />
        <Readout label="$s$ (m)" value={fmt(s(t), 2)} color={vc.blue} />
      </ReadoutPanel>
    )
    controls = (
      <>
        <LabeledSlider
          label="$v_0$"
          value={v0}
          onChange={manual(setV0)}
          min={14.7}
          max={20}
          step={0.1}
          color={vc.teal}
        />
        <LabeledSlider
          label="$s_0$"
          value={s0}
          onChange={manual(setS0)}
          min={0}
          max={10}
          step={0.1}
          color={vc.blue}
        />
        <Divider />
        <LabeledSlider
          label="$t$"
          value={t}
          onChange={manual(setT)}
          min={0}
          max={T_END}
          step={0.01}
        />
      </>
    )
  }

  return (
    <>
      <Stage
        zoomable
        domain={{ x: [vx0, vx1], y: [vy0, vy1] }}
        ariaLabel="Antiderivatives: a family of curves that are vertical shifts of each other with equal slopes at each x, an initial value that picks one, the rules of the table, and motion from acceleration back to position"
        overlay={<Overlay corner="top-right">{readouts}</Overlay>}
      >
        <Grid />
        {axes}
        {picture}
      </Stage>
      {controls && <VizControls>{controls}</VizControls>}
    </>
  )
}
