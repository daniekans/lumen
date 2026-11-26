# Linear Algebra plan

Outline, threads and unit plans for Linear Algebra. Part of
[LEARNING_PLATFORM.md](../LEARNING_PLATFORM.md).

## Status

Outline approved by the owner on 2026-10-18, as drafted: eight units, the dot product in unit 1
(revisited as duality in unit 7), and 3D from Vectors 6 on. The review decisions are at the end
of the outline. Units are built in order; the Vectors unit (plan below) is done, its revision approved on
2026-10-25. Linear maps and matrices (plan below) was approved on 2026-10-25; batch 1 was
reviewed on 2026-10-25, batch 2 (items 5 to 8, each with a code walkthrough) approved on
2026-11-07, and batch 3 (items 9 to 12) approved on 2026-11-09 without changes, which closes the
unit. The Determinants unit plan (below, 9 items) was drafted on 2026-11-19 and approved by the
owner the same day as drafted; batch 1 (items 1 to 3) was built and approved the same day
without changes; batch 2 (items 4 to 6) was built and approved the same day without changes; batch 3 (items 7 to 9) and the self-review of the unit were built the same day and
approved by the owner on 2026-11-26 without changes, which closes the unit.

## Depth and threads

Core depth, as in Calculus: the geometric picture first (a matrix is a function of space, in the
spirit of 3Blue1Brown's "Essence of linear algebra"), then the computation, then proofs, carried
to the level Machine Learning and Multivariable Calculus need (projections, eigenvalues, SVD,
PCA). It runs alongside Calculus 1 and does not depend on it. Threads:

- **Map (M).** A matrix is a linear map, and every operation has a geometric meaning: $A\mathbf{x}$
  moves a vector, $AB$ composes, $\det A$ scales volume, $A^{-1}$ undoes, $A^T$ is the map seen from
  the row side, eigenvectors are the directions the map only stretches.
- **Two pictures (P).** $A\mathbf{x}$ as a combination of columns and as dot products with rows.
  The column picture leads to span, column space and rank; the row picture to equations, null space
  and orthogonality. The four fundamental subspaces join them.
- **Basis (B).** Coordinates depend on the basis. Change of basis, then the basis that makes a map
  simplest: eigenvectors diagonalize, orthonormal bases make projections easy, and the SVD picks the
  best basis on both sides. PCA is the SVD of a data table.
- **Toward ML (ML).** Feature vectors and cosine similarity (unit 1), a layer $W\mathbf{x} + \mathbf{b}$
  (unit 2), regression as a projection (unit 7), PCA and low-rank approximation (unit 8). The
  Jacobian in Multivariable Calculus is "the best linear map", which links this course to the
  linear approximation thread in [calculus.md](calculus.md).

Code lessons (phase 6) fit here first: almost every item has a short NumPy counterpart (`A @ v`,
`np.linalg.solve`, `np.linalg.eig`, `np.linalg.svd`). Plan the code view when phase 6 starts.

**3D (phase 5).** Span in space, 3D maps, volume, the cross product and projections onto planes
need 3D stages. Phase 5 built them (`Stage3D`, SVG with an orbit camera) on 2026-10-18 for
Vectors 6, the first 3D item.

**Legacy item.** `matrix-transformations` (folder `linear-transformations/`) becomes item 2 of
Linear maps and matrices. Keep the visual (including `MatrixView`, which may move to `ui`), and
revise text, steps and its two skills to fit the unit. The determinant part moves to Determinants.
The folder `linear-transformations/` is renamed to `linear-maps/` (with a redirect). The item has its own
Replay button in the dock, which the page's Replay (steps header) now covers; drop it then. (Done
2026-10-25 in batch 1 of Linear maps and matrices.)

## Linear Algebra outline

Eight units, about 90 items. Kinds: E explore, L lesson, P practice, C checkpoint.

**1. Vectors and linear combinations** (11 items)

| #   | Item                           | Kind | Content                                                                                                                                                                   | Threads |
| --- | ------------------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | vectors                        | E    | Arrow and list of numbers as one object; tip-to-tail addition; scaling, negatives; a row of a table as a vector in $\mathbb{R}^n$                                         | ML      |
| 2   | linear-combinations            | E    | $a\mathbf{v} + b\mathbf{w}$ with sliders, reaching any point; when the two are parallel, only a line                                                                      | P       |
| 3   | vector-algebra                 | L    | Componentwise rules and why they match the arrows; the eight properties; length $\lVert\mathbf{v}\rVert$, unit vectors, distance                                          | P       |
| 4   | practice-vector-arithmetic     | P    | Combinations, lengths, unit vectors, distances, solving $a\mathbf{v} + b\mathbf{w} = \mathbf{u}$ in 2D                                                                    |         |
| 5   | dot-product                    | E    | $\mathbf{v} \cdot \mathbf{w}$ as projection length times length; angle and $\cos\theta$; orthogonal; cosine similarity of feature vectors                                 | P, ML   |
| 6   | span-and-independence          | E    | Span of one, two, three vectors in 3D (line, plane, space); a dependent vector adds nothing; redundancy as a combination equal to $\mathbf{0}$                            | P       |
| 7   | lines-and-planes               | L    | $\mathbf{p} + t\mathbf{v}$ and $\mathbf{p} + s\mathbf{v} + t\mathbf{w}$; normal form $\mathbf{n} \cdot (\mathbf{x} - \mathbf{p}) = 0$; spans as planes through the origin | P       |
| 8   | practice-dot-and-span          | P    | Dot products, angles, orthogonality, in the span or not, independence of 2 or 3 vectors, plane equations                                                                  |         |
| 9   | basis-and-coordinates          | E    | $\hat{\imath}, \hat{\jmath}$; another basis draws another grid and gives the same arrow other coordinates                                                                 | B       |
| 10  | practice-basis-and-coordinates | P    | Coordinates in a given basis (2D, 3D), is it a basis                                                                                                                      |         |
| 11  | checkpoint                     | C    | All of the above plus a proof (adding a vector outside the span keeps a set independent)                                                                                  |         |

**2. Linear maps and matrices** (12 items; legacy item 2)

| #   | Item                            | Kind | Content                                                                                                                                                          | Threads |
| --- | ------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | linear-maps                     | E    | Grid lines stay straight, parallel, evenly spaced, origin fixed; $T(a\mathbf{v} + b\mathbf{w}) = aT(\mathbf{v}) + bT(\mathbf{w})$; maps that fail (shift, bend)  | M       |
| 2   | matrix-transformations (legacy) | E    | Revised: columns are where $\hat{\imath}$ and $\hat{\jmath}$ land; reading a matrix from a picture and back                                                      | M       |
| 3   | matrix-vector-product           | L    | $A\mathbf{x}$ as a combination of columns and as row dot products; shapes $m \times n$; a layer $W\mathbf{x} + \mathbf{b}$                                       | P, ML   |
| 4   | practice-matrix-vector          | P    | Products, matrix from a described map, image of a vector, is this map linear                                                                                     |         |
| 5   | gallery-of-maps                 | E    | Rotation, reflection, shear, scaling, projection onto a line; what each does to areas and lengths                                                                | M       |
| 6   | composition                     | E    | Matrix multiplication as doing one map after another (backlog item); $AB \ne BA$ shown                                                                           | M       |
| 7   | matrix-multiplication           | L    | Column by column, row times column, associativity from composition, identity, transpose rules; a sparse product as a join and a group by                         | M, P    |
| 8   | practice-matrix-products        | P    | Products, powers of a rotation, composing described maps, transposes                                                                                             |         |
| 9   | maps-in-3d                      | E    | $3 \times 3$ maps on a 3D grid; rotations about an axis; non-square maps ($\mathbb{R}^3 \to \mathbb{R}^2$ projection, $\mathbb{R}^2 \to \mathbb{R}^3$ embedding) | M       |
| 10  | kernel-and-image-preview        | E    | What a map squashes to $\mathbf{0}$ and what it can reach; first look at rank as the dimension of the image                                                      | M, P    |
| 11  | practice-maps                   | P    | Classify maps, image dimension, matrices of 3D rotations and projections                                                                                         |         |
| 12  | checkpoint                      | C    | All of the above plus a proof (composition of linear maps is linear, so $AB$ is its matrix)                                                                      |         |

**3. Determinants** (8 items; the unit plan proposes 9)

