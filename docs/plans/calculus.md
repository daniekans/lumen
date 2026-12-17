# Calculus plan

Outline, threads and unit plans for Calculus 1, Calculus 2 and Multivariable Calculus. Part of
[LEARNING_PLATFORM.md](../LEARNING_PLATFORM.md).

## Depth from Calculus on

Pre-calculus was a refresher. From Calculus 1 on, units are comprehensive: the fundamentals are
mastered first and then carried to intermediate and advanced levels, so each unit builds on the
last without jumps. Ideas that span several units are planned as threads, each unit taking them
one level further. Threads so far:

- **Leibniz notation.** $dx$ and $\frac{dy}{dx}$ first as a limit of $\frac{\Delta y}{\Delta x}$
  and as the slope of the tangent; then differentials $dy = f'(x)\,dx$ as linear approximation; the
  chain rule $\frac{dy}{dx} = \frac{dy}{du}\frac{du}{dx}$ and why it looks like cancelling;
  $\int f(x)\,dx$ as a limit of sums $\sum f(x_i)\,\Delta x$; substitution as a change of
  variable; separable differential equations; partial derivatives, total differentials and the
  Jacobian in many variables; line and surface integrals; differential forms as the rigorous
  version. Each item that uses the notation says what it means at that level. The choice of
  variable is part of it (2026-10-24): differentiating an equation "in $x$", "in $y$" or "in $t$",
  why that is allowed (the equation holds for every value of that variable), $\frac{dx}{dy}$ as
  the reciprocal of $\frac{dy}{dx}$, and $\frac{d^2y}{dx^2}$ for higher derivatives.
