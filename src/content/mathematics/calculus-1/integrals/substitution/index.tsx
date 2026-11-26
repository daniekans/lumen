import { useMemo, useState, type ReactNode } from 'react'
import { accumulate, clamp, fmt, integrate, plotBox, type PlotBox, type Vec2 } from '@/lib/math'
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
  useSequence,
  useStepEffect,
  useVizStep,
  VizControls,
} from '@/viz-kit'

type Fn = (x: number) => number

/** The running example: h(x) = x e^{-x²/2} = f(g(x)) g'(x) with g(x) = x²/2 and f(u) = e^{-u}. */
const g: Fn = (x) => (x * x) / 2
const f: Fn = (u) => Math.exp(-u)
const h: Fn = (x) => x * Math.exp((-x * x) / 2)
const even: Fn = (x) => Math.exp((-x * x) / 2)

/** The tank: r(u) = 20 + 10 sin(2πu/120) liters per minute, u in minutes; t in hours. */
const r: Fn = (u) => 20 + 10 * Math.sin((2 * Math.PI * u) / 120)
const rHours: Fn = (t) => 60 * r(60 * t)

const gauss: Fn = (x) => Math.exp(-x * x)

/** Stage layout: two boxes of equal width, one above the other. */
const LEFT = 0
const WIDTH = 6.4
const TOP_AT = -0.12
const TOP_H = 2.4
const BOTTOM_AT = -3.2
const BOTTOM_H = 2.08

interface Scene {
  top: { x: readonly [number, number]; y: readonly [number, number] }
  bottom: { x: readonly [number, number]; y: readonly [number, number] }
  xStep: [number, number]
  yStep: [number, number]
}

/** Equal data lengths on both boxes (4 by 1.5 and 4 by 1.3): one scale, so areas compare by eye. */
const MAIN: Scene = {
  top: { x: [-1.5, 2.5], y: [-0.7, 0.8] },
  bottom: { x: [-0.5, 3.5], y: [-0.2, 1.1] },
  xStep: [0.5, 0.5],
  yStep: [0.5, 0.5],
}
const SYMMETRY: Scene = {
  top: { x: [-2.5, 2.5], y: [-0.7, 0.8] },
  bottom: { x: [-2.5, 2.5], y: [-0.2, 1.1] },
  xStep: [0.5, 0.5],
  yStep: [0.5, 0.5],
}
const UNITS: Scene = {
  top: { x: [-0.25, 2.25], y: [-300, 2100] },
  bottom: { x: [-15, 135], y: [-5, 35] },
  xStep: [0.5, 30],
  yStep: [600, 10],
}
const GAUSS: Scene = {
  top: { x: [-1, 3], y: [-0.2, 1.1] },
  bottom: { x: [-1, 3], y: [-1, 1.1] },
  xStep: [0.5, 0.5],
  yStep: [0.5, 0.5],
}

const boxesFor = (s: Scene): [PlotBox, PlotBox] => [
  plotBox({ at: [LEFT, TOP_AT], size: [WIDTH, TOP_H], x: s.top.x, y: s.top.y }),
  plotBox({ at: [LEFT, BOTTOM_AT], size: [WIDTH, BOTTOM_H], x: s.bottom.x, y: s.bottom.y }),
]

const MAP_XS = [0, 0.5, 1, 1.5, 2]