| #   | Item                      | Kind | Content                                                                                                           | Threads |
| --- | ------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | area-scaling              | E    | $\det A$ as the factor by which the unit square's area changes; sign as orientation; $0$ as collapse              | M       |
| 2   | volume-in-3d              | E    | The unit cube becomes a parallelepiped; $3 \times 3$ determinant as signed volume; collapse to a plane            | M       |
| 3   | computing-determinants    | L    | $ad - bc$ from the parallelogram; cofactor expansion; row operations and what each does to $\det$                 |         |
| 4   | practice-determinants     | P    | $2 \times 2$, $3 \times 3$, triangular, after row operations, find $k$ so that $\det = 0$                         |         |
| 5   | product-rule              | E    | $\det(AB) = \det A \det B$ as scaling twice; $\det A^{-1} = \frac{1}{\det A}$; $\det A^T = \det A$                | M       |
| 6   | cross-product             | L    | $\mathbf{v} \times \mathbf{w}$ as the vector whose length is the parallelogram's area, via a determinant; normals | M       |
| 7   | practice-volume-and-cross | P    | Areas and volumes, cross products, normals to planes, the product rule                                            |         |
| 8   | checkpoint                | C    | All of the above plus a proof (a matrix with two equal columns has $\det = 0$)                                    |         |

**4. Systems and inverses** (12 items)

| #   | Item                     | Kind | Content                                                                                                                               | Threads |
| --- | ------------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | two-pictures-of-a-system | E    | $A\mathbf{x} = \mathbf{b}$ as lines (planes) meeting and as a combination of columns hitting $\mathbf{b}$; none, one, infinitely many | P       |
| 2   | elimination              | E    | Row operations step by step, pivots, back substitution; the system's picture stays the same solution                                  |         |
| 3   | row-echelon-form         | L    | Echelon and reduced echelon form, free variables, the solution set as particular plus null directions                                 | P       |
| 4   | practice-elimination     | P    | Solve $2 \times 2$ and $3 \times 3$ systems, count solutions, parametric solution sets                                                |         |
| 5   | inverse-matrices         | E    | $A^{-1}$ undoes the map; exists exactly when $\det A \ne 0$; $(AB)^{-1} = B^{-1}A^{-1}$ as undoing in reverse order                   | M       |
| 6   | computing-inverses       | L    | Gauss-Jordan on $[A \mid I]$; the $2 \times 2$ formula; why software solves instead of inverting                                      |         |
| 7   | practice-inverses        | P    | Inverses, solve with an inverse, invertible or not                                                                                    |         |
| 8   | lu-factorization         | L    | Elimination recorded as $A = LU$; one factorization, many right sides (what `np.linalg.solve` does)                                   |         |
| 9   | column-and-null-space    | E    | Column space as everything reachable, null space as everything sent to $\mathbf{0}$; rank and nullity                                 | P       |
| 10  | rank-nullity             | L    | $\text{rank} + \text{nullity} = n$; the invertible matrix theorem as one list of equivalent statements                                | P       |
| 11  | practice-rank-and-spaces | P    | Rank, bases for column and null space, consistency of $A\mathbf{x} = \mathbf{b}$                                                      |         |
| 12  | checkpoint               | C    | All of the above plus a proof (null space is a subspace; solution sets differ by null vectors)                                        |         |

**5. Vector spaces and change of basis** (about 10): abstract vector spaces (polynomials and
functions as vectors, a link to Fourier series), subspaces, basis and dimension in general,
coordinates relative to a basis, the change of basis matrix, a map in another basis as
$P^{-1}AP$ (same map, new coordinates), the four fundamental subspaces and their dimensions. B, P.

**6. Eigenvalues and eigenvectors** (about 13): directions that are only scaled (backlog item), the
characteristic polynomial, trace and determinant as sum and product of eigenvalues, eigenbasis and
diagonalization, powers $A^k$ (Fibonacci, Markov chains and PageRank, linked from Discrete Math
graphs), complex eigenvalues as rotation and scaling (linked from Complex Numbers), dynamical
systems $\mathbf{x}_{k+1} = A\mathbf{x}_k$ (a preview of systems of differential equations),
symmetric matrices and the spectral theorem, quadratic forms and positive definite matrices (used
by the Hessian in Multivariable). M, B.

**7. Orthogonality and least squares** (about 11): the dot product revisited as a $1 \times n$
matrix (duality), orthogonal complements and the row space, projection onto a line then onto a
subspace ($P = A(A^TA)^{-1}A^T$), least squares and the normal equations, linear regression as a
projection (the first Machine Learning seed), orthonormal bases and orthogonal matrices (lengths
and angles kept), Gram-Schmidt and $A = QR$. P, B, ML.

**8. SVD and PCA** (about 10): rotate, stretch, rotate (backlog item), the SVD from $A^TA$,
singular values as the map's stretches, rank-$k$ approximation (an image compressed), the
pseudo-inverse and least squares again, the condition number and why some systems lose digits,
PCA on a small data set (covariance matrix, explained variance, a suggested link to Probability),
low-rank structure in ML (embeddings, low-rank adapters). B, ML.

### Wish list and backlog placement

- Backlog items: span of two vectors (Vectors 2, 6), matrix multiplication as composition (Linear
  maps 6), eigenvectors (Eigen 1), change of basis (Vector spaces), dot product as projection
  (Vectors 5, Orthogonality), SVD (SVD 1).
- Complex numbers as plane maps: a complex number $a + bi$ acts as the matrix
  $\begin{bmatrix} a & -b \\ b & a \end{bmatrix}$; linked from Eigen (complex eigenvalues). The
  full topic stays in Complex Numbers.
- Graph theory: adjacency matrices and PageRank in Eigen, linked to Discrete Math.
- Fourier series: functions as vectors in Vector spaces; orthogonal functions in Orthogonality.

### Review decisions (2026-10-18)

1. **Scope.** Eight units, about 90 items, as drafted. Units 5 and 7 keep their size.
2. **Dot product in unit 1.** It is introduced in Vectors 5 as projection length times length,
   with angles and cosine similarity, and Orthogonality extends it (a $1 \times n$ matrix,
   duality). Nothing said in unit 1 is taken back later; unit 7 only adds a second view. This
   follows the owner's rule for every course: introduce an idea correctly and expand it later, never
   simplify it in a way a later item has to correct.
3. **3D early.** 3D first appears at Vectors 6 (span in space). Phase 5 starts right before that
   item, as the next step after the unit's first batch.

### Wish list and backlog placement

- Backlog items: span of two vectors (Vectors 2, 6), matrix multiplication as composition (Linear
  maps 6), eigenvectors (Eigen 1), change of basis (Vector spaces), dot product as projection
  (Vectors 5, Orthogonality), SVD (SVD 1).
- Complex numbers as plane maps: a complex number $a + bi$ acts as the matrix
  $\begin{bmatrix} a & -b \\ b & a \end{bmatrix}$; linked from Eigen (complex eigenvalues). The
  full topic stays in Complex Numbers.
- Graph theory: adjacency matrices and PageRank in Eigen, linked to Discrete Math.
- Fourier series: functions as vectors in Vector spaces; orthogonal functions in Orthogonality.

### Open questions for the review

1. **Eight units, about 90 items.** Is the scope right, or should units 5 (Vector spaces) and 7
   (Orthogonality) be leaner?
