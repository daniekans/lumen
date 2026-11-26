import { useState, type ReactNode } from 'react'
import {
  clamp,
  fmt,
  integrate,
  mulberry32,
  signedRegions,
  sumOfPowers,
  type Vec2,
} from '@/lib/math'
import { alpha, vc } from '@/styles/viz-colors'
import { Button, Divider } from '@/ui/atoms'
import { LabeledSlider, Readout, ReadoutPanel } from '@/ui/molecules'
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

type View = readonly [number, number, number, number]

/** Signed area: f(x) = x - 1 from 0 to b. */
const line = (x: number) => x - 1

/** The tank: rate r(t) = 20 - 4t liters per minute, drawn at 2 minutes and 10 L/min per unit. */
const rate = (t: number) => 20 - 4 * t
const MIN_PER_UNIT = 2
const LPM_PER_UNIT = 10
const rateStage = (x: number) => rate(x * MIN_PER_UNIT) / LPM_PER_UNIT

/** A function with one jump at x = 2: bounded, so it has an integral, 1 * 2 + 2.5 * 2 = 7. */
const JUMP_AT = 2
const step = (x: number) => (x < JUMP_AT ? 1 : 2.5)
const STEP_B = 4

/** The curve of the properties and bounds steps. */
const smooth = (x: number) => 1.2 + 0.8 * Math.sin(x) + 0.1 * x
const SA = 0.5
const SB = 5.5

const VIEWS: Record<string, View> = {
  signed: [-1, 5, -1.6, 3.2],
  tank: [-0.8, 5.6, -2.6, 2.8],
  integrable: [-0.8, 5, -0.6, 3.4],
  staircase: [-1, 7.5, -0.8, 6.6],
  squares: [-0.8, 3.6, -0.5, 4.6],
  properties: [-0.4, 6.4, -0.7, 3.2],
  bounds: [-0.4, 6.4, -0.7, 3.2],
  geometry: [-4, 4, -0.9, 3.6],
}

/** Strips with given edges and heights, drawn as closed paths. */
function Strips({
  edges,
  heights,
  color = vc.yellow,
  fill = 0.16,
  dash,
}: {
  edges: readonly number[]
  heights: readonly number[]
  color?: string
  fill?: number
  dash?: string
}) {
  const width = edges.length > 24 ? 0.75 : 1.25
  return (
    <>
      {heights.map((h, k) => (
        <Path
          key={k}
          points={[
            [edges[k]!, 0],
            [edges[k]!, h],
            [edges[k + 1]!, h],
            [edges[k + 1]!, 0],
          ]}
          closed
          color={color}
          width={width}
          dash={dash}
          fill={alpha(color, fill)}
        />
      ))}
    </>
  )
}

/** A random partition of [a, b] into n strips (widths vary up to about 4 to 1) and sample points. */
const partition = (a: number, b: number, n: number, seed: number) => {
  const rand = mulberry32(seed * 7919 + n)
  const weights = Array.from({ length: n }, () => 0.3 + rand())
  const total = weights.reduce((s, w) => s + w, 0)
  const edges = [a]
  for (const w of weights) edges.push(edges[edges.length - 1]! + ((b - a) * w) / total)
  edges[n] = b
  const samples = weights.map((_, k) => edges[k]! + rand() * (edges[k + 1]! - edges[k]!))
  return { edges, samples }
}

/** Labels + and − at the middle of each signed piece, so the sign is never shown by color alone. */
function SignLabels({ f, from, to }: { f: (x: number) => number; from: number; to: number }) {
  const pieces = signedRegions(f, undefined, from, to).filter((r) => r.to - r.from > 0.25)
  return (
    <>
      {pieces.map((r, i) => {
        const m = (r.from + r.to) / 2
        return (
          <MathLabel
            key={i}
            at={[m, f(m) / 2]}
            tex={r.sign > 0 ? '+' : '-'}
            color={r.sign > 0 ? vc.teal : vc.red}
            size={22}
          />
        )
      })}
    </>
  )
}