export default function Substitution() {
  const { id } = useVizStep()
  const seq = useSequence()
  const [x, setX] = useState(1.2)
  const [dx, setDx] = useState(0.3)
  const [b, setB] = useState(1.5)
  const [a, setA] = useState(1.5)
  const [t, setT] = useState(1)

  const scene =
    id === 'symmetry' ? SYMMETRY : id === 'units' ? UNITS : id === 'no-formula' ? GAUSS : MAIN
  const [top, bottom] = useMemo(() => boxesFor(scene), [scene])

  const tweenTo = (set: (v: number) => void, from: number, to: number, duration = 2.5) =>
    void seq.run(({ tween }) => tween(from, to, { duration, onUpdate: set }))

  useStepEffect({
    chain: () => tweenTo(setX, 0, 2.2, 3),
    strip: () => {
      setDx(0.3)
      tweenTo(setX, 0.3, 1.2, 2)
    },
    bounds: () => tweenTo(setB, 0.2, 2.2, 3),
    'turn-back': () =>
      void seq.run(({ tween }) => tween(-1, 2, { duration: 4, ease: 'linear', onUpdate: setX })),
    symmetry: () => tweenTo(setA, 0.3, 2, 2.5),
    units: () => tweenTo(setT, 0, 2, 3),
    'no-formula': () => tweenTo(setX, 0, 2.8, 3),
  })

  const manual = (set: (v: number) => void) => (v: number) => {
    seq.cancel()
    set(v)
  }

  const curve = (box: PlotBox, fn: Fn, lo = box.x[0], hi = box.x[1]) => (
    <Path points={box.curve(fn, lo, hi, 400)} color={vc.blue} width={2.5} />
  )
  const map = (from: number, to: number, key: number, opacity = 0.7) => (
    <Segment
      key={key}
      from={top.map([from, 0])}
      to={bottom.map([to, 0])}
      color={vc.purple}
      width={1.25}
      dash="4 4"
      opacity={opacity}
    />
  )
  const label = (
    box: PlotBox,
    at: Vec2,
    tex: string,
    anchor: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw',
    color: string = vc.fg,
    offset = 8,
    size = 15,
  ) => (
    <MathLabel
      at={box.map(at)}
      tex={tex}
      anchor={anchor}
      offset={offset}
      size={size}
      color={color}
    />
  )

  let picture: ReactNode
  let readouts: ReactNode
  let controls: ReactNode
  let labels: [string, string, string, string] = ['x', "f(g(x))\\,g'(x)", 'u', 'f(u) = e^{-u}']

  if (
    id === 'chain' ||
    id === 'strip' ||
    id === 'bounds' ||
    id === 'turn-back' ||
    id === undefined
  ) {
    const fTop = curve(top, h)
    const fBottom = curve(bottom, f, 0, bottom.x[1])
    if (id === 'chain' || id === undefined) {
      picture = (
        <>
          {MAP_XS.map((m, i) => map(m, g(m), i, 0.35))}
          {map(x, g(x), 99, 1)}
          {fTop}
          {fBottom}
          <Point at={top.map([x, 0])} color={vc.fg} r={5} coords={false} />
          <Point at={bottom.map([g(x), 0])} color={vc.purple} r={5} coords={false} />
          {label(top, [2.5, h(2.5)], 'x e^{-x^2/2}', 'n', vc.blue)}
          {label(bottom, [3.5, f(3.5)], 'e^{-u}', 'n', vc.blue)}
          {label(bottom, [-0.5, 1.05], 'u = \\frac{x^2}{2}', 'e', vc.purple)}
        </>
      )
      readouts = (
        <ReadoutPanel>
          <Readout label="$x$" value={fmt(x, 3)} />
          <Readout label="$u = \frac{x^2}{2}$" value={fmt(g(x), 3)} color={vc.purple} />
          <Readout label="$f(g(x))\,g'(x) = e^{-u}\cdot x$" value={fmt(h(x), 4)} color={vc.blue} />
        </ReadoutPanel>
      )
      controls = (
        <LabeledSlider
          label="$x$"
          value={x}
          onChange={manual(setX)}
          min={-1.4}
          max={2.4}
          step={0.01}
        />
      )
    } else if (id === 'strip') {
      const x1 = x + dx
      const areaTop = integrate(h, x, x1, 200)
      const areaBottom = integrate(f, g(x), g(x1), 200)
      picture = (
        <>
          <SignedArea
            f={h}
            from={x}
            to={x1}
            map={top.map}
            color={vc.yellow}
            negativeColor={vc.yellow}
            opacity={0.5}
            outline
          />
          <SignedArea
            f={f}
            from={g(x)}
            to={g(x1)}
            map={bottom.map}
            color={vc.yellow}
            negativeColor={vc.yellow}
            opacity={0.5}
            outline
          />
          {map(x, g(x), 0)}
          {map(x1, g(x1), 1)}
          {fTop}
          {fBottom}
          {label(top, [x, 0], 'x', 'sw', vc.fg, 22)}
          {label(top, [x1, 0], 'x + dx', 'se', vc.fg, 22)}
          {label(bottom, [g(x), 0], 'g(x)', 'sw', vc.purple, 22)}
          {label(bottom, [g(x1), 0], 'g(x + dx)', 'se', vc.purple, 22)}
          <Point
            at={top.map([x, 0])}
            color={vc.fg}
            r={5.5}
            coords={false}
            onDrag={(p) => {
              seq.cancel()
              setX(clamp(top.invert(p)[0], 0, 2.4 - dx))
            }}
          />
        </>
      )
      readouts = (
        <ReadoutPanel>
          <Readout label="$dx$" value={fmt(dx, 3)} />
          <Readout label="$du = g(x + dx) - g(x)$" value={fmt(g(x1) - g(x), 4)} color={vc.purple} />
          <Readout
            label="$g'(x)\,dx = x\,dx$"
            value={fmt(x * dx, 4)}
            color={vc.purple}
            hint="The linear approximation of $du$: close when $dx$ is small."
          />
          <Readout label="upper strip" value={fmt(areaTop, 5)} color={vc.yellow} />
          <Readout label="lower strip" value={fmt(areaBottom, 5)} color={vc.yellow} />
        </ReadoutPanel>
      )
      controls = (
        <>
          <LabeledSlider
            label="$x$"
            value={x}
            onChange={manual((v) => setX(Math.min(v, 2.4 - dx)))}
            min={0}
            max={2.3}
            step={0.01}
          />
          <Divider />
          <LabeledSlider
            label="$dx$"
            value={dx}
            onChange={manual((v) => setDx(Math.min(v, 2.4 - x)))}
            min={0.02}
            max={0.8}
            step={0.01}
            color={vc.yellow}
          />
        </>
      )
    } else if (id === 'bounds') {
      const exact = 1 - Math.exp(-g(b))
      picture = (
        <>
          <SignedArea f={h} from={0} to={b} map={top.map} />
          <SignedArea f={f} from={0} to={g(b)} map={bottom.map} />
          {map(0, 0, 0)}
          {map(b, g(b), 1, 1)}
          {fTop}
          {fBottom}
          {label(top, [b, 0], 'b', 's')}
          {label(bottom, [g(b), 0], '\\frac{b^2}{2}', 's', vc.purple)}
          <Point
            at={top.map([b, 0])}
            color={vc.fg}
            r={5.5}
            coords={false}
            onDrag={(p) => {
              seq.cancel()
              setB(clamp(top.invert(p)[0], 0.05, 2.5))
            }}
          />
        </>
      )
      readouts = (
        <ReadoutPanel>
          <Readout
            label="$\int_0^b x e^{-x^2/2}\,dx$"
            value={fmt(integrate(h, 0, b), 4)}
            color={vc.teal}
          />
          <Readout
            label="$\int_0^{b^2/2} e^{-u}\,du$"
            value={fmt(integrate(f, 0, g(b)), 4)}
            color={vc.teal}
          />
          <Readout label="$1 - e^{-b^2/2}$" value={fmt(exact, 4)} />
        </ReadoutPanel>
      )
      controls = (
        <LabeledSlider
          label="$b$"
          value={b}
          onChange={manual(setB)}
          min={0.05}
          max={2.5}
          step={0.01}
        />
      )
    } else {
      // turn-back: x runs from -1 to 2.
      const u = g(x)
      const down = x < 0
      picture = (
        <>
          <SignedArea f={h} from={-1} to={x} map={top.map} />
          {/* The way down: u from 1/2 to g(x), counted negative. */}
          <SignedArea
            f={f}
            from={down ? u : 0}
            to={0.5}
            map={bottom.map}
            color={vc.red}
            opacity={0.3}
          />
          {/* The way up: u from 0 to g(x), counted positive. */}
          {!down && <SignedArea f={f} from={0} to={u} map={bottom.map} opacity={0.3} />}
          {map(-1, 0.5, 0)}
          {map(x, u, 1, 1)}
          {fTop}
          {fBottom}
          {label(bottom, [0.22, 0.4], '-', 'n', vc.red, 8, 30)}
          <Point at={top.map([x, 0])} color={vc.fg} r={5} coords={false} />
          <Point at={bottom.map([u, 0])} color={vc.purple} r={5} coords={false} />
        </>
      )
      readouts = (
        <ReadoutPanel>
          <Readout label="$x$" value={fmt(x, 3)} />
          <Readout label="$u = \frac{x^2}{2}$" value={fmt(u, 3)} color={vc.purple} />
          <Readout
            label="$\int_{-1}^{x} s e^{-s^2/2}\,ds$"
            value={fmt(integrate(h, -1, x), 4)}
            color={vc.teal}
          />
          <Readout
            label="$\int_{1/2}^{g(x)} e^{-u}\,du$"
            value={fmt(integrate(f, 0.5, u), 4)}
            color={vc.teal}
            hint="The net of both passes: the part of $[0, \frac{1}{2}]$ covered down and then up cancels."
          />
        </ReadoutPanel>
      )
      controls = (
        <LabeledSlider label="$x$" value={x} onChange={manual(setX)} min={-1} max={2} step={0.01} />
      )
    }
  } else if (id === 'symmetry') {
    labels = ['x', '', 'x', '']
    const half = integrate(even, 0, a)
    picture = (
      <>
        <SignedArea f={h} from={-a} to={a} map={top.map} />
        <SignedArea f={even} from={-a} to={a} map={bottom.map} />
        {curve(top, h)}
        {curve(bottom, even)}
        {label(top, [-2.5, 0.7], '\\text{odd: } x e^{-x^2/2}', 'e', vc.blue)}
        {label(bottom, [-2.5, 1], '\\text{even: } e^{-x^2/2}', 'e', vc.blue)}
        {label(top, [-1, -0.2], '-', 's', vc.red, 8, 30)}
        {label(top, [-a, 0.8], '-a', 'n')}
        {label(top, [a, 0.8], 'a', 'n')}
        {[-a, a].map((v, i) => (
          <Segment
            key={i}
            from={top.map([v, 0])}
            to={bottom.map([v, 0])}
            color={vc.muted}
            width={1}
            dash="2 4"
          />
        ))}
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="odd: left half" value={fmt(integrate(h, -a, 0), 4)} color={vc.red} />
        <Readout label="odd: right half" value={fmt(integrate(h, 0, a), 4)} color={vc.teal} />
        <Readout label="odd: $\int_{-a}^{a}$" value={fmt(integrate(h, -a, a), 4)} />
        <Readout
          label="even: $\int_{-a}^{a}$"
          value={fmt(integrate(even, -a, a), 4)}
          color={vc.teal}
        />
        <Readout label="even: $2\int_0^a$" value={fmt(2 * half, 4)} color={vc.teal} />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider
        label="$a$"
        value={a}
        onChange={manual(setA)}
        min={0.1}
        max={2.4}
        step={0.01}
      />
    )
  } else if (id === 'units') {
    labels = [
      't \\text{ (h)}',
      '60\\,r(60t) \\text{ (L/h)}',
      'u \\text{ (min)}',
      'r(u) \\text{ (L/min)}',
    ]
    picture = (
      <>
        <SignedArea f={rHours} from={0} to={t} map={top.map} />
        <SignedArea f={r} from={0} to={60 * t} map={bottom.map} />
        {[0, 0.5, 1, 1.5, 2].map((m, i) => map(m, 60 * m, i, 0.35))}
        {map(t, 60 * t, 9, 1)}
        {curve(top, rHours, 0, 2)}
        {curve(bottom, r, 0, 120)}
        <Point at={top.map([t, 0])} color={vc.fg} r={5} coords={false} />
        <Point at={bottom.map([60 * t, 0])} color={vc.purple} r={5} coords={false} />
        {label(bottom, [62, 40], 'u = 60t', 'e', vc.purple)}
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$t$ (h)" value={fmt(t, 3)} />
        <Readout label="$u = 60t$ (min)" value={fmt(60 * t, 1)} color={vc.purple} />
        <Readout
          label="$\int_0^t 60\,r(60s)\,ds$ (L)"
          value={fmt(integrate(rHours, 0, t), 1)}
          color={vc.teal}
        />
        <Readout
          label="$\int_0^{60t} r(u)\,du$ (L)"
          value={fmt(integrate(r, 0, 60 * t), 1)}
          color={vc.teal}
        />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider label="$t$" value={t} onChange={manual(setT)} min={0} max={2} step={0.01} />
    )
  } else {
    labels = ['x', 'e^{-x^2}', 'x', '']
    const xs = Array.from({ length: 241 }, (_, k) => -1 + (4 * k) / 240)
    const values = accumulate(gauss, 0, xs)
    const upTo = xs.flatMap((v, k) => (v <= x ? [bottom.map([v, values[k]!])] : []))
    const Ax = integrate(gauss, 0, x)
    picture = (
      <>
        <SignedArea f={gauss} from={0} to={x} map={top.map} />
        {curve(top, gauss)}
        <Path
          points={xs.map((v, k) => bottom.map([v, values[k]!]))}
          color={vc.green}
          width={1.5}
          opacity={0.35}
        />
        <Path points={upTo} color={vc.green} width={2.5} />
        <Segment
          from={top.map([x, gauss(x)])}
          to={bottom.map([x, Ax])}
          color={vc.muted}
          width={1}
          dash="2 4"
        />
        <Point at={bottom.map([x, Ax])} color={vc.green} r={5} coords={false} />
        <Segment
          from={bottom.map([-1, Math.sqrt(Math.PI) / 2])}
          to={bottom.map([3, Math.sqrt(Math.PI) / 2])}
          color={vc.muted}
          width={1}
          dash="5 5"
        />
        {label(bottom, [-1, Math.sqrt(Math.PI) / 2], '\\frac{\\sqrt{\\pi}}{2}', 'nw', vc.muted)}
        {label(bottom, [1.5, 0.55], '\\int_0^x e^{-t^2}\\,dt', 'e', vc.green)}
        <Point
          at={top.map([x, 0])}
          color={vc.fg}
          r={5.5}
          coords={false}
          onDrag={(p) => {
            seq.cancel()
            setX(clamp(top.invert(p)[0], -1, 3))
          }}
        />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$x$" value={fmt(x, 3)} />
        <Readout
          label="$\int_0^x e^{-t^2}\,dt$"
          value={fmt(Ax, 4)}
          color={vc.green}
          hint="Numerical integration: no formula from the usual functions gives these values."
        />
        <Readout
          label="$\int_0^x t e^{-t^2}\,dt = \frac{1 - e^{-x^2}}{2}$"
          value={fmt((1 - gauss(x)) / 2, 4)}
          hint="With the factor $t$, the substitution $u = t^2$ works."
        />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider label="$x$" value={x} onChange={manual(setX)} min={-1} max={3} step={0.01} />
    )
  }

  return (
    <>
      <Stage
        domain={{ x: [-0.9, 8.8], y: [-3.9, 2.9] }}
        ariaLabel="Substitution: the x-axis above is mapped onto the u-axis below by u = g(x); a strip under f(g(x)) g'(x) and its image under f(u) have the same area"
        overlay={<Overlay corner="top-right">{readouts}</Overlay>}
      >
        <PlotPanel
          box={top}
          xStep={scene.xStep[0]}
          yStep={scene.yStep[0]}
          xLabel={labels[0]}
          yLabel={labels[1] || undefined}
        />
        <PlotPanel
          box={bottom}
          xStep={scene.xStep[1]}
          yStep={scene.yStep[1]}
          xLabel={labels[2]}
          yLabel={labels[3] || undefined}
        />
        {picture}
      </Stage>
      {controls && <VizControls>{controls}</VizControls>}
    </>
  )
}