2. **Dot product in unit 1** (for cosine similarity and the row picture early), revisited as
   duality in unit 7. The alternative (3Blue1Brown's order) introduces it only after maps.
3. **Phase 5 timing.** 3D first appears at Vectors 6. The alternative is to keep units 1 and 2 in
   the plane and gather 3D items into a later batch.

## Vectors and linear combinations unit plan

Folder `src/content/mathematics/linear-algebra/vectors/`. Core unit, 11 items in three batches, as
in the outline. The thread: a vector is an arrow and a list at once; adding and scaling give linear
combinations; length, the dot product and span measure and describe them; a basis turns the
weights into coordinates. Components are written $(3, 1)$ in text and as columns in display
formulas. Colors: $\mathbf{v}$ blue, $\mathbf{w}$ yellow, sums and results teal.

Skills: `vector-arithmetic`, `vector-length`, `linear-combinations` (batch 1); `dot-product`,
`span-and-independence`, `lines-and-planes` (batch 2); `basis-coordinates` (batch 3).
Practice answers use the `vector` answer kind (ordered components, typed as `(3, -1)` or a
column), added for this unit. `src/lib/math/vector.ts` has n-dimensional helpers (`addN`, `dotN`,
`normN`, `simplifySqrt`); `tex.vector` and `tex.root` write vectors and simplified roots.

| #   | Item                           | Kind       | Skills                                               | Content                                                                                                                                                                                | Status |
| --- | ------------------------------ | ---------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | vectors                        | explore    | vector-arithmetic                                    | Arrow and components, the same vector from any tail, tip to tail, either order (parallelogram), scaling with $c$, $\mathbf{w} - \mathbf{v}$, rows of a table and their average         | done   |
| 2   | linear-combinations            | explore    | linear-combinations                                  | $a\mathbf{v} + b\mathbf{w}$ with sliders, reach $\mathbf{u} = (3, 4)$ (drag the tip, weights by Cramer), the slanted grid of whole weights, $\mathbf{w}$ turning parallel: only a line | done   |
| 3   | vector-algebra                 | lesson     | vector-arithmetic, vector-length                     | Componentwise rules, the eight rules (grouping as two routes), length by Pythagoras in $\mathbb{R}^n$, $\lVert c\mathbf{v} \rVert$, unit vectors, distance, triangle inequality        | done   |
| 4   | practice-vector-arithmetic     | practice   | all three                                            | Combinations (2D, 3D), solve $c\mathbf{x} + \mathbf{v} = \mathbf{w}$, exact lengths, unit vectors (whole lengths), distances, a missing component, weights of a target                 | done   |
| 5   | dot-product                    | explore    | dot-product                                          | Projection length times length; $\cos\theta$; orthogonality; cosine similarity of feature vectors; Cauchy-Schwarz and the triangle inequality in $\mathbb{R}^n$ (item 3 promises it)   | done   |
| 6   | span-and-independence          | explore    | span-and-independence                                | First 3D item: span of one, two, three vectors (line, plane, space); a dependent vector adds nothing; a combination equal to $\mathbf{0}$                                              | done   |
| 7   | lines-and-planes               | lesson     | lines-and-planes                                     | $\mathbf{p} + t\mathbf{v}$, $\mathbf{p} + s\mathbf{v} + t\mathbf{w}$, normal form $\mathbf{n} \cdot (\mathbf{x} - \mathbf{p}) = 0$, spans as planes through the origin (3D)            | done   |
| 8   | practice-dot-and-span          | practice   | dot-product, span-and-independence, lines-and-planes | Dot products, angles, orthogonality, in the span or not, independence of 2 or 3 vectors, plane equations                                                                               | done   |
| 9   | basis-and-coordinates          | explore    | basis-coordinates                                    | $\hat{\imath}, \hat{\jmath}$; another basis draws another grid (item 2's grid, now named) and gives the same arrow other coordinates                                                   | done   |
| 10  | practice-basis-and-coordinates | practice   | basis-coordinates                                    | Coordinates in a given basis (2D, 3D), is it a basis                                                                                                                                   | done   |
| 11  | checkpoint                     | checkpoint | all                                                  | All of the above plus a self-graded proof (adding a vector outside the span keeps a set independent)                                                                                   | done   |

Batches: 1 is items 1 to 4 (2D only), approved by the owner on 2026-10-18. Batch 2 is items 5 to 8,
built on 2026-10-18 together with phase 5 (`Stage3D`, see `ARCHITECTURE.md`, Drawing), approved
by the owner on 2026-10-18; the 3D polish that followed that review (depth cue, fades, hover links,
sway, views, pulses) is applied to items 6 and 7. Item 5 is 2D; items 6 and 7 are the first 3D
items. Batch 3 is items 9 to 11, built on 2026-10-19 and approved by the owner
on 2026-10-19 without changes.

Batch 2 notes: span uses $\mathbf{v} = (1, 2, 0)$, $\mathbf{w} = (-1, 0, 2)$ and a third vector
$\mathbf{u}$ in white (the neutral `vc.fg`, so the item keeps three hues); its in-plane step turns
the camera edge on and back. Lines and planes uses the plane $x + 2y + 2z = 6$ through $(2, 0, 2)$
along $(2, -1, 0)$ and $(0, 1, -1)$. The cross product is not used before Determinants: normals
are given or checked with dot products. Practice item 8 has eight generators (dot product, angle,
orthogonal $k$, projection, in the span, independent, plane equation, line meets plane), verified
by an independent rank computation in `problems.test.ts`.

Batch 3 notes: basis and coordinates reuses item 2's $\mathbf{v}$, $\mathbf{w}$ as
$\mathbf{b}_1 = (2, 1)$, $\mathbf{b}_2 = (-1, 2)$ and $\mathbf{x} = (3, 4)$ (coordinates
$(2, 1)$); the basis morphs from $\hat{\imath}, \hat{\jmath}$, $\mathbf{b}_2$ turns to $(1, 3)$ and
then to $-\frac{1}{2}\mathbf{b}_1$; its 3D step uses $(2, -1, 0)$, $(0, 1, 1)$, $(-1, 0, 1)$ and
$\mathbf{x} = (-3, 2, 2)$, chosen because they read well from the home camera. `basisCoords`
(`mat2.ts`) and `basisCoords3`, `det3` (`vec3.ts`) solve for coordinates. New terms: `basis`,
`standard-basis`, `coordinates`. The legacy term `basis-vectors` (unit Linear transformations)
overlaps `standard-basis`: merge it when Linear maps and matrices is built. The checkpoint has 14
problems (13 from the three practice sets and a self-graded proof that adding a vector outside the
span keeps a set independent).

### Revision after the self-review (2026-10-24; items 1 to 5 and 7 to 9 built 2026-10-25)

A review of the unit against the owner's goals (see `ADDING_CONTENT.md`, section 0). All 11
items match the plan and the rigor is mostly good; these need fixing. Do them before or together
with batch 1 of Linear maps and matrices, since that unit revises `matrix-transformations`.

**Correctness (take-backs), first:**

1. `vectors/explanation.mdx:72` and `meta.ts:23` ("a length and a direction, nothing else")
   clash with the zero vector and with vectors such as polynomials in Vector spaces: say "an
   arrow in $\mathbb{R}^2$ or $\mathbb{R}^3$". The glossary entry (`unit.ts:48`) becomes "a vector in
   $\mathbb{R}^n$ is an ordered list".
2. `vector-algebra/explanation.mdx:37` ("anything that obeys these eight rules counts as a vector")
   omits closure under addition and scaling.
3. `linear-combinations/meta.ts:29` reads as if every point lies on the whole-number grid: say
   every point has exactly one pair $(a, b)$, whole or not, and add the one-line reason
   (the $2 \times 2$ system has a nonzero determinant) to the explanation.
4. `lines-and-planes/explanation.mdx:159` states the converse of the normal form without proof:
   if $\mathbf{x} - \mathbf{p} \perp \mathbf{n}$ but is off the plane, the three vectors span
   $\mathbb{R}^3$, so $\mathbf{n} \perp \mathbf{n}$ and $\mathbf{n} = \mathbf{0}$.
5. Wording: "only when" to "exactly when" (`dot-product/meta.ts:50`), "for nonzero vectors"
   (`dot-product/meta.ts:38`), a nonzero vector spans a line (`span-and-independence/meta.ts:24`);
   the "components share one ratio" solution text breaks with zero components
   (`practice-dot-and-span/problems.ts` near 271, `practice-basis-and-coordinates/problems.ts:157`):
   solve from a nonzero component, then check the rest.
6. Legacy `matrix-transformations` (fix with Linear maps): a rotation does not change shapes
   (`explanation.mdx:51`); the area factor is $|\det A|$, $\det A$ being signed (`meta.ts:34`);
   basis colors to match `basis-and-coordinates`.

**Status (2026-10-25).** Built: 1 to 5, 7 and 9 (text and captions; item 9's food mix is a
new last step `mix` in `linear-combinations`, food A $= \mathbf{v} = (2, 1)$ and food B
$= (0.5, 2)$ in units of 10 g, weights clamped at $0$, the cone shaded; the other scenarios are
explanation sections: house distances and standardization, a basket bill and an exam score
$\mathbf{w} \cdot \mathbf{x} + b$ with $\mathbf{w} = (0.5, 0.3)$, $b = -4$, unit embeddings,
a rent table with one-hot columns, a drone at constant velocity, the exam model's decision
boundary). Item 8 built the same day: `in-span` became `span-weights` (find $(a, b)$),
`independent` became `dependence` (a relation $a\mathbf{v} + b\mathbf{w} + \mathbf{u} = \mathbf{0}$,
or $k$ that makes two vectors dependent), `is-basis` became `basis-k` ($k$ that stops three
vectors of space being a basis, or a third vector of the plane from the other two); new
`plane-normal` (parametric to $ax + by + cz = d$, no cross product, which the unit does not
teach), `normal-to-parametric` (a missing component of the point or a direction),
`feature-vectors` (cosine of word counts in $\mathbb{R}^5$, distance of standardized houses in
$\mathbb{R}^4$) and `proof-short` (the four proofs, one per problem). The checkpoint has 16
problems with the new ones. The owner approved the revision on 2026-10-25. Item 6 is done
with batch 1 of Linear maps and matrices.

**Depth and real scenarios:**

7. The dot product as a weighted sum is missing, the main link to ML: in `dot-product`, a basket
   total (quantities times prices, with units) and a linear score $\mathbf{w} \cdot \mathbf{x} + b$
   (a neuron before its activation), which sets up $W\mathbf{x} + \mathbf{b}$ in unit 2. One
   sentence seeds duality: $\mathbf{w} \mapsto \mathbf{v} \cdot \mathbf{w}$ is linear.
8. Practice: replace yes/no answers (`independent`, `is-basis`, `in-span`) with weights, a
   dependence relation or "find $k$ that makes them dependent"; plane problems that find a normal
   from two directions and convert between parametric and normal form; one problem in
   $\mathbb{R}^4$ or $\mathbb{R}^5$ (distance or cosine of feature vectors); short proofs in practice
   (nonzero orthogonal vectors are independent, $\mathbf{u}$ orthogonal to a span, Pythagoras exactly
   when $\mathbf{v} \cdot \mathbf{w} = 0$, a span is closed).
9. Real scenarios: two foods as (protein, carbs) per serving in `linear-combinations` (real mixes
   need weights $\ge 0$, one cone of the span); features in different units dominating a distance,
   hence standardization (`vector-algebra`); normalized embeddings making the dot product the
   cosine; a column that is the sum of others, or one-hot columns, adds nothing
   (multicollinearity) in `span-and-independence`; a classifier boundary
   $\mathbf{w} \cdot \mathbf{x} = b$ as a plane with normal $\mathbf{w}$, and $\mathbf{p} + t\mathbf{v}$ as
   motion at constant velocity, in `lines-and-planes`.

## Linear maps and matrices unit plan

Approved by the owner on 2026-10-25, with the review decisions at the end. Folder `src/content/mathematics/linear-algebra/linear-maps/`
(the legacy unit folder `linear-transformations/` renamed, with a redirect). Core unit, 12 items
in three batches, as in the outline. The thread: a function of space is linear when it keeps
linear combinations; then it is fixed by where the basis lands, and those images are the columns
of its matrix; $A\mathbf{x}$ reads as a combination of columns or as row dot products; doing one
map after another multiplies matrices; a map can lose a direction (kernel) and reach only part of
the target (image). Colors as in Vectors: $\hat{\imath}$ and its image green, $\hat{\jmath}$ red
(as `basis-and-coordinates`), the input $\mathbf{x}$ blue, the output $A\mathbf{x}$ teal; a
second map in composition yellow.

**Stated with conditions, never taken back.**

- Definition: $T$ is linear when $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ and
  $T(c\mathbf{v}) = cT(\mathbf{v})$ for all vectors and scalars. "Grid lines stay straight, parallel
  and evenly spaced, the origin fixed" is the picture of that rule, not the definition, and it
  holds as stated only for maps that do not collapse; a collapsing map sends lines to a line or to
  a point, still evenly spaced along it. $T(\mathbf{0}) = \mathbf{0}$ follows (necessary, not
  sufficient: $(x, y) \mapsto (x^2, y)$ fixes the origin and is not linear).
- Matrices are introduced for maps $\mathbb{R}^n \to \mathbb{R}^m$ with the standard basis; a map in
  another basis ($P^{-1}AP$) is unit 5, which adds a view, not a correction.
- $W\mathbf{x} + \mathbf{b}$ is affine, not linear, when $\mathbf{b} \ne \mathbf{0}$: a linear map
  followed by a shift. The extra coordinate $1$ (homogeneous coordinates) makes it linear one
  dimension up; said once, used again in ML.
- $AB \ne BA$ in general; some pairs commute (two rotations, a matrix and its powers, $I$).
- Projection onto a line is the orthogonal one, $P = \frac{\mathbf{u}\mathbf{u}^T}{\mathbf{u} \cdot \mathbf{u}}$,
  from Vectors 5 (scalar projection); an oblique shadow is also linear, named as such.
- Transpose: defined as rows and columns swapped, with $(AB)^T = B^TA^T$ and
  $\mathbf{x} \cdot (A\mathbf{y}) = (A^T\mathbf{x}) \cdot \mathbf{y}$ checked by computation. Its
  geometric meaning waits for unit 7, which adds it.
- Rank here is the dimension of the image, the same definition unit 4 computes by elimination.
- Determinant: not in this unit. Gallery items say what a map does to areas (twice, half, the same,
  flipped) from the picture; the number $\det A$ arrives in Determinants.

**Threads.** Map (M): every item. Two pictures (P): item 3 introduces both readings of
$A\mathbf{x}$, item 7 both readings of $AB$ (columns $A\mathbf{b}_j$, entries row times column),
item 10 links the column picture to the image. Basis (B): item 2 reuses
`basis-and-coordinates`; a matrix records where the basis goes. Duality seed (for unit 7): a $1 \times n$
matrix is the linear map $\mathbf{x} \mapsto \mathbf{w} \cdot \mathbf{x}$ (item 3, one sentence,
extending the Vectors 5 seed). ML: item 3 (a layer), item 7 (two layers without an activation
are one matrix, so the activation is what adds power), item 10 (redundant features leave weights
undetermined).

Skills: `linear-maps` (is it linear, images from the images of a basis), `matrix-columns` (kept
from the legacy unit: the matrix of a described or drawn map), `matrix-vector` (products, shapes,
both pictures) (batch 1); `standard-maps` (rotation, reflection, shear, scaling, projection),
`matrix-multiplication` (batch 2); `maps-in-3d`, `kernel-and-image` (batch 3). The legacy skill
`determinant` leaves the unit with a redirect to the future Determinants unit, so progress is kept.

Terms: `linear-transformation` (kept id, retitled "Linear map", definition by the two rules),
`matrix` (an $m \times n$ table; columns as images), `matrix-vector-product`, `affine-map`,
`identity-matrix`, `matrix-product`, `transpose`, `rotation-matrix`, `projection-matrix`, `kernel`,
`image`, `rank`. The legacy `basis-vectors` merges into `standard-basis` (Vectors). `determinant`
moves to Determinants with the skill.

Practice needs a `matrix` answer kind: a grid of small MathLive fields whose shape the problem
gives (checked entry by entry, with a per-entry issue code), since typing a `bmatrix` in one field
is fiddly. Shape questions ("what size is $AB$?") ask for $m$ and $n$ as numbers. `src/lib/math`
gets an $m \times n$ matrix module (`matN.ts`: product, transpose, power, rank by exact fractions)
with tests; practice answers are verified with it and, independently, by applying the maps to
vectors.

| #   | Item                            | Kind       | Skills                                     | Content                                                                                                                                                                                                                                                               | Status |
| --- | ------------------------------- | ---------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | linear-maps                     | explore    | linear-maps                                | A map moves every point; the two rules drawn (sum of images is image of sum, scaled likewise); grid stays straight, parallel, evenly spaced, origin fixed; maps that fail: a shift, a bend ($x^2$), $T(\mathbf{0}) \ne \mathbf{0}$; a collapse that is still linear   | done   |
| 2   | matrix-transformations (legacy) | explore    | matrix-columns, linear-maps                | Revised: $\mathbf{x} = x\hat{\imath} + y\hat{\jmath}$ so $T(\mathbf{x}) = xT(\hat{\imath}) + yT(\hat{\jmath})$; the columns; reading a matrix from a picture and drawing one from a matrix; presets; determinant steps removed                                        | done   |
| 3   | matrix-vector-product           | lesson     | matrix-vector                              | $A\mathbf{x}$ as a combination of columns and as row dot products, $m \times n$ shapes ($\mathbb{R}^n \to \mathbb{R}^m$), $I$, linearity of $A\mathbf{x}$ proved, a $1 \times n$ matrix as $\mathbf{w} \cdot \mathbf{x}$, a layer $W\mathbf{x} + \mathbf{b}$ (affine) | done   |
| 4   | practice-matrix-vector          | practice   | linear-maps, matrix-columns, matrix-vector | Products (2D, 3D, non-square), matrix from a described map, image from images of a basis, is this map linear (find the failing rule's witness), nutrients and store totals, a layer's output                                                                          | done   |
| 5   | gallery-of-maps                 | explore    | standard-maps                              | Rotation by $\theta$ (columns from the unit circle), reflection across a line, shear, scaling, projection onto a line; what each keeps (lengths, angles, areas, orientation) and loses                                                                                | done   |
| 6   | composition                     | explore    | matrix-multiplication                      | One map after another (the legacy backlog item): the grid moved twice, the product's columns as $A$ applied to $B$'s columns; $AB \ne BA$ shown with a rotation and a shear; two rotations commute                                                                    | done   |
| 7   | matrix-multiplication           | lesson     | matrix-multiplication                      | Column by column, row times column, shapes, associativity from composition (no index pushing), $I$, powers, transpose rules; sparse $AB$ as a join and a group by; two linear layers are one                                                                          | done   |
| 8   | practice-matrix-products        | practice   | standard-maps, matrix-multiplication       | Products and shapes, powers of a rotation, composing described maps (rotate then reflect), matrices of standard maps, transposes, a product from a table join                                                                                                         | done   |
| 9   | maps-in-3d                      | explore    | maps-in-3d                                 | $3 \times 3$ maps on a 3D grid; rotations about the axes; non-square maps: $\mathbb{R}^3 \to \mathbb{R}^2$ (the stage's own orthographic camera) and $\mathbb{R}^2 \to \mathbb{R}^3$ (a sheet placed in space)                                                        | done   |
| 10  | kernel-and-image-preview        | explore    | kernel-and-image                           | What a map sends to $\mathbf{0}$ (a subspace) and what it reaches (the span of the columns); rank as the dimension of the image; collapse in 2D and 3D; inputs that differ by a kernel vector share an output                                                         | done   |
| 11  | practice-maps                   | practice   | maps-in-3d, kernel-and-image               | 3D rotation and projection matrices, kernel vectors (find one), image dimension (rank), is $\mathbf{b}$ reachable, short proofs (kernel and image are subspaces, $T(\mathbf{0}) = \mathbf{0}$)                                                                        | done   |
| 12  | checkpoint                      | checkpoint | all                                        | Problems from items 4, 8 and 11 plus a self-graded proof: a composition of linear maps is linear, so $AB$ is its matrix                                                                                                                                               | done   |

**Real scenarios** (only where they add meaning):

- Item 1: unit conversion (meters to feet) is linear; Celsius to Fahrenheit, $F = 1.8C + 32$, is
  not: doubling the temperature does not double it, the shift breaks both rules. Leads to "affine".
- Item 2: italic type is a shear (upright letters slanted, baselines kept). Otherwise none.
- Item 3: Vectors' food mix as a matrix: columns are foods A and B in (protein, carbs), $\mathbf{x}$
  the servings; the column picture is the mix, the row picture computes each nutrient. A price
  table times a basket gives one total per store. The exam score $\mathbf{w} \cdot \mathbf{x} + b$
  from Vectors grows into several outputs, $W\mathbf{x} + \mathbf{b}$.
- Item 5: a shadow at noon as projection onto the ground; a mirror; image rotation.
- Item 6: photo editing: rotate then stretch differs from stretch then rotate.
- Item 7: sales quantities (store by product) times prices and weights (product by measure) as SQL:
  `JOIN` on product, `SUM(q * p)` grouped by store and measure; storing only nonzero entries as
  (row, column, value) rows is how sparse matrices are kept (COO). Two layers without an
  activation collapse to $W_2W_1$.
- Item 9: an aircraft or drone yaw as a rotation about the vertical axis; the 3D stage itself draws
  by a $2 \times 3$ projection.
- Item 10: a shadow loses the light's direction (the kernel); a data table with a column equal to the
  sum of two others (Vectors' multicollinearity): weights that differ by a kernel vector give the
  same predictions, so the data cannot tell them apart.
- Practice: nutrients, store totals, a layer's output, a join's totals; the rest is plain math.

**Batches.** 1: items 1 to 4, with the folder rename and redirects, the legacy revision (and
Vectors revision item 6), the `matrix` answer kind and `matN.ts`. 2: items 5 to 8. 3: items 9 to
12 (3D). Each batch is one session.

**Batch 1 (built 2026-10-25, for review).** `linear-maps` (7 steps: a map moves the grid, sums,
multiples, the picture of the rules, a shift by $(0.5, 1.5)$, the bend
$(x, y) \mapsto (x, y + \frac{x^2}{4})$, a projection that is still linear; a map and a rule
picker; the gap of a failing rule in red). The kit gained `WarpedGrid` (any map, sampled) for
the maps that bend. `matrix-transformations` revised: 6 steps (the basis, where it lands, reading
a matrix from a picture, drawing one column at a time, italic type as the shear
$\begin{bmatrix} 1 & 0.25 \\ 0 & 1 \end{bmatrix}$ on a letter F, presets rotate, reflect, scale,
project); determinant steps, readouts, the area toggle and the own Replay button removed;
`MatrixView` moved to `ui/molecules` for any shape. `matrix-vector-product` (lesson, 7 steps with
checks: columns, rows with $\mathbf{r}_i \cdot \mathbf{x}$ on the axes, the food mix with
grams, a $2 \times 3$ matrix with three column sliders, $I$, a one-row matrix as level lines of
the exam score, a layer $W\mathbf{x} + \mathbf{b}$ sending $\mathbf{0}$ to $\mathbf{b}$;
the explanation proves $A\mathbf{x}$ is linear, adds a price table, and homogeneous
coordinates). `practice-matrix-vector` has 13 generators: products (square and not), shapes,
matrix from a formula, from the images of the basis or from words (rotations, reflections,
projections), images from the basis, images and the matrix from two other vectors (determinant
$\pm 1$, so weights are whole), which map is linear (choice), $T(2\mathbf{u}) - 2T(\mathbf{u})$
as a witness, nutrients, store totals, a layer. `matrix` answers are a grid of MathLive fields
(`MatrixInput`); Tab moves between cells because the cells drop MathLive's Tab keybinding (its
own focus move raced with a scripted one). `matN.ts` has products, transpose, powers and an
exact rank. Skill `determinant` redirects to `determinants#determinant` (progress migration
now follows a redirect for a whole skill key).

**Batch 1 review (2026-10-25), applied.** `linear-maps`: the map picker gained None (the plane
before the map) so the learner can compare; the red $T(\mathbf{0})$ only under Shift is
intended (only the shift moves the origin). `WarpedGrid` draws smooth curves (Catmull-Rom
through the samples, `Path smooth`), takes more samples as `reach` grows, and draws only the
pieces of lines that cross the view, so the Collapse to Bend morph no longer stutters.
`matrix-transformations`: each step plays from the plain grid (back to it first when the plane
has moved), so Replay after Reset or a drag shows the intended transition; teal for
$T(\mathbf{x})$ confirmed. `matrix-vector-product`, layer step: the grid starts square, moves
by $W$, then shifts by $\mathbf{b}$, with a stage picker ($\mathbf{x}$, $W\mathbf{x}$,
$W\mathbf{x} + \mathbf{b}$). Kit-wide: a draggable `Point` carries a thin ring in its color
(`DESIGN.md`, Layout).

**Batch 2 (built 2026-11-06, for review).** Every item has a `code.mdx` (NumPy; the join also in
Spark SQL), outputs from real runs. `gallery-of-maps` (6 steps: rotation, reflection, shear,
scaling, projection, what each keeps): each map plays from the plain plane (a rotation turns, the
others blend, so a reflection passes through the flat mirror line half way); a slider per map;
a "Map" panel names the matrix ($R_\theta$, $F$, $S$, $D$, $P$) and reads lengths, angles, the
area factor and orientation live from the columns (no determinant named); projection with a
draggable $\mathbf{x}$ and the noon shadow on the ground; $F = 2P - I$ in the explanation. Its
code is one `maps.py` over the five steps (per-step `focus=`). `composition` (4 steps): the
plane moved by the shear $B$, then the quarter turn $A$, with $\mathbf{x}$, $B\mathbf{x}$
(yellow), $A(B\mathbf{x})$ (teal) and the code bar driven by the animation (`y = B @ x`, then
`z = A @ y`); the columns of $AB$ as $A\mathbf{b}_j$ with draggable columns of $B$; $AB \ne BA$
with the other order's letter dashed; two rotations commute (sliders $\alpha$, $\beta$).
`matrix-multiplication` (lesson, 8 steps, 6 checks) on a product layout (B above, A left, AB
where rows and columns meet), drawn by the new kit piece `MatrixCells`: column by column, entry
by entry (with the dot product written out), shapes with $m, n, p$ sliders, associativity as a
chain $\mathbf{x} \to C \to B \to A$ with either grouping boxed, powers of the $45^\circ$
rotation, the transpose as a fold of the whole layout across its diagonal (so
$(AB)^T = B^TA^T$ is seen), the store join (sparse $Q$ with dots for zeros, the SQL on the
stage), and two layers as one. `practice-matrix-products`: 11 generators (products square and
not, one entry, shapes, rotation powers in three forms, composites of described maps, standard
maps including projections and reflections across lines along whole vectors, transposes,
$B^TA^T$, totals from a join of sparse tables, two layers as one), each verified independently
(maps applied to points, projections checked by perpendicularity). `tex.bmatrix` moved into
`src/lib/practice`.

**For the review:** the gallery's readouts call the area factor "× 1.5" without naming the
determinant (the next unit does); the lesson's visual is a diagram of matrices rather than the
plane except for powers.

**Batch 2 review (2026-11-07):** approved as built, no changes.

**Batch 3 (built 2026-11-07, approved 2026-11-09 without changes).** Code walkthroughs for both explorations (NumPy and
SymPy, outputs from real runs). `maps-in-3d` (6 steps): a $3 \times 3$ map with draggable columns
moving a lattice of space and the unit cube (new kit pieces `MappedGrid3D` and `Cell3D`), a drone's
yaw about $z$, rotations about $x$, $y$, $z$ with a picker (the right-hand rule and the signs of
$R_y$ explained), dropping the height as a $2 \times 3$ matrix (space falls onto the floor drawn as
$\mathbb{R}^2$), the stage's own camera matrix $P$ with rows $\mathbf{r}$, $\mathbf{u}$ shown live
while orbiting, and a $3 \times 2$ embedding with draggable columns. `kernel-and-image-preview`
(6 steps, 2D then 3D): the plane collapsing onto the image line, the kernel line squashed to the
origin, inputs on a line parallel to the kernel sharing one output ($t$ slider, draggable
$\mathbf{x}$), ranks 3, 2, 1 in space with image and kernel drawn, a slanted shadow
($\mathbf{d} = (-0.5, 1, -1)$, kernel along the light), and redundant features (weights
$\mathbf{w} + t(1, 1, -1)$, predictions fixed; `Axes3D` gained `labels`). Terms `subspace`,
`kernel`, `image`, `rank`. `practice-maps`: 10 generators (3D rotation matrices, a vector turned
about an axis, non-square maps, from where to where, kernel vectors with a fixed last component,
rank 1 to 3, reachable or not, kernel or image of described maps, same predictions, four short
proofs), each verified independently (Rodrigues' formula, ranks from minors). The checkpoint has
16 problems: 5 from each practice set and the composition proof. `src/lib/math/mat3.ts`
(`rotationAbout`, `apply3`, `lerpMatN`); `trig`, `trigMatrix` and `cleanMatrix` moved into
`tex` in `src/lib/practice`.

**For the review:** the kernel item's dimension count ("kernel plus image is 3") is stated for
its examples and promised in general for Systems and inverses; the camera step shows $P$ only in
that step (sway off so $P$ stays readable).

**Review decisions (2026-10-25).**

1. The `matrix` answer kind is a grid of fields with the shape given.
2. The legacy item's two determinant steps (`area`, `sign`) and its determinant section leave it
   in batch 1. The Determinants unit (next) teaches them in depth. Nothing is taken back: the
   gallery says in words what a map does to areas and orientation, and its last sentence points
   ahead ("Determinants measures this with one number"). The owner's rule for later units: a
   reframing is fine when the earlier item says explicitly that a later unit extends the idea.

## Determinants unit plan

Drafted on 2026-11-19 and approved by the owner the same day as drafted (review decisions at the
end of this section). Folder
`src/content/mathematics/linear-algebra/determinants/` (the legacy skill redirect already points to
`determinants#determinant`). Core unit, 9 items in three batches: the outline's 8 plus one
exploration, `determinant-rules` (see the open questions). The thread: a linear map scales every
area by the same factor, and that factor with a sign for orientation is $\det A$; three rules seen
in the picture (scaling a column, a shear, equal columns) pin the number down, and every way of
computing it follows from them; doing two maps multiplies the factors; in space the same idea gives
signed volume and, read as a linear function of one column, the cross product. Colors as in Linear
maps: $\hat{\imath}$ and its image green, $\hat{\jmath}$ red, $\hat{k}$ purple, the input blue,
the output teal; the area or volume (the determinant itself) yellow; a normal vector orange (as
in `lines-and-planes`). The sign is never shown by color alone: the letter F from
`matrix-transformations` appears mirrored, and a turn arc from the first column to the second
reverses.

**Stated with conditions, never taken back.**

- Definition (item 1): for a $2 \times 2$ matrix, $\det A$ is the signed factor by which the map
  scales areas: $|\det A|$ is the area of the image of the unit square, the sign is positive when
  the turn from $A\hat{\imath}$ to $A\hat{\jmath}$ stays counterclockwise. The same factor holds for
  every region with an area (a grid square is a shifted copy of the unit square; any region is
  filled by ever smaller squares, a limit Integrals makes exact, said so). In 3D (item 2): signed
  volume, positive for a right-handed triple. Determinants exist only for square matrices; a
  non-square map goes between spaces of different dimension, so "the same area" has no meaning (one
  sentence, with the $2 \times 3$ camera map from Linear maps).
- The three rules (item 3): $\det I = 1$; linear in each column separately (not in the whole
  matrix: $\det(A + B) \ne \det A + \det B$ and $\det(cA) = c^n \det A$ in general); two equal
  columns give $0$. From them: a swap flips the sign, adding a multiple of one column to another
  (a shear) keeps $\det$, dependent columns give $0$. The explanation shows that these rules
  determine the number for every square matrix (reduce to triangular by the allowed operations) and
  that the area factor obeys them, so the two definitions agree. Existence for every $n$ (that some
  function obeys the rules) is the cofactor formula of item 4.
- Rows and columns (item 4): the picture uses columns. $\det A^T = \det A$ is checked from the
  $2 \times 2$ and $3 \times 3$ formulas, so row operations act on $\det$ exactly as column
  operations do, and cofactor expansion works along any row or column. For every $n$ it is stated
  in item 4 and proved in Systems and inverses (elementary matrices and the product rule), said so
  where it is stated.
- Computing (item 4): $ad - bc$; cofactor expansion for every $n$ (the general proof is an
  induction, sketched); the rule of Sarrus stated only for $3 \times 3$, with the warning that it
  does not extend to $4 \times 4$; triangular means the product of the diagonal; elimination gives
  $\pm$ the product of the pivots. Cost: cofactor expansion takes about $n!$ products, elimination
  about $n^3$, which is why `np.linalg.det` eliminates (LU, built in Systems and inverses).
- $\det A = 0$ means the map collapses space onto a lower dimension, which happens exactly when the
  columns are dependent (both directions proved in item 3). Undoing (item 6): if a map $B$ undoes
  $A$ ($BA = I$), then $\det B \det A = 1$, so $\det A \ne 0$ is necessary and $\det B =
  \frac{1}{\det A}$. That $\det A \ne 0$ is also sufficient, and how to find $B = A^{-1}$, is
  Systems and inverses, said so.
- A small determinant does not mean "almost collapsed": $0.1 I$ in ten dimensions has $\det =
  10^{-10}$ and is undone exactly by $10 I$. How close a map is to collapsing is measured by the
  condition number (SVD unit), said so (item 4, the software section). Floating point gives
  $\approx 10^{-16}$ instead of $0$ for a collapsing matrix, so code compares ranks, not
  $\det = 0$.
- Cross product (item 7): defined only for vectors in $\mathbb{R}^3$. For fixed $\mathbf{v},
  \mathbf{w}$, the function $\mathbf{x} \mapsto \det[\mathbf{v}\ \mathbf{w}\ \mathbf{x}]$ is
  linear (rule 2), so it is a $1 \times 3$ matrix, that is $\mathbf{p} \cdot \mathbf{x}$ for exactly
  one vector $\mathbf{p}$ (the duality seed of Vectors 5 and Linear maps item 3); $\mathbf{v} \times
  \mathbf{w}$ is that $\mathbf{p}$. Its properties follow: orthogonal to both, length the
  parallelogram's area, direction by the right-hand rule, $\mathbf{w} \times \mathbf{v} =
  -\mathbf{v} \times \mathbf{w}$, $\mathbf{0}$ exactly when parallel, not associative
  ($(\hat{\imath} \times \hat{\imath}) \times \hat{\jmath} \ne \hat{\imath} \times (\hat{\imath}
  \times \hat{\jmath})$). The $\hat{\imath}, \hat{\jmath}, \hat{k}$ determinant is explained as a
  memory aid for this expansion, not as a determinant of numbers. In the plane the analogue is the
  number $\det[\mathbf{v}\ \mathbf{w}]$.

**Threads.** Map (M): every exploration; $\det$ is a property of the map, so it does not depend on
the basis ($\det(P^{-1}AP) = \det A$, one sentence in item 6, a preview of Vector spaces). Two
pictures (P): the parallelogram of the rows has the same area as that of the columns ($\det A^T =
\det A$, item 4), a surprise worth a step. Basis (B): a basis of space is right- or left-handed
(the sign of its determinant, item 2). Duality: item 7 defines the cross product through it,
extending the seed; Orthogonality adds the rest. Eigen preview: item 6 ends with $\det(A - \lambda
I) = 0$ as the question "which $\lambda$ makes $A - \lambda I$ collapse", answered in Eigenvalues.
Calculus links (linear approximation and Leibniz): item 1's explanation zooms into a curved map
(`WarpedGrid`) until it looks linear, so it scales small areas by a local determinant; in
Multivariable this is the Jacobian, and $dx\,dy = |\det J|\,du\,dv$ in a change of variables
(previewed, not taught). ML: item 6, the log of the determinant adds across layers (normalizing
flows, and the Gaussian density in Probability carries $\det \Sigma$); the Gram matrix $X^TX$ of a
feature table has $\det = 0$ exactly when the features are dependent (short proof: $X^TX\mathbf{v}
= \mathbf{0}$ gives $\lVert X\mathbf{v} \rVert^2 = 0$), the multicollinearity of Linear maps item
10 seen as a number.

Skills: `determinant` (kept id: the signed area or volume factor, read from a picture or columns),
`determinant-rules` (the three rules, column and row operations, the product rule, transpose),
`computing-determinants` ($2 \times 2$, cofactors, triangular, elimination, areas of polygons),
`cross-product`. Terms: `determinant`, `orientation`, `parallelepiped`, `minor`, `cofactor`,
`triangular-matrix`, `cross-product`, `right-hand-rule`, `triple-product`.

Library and kit. `src/lib/math/matN.ts` gets `det` by exact elimination (fractions) and
`detCofactor`; tests check one against the other, and practice verifies every answer by a different
route (volumes by $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w})$ with `vec3`, areas by
splitting into triangles, row-operation answers by building the matrices). Kit: a filled
parallelogram with its turn arc (2D), `Cell3D` for the parallelepiped, the letter F moved from
`matrix-transformations` into the kit, a right-hand triad marker in 3D. Every exploration and
lesson gets a `code.mdx` (NumPy `det`, `slogdet`, `cross`; SymPy for exact values and symbols,
such as $\det$ as a polynomial in $k$).

| #   | Item                      | Kind       | Skills                                                 | Content                                                                                                                                                                                                                                                                                                                           | Status |
| --- | ------------------------- | ---------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | area-scaling              | explore    | determinant                                            | The unit square becomes the parallelogram of the columns; every grid square scales by the same factor, and so does a disk (ellipse area $\pi ab$); drag a column through the other's line: the area shrinks to $0$ and comes back flipped (F mirrored, turn arc reversed), so a sign is natural; collapse onto a line and a point | done   |
| 2   | volume-in-3d              | explore    | determinant                                            | The unit cube becomes the parallelepiped of the columns; signed volume; right- and left-handed triples (a mirror); collapse onto a plane and a line; the volume of a tetrahedron as one sixth                                                                                                                                     | done   |
| 3   | determinant-rules         | explore    | determinant-rules                                      | The three rules seen as areas: a column scaled, two parallelograms on one base adding their heights, a shear keeping base and height, equal columns flat; then a swap flips the sign and dependent columns give $0$; reducing any matrix to triangular shows the rules fix the number                                             | done   |
| 4   | computing-determinants    | lesson     | computing-determinants, determinant-rules              | $ad - bc$ from the rules and from the picture (rectangle minus corners); rows give the same parallelogram area ($\det A^T$); cofactor expansion along any row or column; Sarrus for $3 \times 3$ only; triangular; elimination and pivots; $n!$ against $n^3$; the area of a polygon from its corners                             | done   |
| 5   | practice-determinants     | practice   | determinant, determinant-rules, computing-determinants | $2 \times 2$, $3 \times 3$, triangular, $4 \times 4$ by elimination, after described row or column operations, $k$ that makes $\det = 0$, collinear points, orientation of a triangle, a polygon's area, image area of a region                                                                                                   | done   |
| 6   | product-rule              | explore    | determinant-rules                                      | $\det(AB) = \det A \det B$ as scaling twice (two flips make none); powers; undoing a map needs $\det \ne 0$ and has $\frac{1}{\det A}$; $\det(cA) = c^n \det A$; same $\det$ in any basis; $\det(A - \lambda I)$ as a preview                                                                                                     | done   |
| 7   | cross-product             | lesson     | cross-product                                          | $\mathbf{x} \mapsto \det[\mathbf{v}\ \mathbf{w}\ \mathbf{x}]$ is a dot product with one vector, $\mathbf{v} \times \mathbf{w}$; drag $\mathbf{x}$ to see volume as area times height; its length, direction, components; triple product; normals to planes and the plane through three points; torque                             | done   |
| 8   | practice-volume-and-cross | practice   | cross-product, determinant, determinant-rules          | Areas of triangles in space, volumes of parallelepipeds and tetrahedra, coplanar points, cross products, normals and plane equations, torque, $\det(AB)$, $\det(A^k)$, $\det(cA)$, $\det A^T$, the determinant of an undoing map, short proofs (a swap flips the sign, $\det(cA) = c^n \det A$)                                   | done   |
| 9   | checkpoint                | checkpoint | all                                                    | Problems from items 5 and 8 plus a self-graded proof: if the columns of $A$ are dependent, then $\det A = 0$ (from the three rules; the outline's "two equal columns" is a rule now, so the proof generalizes it)                                                                                                                 | done   |

**Real scenarios** (only where they add meaning):

- Item 1: an image scaled by $2$ in both directions has $4$ times the pixels (memory and file size
  grow with $\det$); a shear (italic type) keeps the ink area.
- Item 2: none needed; a crystal's unit cell volume from three edge vectors (density as mass over
  volume) is a candidate if it reads naturally.
- Item 4: a land plot's area from its surveyed corners (the shoelace formula, a sum of signed
  triangle areas); the same computation is what GIS engines do for a polygon's area (`ST_Area` on
  planar coordinates). The orientation test (is a point left of a directed line, the sign of a
  $2 \times 2$ determinant) is the core step of convex hulls and point-in-polygon checks.
- Item 6: resizing a photo twice multiplies the pixel factors; log-determinants of layers add
  (normalizing flows).
- Item 7: torque $\boldsymbol{\tau} = \mathbf{r} \times \mathbf{F}$ in newton meters (a wrench:
  longer handle, more torque; pushing along the handle does nothing); surface normals in 3D
  graphics (lighting by $\mathbf{n} \cdot \boldsymbol{\ell}$, and the sign of a triangle's
  orientation decides whether it faces the camera).
- Practice: plot areas, points on one line, torque, mesh triangle normals; the rest plain math.

**Batches.** 1: items 1 to 3 (with `det` in `matN.ts`, the turn arc and the F in the kit).
2: items 4 to 6. 3: items 7 to 9, then the self-review of the whole unit. Each batch is one session.

**Review decisions (2026-11-19).** The owner chose the drafted option on all four questions.

1. **Nine items.** `determinant-rules` stays its own exploration before the computing lesson, so
   $ad - bc$, cofactors and row operations are derived from the rules.
2. **Cross product through duality**, with the $\hat{\imath}, \hat{\jmath}, \hat{k}$ determinant
   as a memory aid only.
3. **$\det A^T = \det A$** is checked for $2 \times 2$ and $3 \times 3$ here and proved for every
   $n$ in Systems and inverses, said so in item 4.
4. **Cramer's rule** goes to Systems and inverses.

**Batch 1 (built 2026-11-19, for review).** Every item has a `code.mdx` (NumPy; SymPy for the
Jacobian), outputs from real runs. Library: `detN` (exact elimination on fractions; named so
because `det` is the $2 \times 2$ form in `mat2.ts`), `detCofactor` and `minorMatrix` in
`matN.ts`, `turnAngle` and `polygonArea` (shoelace) in `vec2.ts`, with tests. Kit:
`Parallelogram`, `TurnArc` (a turn with an arrowhead, clockwise for a negative determinant),
`ArrowPath` and `LetterF` (the F in a unit box, now also used by `matrix-transformations` and
`gallery-of-maps`) in `math-plot/Parallelogram.tsx`; `TurnArc3D` in `stage3d/maps.tsx`. Terms:
`determinant`, `orientation`, `parallelepiped`, `right-handed` (instead of `right-hand-rule`; item
7 may add the rule for the cross product's direction).

- `area-scaling` (6 steps): the unit square to the parallelogram of $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$
  (det $3$, F and turn arc inside); four grid squares, each area $3$; the unit disk filled by
  squares of side $\frac{1}{2}$ to $\frac{1}{16}$ and the ellipse $3\pi$; $A\hat{\jmath}$ moved
  across the line of $A\hat{\imath}$ ($3$ to $-3$, F mirrored, arc clockwise); collapse onto a
  line and a point; a curved map $f(x, y) = (x + 0.6\sin y,\ y + 0.6\sin x)$ whose stage zooms
  with the square side $h$ at three points, area ratio against $\det J$ (the Jacobian named as a
  preview). Real scenarios in the explanation: a photo scaled by $2$, italic type. The non-square
  sentence uses the camera matrix of Maps in 3D.
- `volume-in-3d` (4 steps): the unit cube to the box of the columns (volume $1.5$, base times
  height); handedness with `TurnArc3D` and a slider for the height of $A\hat{k}$ through the
  floor (the mirror $(x, y, z) \mapsto (x, y, -z)$); collapse onto a plane and a line (rank in
  the readout); the tetrahedron, with the proof of $\frac{1}{6}$ by the six orderings of the
  coordinates. The crystal cell is one paragraph.
- `determinant-rules` (8 steps): rule 1; scaling a column ($c$ from $1$ to $2$ to $-1$); adding in
  a column ($\mathbf{u}$, $\mathbf{v}$ draggable, $\mathbf{v}$ blue, the two parallelograms
  stacked on the base $\mathbf{w}$); equal columns; shear (slider $k$, the line through
  $\mathbf{u}$ parallel to $\mathbf{w}$); swap through $0$; dependent columns; two shears to
  $\operatorname{diag}(2, 1.5)$. The explanation proves the swap and dependence from the rules,
  the reduction to triangular form for every $n$, and both directions of "$\det A = 0$ exactly
  when the columns are dependent".

**For the review:** the any-region step counts squares inside the disk (the readout shows the
count times $h^2$); the curved step zooms the stage with $h$ instead of offering pan and zoom.

**Batch 1 review (2026-11-19).** Approved as built, without changes. Both points above stay as
they are (the square count in the any-region step, the stage zooming with $h$ in the curved step).

**Batch 2 (built 2026-11-19, for review).** Every item but the practice has a `code.mdx`, outputs
from real runs. No new library or kit code: `detN`, `detCofactor`, `minorMatrix`, `polygonArea`
and `MatrixCells` cover it. Terms: `minor`, `cofactor`, `triangular-matrix`.

- `computing-determinants` (10 steps, a check on 8 of them): $ad - bc$ from the rules (the two
  rectangles $ad$ and $-bc$ with their turn arcs) and from the picture (the six corner pieces of
  the bounding rectangle); the rows' parallelogram beside the columns' (draggable columns, equal
  areas); cofactor expansion of a $3 \times 3$ term by term on `MatrixCells`; any row or column
  (a picker, with the checkerboard of signs, zero terms faded); Sarrus (the first two columns
  copied, diagonals labeled $+$ and $-$, "3 × 3 only"); a triangular $4 \times 4$; elimination as
  four matrices with their operations and $\pm\det A$ under each; $n!$ against $n^3$ on a log
  axis with a slider; the shoelace formula on a five-corner plot (triangles from the origin,
  negative ones dashed and labeled with their sign, draggable corners). The explanation sketches
  the cofactor proof and the existence of the determinant for every $n$, states $\det A^T =
  \det A$ as checked for $n \le 3$ (proof in Systems and inverses), and covers cost, the
  floating-point and small-determinant warnings, `ST_Area` and the orientation test.
- `practice-determinants` (10 generators): $2 \times 2$, $3 \times 3$, triangular, $4 \times 4$
  built as $LU$ (elimination without swaps), two described row operations on a matrix with known
  determinant, the $k$ that makes $\det = 0$ (integer answers), the third fence stake on a line,
  orientation (choice, sometimes collinear), a plot's area in square meters, the area of the image
  of a rectangle or triangle. Tests verify by cofactors, by building the operated matrix, and
  areas and collinearity by Heron's formula and distances (no determinant).
- `product-rule` (7 steps): $A$ then $B$ animated with the ghost of the first image; two
  reflections (F mirrored, then a rotation); powers $A^k$ (slider $k$); undoing $A$ and back, with
  a slider that moves the second column onto the line of the first ($\det A^{-1}$ "none"); $cA$
  with the $c \times c$ copies drawn; any basis (drag $\mathbf{b}_1, \mathbf{b}_2$; $P^{-1}AP$
  and the area ratio in the readouts); $\det(A - \lambda I)$ collapsing at $\lambda = 1$ and
  $3$. The explanation proves the product rule for every $n$ from the three rules, and has the
  photo resized twice, log-determinants in normalizing flows and $\det(X^TX)$ with its proof.

**For the review:** in `computing-determinants` the cofactor, Sarrus, triangular and elimination
steps draw matrices on the stage rather than a picture of space; `product-rule` shows the
transformed grid in every map step (dense when $A - \lambda I$ nearly collapses).

**Batch 2 review (2026-11-19).** Approved as built, without changes. Both points above stay as
they are (matrices on the stage in the computing steps, the transformed grid in every map step).

**Batch 3 (built 2026-11-19, for review).** No new library or kit code (`cross3`, `Cell3D`,
`Plane3D`, `TurnArc3D` cover it). Terms: `cross-product`, `right-hand-rule`, `triple-product`.

- `cross-product` (8 steps, a check on each, with a `code.mdx`): the volume
  $f(\mathbf{x}) = \det[\mathbf{v}\ \mathbf{w}\ \mathbf{x}]$ with $\mathbf{x}$ moving up, along a
  sheet parallel to the base and into it; $\mathbf{x}$ visiting $\hat{\imath}, \hat{\jmath},
  \hat{k}$, so $\mathbf{p} = (f(\hat{\imath}), f(\hat{\jmath}), f(\hat{k}))$ is named
  $\mathbf{v} \times \mathbf{w}$; perpendicular, length the area, right-handed ($\mathbf{w}$
  turned onto the line of $\mathbf{v}$ and back); the order ($\mathbf{w} \times \mathbf{v}$, a
  toggle); the components (both vectors out of the floor, drop lines); the triple product (the
  height along $\mathbf{v} \times \mathbf{w}$, $\mathbf{x}$ dropped into the base plane); the
  plane through three points (the plane $x + 2y + 2z = 6$ of Lines and planes, draggable points,
  the normal drawn at half length); torque on a wrench (sliders for handle length and angle,
  $50$ newtons). The explanation proves every property from the defining line, gives the
  $\hat{\imath}, \hat{\jmath}, \hat{k}$ determinant as a memory aid only, the plane analogue
  $\det[\mathbf{v}\ \mathbf{w}]$, non-associativity, mesh normals, lighting and back-face culling.
- `practice-volume-and-cross` (11 generators): a cross product; basis products with brackets;
  right- or left-handed; a mesh triangle's area; a crystal's unit cell; a tetrahedron; the $k$
  that puts four points in one plane; the plane through three points as $(a, b, c, d)$ with one
  coefficient fixed; torque (magnitude from $\sin\theta$, or the vector); the product rule with
  powers, scalars, transposes, inverses and $A^{-1}BA$; a short proof (a swap flips the sign,
  $\det(cA) = c^n\det A$, or $\det B = \frac{1}{\det A}$ when $BA = I$). Tests verify the cross
  product by perpendicularity, Lagrange's identity and the sign, areas by Heron's formula,
  components as volumes $\det[\mathbf{v}\ \mathbf{w}\ \mathbf{e}_i]$ by cofactors, and the
  product rule on built matrices with a Gauss-Jordan inverse.
- `checkpoint` (15 problems): seven from `practice-determinants`, seven from
  `practice-volume-and-cross`, and the proof that dependent columns give $\det A = 0$.

**Self-review of the unit (2026-11-19)**, against the plan and section 0 of `ADDING_CONTENT.md`.

- Rules with conditions: the determinant only for square matrices (item 1), $\det A^T = \det A$
  checked for $n \le 3$ and promised for every $n$ (item 4), $\det A \ne 0$ necessary for undoing
  and sufficiency deferred (item 6), the cross product only in $\mathbb{R}^3$, not associative
  (item 7). Nothing is taken back later.
- Threads: map (every exploration), two pictures (rows and columns, item 4), basis handedness
  (item 2), duality (item 7 defines the cross product through it), eigen preview (item 6),
  Jacobian preview (item 1), ML ($\log\det$ in flows, $\det(X^TX)$, item 6). All as planned.
- Real scenarios: photo scaling and italic type (1), crystal cell (2, practice), land plots,
  `ST_Area` and the orientation test (4, practice), photo resized twice and flows (6), torque and
  mesh normals (7, practice). Each carries units or a data link.
- Practice and checkpoint: varied types, contexts, three short proofs plus the checkpoint proof.
- Gaps found and fixed in this batch: nothing practiced the order and brackets of the cross
  product or handedness in space; `basis-products` and `handedness` were added to
  `practice-volume-and-cross`. No gaps left open.

**For the review:** the plane step draws the normal at half its length (the readout gives the true
vector); the torque step fixes the force at $50$ newtons and keeps the handle along $x$.

**Batch 3 and self-review review (2026-11-26).** Approved as built, without changes. Both points
above stay as they are (the normal at half length, the fixed force and handle direction). The
unit is done.