- **Limits.** From intuition to the techniques for evaluating them (algebra, squeeze, standard
  limits, L'Hôpital, series) and to the epsilon-delta definition, so limit problems become routine.
- **Linear approximation** (approved 2026-10-17). The tangent line as the best linear fit; differentials;
  L'Hôpital and Newton's method as uses of it; Taylor polynomials as better fits; the tangent plane,
  the gradient and the Jacobian as the best linear map; Newton's method and gradient descent in
  many variables. This is the thread that leads into Machine Learning.

**Legacy items.** The first seven visualizations (`derivative-as-limit`, `riemann-sums`,
`matrix-transformations`, `complex-multiplication`, `forward-pass`, `backpropagation`,
`rag-pipeline`) and the items added around them (`difference-quotients`, the derivatives
checkpoint) were built before any course plan. When
their unit is built, fit them into it: keep the visuals mostly as they are, and revise the
explanation, labels, titles, steps, order and placement where the plan needs it.

## Calculus outline

Approved by the owner on 2026-10-17, depth included. Units with items at headline level; slugs, skills and
exact content are settled in each unit plan. Kinds: E explore, L lesson, P practice, C checkpoint.
Thread marks: **Lz** Leibniz notation, **Lim** limits, **Lin** linear approximation.

### Calculus 1

Units stay as the existing folders: Limits, Derivatives, Applications of derivatives, Integrals.
Trigonometry (refresher) comes before Derivatives, as in the suggested order.

**1. Limits** (12 items)

| #   | Item                            | Kind | Content                                                                                                     | Threads |
| --- | ------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------- | ------- |
| 1   | approaching-a-value             | E    | Zoom in on $x \to a$ from both sides; a hole where $f(a)$ differs; $\Delta x$ and $\Delta y$ shrink         | Lim, Lz |
| 2   | one-sided-and-infinite          | E    | Left and right limits, jumps, vertical asymptotes, limits at infinity (rational functions revisited)        | Lim     |
| 3   | limit-laws                      | L    | Laws, direct substitution, factor and cancel, rationalize, common denominators                              | Lim     |
| 4   | practice-evaluating-limits      | P    | Algebraic limits, one-sided limits, limits at infinity                                                      |         |
| 5   | squeeze-and-standard-limits     | E    | Squeeze theorem; $\frac{\sin x}{x}$ by areas on the unit circle; $\frac{e^h - 1}{h}$; $(1 + \frac{1}{n})^n$ | Lim     |
| 6   | continuity                      | E    | Three conditions, kinds of discontinuity, the intermediate value theorem by bisection                       |         |
| 7   | practice-continuity-and-squeeze | P    | Continuity conditions, piecewise parameters, standard limits, IVT root intervals                            |         |
| 8   | growth-rates                    | L    | $\ln x \ll x^p \ll b^x \ll x!$ at infinity, dominant terms, a first look at big-O                           | Lim     |
| 9   | epsilon-delta                   | E    | The game: choose $\varepsilon$, find $\delta$ (backlog item); $\varepsilon$-$N$ at infinity                 | Lim     |
| 10  | epsilon-delta-proofs            | L    | Writing proofs for linear and quadratic functions and for a limit law                                       | Lim     |
| 11  | practice-limit-definition       | P    | $\delta$ for a given $\varepsilon$, growth comparisons, self-graded proofs                                  |         |
| 12  | checkpoint                      | C    | All of the above plus a proof                                                                               |         |

**2. Derivatives** (14 items with `motion`, added at order 5 in the revision; legacy items 1, 2 and 14; the unit plan below is current)

| #   | Item                          | Kind | Content                                                                                                    | Threads |
| --- | ----------------------------- | ---- | ---------------------------------------------------------------------------------------------------------- | ------- |
| 1   | derivative-as-limit (legacy)  | L    | Revised: $\frac{dy}{dx}$ as the limit of $\frac{\Delta y}{\Delta x}$, tangent as the limit of secants      | Lz, Lim |
| 2   | difference-quotients (legacy) | P    | Kept; revised to match item 1                                                                              |         |
| 3   | derivative-function           | E    | $f'$ drawn point by point; where it fails (corner, cusp, vertical tangent); $\frac{d}{dx}$ as an operator  | Lz      |
| 4   | power-and-sum-rules           | E    | $(x + h)^n$ expanded; $x^2$ as a growing square, $x^3$ as a growing cube; linearity                        |         |
| 5   | product-and-quotient-rules    | E    | Product rule as a growing rectangle (backlog item); quotient rule from it                                  |         |
| 6   | practice-basic-rules          | P    | Power, sum, product, quotient                                                                              |         |
| 7   | exp-log-and-trig-derivatives  | E    | $e^x$ is its own slope; $\sin' = \cos$ on the unit circle; $\ln$ via the inverse                           |         |
| 8   | chain-rule                    | E    | Composed stretching of number lines (backlog item); why $\frac{dy}{du}\frac{du}{dx}$ looks like cancelling | Lz      |
| 9   | practice-chain-rule           | P    | Chains with every rule so far                                                                              |         |
| 10  | implicit-and-inverse          | L    | Implicit curves, slope of an inverse as the reciprocal, $\arcsin$, logarithmic differentiation             | Lz      |
| 11  | related-rates                 | L    | Linked quantities differentiated in $t$                                                                    | Lz      |
| 12  | practice-implicit-and-related | P    | Implicit slopes, inverse derivatives, related rates                                                        |         |
| 13  | checkpoint (legacy)           | C    | Rebuilt for the whole unit                                                                                 |         |

**3. Applications of derivatives** (11 items)

| #   | Item                         | Kind | Content                                                                                      | Threads  |
| --- | ---------------------------- | ---- | -------------------------------------------------------------------------------------------- | -------- |
| 1   | linear-approximation         | E    | Tangent as the best linear fit; $dy = f'(x)\,dx$ against $\Delta y$; error shrinks as $dx^2$ | Lz, Lin  |
| 2   | extrema                      | E    | Critical points, first derivative test, extreme value theorem on a closed interval           |          |
| 3   | mean-value-theorem           | E    | A secant slope matched by a tangent; Rolle; $f' = 0$ means constant                          |          |
| 4   | concavity-and-sketching      | E    | $f''$, inflection points, reading $f$, $f'$, $f''$ together                                  |          |
| 5   | practice-curve-analysis      | P    | Critical points, intervals, inflection, absolute extrema                                     |          |
| 6   | optimization                 | L    | Modeling, then optimizing on an interval                                                     |          |
| 7   | practice-optimization        | P    | Optimization problems with computed answers                                                  |          |
| 8   | lhopital                     | E    | Ratio of two linear approximations near $a$; $0 \cdot \infty$, $1^\infty$, back to $e$       | Lim, Lin |
| 9   | newtons-method               | E    | Iterating tangents to a root; fast convergence and failures                                  | Lin      |
| 10  | practice-lhopital-and-newton | P    | Indeterminate forms, Newton steps                                                            |          |
| 11  | checkpoint                   | C    | All of the above plus a proof (MVT consequence)                                              |          |

**4. Integrals** (11 items; legacy item 1; the unit plan below is current, 12 items)

| #   | Item                             | Kind | Content                                                                          | Threads |
| --- | -------------------------------- | ---- | -------------------------------------------------------------------------------- | ------- |
| 1   | riemann-sums (legacy)            | E    | Revised: sigma notation, $\sum f(x_i)\,\Delta x \to \int f(x)\,dx$               | Lz, Lim |
| 2   | definite-integral                | L    | Signed area, properties, exact values from sum formulas                          |         |
| 3   | accumulation-functions           | E    | $A(x) = \int_a^x f$ grows at rate $f(x)$: FTC part 1 (backlog item)              |         |
| 4   | fundamental-theorem              | L    | Antiderivatives, FTC part 2, evaluation                                          |         |
| 5   | practice-antiderivatives-and-ftc | P    | Basic antiderivatives, definite integrals, derivatives of accumulation functions |         |
| 6   | substitution                     | E    | Change of variable as stretching the axis; $du = g'(x)\,dx$                      | Lz      |
| 7   | practice-substitution            | P    | Indefinite and definite substitution                                             |         |
| 8   | net-change-and-average-value     | L    | Displacement against distance, average value, mean value theorem for integrals   |         |
| 9   | area-between-curves              | E    | Slices in $x$ or in $y$                                                          | Lz      |
| 10  | practice-applying-integrals      | P    | Net change, average value, areas                                                 |         |
| 11  | checkpoint                       | C    | All of the above plus a proof                                                    |         |

### Calculus 2

Six units, about 60 items.

1. **Integration techniques** (11): integration by parts (the product rule rectangle in reverse),
   trigonometric integrals and substitutions, partial fractions (rational functions revisited),
   numerical integration (trapezoid, Simpson, error bounds), improper integrals (Gabriel's horn).
   Threads: Lz, Lim.
2. **Applications of integration** (10): volumes by disks, washers and shells; arc length; surface
   area; work; center of mass; probability densities (a bridge to Probability). Lz: every quantity
   built as $\int (\text{piece})$ from a slice.
3. **Differential equations** (10): slope fields, separable equations ($\frac{dy}{y} = k\,dx$ as a
   legitimate use of differentials), growth, decay and logistic models, Euler's method against the
   exact solution (backlog item), first-order linear equations with an integrating factor. Lz.
4. **Sequences and series** (12): sequences and $\varepsilon$-$N$ limits, partial sums, geometric
   series, convergence tests (integral, comparison, ratio, root, alternating), absolute and
   conditional convergence (rearrangement). Lim.
5. **Power and Taylor series** (11): Taylor polynomials converging to a function (backlog item), the
   remainder, radius of convergence, operating on series term by term, limits through series, and
   Euler's formula: $e^{ix}$ from the series and the spiral $\left(1 + \frac{i\pi}{n}\right)^n \to -1$.
   Lim, Lin.
6. **Parametric and polar** (8): parametric curves, $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, arc length,
   polar curves and their areas. Lz.

### Multivariable Calculus and Optimization

Five units, about 55 items. Needs 3D stages (phase 5) and leans on Linear Algebra (vectors,
matrices, eigenvalues) as a suggested prerequisite.

1. **Curves and surfaces in space** (8): 3D coordinates, dot and cross product as a recap from
   Linear Algebra, lines and planes, vector-valued functions (velocity, arc length, curvature).
2. **Partial derivatives** (12): surfaces and level curves, limits along paths, partial
   derivatives, tangent planes, the total differential $dz = f_x\,dx + f_y\,dy$, the chain rule
   in many variables (`backpropagation` linked as its application), gradient and directional
   derivatives, the Jacobian as the best linear map, implicit functions. Lz, Lin.
3. **Optimization** (11): critical points, the Hessian and the second derivative test through
   eigenvalues, convexity, gradient descent on a 2D loss surface with step size and momentum
   (backlog item, reused by Machine Learning), Newton's method in $n$ dimensions, Lagrange
   multipliers, least squares as an optimization. Lin.
4. **Multiple integrals** (11): double integrals as iterated sums, order of integration, polar,
   cylindrical and spherical coordinates, change of variables with $dA = |\det J|\,du\,dv$, the
   Gaussian integral, mass and probability. Lz.
5. **Vector calculus** (13): vector fields, line integrals (work and flux), conservative fields and
   potentials, Green's theorem, curl and divergence, surface integrals, the Stokes and divergence
   theorems, and differential forms with $\int_{\partial M} \omega = \int_M d\omega$ as the
   Leibniz thread's end point. Lz.

### Legacy items and wish list placement

- `derivative-as-limit`, `difference-quotients`, the derivatives checkpoint: Derivatives 1, 2, 13.
  `riemann-sums`: Integrals 1. The others are outside Calculus: `matrix-transformations` (Linear
  Algebra), `complex-multiplication` (Complex Numbers), `forward-pass`, `backpropagation`
  (Machine Learning, with the multivariable chain rule linked), `rag-pipeline` (AI Engineering).
- Euler's formula and the $(1 + \frac{i\pi}{n})^n$ spiral: Calculus 2, Power and Taylor series,
  linked from Complex Numbers.
- Limit techniques: the Limits thread (Limits 3, 5, 8 to 10; L'Hôpital; series).
- Line and surface integrals, Multivariable Calculus: Multivariable, Vector calculus.
- Differential equations: first-order in Calculus 2. A later Differential Equations course
  (second-order, systems through eigenvalues, phase portraits, Fourier and Laplace) after Linear
  Algebra and Multivariable.
- Outside Calculus (approved; detail them when those courses are outlined): complex numbers as
  plane maps (Complex Numbers), graph theory (Discrete Math, now core: DAGs, lineage, GNNs),
  fractals (Complex Numbers iteration, with Koch-style lengths from geometric series), topology
  (a later course after Multivariable, generalizing $\varepsilon$-$\delta$ to open sets).

## Limits unit plan

Folder `src/content/mathematics/calculus-1/limits/`. Core unit, 12 items in three batches, as in
the Calculus outline. The thread: a limit is about the neighbors of $a$, never $a$ itself; the
laws and three pieces of algebra evaluate it; continuity, growth rates and $\varepsilon$-$\delta$
make it precise. Item 1 starts the Leibniz thread with $\Delta x$, $\Delta y$ and a first
$\frac{\Delta y}{\Delta x} \to \frac{dy}{dx}$. Numerical limits live in `src/lib/math/limits.ts`
(`approachInputs`, `oneSidedLimit`, `limit`, tested): practice tests evaluate each prompt's own TeX
near the point (or far out) and compare with the stored answer.

Skills: `reading-limits`, `one-sided-limits`, `limits-at-infinity`, `evaluating-limits` (batch 1);
`standard-limits`, `continuity`, `growth-rates` (batch 2); `limit-definition` (batch 3).
Bisection, `lnGamma`, `largestDelta` (the best $\delta$ for an $\varepsilon$, by sampling and
bisection) and `thresholdN` (its $\varepsilon$-$N$ version) live in `src/lib/math/limits.ts`
(tested). The kit's `Band` draws the $\varepsilon$ band and the $\delta$ window across the view.

| #   | Item                            | Kind       | Skills                               | Content                                                                                                                                                                   | Status |
| --- | ------------------------------- | ---------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | approaching-a-value             | explore    | reading-limits                       | $\frac{x^3 - 1}{x - 1}$ near its hole from both sides, zoom, $f(1)$ undefined or different, $\frac{\Delta y}{\Delta x} = 3 + \Delta x$                                    | done   |
| 2   | one-sided-and-infinite          | explore    | one-sided-limits, limits-at-infinity | A jump with slider $k$, $\frac{1}{(x - 2)^m}$, $\frac{2x^2 - 3x}{x^2 + 1}$ far out, dominant terms in three degree cases                                                  | done   |
| 3   | limit-laws                      | lesson     | evaluating-limits                    | $f + g$, $fg$, $\frac{f}{g}$ near $1$; substitution; factor, rationalize ($\frac{x - 4}{\sqrt{x} - 2}$), combine fractions; $\frac{k}{0}$                                 | done   |
| 4   | practice-evaluating-limits      | practice   | all four                             | Substitution, factor, rationalize, combine fractions, piecewise one-sided, does it exist, infinite limits, at infinity, roots at infinity                                 | done   |
| 5   | squeeze-and-standard-limits     | explore    | standard-limits                      | $x \sin\frac{1}{x}$ squeezed by $\pm\lvert x \rvert$; three areas on the unit circle; $\cos x \le \frac{\sin x}{x} \le 1$; $\frac{b^h - 1}{h} \to \ln b$; $(1 + t)^{1/t}$ | done   |
| 6   | continuity                      | explore    | continuity                           | Three conditions; removable, jump, infinite, oscillating; piecewise constant $c$; IVT on $x^3 - x - 1$; bisection with a zooming view                                     | done   |
| 7   | practice-continuity-and-squeeze | practice   | continuity, standard-limits          | Piecewise constant, classify (piecewise, rational), squeeze bounds, sine, $e^u - 1$, $(1 + \frac{a}{x})^{bx}$, IVT root interval                                          | done   |
| 8   | growth-rates                    | lesson     | growth-rates                         | Semi-log scale (`powerOfTen` axis labels); $x^p$ against $2^x$; $\ln x$; $x!$ via `lnGamma`; a dominant-term ratio; big-O with $C$                                        | done   |
| 9   | epsilon-delta                   | explore    | limit-definition                     | $\frac{x^2}{4} + 1$ with $f(2) = 3$: band, window, the game, nearer side, a jump beats every $L$, $\varepsilon$-$N$ on $2 + \frac{6 \sin x}{x}$                           | done   |
| 10  | epsilon-delta-proofs            | lesson     | limit-definition                     | Scratch work then proof; $2x + 1$; $x^2$ with $\min(1, \frac{\varepsilon}{3})$ and why; the sum law with $\frac{\varepsilon}{2}$; no limit at a jump                      | done   |
| 11  | practice-limit-definition       | practice   | limit-definition, growth-rates       | Best $\delta$ (line, parabola), the min rule, $N$ at infinity, growth ratios, big-O constant, proofs (linear, quadratic)                                                  | done   |
| 12  | checkpoint                      | checkpoint | all                                  | 11 generators across the unit plus a self-graded proof (constant multiple law)                                                                                            | done   |

Notes for the next batches: stages keep a uniform scale, so a view that zooms far out (limits at
infinity) passes a coarser `step` to `Grid` and `Axes`. Lesson checks take decimals only (no
fractions), so their answers are chosen to be short decimals. Infinite limits in practice are
multiple choice ($\infty$, $-\infty$, $0$, does not exist).

### Revision after the self-review (2026-10-24, built and approved 2026-10-25)

A review of the whole unit against the owner's goals (see `ADDING_CONTENT.md`, section 0). All
items match the plan and the numbers in the text are right; these need fixing:

**Correctness (take-backs and missing conditions), first:**

1. `approaching-a-value/explanation.mdx:58-59` says $dx$ and $dy$ "are what the increments become
   in the limit". Read literally, the limit of $\Delta x$ is $0$, so this makes $dx = 0$, and
   $\frac{dy}{dx}$ would be $\frac{0}{0}$; Applications 1 then gives $dx$ any nonzero value and
   $dy = f'(x)\,dx$, which this sentence would have to retract. Keep the idea that $d$ recalls
   $\Delta$ and say what stays true at every level: $\frac{dy}{dx}$ is the limit of the ratio
   $\frac{\Delta y}{\Delta x}$, one symbol for now, and $dx$ and $dy$ get their own meaning later.
   The same item (`meta.ts:35`, `unit.ts:64`) speaks of a slope and $\Delta y = f(x) - L$ at the
   hole, where $f$ is undefined: use the filled-in curve $x^2 + x + 1$.
2. Composition and substitution are used (`squeeze-and-standard-limits/explanation.mdx:53`, the
   `exp-limit`, `sin-limit` and `compound-limit` generators) but never stated, and
   `continuity/explanation.mdx:23-24` credits compositions to the limit laws. State
   $\lim f(g(x)) = f(\lim g(x))$ for $f$ continuous there, and the change of variable $u = g(x)$
   with its condition ($u \to b$, $u \neq b$ near $a$). This is also where the choice of variable
   starts: the limit variable is a dummy, a precursor of the chain rule.
3. `epsilon-delta-proofs/explanation.mdx:79`: a jump of size $J$ is beaten by $\varepsilon < \frac{J}{2}$,
   not $\le$ (with $\varepsilon = \frac{J}{2}$ a function sloping into the jump stays within it).
4. `limit-laws/explanation.mdx:84`: "Substitute. A number is the answer" needs "when $f$ is
   continuous at $a$"; line 42 ("$\frac{0}{0}$ signals a factor $x - a$") holds for polynomial
   and rational cases only. State that a two-sided limit needs $f$ defined near $a$; the root
   law needs $L \ge 0$ with $f \ge 0$, not $L > 0$.
5. Smaller: `squeeze-and-standard-limits/explanation.mdx:59-80` defines $e$ twice without saying
   the two agree (point to Derivatives); `continuity` should say how "continuous wherever defined"
   and "infinite discontinuity at 1" fit together; `compound-limit` passes from integer $n$ to
   real $x$ without comment.

**Depth and real scenarios:**

6. Practice is mostly one-step. Add: $\infty - \infty$ with roots ($\sqrt{x^2 + ax} - x$), degree
   of the top higher at infinity, a $\frac{0}{0}$ limit that does not exist, $\frac{|x - a|}{x - a}$,
   difference of cubes, two techniques at once, squeeze where the learner builds the bounds
   ($x^2\cos\frac{1}{x}$, $\frac{\sin x}{x}$ at $\infty$), an oscillating discontinuity, the IVT for
   $\cos x = x$ and the number of bisection steps for an accuracy, $\varepsilon$-$\delta$ for
   $\frac{1}{x}$ or $\sqrt{x}$, a no-limit proof at a jump, and limits read from a graph (the
   `reading-limits` skill has none). The checkpoint gains one or two multi-step problems.
7. Real scenarios: average speed over shrinking intervals in `approaching-a-value` (ties to the
   `motion` lesson); compound interest made concrete in `squeeze-and-standard-limits` ($1 at
   100% compounded $n$ times, $(1 + \frac{r}{n})^n \to e^r$); machining tolerance as the meaning of
   the $\varepsilon$-$\delta$ game; the cost of removing $p\%$ of a pollutant,
   $C = \frac{kp}{100 - p} \to \infty$ as $p \to 100^-$, in `one-sided-and-infinite`.

Items 1 to 5 and 7 built on 2026-10-24, in the explanations (no new steps): item 1's increments
step fills the hole with $g(x) = x^2 + x + 1$ and its explanation gains a falling-stone speed
table; `limit-laws` gains "Compositions and a change of variable" (substitution works at $b$,
then the change of variable with $u \neq b$, the dummy variable) plus the conditions of item 4;
`continuity` states the composition rule with continuity at $b$ and reconciles the infinite
example; the squeeze item has the compound interest table, the real-variable squeeze for
$(1 + \frac{1}{x})^x$, and points to a new section in Derivatives `exp-log-and-trig-derivatives`
("Two descriptions of $e$ agree", by $\frac{\ln(1 + t)}{t} \to 1$); the pollutant cost and the
machined plate (area tolerance $0.1\ \text{cm}^2$) are paragraphs with numbers. The generators
`sin-limit`, `exp-limit` and `compound-limit` state the change-of-variable condition and the real
variable. MDX pitfall: a `\$` for dollars breaks MDX math parsing (`n is not defined`); write
"dollars" in words.

Item 6 built on 2026-10-25. New generators: `conjugate-at-infinity`, `top-higher-at-infinity`,
`zero-over-zero-exists` ($\frac{k|x - a|}{x - a}$, or a double root below that leaves
$\frac{k}{0}$), `difference-of-cubes`, `two-techniques` (conjugate, then a difference of squares)
and `table-limit` (the first `reading-limits` generator: a table with $f(a)$ as a decoy) in
`practice-evaluating-limits`; `build-squeeze` ($c + x^n \sin\frac{1}{x}$, $\frac{ax + \sin x}{bx}$
at $\infty$), `classify-oscillating` (`KINDS_OSC`), `bisection-steps` ($\cos x = x$ and four
other equations in `BISECT`) and `continuous-interest` in `practice-continuity-and-squeeze`;
`delta-reciprocal-root`, `machining-tolerance` (square plate or cube) and `proof-no-limit`
(self-graded) in `practice-limit-definition`. The checkpoint adds `conjugate-at-infinity` and
`two-techniques` (14 problems). Test note: the numerical two-sided `limit` is too noisy for
$x^n \sin\frac{1}{x}$, so those tests check the squeeze bound instead. The pollutant scenario has
no generator (it would be a one-step sign check).

Lint, typecheck and unit tests passed; committed locally only, at the owner's request (not pushed,
no e2e). Next session: run `pnpm e2e`, push and check the deploy, then the unit is done again,
pending the owner's review of the whole revision.

## Derivatives unit plan

Folder `src/content/mathematics/calculus-1/derivatives/`. Core unit, 14 items: three batches as
in the Calculus outline, plus `motion` from the revision. The thread: the derivative is the limit of secant slopes, so a curve
looks straight when zoomed in at a differentiable point; the rules come from that limit and from
pictures (a growing square, cube and rectangle, stretched number lines); implicit curves and
related rates use the same rules on equations. Leibniz notation: item 1 writes $\frac{dy}{dx}$ for
the limit of $\frac{\Delta y}{\Delta x}$ (one symbol, not yet a ratio; differentials come in
Applications 1), item 3 adds $\frac{d}{dx}$ as an operator, item 8 explains why the chain rule
looks like cancelling. Numerical derivatives (`derivative`, `secantSlope` in
`src/lib/math/calculus.ts`) verify every practice answer.

Skills: `secant-slope`, `definition` (kept from the legacy items), `derivative-graphs` (batch 1);
`basic-rules`, `transcendental-derivatives`, `chain-rule` (batch 2); `implicit-differentiation`,
`related-rates` (batch 3). Batches: 1 to 4 (two legacy items revised, the kit's `Box3D` for the
growing cube), 5 to 9, 10 to 13. The legacy checkpoint keeps its six problems, ordered last, until
batch 3 rebuilds it.

Batch 1 built on 2026-10-24 and reviewed by the owner; its two fixes (the missing explanation,
TeX in summaries) are done. Batch 2 built on 2026-10-24 and approved by the owner. Batch 3 built
and approved on 2026-10-24, with a revision to follow (below): item 10 adds rational exponents for $x < 0$ (odd
denominators) by implicit differentiation, and the checkpoint imports generators from items 2, 6,
9 and 12 and ends with a self-graded proof of the product rule. The power
rule is proved in steps, never stated beyond what is proved: whole $n$ (item 4), negative
integers at $x \neq 0$ (item 5, quotient rule), every real $n$ at $x > 0$ (item 7, by limits;
item 8 re-derives it with the chain rule). So fractional exponents are practiced in item 9, not
item 6. Notes for later units:
`MathLabel` anchors name the side the label goes to (`'e'` puts it right of the point). Stages
that zoom by changing `domain` pass `zoomedStep(1, z)` to `Grid` and `Axes`. `Box3D` draws
translucent boxes with the back faces first. `tangentPiece` and `linePiece` (`@/lib/math`) draw
tangent segments, vertical ones included.

| #   | Item                          | Kind       | Skills                                              | Content                                                                                                                                                                                                      | Status |
| --- | ----------------------------- | ---------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| 1   | derivative-as-limit           | lesson     | secant-slope, definition                            | Revised: $\frac{\Delta y}{\Delta x}$ with $\Delta x = h$, the limit, the tangent line equation, zooming in until the curve is straight, $f'(x_0)$ and $\frac{dy}{dx}$                                        | done   |
| 2   | difference-quotients          | practice   | secant-slope, definition, derivative-graphs         | The six legacy generators, $\frac{k}{x}$ and $\sqrt{x}$ from the definition (combine fractions, rationalize), a slope that makes a piecewise function differentiable                                         | done   |
| 3   | derivative-function           | explore    | derivative-graphs                                   | $f'$ traced point by point; reading signs and zeros; corner of $\lvert x \rvert$, cusp of $x^{2/3}$, vertical tangent of $\sqrt[3]{x}$; $\frac{d}{dx}$ as an operator                                        | done   |
| 4   | power-and-sum-rules           | explore    | basic-rules                                         | $x^2$ as a growing square, $x^3$ as a growing cube (3D), $(x + h)^n$ expanded, $nx^{n-1}$ against the slopes of $x^n$, linearity                                                                             | done   |
| 5   | motion                        | lesson     | motion                                              | Revision: a ball thrown upward; average velocity as a secant slope, the speedometer as the limit $v = \frac{ds}{dt}$; units in Leibniz notation; $a = \frac{d^2s}{dt^2}$, $f''$; speeding up or slowing down | done   |
| 6   | product-and-quotient-rules    | explore    | basic-rules                                         | Product rule as a growing rectangle; quotient rule from the same rectangle with a known area; negative powers                                                                                                | done   |
| 7   | practice-basic-rules          | practice   | basic-rules                                         | Power (whole and negative), sum, product, quotient, both rules from values, tangent lines                                                                                                                    | done   |
| 8   | exp-log-and-trig-derivatives  | explore    | transcendental-derivatives                          | $e^x$ is its own slope, $b^x$ with $\ln b$; $\sin' = \cos$ on the unit circle; $\ln$ as the inverse of $e^x$; $x^r$ for real $r$                                                                             | done   |
| 9   | chain-rule                    | explore    | chain-rule                                          | Composed stretching of number lines; $\frac{dy}{dx} = \frac{dy}{du}\frac{du}{dx}$ and why it looks like cancelling; the proof that handles $\Delta u = 0$                                                    | done   |
| 10  | practice-chain-rule           | practice   | chain-rule, transcendental-derivatives, basic-rules | Exponential, log and trig derivatives, fractional exponents, chains with every rule so far                                                                                                                   | done   |
| 11  | implicit-and-inverse          | lesson     | implicit-differentiation                            | Implicit curves, slope of an inverse as the reciprocal, $\arcsin$, $\arctan$, logarithmic differentiation, rational exponents                                                                                | done   |
| 12  | related-rates                 | lesson     | related-rates                                       | Linked quantities differentiated in $t$                                                                                                                                                                      | done   |
| 13  | practice-implicit-and-related | practice   | implicit-differentiation, related-rates             | Implicit slopes, inverse derivatives, related rates                                                                                                                                                          | done   |
| 14  | checkpoint                    | checkpoint | all                                                 | Rebuilt for the whole unit, plus a self-graded proof                                                                                                                                                         | done   |

### Revision after the batch 3 review (done and approved 2026-10-24)

The owner approved batch 3's visualizations on 2026-10-24 and asked for more real-world
scenarios where they add value, motion (position, velocity, time), and the choice of variable in
Leibniz notation (see `DECISIONS.md`). The self-review found the same gaps: items 1 to 9 use no
real situation, motion and higher derivatives appear nowhere in Calculus 1 before Integrals, and
"differentiate in $y$" is never shown. Build these as one batch, then the unit is done:

1. **New lesson `motion`** (order 5, after `power-and-sum-rules`; later items shift by one, ids
   unchanged): position $s(t)$ of a moving object, average speed over a trip against the
   speedometer reading as the limit; $v = \frac{ds}{dt}$ and $a = \frac{dv}{dt} = \frac{d^2s}{dt^2}$;
   units as a reading of Leibniz notation (meters per second is "change in meters over change in
   seconds"); speeding up or slowing down from the signs of $v$ and $a$; a ball thrown upward,
   $s(t) = v_0t - 4.9t^2$. Introduces $f''$ and $\frac{d^2y}{dx^2}$ (Applications 4 extends them
   to concavity). Practice: motion generators in `practice-basic-rules` (velocity and
   acceleration at a time, when the object stops, highest point).
2. **Item 1** (`derivative-as-limit`): one paragraph tying the average rate to average speed and
   the derivative to the speedometer, pointing to `motion`.
3. **Item 7** (`exp-log-and-trig-derivatives`): $\frac{dP}{dt} = kP$ as growth proportional to
   size (population, continuous interest), the real reason $e^x$ matters.
4. **Item 8** (`chain-rule`): rates that multiply with units, for example a hiker's temperature
   $\frac{dT}{dt} = \frac{dT}{dh}\,\frac{dh}{dt}$ (degrees per meter times meters per minute), and
   one paragraph on backpropagation as the chain rule through layers (links the ML thread and the
   `backpropagation` visualization). A practice generator for the hiker type.
5. **Item 10** (`implicit-and-inverse`): a step "differentiate in $y$": at the circle's vertical
   tangents $\frac{dy}{dx}$ fails but $\frac{dx}{dy} = -\frac{y}{x}$ works; $\frac{dx}{dy} =
   1/\frac{dy}{dx}$ where both exist, the inverse rule in Leibniz form. An explanation section on
   which variable to differentiate in, and why. Practice: a "find $\frac{dx}{dy}$" generator.
6. **Item 11** (`related-rates`): two more examples, a person walking away from a streetlight
   (the shadow's tip moves faster than the person, by similar triangles) and two cars leaving a
   crossing at right angles (both legs change). Captions say "differentiate in $t$" and point back
   to item 10. Practice: shadow and two-cars generators; the checkpoint may swap `ladder` for one.

Done on 2026-10-24 already: the readout size toggle (labels too small to read).

Built on 2026-10-24 as planned, with these choices: a new skill `motion` (practiced in
`practice-basic-rules` with `motion-rates`, `motion-rest`, `highest-point`); new terms
`velocity`, `acceleration`, `second-derivative`; item 8's hiker became the generator
`rates-with-units` (hiker or fuel use), and its backpropagation paragraph says that with many
neurons the paths add up (the many-variable chain rule), so nothing is taken back later; item 10's
step `in-y` and generator `dx-dy` (a third of the problems at a vertical tangent); item 11's
cars start apart (B 7 km north when A leaves), since two cars leaving together give a constant
$\frac{dD}{dt}$; generators `shadow` and `two-cars`; the checkpoint swaps `ladder` for
`two-cars`. Item 7's growth paragraph uses $e^{kt} = (e^k)^t$, since the chain rule comes later.
`Axes` gained `formatX` for scaled time axes. The owner approved the revision on 2026-10-24;
the unit is done.

## Applications of derivatives unit plan

Folder `src/content/mathematics/calculus-1/applications-of-derivatives/`. Core unit, 11 items in
three batches, as in the Calculus outline. The thread: the derivative is local information (a
slope at a point), and this unit turns it into global facts about a function (where it rises,
where it peaks, how it bends) and into tools (linear approximation, optimization, L'Hôpital,
Newton). The mean value theorem is the bridge from local to global: the increasing test that item 2
uses is proved in item 3, and item 2 says so where it states it (with its conditions). Numerical
derivatives and sampling verify every practice answer, as in Derivatives.

**Threads.**

- **Leibniz notation (Lz).** Item 1 makes $dx$ and $dy$ variables of their own: $dx$ is any change
  in $x$ (a real number, not an "infinitely small" one), and $dy = f'(x)\,dx$ is the change along
  the tangent. So $\frac{dy}{dx}$, so far one symbol for a limit, is also a true quotient of
  differentials when $dx \neq 0$ (an added view, nothing taken back; the term `leibniz-notation`
  said "for now one symbol"). $\Delta y = dy + \varepsilon\,dx$ with $\varepsilon \to 0$ is what
  "differentiable" means. The choice of variable: $dA = 2\pi r\,dr$ takes differentials in $r$.
  Item 4 reads $\frac{d^2y}{dx^2}$ as the rate of change of the slope. Item 6 differentiates the
  quantity being optimized in the variable that the constraint leaves free, after eliminating the
  others, and says why that variable.
- **Linear approximation (Lin).** Item 1: the tangent is the best linear fit (the only line whose
  error is small compared with $dx$), and the error shrinks like $dx^2$ when $f''$ exists (shown
  numerically, proved with the Taylor remainder in Calculus 2, said so). Item 4: concave up means
  the tangent lies below the curve, so the linear estimate is low. Item 8: L'Hôpital as the ratio of
  two linear approximations. Item 9: Newton's method follows the tangent to its root. The
  explanation of item 1 points ahead to gradient descent, which trusts the linear approximation for
  a small step.
- **Limits (Lim).** Item 8: L'Hôpital's rule with its conditions, the forms $0 \cdot \infty$,
  $\infty - \infty$, $1^\infty$, $0^0$, $\infty^0$ through logarithms, back to
  $(1 + \frac{1}{n})^n \to e$, and why $\frac{\sin x}{x}$ by L'Hôpital is circular (its derivative
  needs that limit, Limits item 5).

**Rules stated with their conditions.** Fermat's theorem needs differentiability at the point; the
extreme value theorem needs a continuous function on a closed, bounded interval (stated, its proof
uses the completeness of the real numbers and belongs to a later analysis course, said so); Rolle
and the mean value theorem need continuity on $[a, b]$ and differentiability on $(a, b)$; the
second derivative test is inconclusive when $f''(c) = 0$; an inflection point needs a change of
concavity, not only $f'' = 0$ ($x^4$); L'Hôpital needs an indeterminate form, $g' \neq 0$ near $a$
and a limit of $\frac{f'}{g'}$ (when that limit does not exist, the rule says nothing: $\frac{x +
\sin x}{x}$); Newton's method converges fast from a good start, and can cycle or diverge.

**Real scenarios.** Item 1: a measured radius with an error, $dA = 2\pi r\,dr$ as the ring around a
disk (square centimeters from centimeters times centimeters), relative error $\frac{dA}{A} = 2
\frac{dr}{r}$; $\sqrt{4.1}$ by hand; $\sin\theta \approx \theta$ for a pendulum (explanation).
Item 2: a drug's concentration in the blood $C(t) = a\,t\,e^{-kt}$ (mg/L over hours), its peak
at a critical point and its lowest value at an endpoint. Item 3: average speed checks on a
highway (section control): 160 km in 1.5 hours means the speedometer read
$106.7\ \text{km/h}$ at some instant. Item 4: cumulative cases in an outbreak (logistic), the
inflection point where new cases per day peak. Item 6: an open box from a sheet, a can with the
least metal (and why real cans differ), the lifeguard's fastest path (refraction), and the mean as
the number that minimizes squared error (the first loss function, a link to Machine Learning).
Item 8: continuous compounding $\left(1 + \frac{r}{n}\right)^{nt} \to e^{rt}$. Item 9: how a
calculator finds $\sqrt{a}$ (Newton on $x^2 - a$ is the Babylonian method), and Newton on $f'$ as
a first optimizer (Multivariable, then ML). Practice items reuse these as generators.

Skills: `linear-approximation`, `extrema`, `mean-value-theorem`, `concavity` (batch 1);
`optimization` (batch 2); `lhopital`, `newtons-method` (batch 3). Batches: items 1 to 5, 6 to 7,
8 to 11 (with the self-review of the whole unit). Every explore and lesson gets a `code.mdx`
(NumPy for samples, SymPy for exact values).

| #   | Item                         | Kind       | Skills                   | Content                                                                                                                                                                                                                                       | Status |
| --- | ---------------------------- | ---------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | linear-approximation         | explore    | linear-approximation     | $\sqrt{x}$ at $4$: the tangent as a fit, zoom; $dx$, $dy$ against $\Delta y$; the error over $dx^2$ tends to $\frac{\lvert f''(a) \rvert}{2}$; any other slope leaves an error of order $dx$; the ring $dA = 2\pi r\,dr$                      | done   |
| 2   | extrema                      | explore    | extrema                  | Local extrema; Fermat by one-sided secants; critical points ($x^3$, $\lvert x \rvert$); the first derivative test with a sign chart; the closed interval method with draggable ends; no maximum on an open interval or with a jump            | done   |
| 3   | mean-value-theorem           | explore    | mean-value-theorem       | Rolle (a chord with equal heights); the MVT as a tilted Rolle, proved by subtracting the secant; $\lvert x \rvert$ fails; the section speed check; $f' = 0$ means constant, $f' > 0$ means increasing, same derivative means a constant apart | done   |
| 4   | concavity-and-sketching      | explore    | concavity                | Slopes that increase; $f''$ and $\frac{d^2y}{dx^2}$; inflection points and $x^4$; the second derivative test; $f$, $f'$, $f''$ together; sketching $\frac{4x}{x^2 + 1}$; the logistic outbreak curve                                          | done   |
| 5   | practice-curve-analysis      | practice   | all four                 | Linear estimates, error from differentials, critical points, classify, intervals of increase, inflection, absolute extrema, MVT $c$, concavity at a point, a drug's peak time                                                                 | done   |
| 6   | optimization                 | lesson     | optimization             | Model (variables, constraint, one variable left, its interval), then optimize; the box, the can, the lifeguard, the mean as least squares; checks                                                                                             | done   |
| 7   | practice-optimization        | practice   | optimization             | Fences, boxes, cans, distance from a point to a curve, revenue, least squares of a constant, with interval endpoints checked                                                                                                                  | done   |
| 8   | lhopital                     | explore    | lhopital                 | Two linear approximations near $a$; $\frac{0}{0}$ and $\frac{\infty}{\infty}$; conditions and a failure; $0 \cdot \infty$, $1^\infty$ by logarithms; compounding to $e^{rt}$; the circular $\frac{\sin x}{x}$; Cauchy's MVT                   | done   |
| 9   | newtons-method               | explore    | newtons-method           | Tangents to a root; digits double (quadratic convergence); $\sqrt{a}$ the Babylonian way; failures (flat tangent, a cycle, $\sqrt[3]{x}$ diverging); Newton on $f'$ to find a minimum                                                         | done   |
| 10  | practice-lhopital-and-newton | practice   | lhopital, newtons-method | Every indeterminate form, when the rule does not apply, Newton steps and iterations                                                                                                                                                           | done   |
| 11  | checkpoint                   | checkpoint | all                      | Generators from items 5, 7 and 10, plus a self-graded proof: if $f' = g'$ on an interval, $f - g$ is constant (by the MVT)                                                                                                                    | done   |

Batch 1 (items 1 to 5) built on 2026-11-17 and approved by the owner on 2026-11-18, with the unit plan. Choices made while
building: item 1's error and best-fit steps zoom with $dx$ (the view scales by $\frac{1.6}{dx}$),
so $dx$ keeps its length on screen and the gap visibly fades; the ring step is a diagram with
units in the readouts. Items 2 and 4 share the cubic $\frac{1}{4}x^3 - \frac{3}{2}x^2 +
\frac{9}{4}x + 1$ (critical points $1$ and $3$, inflection at $2$); item 3 reuses the cubic of
`derivative-function`. The speed check uses a made-up but smooth trip whose speed stays positive.
Practice has 12 generators, each verified in `problems.test.ts` by sampling or numerical
derivatives (no formula from the generator is reused). Every explore has a `code.mdx`.

Batch 2 (items 6 and 7) built on 2026-11-18 and approved by the owner on 2026-11-19. Choices made while
building: the lesson's diagrams and the graph of the objective share one stage through a new kit
piece, `plotBox` (`src/lib/math`) with `PlotBoxAxes` (`src/viz-kit`), which fits a graph into a box
with its own scales. The can holds $330\ \text{cm}^3$ and is compared with a real can ($r \approx 3.3$,
$1.5$ percent more metal, the flat minimum). The lifeguard's best entry point comes from sampling
($T'(x) = 0$ has no tidy solution), and its readouts show both sides of Snell's law. The mean step
draws each misfit as a square, so $S(c)$ is their total area; the explanation compares the median
and links to Backpropagation. Practice has 6 generators (fence, box, can, closest point, profit
with an optional price cap, least squares), several with the answer at an end of the interval,
each verified by sampling the objective in `problems.test.ts`. New terms: `objective-function`,
`least-squares`.

Batch 3 (items 8 to 11) built on 2026-11-19 and approved by the owner the same day. Choices made while
building: L'Hôpital uses $\frac{\ln x}{x^2 - 1}$ at $1$ for its first three steps; the third
draws the curve of pairs $(g(x), f(x))$, where the chord from the origin has slope
$\frac{f}{g}$ and Cauchy's theorem gives a parallel tangent (the proof of the $\frac{0}{0}$ case,
and a Leibniz moment: $\frac{df}{dg}$ with differentials in $x$). The $\frac{\infty}{\infty}$
case is stated, its proof left to analysis (said so). Limits item 5 already drew
$(1 + t)^{1/t} \to e$, so the compounding step adds the logarithm $\frac{\ln(1 + rh)}{h} \to r$
with a rate slider. Steps whose graphs need different scales draw in stage units with scaled tick
labels. Newton's method has a pure helper `newtonIterates` (`src/lib/math/calculus.ts`, tested);
its digits step is a bar chart of correct decimals (1.7, 3.8, 8.0, 16.5 from $2.6$ in exact
arithmetic, as the code shows); the Babylonian step draws rectangles of area $a$ turning into a
square. Practice has 12 generators (seven limit families with several forms each, compounding in
dollars, four Newton problems and a choice on how Newton behaves), each verified numerically or by
bisection in `problems.test.ts`. The checkpoint has 13 problems: 5 from item 5, 2 from item 7, 5
from item 10, and the proof. New terms: `lhopitals-rule`, `cauchy-mean-value-theorem`,
`newtons-method`, `quadratic-convergence`; the Limits term `indeterminate-form` now mentions the
rule.

### Self-review of the whole unit (2026-11-19, reviewed by the owner the same day)

Checked against `ADDING_CONTENT.md` section 0 and this plan. Every rule is stated with its
conditions (Fermat, the extreme value theorem, Rolle, the MVT, the second derivative test,
inflection, L'Hôpital, Newton), the three threads advance as planned (Lz: $dx$ and $dy$, the
choice of variable in optimization, $\frac{df}{dg}$ in item 8, the Newton step as a $dx$; Lin:
item 1 to Newton and gradient descent; Lim: every form and the circular $\frac{\sin x}{x}$), and
nothing taught is taken back. Gaps, none of them a correctness issue. The owner kept gaps 1 and 2 as they are (no change) and
accepted gap 3, to build in its own session; after it the unit is done:

1. **Quadratic convergence is shown but never practiced.** Add a generator to item 10: given
   $e_n$ and $\frac{f''(r)}{2f'(r)}$, estimate $e_{n+1}$, or count the correct decimals after one
   more step.
2. **No proof in practice beyond the checkpoint's.** Add a self-graded proof to item 10:
   Cauchy's mean value theorem from Rolle, or the $\frac{0}{0}$ case of L'Hôpital from Cauchy.
3. **Newton's method has one real scenario in practice** (square roots). Add one where no formula
   exists, for example the interest rate of a loan from its payment
   ($P = \frac{Lr}{1 - (1 + r)^{-n}}$, solved for $r$).
   Done 2026-11-19: `newton-loan-rate` in item 10 (a payment rounded to cents, Newton on the
   cleared form $h(r) = Lr - P(1 - (1 + r)^{-n})$ from $r_0 = 0.01$, verified by bisection; the
   hint names the second root $r = 0$ and why the start on its right avoids it). The unit is done.

Notes. Existing terms: `maximum-minimum` (absolute extremes, Functions) and
`increasing-decreasing` (Functions) are linked, not redefined. New terms: `differential`,
`linearization` (item 1); `local-extremum`, `critical-point`, `fermats-theorem`,
`first-derivative-test`, `extreme-value-theorem` (item 2); `rolles-theorem`, `mean-value-theorem`
(item 3); `concavity`, `inflection-point`, `second-derivative-test` (item 4).

## Integrals unit plan

Drafted on 2026-11-26 and approved by the owner the same day as drafted (review decisions at the
end). Folder
`src/content/mathematics/calculus-1/integrals/`. Core unit, 12 items in three batches: the
outline's 11 plus one exploration, `antiderivatives` (open question 1). The thread: a total is a
limit of sums of small pieces $f(x)\,\Delta x$; read as a function of its upper end, that total
grows at rate $f$, so totals come from antiderivatives (the fundamental theorem), and the same
idea measures net change, averages and areas between curves. It closes two promises made earlier:
`motion` (from acceleration back to velocity and position) and `mean-value-theorem` (antiderivatives
differ by a constant, $+ C$). Every practice answer is verified by a different route: definite
integrals by numerical integration (`integrate`), antiderivatives by numerical derivatives at
sampled points, areas by integrating $\lvert f - g \rvert$ numerically.

Colors: the integrand $f$ blue, strips and slices yellow (as in the legacy `riemann-sums`), the
exact area teal, area below the axis red with a $-$ label (sign never by color alone), the
accumulation function $A$ and antiderivatives $F$ green, the $u$-axis of a substitution purple.

**Threads.**

- **Leibniz notation (Lz).** Item 1: $\int$ is a long S for "sum" and $dx$ comes from $\Delta x$;
  $\int_a^b f(x)\,dx$ is one symbol for the limit, read as "add the pieces $f(x)\,dx$". Item 3:
  the variable of integration is a dummy ($\int_a^x f(t)\,dt$, the letter does not matter, the
  bound $x$ does), and $dA = f(x)\,dx$ is the differential of Applications item 1 applied to $A$.
  Item 5: the indefinite integral $\int f(x)\,dx$ names the family of antiderivatives, and the
  fundamental theorem is why the same sign serves both meanings (an added view, nothing taken
  back). Item 7: $du = g'(x)\,dx$ is the differential in $x$; Leibniz notation makes substitution
  look like algebra on differentials, and the substitution theorem (the chain rule read backward)
  is what makes that algebra valid. Item 10, the choice of variable: slices in $x$ give
  $dA = (\text{top} - \text{bottom})\,dx$, slices in $y$ give $dA = (\text{right} -
  \text{left})\,dy$, and each item says why it picked its variable.
- **Limits (Lim).** The integral is a limit of sums (items 1 and 2: exact values from
  $\sum k$, $\sum k^2$, $\sum k^3$ and $n \to \infty$); the proof of the fundamental theorem is a
  squeeze on $\frac{A(x + h) - A(x)}{h}$ (item 3); the average value is the limit of the mean of
  $n$ equally spaced samples (item 9).
- **Linear approximation (Lin).** Item 3: $A(x + h) - A(x) \approx f(x)\,h$, so the best linear fit
  of $A$ at $x$ has slope $f(x)$; that is the fundamental theorem seen as a linearization.
  Item 1 states the error rates of the rules (left and right like $\frac{1}{n}$, midpoint and
  trapezoid like $\frac{1}{n^2}$) with their condition ($f''$ continuous) and says the proofs come
  in Calculus 2 (Numerical integration).

**Rules stated with their conditions.**

- Integrable (item 2): a function continuous on $[a, b]$, or bounded with finitely many jumps, has
  an integral, and every choice of sample points and of strip widths (as long as the widest strip
  shrinks to $0$) gives the same limit. Stated; the proof needs the completeness of the real
  numbers and belongs to a later analysis course, said so (as the extreme value theorem did). A
  function that jumps everywhere (1 on rationals, 0 elsewhere) has no Riemann integral: one
  sentence, so "every function has an area" is never implied.
- Fundamental theorem, part 1 (item 3): if $f$ is continuous on an interval containing $a$, then
  $A(x) = \int_a^x f(t)\,dt$ is differentiable with $A'(x) = f(x)$. At a jump of $f$, $A$ has a
  corner (shown), so the condition matters.
- Antiderivatives (item 4): on an interval, two antiderivatives differ by a constant (the MVT
  corollary); on a domain made of several intervals each piece has its own constant
  ($\ln\lvert x \rvert$, the example `mean-value-theorem` already gives with $\frac{1}{x}$). The
  power rule holds for $n \ne -1$; $n = -1$ gives $\ln\lvert x \rvert$.
- Fundamental theorem, part 2 (item 5): if $f$ is continuous on $[a, b]$ and $F' = f$ there, then
  $\int_a^b f = F(b) - F(a)$, proved from part 1 and the MVT corollary. The trap
  $\int_{-1}^{1} \frac{1}{x^2}\,dx$: the formula gives $-2$ for a positive integrand, because
  $\frac{1}{x^2}$ is not continuous (not even bounded) on $[-1, 1]$; such integrals are improper
  integrals, Calculus 2, said so.
- Substitution (item 7): $\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$ when $g'$ is
  continuous on $[a, b]$ and $f$ is continuous on the values of $g$; $g$ need not be one-to-one
  (shown with a $g$ that turns back). Symmetry: odd integrands on $[-a, a]$ give $0$, even ones
  twice the half, both by $u = -x$.
- Net change (item 9): $\int_a^b F'(x)\,dx = F(b) - F(a)$ when $F'$ is continuous. Distance is
  $\int \lvert v \rvert\,dt$, displacement $\int v\,dt$. The mean value theorem for integrals needs
  $f$ continuous; proved from the extreme value theorem and the intermediate value theorem.
- Area between curves (item 10): the area is $\int_a^b \lvert f - g \rvert\,dx$; where the curves
  cross, split the interval, or the signed parts cancel.

**Real scenarios** (only where they add meaning):

- Item 1: a car's distance from speedometer readings taken every minute (km/h times hours gives
  km); `np.trapezoid` on sampled sensor data in `code.mdx`.
- Item 2: net water flow into a tank in liters, a negative rate when it drains (signed area with
  units).
- Item 3: water stored in a reservoir from its inflow rate; cumulative cases of the logistic
  outbreak of Applications item 4, now built from new cases per day. A preview: in Probability
  the cumulative distribution function is an accumulation function of a density.
- Item 4: motion backward, closing the promise in `motion`: $a = -9.8$ gives $v = v_0 - 9.8t$ and
  $s = s_0 + v_0t - 4.9t^2$, the constants fixed by the initial values.
- Item 5: none needed beyond evaluation; the trap is the point.
- Item 7: a change of units is a substitution: a rate in liters per minute integrated over hours
  ($u = 60t$ stretches the axis, the total is the same). The density $x e^{-x^2/2}$ (a preview of
  Probability) as an exact integral.
- Item 9: an elevator's displacement against the distance it travels; energy in kWh from a power
  curve in kW (an electricity bill); a day's average temperature from a temperature curve, against
  the mean of hourly readings.
- Item 10: the Lorenz curve and the Gini coefficient (twice the area between $y = x$ and the curve,
  a data link: income inequality, also used for model evaluation in ML); a region bounded by
  $x = y^2$ where slices in $y$ are simpler.
- Practice: trips, tanks, energy, elevators, Gini, temperatures; the rest plain math.

Skills: `riemann-sums` (kept id), `definite-integral`, `antiderivatives`, `fundamental-theorem`,
`substitution`, `net-change-and-average`, `area-between-curves`. Terms (the glossary has
`riemann-sum`, `definite-integral`, `differential`, `leibniz-notation`, `velocity`; they are
linked, and `definite-integral` gets the conditions of item 2): `sigma-notation`, `integrand`,
`signed-area`, `integrable`, `accumulation-function`, `variable-of-integration`,
`fundamental-theorem-of-calculus`, `antiderivative`, `indefinite-integral`, `initial-value`,
`substitution-rule`, `net-change-theorem`, `average-value`, `mean-value-theorem-for-integrals`,
`lorenz-curve`, `gini-coefficient`.

Library and kit. `src/lib/math/calculus.ts` has `riemannPieces`, `riemannSum` and `integrate`
(Simpson). Added: `sumOfPowers(n, p)` (exact, $p \le 3$) and `accumulate(f, a, xs)` (values of
$A$ on a grid), with tests against brute-force sums and `integrate`. Kit: a filled region between
two functions or a function and the axis, with the part below drawn in the negative color
(`SignedArea` in `math-plot`, reusing `Band` if it fits), and two graphs stacked on one stage
($f$ above, $A$ below, sharing the $x$-axis) through `plotBox`. Every exploration and lesson gets
a `code.mdx` (NumPy for sums and `np.trapezoid`, SymPy for exact integrals and `integrate(f, x)`
returning one antiderivative without $+ C$, which the text points out).

| #   | Item                             | Kind       | Skills                                                  | Content                                                                                                                                                                                                                                                                                                                       | Status |
| --- | -------------------------------- | ---------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | riemann-sums (legacy)            | explore    | riemann-sums                                            | Revised, visual kept: sigma notation with the strips indexed; sample points and the four rules; error rates with their condition; the trip from speed samples; the limit and the notation $\int_a^b f(x)\,dx$ (S for sum, $dx$ from $\Delta x$)                                                                               | built  |
| 2   | definite-integral                | lesson     | definite-integral                                       | Signed area (below the axis counts negative); integrable functions, unequal strips; $\int_0^b x\,dx$ and $\int_0^b x^2\,dx = \frac{b^3}{3}$ from $\sum k$ and $\sum k^2$ (pictures of the sums); linearity, adding intervals, reversed bounds, bounds $m(b - a) \le \int \le M(b - a)$; areas from geometry; the tank; checks | built  |
| 3   | accumulation-functions           | explore    | fundamental-theorem                                     | $A(x) = \int_a^x f(t)\,dt$ with a draggable $x$ and $A$ drawn below; $A$ falls where $f < 0$; the strip $f(x)\,h$ and the squeeze, so $A' = f$ (FTC part 1); a jump in $f$ gives a corner in $A$; moving $a$ shifts $A$; $\int_a^{g(x)}$ and the chain rule; the reservoir, cumulative cases                                  | built  |
| 4   | antiderivatives                  | explore    | antiderivatives                                         | The family $F + C$ as vertical shifts with equal slopes; one initial value picks one curve; $\ln\lvert x \rvert$ with two constants; the table from the derivative rules (power for $n \ne -1$, $\frac{1}{x}$, $e^x$, $\sin$, $\cos$, $\sec^2$, $\frac{1}{1 + x^2}$); motion from $a$ to $v$ to $s$                           | built  |
| 5   | fundamental-theorem              | lesson     | fundamental-theorem, antiderivatives                    | FTC part 2 proved from part 1; $[F]_a^b$; the indefinite integral and why one sign serves both; areas by evaluation (the sum work of item 2 in one line); the $\frac{1}{x^2}$ trap; $\frac{d}{dx}\int_{g(x)}^{h(x)} f$; checks                                                                                                | built  |
| 6   | practice-antiderivatives-and-ftc | practice   | definite-integral, antiderivatives, fundamental-theorem | Riemann sums from a table, sums to limits, signed areas from geometry, properties, antiderivatives, initial value problems (motion), definite integrals, derivatives of accumulation functions, when FTC does not apply (choice), a self-graded proof ($\frac{d}{dx}\int_a^{g(x)} f = f(g(x))\,g'(x)$)                        | built  |
| 7   | substitution                     | explore    | substitution                                            | The chain rule backward; the $x$-axis mapped onto the $u$-axis, a strip of width $dx$ onto one of width $du = g'(x)\,dx$; new bounds for definite integrals; a $g$ that turns back; odd and even integrands; units changed by $u = 60t$; when no substitution works ($e^{-x^2}$)                                              | built  |
| 8   | practice-substitution            | practice   | substitution                                            | Indefinite and definite substitution (powers, exponentials, trig, logarithms), choosing $u$, symmetry, units, a self-graded proof (odd integrand on $[-a, a]$ gives $0$)                                                                                                                                                      | built  |
| 9   | net-change-and-average-value     | lesson     | net-change-and-average                                  | Net change $\int F' = F(b) - F(a)$; displacement against distance $\int \lvert v \rvert$ (the elevator); kWh from kW; average value as the limit of sample means; MVT for integrals proved; temperatures; checks                                                                                                              | built  |
| 10  | area-between-curves              | explore    | area-between-curves                                     | Slices $dA = (f - g)\,dx$; curves that cross (split, or signed parts cancel); slices in $y$ for $x = y^2$ and why that variable; the Lorenz curve and the Gini coefficient                                                                                                                                                    | built  |
| 11  | practice-applying-integrals      | practice   | net-change-and-average, area-between-curves             | Displacement and distance, net change in context (tanks, energy), average value and the MVT $c$, areas in $x$ and in $y$, crossing curves, a Gini coefficient, a self-graded proof (MVT for integrals)                                                                                                                        | built  |
| 12  | checkpoint                       | checkpoint | all                                                     | Generators from items 6, 8 and 11, plus a self-graded proof: FTC part 2 from part 1 (with the MVT corollary)                                                                                                                                                                                                                  | built  |

**Batches.** 1: items 1 to 4 (with `sumOfPowers`, `accumulate`, `SignedArea` and the stacked
graphs). 2: items 5 to 8. 3: items 9 to 12, then the self-review of the whole unit. Each batch is
one session.

**Batch 1 (built 2026-11-26, approved by the owner the same day without changes).** Every item has a `code.mdx` (NumPy and SymPy), outputs
from real runs. Library (`src/lib/math/integrals.ts`, with tests): `sumOfPowers`, `accumulate`,
`signedRegions` (the pieces of the region between two graphs, cut at the crossings); `plotBox`
gained `invert` and `stackPlotBoxes` (boxes that share the x scale). Kit: `SignedArea` (teal above,
red below; takes a box's `map`) and `PlotPanel` (grid and axes inside a box, the x-axis at
$y = 0$). Terms: `sigma-notation`, `integrand`, `signed-area`, `integrable`,
`accumulation-function`, `variable-of-integration`, `fundamental-theorem-of-calculus` (part 1;
item 5 extends the summary with part 2), `antiderivative`, `initial-value`; `riemann-sum` and
`definite-integral` got unequal strips and the conditions.

- `riemann-sums` (6 steps, legacy visual kept): added `sigma` (four strips with $x_0, \dots, x_4$
  and their terms labeled, $S_4$ written on the stage) and `trip` (speed
  $90(1 - e^{-t/2})$ km/h, ten readings, left sum $11.21$ km against $12.02$; the stage is scaled
  so stage area reads in km). The `limit` step writes the sum turning into $\int$. Explanation:
  sigma notation and the dummy index, error bounds with $f'$ and $f''$ continuous (proofs in
  Calculus 2), the notation (long S, $dx$ from $\Delta x$, the differential deferred to item 3).
- `definite-integral` (8 steps, each with a check): signed area of $x - 1$ with $b$ draggable; the
  tank ($20 - 4t$ L/min, net $32$ L); unequal random strips on a function with one jump ("New
  strips"); the staircase for $\sum k$ with the dashed second copy; $x^2$ with $\sum k^2$;
  adding intervals with $c$; bounds $m(b - a)$ and $M(b - a)$ (purple and orange dashed
  rectangles); the half disk. The explanation proves $\sum k^2$ by telescoping
  $(k + 1)^3 - k^3$ and $\sum k^3 = (\sum k)^2$ by the L-shaped bands of a square, in words.
- `accumulation-functions` (7 steps): $f$ above and $A$ below on `stackPlotBoxes` (not zoomable);
  the area so far traced; the turns of $A$ at the roots of $f$; the strip squeezed between the
  least and greatest $f$ with the tangent of slope $f(x)$; a jump and its corner; moving $a$
  (dashed $A$ for $a = 0$); the upper end $x^2$ with the chain rule measured against
  $2x\,f(x^2)$; cumulative cases of the logistic outbreak. FTC part 1 proved; the linear
  approximation and the differential $dA = f(x)\,dx$ as two readings.
- `antiderivatives` (5 steps): the family $\frac{x^3}{3} - x + C$ with parallel tangents; a
  draggable initial value; $\ln\lvert x \rvert$ with $C_1$ and $C_2$; the table (power with
  $n$ from $-3$ to $3$, $n = -1$ giving $\ln\lvert x \rvert$, then $e^x$, $\sin$, $\cos$,
  $\sec^2$, $\frac{1}{1 + x^2}$; slope of $F$ measured against $f$); motion with $v_0$ and $s_0$.

**For the review:** the $\sum k^2$ "pyramid" and the $\sum k^3$ square are proofs in the
explanation (telescoping, L-shaped bands), not stage pictures; the stage shows the staircase and
the strips under $x^2$. The stacked graphs of item 3 turn off pan and zoom.

**Batch 2 (built 2026-11-26, approved by the owner on 2026-12-03 without changes).** Items 5 to 8; the two items with a stage have a
`code.mdx` (SymPy and NumPy, outputs from real runs). Library: expression answers take
`upToConstant` (`src/lib/practice`), so an indefinite integral is accepted with or without
$+ C$; a $C$ that multiplies $x$ is rejected, and the shown answer ends in $+ C$. Kit: `Strips`
(the rectangles of a Riemann sum) moved from `definite-integral` into `math-plot`. Terms:
`indefinite-integral`, `substitution-rule`; `fundamental-theorem-of-calculus` now states part 2.
Fixed on the way: the heading "Motion backward" in `antiderivatives` had merged with its
paragraph.

- `fundamental-theorem` (lesson, 6 steps, each with a check): `proof` ($A$ and
  $F = \frac{x^3}{3} + 1$ side by side, both rises drawn, the constant $F - A$ in a readout);
  `evaluate` ($[F]_a^b$ of $x^2 - 2x$, the two parts cancel at $b = 3$); `sums` (right sums of
  $x^2$ against $\frac{b^3}{3}$); `indefinite` (the family $\sin x + C$ and the area function
  from a draggable $a$: its constant $-\sin a$ never reaches $\sin x + 2$, so the family is larger
  than the set of area functions); `trap` ($\frac{1}{x^2}$ on $[-1, 1]$, area outside
  $(-\varepsilon, \varepsilon)$ against the $-2$ of the formula); `moving`
  ($\int_x^{x^2} \frac{1}{t}\,dt$, the strip gained at the top and the one lost at the bottom).
  FTC part 2 proved from part 1 and the MVT corollary.
- `practice-antiderivatives-and-ftc` (10 generators): speed readings (left, right, trapezoid),
  a sum to its limit, signed areas from geometry (triangles, part of a disk, $\lvert x - c \rvert$),
  the rules from given integrals, indefinite integrals (2 or 3 terms from the table), initial
  value problems (a cart's velocity and position, $F$ from $F'$ and a value), definite integrals,
  $G'(x_0)$ for accumulation functions with no elementary antiderivative (moving upper, lower and
  both bounds), when the theorem applies (choice), and a self-graded proof of
  $\frac{d}{dx}\int_a^{g(x)} f = f(g(x))\,g'(x)$.
- `substitution` (7 steps; two plot boxes of equal scale, $x$ above and $u$ below, purple
  mapping lines): `chain`, `strip` (a strip and its image, equal areas exactly), `bounds`,
  `turn-back` ($u = \frac{x^2}{2}$ on $[-1, 2]$: the pass down is red and cancels), `symmetry`
  (odd above, even below), `units` (L/min against L/h, $u = 60t$), `no-formula` ($e^{-x^2}$ and
  its accumulation function, approaching $\frac{\sqrt{\pi}}{2}$). The substitution rule proved
  from both parts of FTC; choosing $u$ with four worked cases ($\tan x$ included).
- `practice-substitution` (10 generators): powers of $mx + c$, a power of an inner polynomial,
  exponentials, trigonometric integrands ($\tan x$ included), logarithms, definite integrals with
  new bounds, choosing $u$ (choice), odd and even parts, a change of units (a pump in L/min over
  hours), and a self-graded proof that odd integrands give $0$.

**For the review:** the indefinite-integral answers accept any constant, so typing $+ C$ is
optional (the solution always shows it). In `substitution`, the two boxes share one scale only
in the steps where areas are compared; `units` and `no-formula` use their own scales.

**Batch 3 (built 2026-12-03, approved by the owner on 2026-12-17 without changes, with the self-review; unit done).** Items 9 to 12; the two items with a stage have a
`code.mdx` (SymPy and NumPy, outputs from real runs). No new library or kit pieces: the lesson
reuses `stackPlotBoxes`, `PlotPanel`, `SignedArea`, `Strips` and `signChanges`; the region in $y$
is `SignedArea` with a map that swaps the axes. Skills: `net-change-and-average`,
`area-between-curves`. Terms: `net-change-theorem`, `average-value`,
`mean-value-theorem-for-integrals`, `lorenz-curve`, `gini-coefficient`.

- `net-change-and-average-value` (lesson, 6 steps, each with a check; a rate on top and its
  quantity below, as in `accumulation-functions`): `net-change` (bikes at a station, arrivals
  minus departures, the signed parts labeled with their sizes), `elevator` (up 24 m, a stop, down
  9 m: displacement 15 m, distance 33 m), `energy` (a home's power in kW and the meter $E(t)$ in
  kWh), `average` (temperature readings from 6:00 to 18:00, their mean against
  $\bar{T} = 14 + \frac{6\sqrt{2}}{\pi}$; a full day would give exactly 14 for any $n \ge 2$,
  which hides the convergence), `mvt` (the points $c$ with $T(c) = \bar{T}$ as $a$ and $b$ move),
  `secant` (the average of $v$ as the secant slope of $s$, the tangents at $c$ parallel to it: the
  two mean value theorems name the same $c$). MVT for integrals proved from the extreme and
  intermediate value theorems, with a jump that shows why continuity is needed.
- `area-between-curves` (6 steps): `slices` ($4x - x^2$ above $x$, a draggable slice
  $dA = (f - g)\,dx$), `shift` (both curves moved down, the area stays $\frac{9}{2}$),
  `crossing` ($\frac{x^3}{4}$ and $x$; a switch between $f - g$, signed total $0$, and
  $\lvert f - g \rvert$, area $2$), `split-x` and `slices-y` (the region between $x = y^2$ and
  $x = y + 2$: two integrals in $x$, one in $y$), `lorenz` ($L(p) = p^k$, $G = \frac{k - 1}{k + 1}$).
  The explanation links Gini to $2\,\text{AUC} - 1$ in ML and says Gini impurity is different.
- `practice-applying-integrals` (12 generators): displacement and distance, net change (a tank,
  a battery), energy and average power, average values (polynomial, $\sin$, temperature), the $c$
  of the MVT for integrals, area between a parabola and a line, area in $y$, curves that cross,
  choosing the slices (choice), Gini from $p^k$ and from a quadratic, Gini from quintile shares,
  and a self-graded proof of the MVT for integrals.
- `checkpoint` (14 problems): six generators from item 6, two from item 8, five from item 11, and
  a self-graded proof of FTC part 2 from part 1.

**Self-review of the unit (2026-12-03), against the plan and `ADDING_CONTENT.md` section 0.**
Rules are stated with their conditions throughout (integrability, both parts of the theorem, the
$\frac{1}{x^2}$ trap, substitution, net change, the MVT for integrals); nothing is taken back
later. Threads: Leibniz notation runs from $dx$ as $\Delta x$ (item 1) through $dA = f(x)\,dx$,
the indefinite integral, $du = g'(x)\,dx$, to slices in $x$ and in $y$; limits from the sums
(items 1, 2) to the squeeze of FTC part 1 and the average as a limit of sample means; linear
approximation in the error rates (item 1) and FTC as a linearization (item 3). Real scenarios
are in every exploration and lesson but item 5 (by plan). Three gaps were found and fixed in the
same batch: item 9 did not read the net change as a sum of differentials ($dB = r(t)\,dt$, now
in the explanation); practice never asked the learner to choose the variable of the slices (the
`choose-variable` generator); Gini was practiced only from formulas, not from data (the
`gini-table` generator, trapezoids over quintile shares, verified by the mean absolute
difference). No open gaps.

**For the review:** the lesson's `average` and `mvt` steps use 6:00 to 18:00 rather than the full
day, for the reason above. In `area-between-curves`, the second curve $g$ is orange (blue is
$f$, teal the area, yellow the slices).

**Review decisions (2026-11-26).** The owner kept every question as drafted: twelve items, the
legacy `riemann-sums` revised with two added steps, the sum formulas proved in item 2, and the
Gini coefficient in item 10. The questions as asked:

1. **Twelve items.** `antiderivatives` is its own exploration between the two parts of the
   fundamental theorem, so the family $F + C$, the table and motion backward get a picture before
   FTC part 2 uses them. The alternative is the outline's 11, with antiderivatives inside
   `fundamental-theorem`. Recommended: 12.
2. **The legacy `riemann-sums`.** Keep its four steps and visual, add a step for sigma notation and
   one for the trip from speed samples, and revise the explanation (notation, conditions, error
   rates). Recommended as drafted.
3. **Sum formulas.** $\sum k$, $\sum k^2$ and $\sum k^3$ are proved with pictures in item 2
   (staircase, pyramid, the square of $\sum k$) and used once for exact areas; after FTC they are
   not needed again. Recommended: keep them (the limit of sums is the definition; one exact
   computation makes it concrete).
4. **Gini in item 10.** The Lorenz curve is a data and ML link (Gini impurity is a different
   quantity, said so to avoid the mix-up). Recommended: keep it.