export default function DefiniteIntegral() {
  const { id } = useVizStep()
  const seq = useSequence()
  const [b, setB] = useState(3)
  const [minutes, setMinutes] = useState(8)
  const [n, setN] = useState(4)
  const [seed, setSeed] = useState(1)
  const [c, setC] = useState(3)
  const [r, setR] = useState(2)

  useStepEffect({
    signed: () => {
      seq.cancel()
      setB(3)
    },
    tank: () => {
      void seq.run(({ tween }) =>
        tween(0, 8, { duration: 2.4, ease: 'linear', onUpdate: setMinutes }),
      )
    },
    integrable: () => {
      seq.cancel()
      setN(6)
      setSeed(1)
    },
    staircase: () => {
      seq.cancel()
      setN(4)
    },
    squares: () => {
      seq.cancel()
      setN(4)
    },
    properties: () => {
      seq.cancel()
      setC(3)
    },
    bounds: () => seq.cancel(),
    geometry: () => {
      seq.cancel()
      setR(2)
    },
  })

  const manual =
    <T,>(set: (v: T) => void) =>
    (value: T) => {
      seq.cancel()
      set(value)
    }

  const [vx0, vx1, vy0, vy1] = useAnimatedValue(VIEWS[id ?? 'signed'] ?? VIEWS.signed!, {
    duration: 1,
  })

  let picture: ReactNode = null
  let readouts: ReactNode = null
  let controls: ReactNode = null
  let axes: ReactNode = <Axes />

  if (id === 'signed') {
    const above = b > 1 ? ((b - 1) * (b - 1)) / 2 : 0
    const below = b > 1 ? 0.5 : b - (b * b) / 2
    picture = (
      <>
        <SignedArea f={line} from={0} to={b} />
        <SignLabels f={line} from={0} to={b} />
        <FunctionPlot f={line} color={vc.blue} />
        <MathLabel
          at={[3.6, line(3.6)]}
          tex="f(x) = x - 1"
          color={vc.blue}
          anchor="se"
          offset={10}
        />
        <MathLabel at={[0, 0]} tex="a" anchor="se" offset={10} />
        <Point at={[b, 0]} color={vc.fg} r={4} coords={false} />
        <MathLabel at={[b, 0]} tex="b" anchor="s" offset={24} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="area above" value={fmt(above, 3)} color={vc.teal} />
        <Readout label="area below" value={fmt(below, 3)} color={vc.red} />
        <Readout
          label="$\int_0^b f(x)\,dx$"
          value={fmt(above - below, 3)}
          hint="The area above the axis minus the area below it."
        />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider label="$b$" value={b} onChange={manual(setB)} min={0.1} max={4} step={0.01} />
    )
  } else if (id === 'tank') {
    const T = minutes
    const xT = T / MIN_PER_UNIT
    const filled = T <= 5 ? 20 * T - 2 * T * T : 50
    const drained = T <= 5 ? 0 : 2 * (T - 5) * (T - 5)
    axes = (
      <Axes
        formatX={(x) => (x < 0 ? null : fmt(x * MIN_PER_UNIT, 0))}
        formatY={(y) => fmt(y * LPM_PER_UNIT, 0)}
      />
    )
    picture = (
      <>
        <SignedArea f={rateStage} from={0} to={xT} />
        <SignLabels f={rateStage} from={0} to={xT} />
        <FunctionPlot f={rateStage} domain={[0, 5]} color={vc.blue} />
        <MathLabel at={[0.9, rateStage(1.8)]} tex="r(t)" color={vc.blue} anchor="ne" />
        <MathLabel at={[4.4, 0]} tex="t\ (\text{min})" anchor="n" offset={8} color={vc.muted} />
        <MathLabel at={[0, 2.5]} tex="\text{L/min}" anchor="e" offset={10} color={vc.muted} />
        <Segment from={[xT, 0]} to={[xT, rateStage(T)]} color={vc.fg} width={1.5} dash="3 4" />
        <Point at={[xT, rateStage(T)]} color={vc.blue} r={5} coords={false} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$t$ (min)" value={fmt(T, 2)} />
        <Readout label="flowed in (L)" value={fmt(filled, 1)} color={vc.teal} />
        <Readout label="drained (L)" value={fmt(drained, 1)} color={vc.red} />
        <Readout
          label="net change (L)"
          value={fmt(filled - drained, 1)}
          hint="$\int_0^t r(s)\,ds$: liters in minus liters out."
        />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider
        label="$t$"
        value={minutes}
        onChange={manual(setMinutes)}
        min={0}
        max={10}
        step={0.05}
      />
    )
  } else if (id === 'integrable') {
    const { edges, samples } = partition(0, STEP_B, n, seed)
    const heights = samples.map(step)
    const sum = heights.reduce((s, h, k) => s + h * (edges[k + 1]! - edges[k]!), 0)
    const widest = Math.max(...heights.map((_, k) => edges[k + 1]! - edges[k]!))
    picture = (
      <>
        <Strips edges={edges} heights={heights} />
        {n <= 16 &&
          samples.map((x, k) => (
            <Point key={k} at={[x, step(x)]} color={vc.yellow} r={3.5} coords={false} />
          ))}
        <Segment from={[0, 1]} to={[JUMP_AT, 1]} color={vc.blue} width={2.5} />
        <Segment from={[JUMP_AT, 2.5]} to={[STEP_B, 2.5]} color={vc.blue} width={2.5} />
        <Point at={[JUMP_AT, 1]} color={vc.blue} r={4} hollow coords={false} />
        <Point at={[JUMP_AT, 2.5]} color={vc.blue} r={4} coords={false} />
        <MathLabel at={[STEP_B, 2.5]} tex="f" color={vc.blue} anchor="e" offset={10} />
        <MathLabel at={[0, 0]} tex="a" anchor="se" offset={10} />
        <MathLabel at={[STEP_B, 0]} tex="b" anchor="s" offset={24} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$n$" value={n} />
        <Readout label="widest strip" value={fmt(widest, 3)} />
        <Readout label="Riemann sum" value={fmt(sum, 4)} color={vc.yellow} />
        <Readout label="$\int_a^b f(x)\,dx$" value={fmt(7, 4)} color={vc.teal} />
      </ReadoutPanel>
    )
    controls = (
      <>
        <LabeledSlider
          label="$n$"
          value={n}
          onChange={(v) => setN(Math.round(v))}
          min={1}
          max={80}
          step={1}
          color={vc.yellow}
          format={(v) => String(Math.round(v))}
        />
        <Divider />
        <Button onClick={() => setSeed((s) => s + 1)}>New strips</Button>
      </>
    )
  } else if (id === 'staircase') {
    const B = 4
    const w = B / n
    const edges = Array.from({ length: n + 1 }, (_, k) => k * w)
    const heights = edges.slice(1)
    const top = B + w
    const sum = w * w * sumOfPowers(n, 1)
    picture = (
      <>
        <Strips edges={edges} heights={heights} />
        {heights.map((h, k) => (
          <Path
            key={k}
            points={[
              [edges[k]!, h],
              [edges[k]!, top],
              [edges[k + 1]!, top],
              [edges[k + 1]!, h],
            ]}
            closed
            color={vc.muted}
            width={1}
            dash="3 4"
          />
        ))}
        <FunctionPlot f={(x) => x} domain={[0, 5.2]} color={vc.blue} />
        <MathLabel at={[5.2, 5.2]} tex="y = x" color={vc.blue} anchor="e" offset={10} />
        <MathLabel at={[B, 0]} tex="b" anchor="s" offset={24} />
        <MathLabel
          at={[B, top / 2]}
          tex={`\\text{rectangle } b \\times \\tfrac{(n+1)b}{n}`}
          anchor="e"
          offset={14}
          color={vc.muted}
          size={15}
        />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$n$" value={n} />
        <Readout
          label="$\left(\frac{b}{n}\right)^2 (1 + 2 + \dots + n)$"
          value={fmt(sum, 4)}
          color={vc.yellow}
          hint="The right sum: strip $k$ has width $\frac{b}{n}$ and height $\frac{kb}{n}$."
        />
        <Readout label="$\frac{b^2}{2}$" value={fmt((B * B) / 2, 4)} color={vc.teal} />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider
        label="$n$"
        value={n}
        onChange={(v) => setN(Math.round(v))}
        min={1}
        max={32}
        step={1}
        color={vc.yellow}
        format={(v) => String(Math.round(v))}
      />
    )
  } else if (id === 'squares') {
    const B = 2
    const w = B / n
    const edges = Array.from({ length: n + 1 }, (_, k) => k * w)
    const heights = edges.slice(1).map((x) => x * x)
    const sum = w ** 3 * sumOfPowers(n, 2)
    picture = (
      <>
        <Strips edges={edges} heights={heights} />
        <FunctionPlot f={(x) => x * x} domain={[0, 2.12]} color={vc.blue} />
        <MathLabel at={[2.1, 4.41]} tex="y = x^2" color={vc.blue} anchor="e" offset={10} />
        <MathLabel at={[B, 0]} tex="b" anchor="s" offset={24} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$n$" value={n} />
        <Readout
          label="$\left(\frac{b}{n}\right)^3 (1^2 + 2^2 + \dots + n^2)$"
          value={fmt(sum, 4)}
          color={vc.yellow}
          hint="The right sum: strip $k$ has width $\frac{b}{n}$ and height $\left(\frac{kb}{n}\right)^2$."
        />
        <Readout label="$\frac{b^3}{3}$" value={fmt(B ** 3 / 3, 4)} color={vc.teal} />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider
        label="$n$"
        value={n}
        onChange={(v) => setN(Math.round(v))}
        min={1}
        max={32}
        step={1}
        color={vc.yellow}
        format={(v) => String(Math.round(v))}
      />
    )
  } else if (id === 'properties') {
    const left = integrate(smooth, SA, c)
    const right = integrate(smooth, c, SB)
    picture = (
      <>
        <SignedArea f={smooth} from={SA} to={c} opacity={0.38} />
        <SignedArea f={smooth} from={c} to={SB} opacity={0.16} />
        <Segment from={[c, 0]} to={[c, smooth(c)]} color={vc.fg} width={1.5} dash="3 4" />
        <FunctionPlot f={smooth} color={vc.blue} />
        <MathLabel at={[(SA + c) / 2, smooth((SA + c) / 2) / 2]} tex="\int_a^c" color={vc.teal} />
        <MathLabel at={[(c + SB) / 2, smooth((c + SB) / 2) / 2]} tex="\int_c^b" color={vc.teal} />
        <MathLabel at={[SA, 0]} tex="a" anchor="s" offset={24} />
        <MathLabel at={[c, 0]} tex="c" anchor="s" offset={24} />
        <MathLabel at={[SB, 0]} tex="b" anchor="s" offset={24} />
        <MathLabel at={[6.1, smooth(6.1)]} tex="f(x)" color={vc.blue} anchor="n" offset={14} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$\int_a^c f(x)\,dx$" value={fmt(left, 3)} color={vc.teal} />
        <Readout label="$\int_c^b f(x)\,dx$" value={fmt(right, 3)} color={vc.teal} />
        <Readout label="sum" value={fmt(left + right, 3)} />
        <Readout label="$\int_a^b f(x)\,dx$" value={fmt(integrate(smooth, SA, SB), 3)} />
        <Readout
          label="$\int_b^a f(x)\,dx$"
          value={fmt(-integrate(smooth, SA, SB), 3)}
          hint="Reversed bounds: the strips have width $-\Delta x$, so the sign flips."
        />
      </ReadoutPanel>
    )
    controls = (
      <LabeledSlider
        label="$c$"
        value={c}
        onChange={(v) => setC(clamp(v, SA, SB))}
        min={SA}
        max={SB}
        step={0.01}
      />
    )
  } else if (id === 'bounds') {
    // The least and greatest values of the smooth curve on [a, b], found on a fine grid.
    const xs = Array.from({ length: 2001 }, (_, k) => SA + ((SB - SA) * k) / 2000)
    const values = xs.map(smooth)
    const m = Math.min(...values)
    const M = Math.max(...values)
    const xm = xs[values.indexOf(m)]!
    const xM = xs[values.indexOf(M)]!
    const rect = (h: number): Vec2[] => [
      [SA, 0],
      [SA, h],
      [SB, h],
      [SB, 0],
    ]
    picture = (
      <>
        <SignedArea f={smooth} from={SA} to={SB} />
        <Path points={rect(M)} closed color={vc.orange} width={1.5} dash="5 5" />
        <Path points={rect(m)} closed color={vc.purple} width={1.5} dash="5 5" />
        <FunctionPlot f={smooth} color={vc.blue} />
        <Point at={[xM, M]} color={vc.orange} r={4.5} coords={false} />
        <Point at={[xm, m]} color={vc.purple} r={4.5} coords={false} />
        <MathLabel at={[SB, M]} tex="M" color={vc.orange} anchor="e" offset={10} />
        <MathLabel at={[SB, m]} tex="m" color={vc.purple} anchor="e" offset={10} />
        <MathLabel at={[SA, 0]} tex="a" anchor="s" offset={24} />
        <MathLabel at={[SB, 0]} tex="b" anchor="s" offset={24} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$m(b - a)$" value={fmt(m * (SB - SA), 3)} color={vc.purple} />
        <Readout
          label="$\int_a^b f(x)\,dx$"
          value={fmt(integrate(smooth, SA, SB), 3)}
          color={vc.teal}
        />
        <Readout label="$M(b - a)$" value={fmt(M * (SB - SA), 3)} color={vc.orange} />
      </ReadoutPanel>
    )
  } else if (id === 'geometry') {
    const half = (x: number) => Math.sqrt(Math.max(0, r * r - x * x))
    picture = (
      <>
        <SignedArea f={half} from={-r} to={r} samples={360} />
        <FunctionPlot f={half} domain={[-r, r]} samples={720} color={vc.blue} />
        <Segment
          from={[0, 0]}
          to={[r * Math.cos(1), r * Math.sin(1)]}
          color={vc.muted}
          width={1.5}
        />
        <MathLabel
          at={[(r * Math.cos(1)) / 2, (r * Math.sin(1)) / 2]}
          tex="r"
          anchor="nw"
          color={vc.muted}
        />
        <MathLabel
          at={[-r * 0.72, half(-r * 0.72)]}
          tex="y = \sqrt{r^2 - x^2}"
          color={vc.blue}
          anchor="nw"
          offset={10}
        />
        <MathLabel at={[-r, 0]} tex="-r" anchor="s" offset={24} />
        <MathLabel at={[r, 0]} tex="r" anchor="s" offset={24} />
      </>
    )
    readouts = (
      <ReadoutPanel>
        <Readout label="$r$" value={fmt(r, 2)} />
        <Readout
          label="$\int_{-r}^{r} \sqrt{r^2 - x^2}\,dx$"
          value={fmt(integrate(half, -r, r, 20000), 4)}
          color={vc.teal}
          hint="Computed numerically from the curve."
        />
        <Readout label="$\frac{\pi r^2}{2}$" value={fmt((Math.PI * r * r) / 2, 4)} />
      </ReadoutPanel>
    )
    controls = <LabeledSlider label="$r$" value={r} onChange={setR} min={0.5} max={3} step={0.01} />
  }

  return (
    <>
      <Stage
        zoomable
        domain={{ x: [vx0, vx1], y: [vy0, vy1] }}
        ariaLabel="Definite integrals as signed areas: regions above the axis count positive and regions below count negative, with strips, sums and bounds"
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
