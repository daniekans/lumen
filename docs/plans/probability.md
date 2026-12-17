# Probability and Statistics plan

Outline, threads and unit plans for Probability and Statistics. Part of
[LEARNING_PLATFORM.md](../LEARNING_PLATFORM.md).

## Status

Outline drafted and reviewed on 2026-11-17; approved with the review decisions at the end of the
outline, then revised the same day at the owner's request: statistics grew from one unit to three
(Estimation, Hypothesis testing, Linear models), so the named tests are covered. No unit is built. The course starts after Calculus 1 Integrals (owner's decision). The
Probability foundations unit plan (end of this file) was drafted on 2026-12-17 for the owner's
review.

## Depth and threads

Core depth, as in Calculus and Linear Algebra. The reference syllabi are MIT 18.05 (Introduction to
Probability and Statistics) and Harvard Stat 110 (Blitzstein), carried to the level Machine
Learning needs: likelihood, Bayesian updating, the multivariate normal, entropy and Markov chains.
For statistics, StatQuest (Josh Starmer, a channel the owner likes) is the reference for scope and
spirit: the common tests, linear models with t-tests and ANOVA as special cases, R², logistic
regression, multiple testing and the false discovery rate.
The picture comes first (probability as mass spread over outcomes, sampled thousands of times on
the stage), then the computation, then proofs. Folder `src/content/mathematics/probability/`,
course title "Probability and Statistics". Threads:

- **Mass (D).** A distribution is a unit of mass spread over outcomes: bars for a discrete
  variable, a density for a continuous one, a cloud in the plane for two variables. Expectation
  is the balance point (center of mass), variance the spread around it. Every unit adds a view;
  none replaces the picture.
- **Updating (B).** Conditioning restricts the sample space and rescales; Bayes' theorem turns
  $P(B \mid A)$ into $P(A \mid B)$; Bayesian inference applies the same update to a parameter;
  naive Bayes and regularization as a prior carry it into Machine Learning.
- **Sampling (S).** Simulation from the first unit (a long-run frequency on the stage), then the
  law of large numbers and the central limit theorem, then estimators, intervals, the bootstrap,
  hypothesis tests (each null distribution first simulated, then named) and linear models. Monte Carlo is the bridge to ML and to sampling in Data Engineering.
- **Toward ML (ML).** Likelihood as the quantity a model maximizes; negative log-likelihood as the
  loss (cross-entropy for classifiers, squared error from Gaussian noise, a link to regression as
  a projection in Linear Algebra 7); a prior as regularization; softmax as a distribution;
  entropy and KL divergence; covariance matrices and PCA (Linear Algebra 8); Markov chains.
- **Leibniz notation (Lz, from [calculus.md](calculus.md)).** What this course adds: $f(x)\,dx$
  as the probability of a small interval $[x, x + dx]$; the CDF as an accumulation function whose
  derivative in $x$ is the density (FTC); a change of variable for densities,
  $f_Y(y)\,\lvert dy\rvert = f_X(x)\,\lvert dx\rvert$, as the substitution rule read as mass
  conservation.

### Statements that must stay true (introduce, then expand)

The places where a simple first version is usually taken back later. Each is stated in its
correct form from the start:

- Probability is a number assigned to events that satisfies the axioms, drawn as area in a unit
  square. "Favorable over total" is the special case of equally likely outcomes, stated with that
  condition. The area picture already covers continuous outcomes, so densities extend it.
- A random variable is a function from outcomes to numbers, not "a number that varies".
- Expectation is defined for discrete variables first, with an explicit note that Continuous
  random variables extends it to integrals; linearity is stated without an independence
  condition (it needs none).
- Zero correlation does not imply independence: said in the item that introduces correlation.
- The law of large numbers previewed by simulation in unit 1 is labeled as a preview proved in
  unit 4.
- A 95% confidence interval is a procedure that covers the true value in 95% of repetitions, and a
  p-value is $P(\text{data at least this extreme} \mid H_0)$; neither is the probability that the
  hypothesis or the parameter is in a range. Bayesian credible intervals arrive in unit 7 as a
  different object, not a correction.
- The $t$, $\chi^2$ and $F$ distributions are defined from normals when they first appear (a
  standardized mean with an estimated $\sigma$, a sum of squared standard normals, a ratio of two
  scaled $\chi^2$), so later units use the same definitions.
- A test that "fails to reject" says the data are compatible with $H_0$, not that $H_0$ is true;
  each test is stated with its assumptions, and Linear models shows t-tests and ANOVA as cases of
  one model without changing what they meant.
- The Poisson pmf sums to 1 because $\sum \frac{\lambda^k}{k!} = e^{\lambda}$; unit 2 says that
  Power and Taylor series (Calculus 2) proves it, and uses the limit $(1 - \frac{\lambda}{n})^n \to
  e^{-\lambda}$ from Limits now. The normal density's constant $\frac{1}{\sqrt{2\pi}}$ is checked
  numerically in unit 3 and proved by the Gaussian integral in Multivariable 4, said there.

### Prerequisites and order

The course starts after Calculus 1 Integrals (decided 2026-11-17), so every unit can use
integrals where they help, and unit 3 (densities) needs them. Units 1 and 2 stay discrete (sums,
not integrals) because that is the clearest first picture, not because integrals are missing.
Unit 8 (Linear models) leans on Linear Algebra Orthogonality and least squares, unit 9
(multivariate) on Eigenvalues and SVD; both are suggested prerequisites, and units 5 to 7 do not
need them. Machine Learning is outlined
once Probability foundations is built.

Cross-area links: the birthday problem and hash collisions (DE Partitioning and hashing), entropy
(DE `entropy-and-compression`, revisited, not repeated), sampling and percentiles (DE Distributed
processing), and DE unit 7 (Bloom filters, HyperLogLog, reservoir sampling), which comes after
units 2 and 4 here.

### Code and visualization needs

Code views fit almost every item: NumPy's `default_rng` for simulation, `scipy.stats` for named
distributions and tests, `statsmodels` for regression and ANOVA tables (the output a data
scientist reads), plain Python for counting. The `default` image needs SciPy and, from unit 8, statsmodels
(check at the start of the first batch that uses them). New kit pieces, built when the first item needs them: a `Bars` (pmf, histogram)
primitive with animated heights, a sample stream (dots falling into bins, a Galton board), and a
point cloud for scatter plots. Joint densities as surfaces wait for `Surface3D` (phase 5, item 1);
until then they are contour plots and heat maps in 2D.

### Real scenarios

Medical tests and base rates (Bayes), spam filtering (naive Bayes), A/B tests on a conversion
rate, requests per second and time between arrivals (Poisson, exponential), retries until success
(geometric), latency percentiles and heavy tails (p95, p99), hash collisions (birthday), sensor
noise (normal), polling and sampling a large table, Galton's heights (regression to the mean), a
fair die or a traffic split checked with $\chi^2$, a pipeline change compared before and after
(paired test), many metrics tested at once (false discoveries), churn as logistic regression.
Dice and coins stay where they make the mechanism clearest.

## Probability and Statistics outline

Eleven units, about 115 items. Kinds: E explore, L lesson, P practice, C checkpoint.

**1. Probability foundations** (11 items)

| #   | Item                       | Kind | Content                                                                                                                                        | Threads |
| --- | -------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | outcomes-and-events        | E    | Sample space, events as sets (union, intersection, complement); probability as area in a unit square; a simulated long-run frequency (preview) | D, S    |
| 2   | axioms-and-rules           | L    | The three axioms; complement, monotonicity, inclusion-exclusion; equally likely outcomes as a special case, with its condition                 | D       |
| 3   | counting                   | E    | Multiplication principle, permutations, combinations, $\binom{n}{k}$ from Pascal's triangle; ordered against unordered                         |         |
| 4   | practice-counting          | P    | Counting arrangements, committees, poker-style hands, probabilities with equally likely outcomes                                               |         |
| 5   | birthday-problem           | E    | Collisions grow like $\frac{n^2}{2N}$; hash collisions in a table of $N$ buckets (link to DE hashing)                                          | S       |
| 6   | conditional-probability    | E    | Restricting the square to $B$ and rescaling; $P(A \mid B)$; multiplication rule; tree diagrams                                                 | B       |
| 7   | independence               | L    | $P(A \cap B) = P(A)P(B)$; independent is not disjoint; pairwise against mutual; conditional independence                                       | B       |
| 8   | bayes-theorem              | E    | Law of total probability; Bayes as flipping the condition; a medical test with a rare condition (natural frequencies, the area picture)        | B       |
| 9   | practice-conditional-bayes | P    | Conditional probabilities from tables and trees, independence checks, Bayes in context (tests, spam, defects)                                  |         |
| 10  | simulation                 | L    | Estimating a probability by simulation (Monty Hall, the birthday problem); how the estimate's error shrinks, as a preview of unit 4            | S       |
| 11  | checkpoint                 | C    | All of the above plus a proof (inclusion-exclusion for two events from the axioms)                                                             |         |

**2. Discrete random variables** (13 items)

| #   | Item                          | Kind | Content                                                                                                                                    | Threads |
| --- | ----------------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| 1   | random-variables              | E    | A function from outcomes to numbers; the pmf as bars of mass; the CDF as a staircase                                                       | D       |
| 2   | expectation                   | E    | The balance point of the bars; weighted average; $E[g(X)]$ without the distribution of $g(X)$                                              | D       |
| 3   | linearity-of-expectation      | L    | $E[X + Y] = E[X] + E[Y]$ with no independence needed; indicators (expected matches, expected collisions, expected distinct keys)           | D       |
| 4   | variance                      | E    | Spread around the mean; $\mathrm{Var}(X) = E[X^2] - E[X]^2$; standard deviation in the variable's units; $\mathrm{Var}(aX + b)$            | D       |
| 5   | practice-expectation-variance | P    | Means and variances from pmfs, indicators, games and their fair price                                                                      |         |
| 6   | bernoulli-and-binomial        | E    | Sum of independent trials; a Galton board filling the binomial bars; mean $np$ and variance $np(1 - p)$ from linearity                     | D, S    |
| 7   | geometric                     | E    | Trials until the first success (retries); memorylessness; $E = \frac{1}{p}$ by the first-step argument                                     | D       |
| 8   | poisson                       | E    | Rare events as the limit of binomials, $(1 - \frac{\lambda}{n})^n \to e^{-\lambda}$; requests per second                                   | D       |
| 9   | practice-named-distributions  | P    | Choosing the distribution for a described situation, probabilities, means and variances                                                    |         |
| 10  | joint-distributions           | E    | A joint table; marginals and conditionals; independent variables; covariance and correlation (zero correlation without independence shown) | D, B    |
| 11  | sums-of-random-variables      | L    | Convolution of pmfs (two dice); $\mathrm{Var}(X + Y)$ with the covariance term; variance of a sum of independent variables                 | D       |
| 12  | practice-joint-and-sums       | P    | Marginals, conditionals, covariance, variance of sums and averages                                                                         |         |
| 13  | checkpoint                    | C    | All of the above plus a proof (linearity of expectation from the definition)                                                               |         |

**3. Continuous random variables** (11 items; suggested prerequisite: Calculus 1 Integrals)

| #   | Item                      | Kind | Content                                                                                                                                | Threads |
| --- | ------------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | densities                 | E    | A histogram whose bins shrink becomes a density; $f(x)\,dx$ as the mass of a small interval; $P(X = a) = 0$; area as probability       | D, Lz   |
| 2   | cdf-and-density           | L    | $F(x) = \int_{-\infty}^x f$, $F' = f$ (FTC); probabilities of intervals; the discrete and continuous cases side by side                | D, Lz   |
| 3   | uniform-and-exponential   | E    | Uniform on an interval; time between arrivals; exponential as the continuous geometric, memoryless                                     | D       |
| 4   | continuous-expectation    | L    | $E[X] = \int x f(x)\,dx$ extending unit 2, $E[g(X)]$, variance; a density with no mean (Cauchy)                                        | D       |
| 5   | practice-densities        | P    | Normalizing constants, interval probabilities, CDFs, means and variances                                                               |         |
| 6   | normal-distribution       | E    | $\mu$ and $\sigma$ sliders; standardizing to $Z$; 68, 95, 99.7; sensor noise; the constant $\frac{1}{\sqrt{2\pi}}$ checked numerically | D       |
| 7   | quantiles-and-tails       | E    | Inverse CDF, median against mean, p95 and p99 latency; heavy tails (log-normal, Pareto); a Q-Q plot to compare a sample with a normal  | D       |
| 8   | practice-normal-quantiles | P    | Normal probabilities through $Z$, quantiles, percentiles in context                                                                    |         |
| 9   | transformations           | L    | Density of $Y = g(X)$ by $f_Y(y)\,\lvert dy\rvert = f_X(x)\,\lvert dx\rvert$; inverse-transform sampling                               | Lz, S   |
| 10  | practice-transformations  | P    | Densities of transformed variables, sampling recipes                                                                                   |         |
| 11  | checkpoint                | C    | All of the above plus a proof (memorylessness of the exponential)                                                                      |         |

**4. Limit theorems** (9 items)

| #   | Item                    | Kind | Content                                                                                                                      | Threads |
| --- | ----------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | markov-and-chebyshev    | L    | Bounds from the mean and the variance alone, with proofs; how loose they are                                                 |         |
| 2   | law-of-large-numbers    | E    | Running averages settle; the variance of the mean is $\frac{\sigma^2}{n}$; the weak law proved with Chebyshev                | S       |
| 3   | central-limit-theorem   | E    | Sums of any finite-variance distribution become bell-shaped, scaled by $\sqrt{n}$; where it fails (Cauchy)                   | S       |
| 4   | normal-approximation    | L    | Binomial and Poisson through the normal, the continuity correction, when the approximation is poor (skew, small $n$)         | S       |
| 5   | practice-limit-theorems | P    | Bounds, probabilities for sums and averages, sample sizes                                                                    |         |
| 6   | monte-carlo             | E    | Estimating $\pi$ and an integral by sampling; error like $\frac{1}{\sqrt{n}}$ in any dimension                               | S, ML   |
| 7   | sampling-data           | L    | Population and sample; simple random and stratified samples of a large table; why a biased sample does not improve with size | S       |
| 8   | practice-sampling       | P    | Monte Carlo error, sample sizes, stratified estimates                                                                        |         |
| 9   | checkpoint              | C    | All of the above plus a proof (Chebyshev's inequality from Markov's)                                                         |         |

**5. Estimation** (11 items)

| #   | Item                 | Kind | Content                                                                                                                            | Threads |
| --- | -------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | estimators           | E    | The sample mean as a random variable; its sampling distribution drawn by repeated samples; bias and variance of an estimator       | S       |
| 2   | standard-error       | L    | $\frac{\sigma}{\sqrt{n}}$; standard deviation against standard error; why the sample variance divides by $n - 1$                   | S       |
| 3   | practice-estimators  | P    | Bias, standard errors, sample sizes for a target precision                                                                         |         |
| 4   | maximum-likelihood   | E    | The likelihood curve of a coin's bias as flips arrive; the log-likelihood; MLE for Bernoulli, Poisson and normal                   | ML      |
| 5   | likelihood-and-loss  | L    | Gaussian noise gives squared error, Bernoulli labels give cross-entropy; MLE's large-sample behavior, stated                       | ML      |
| 6   | practice-mle         | P    | MLEs by differentiating the log-likelihood, losses from noise models                                                               |         |
| 7   | confidence-intervals | E    | A hundred intervals, about 95 cover the true mean; the $z$ interval; what 95% means and does not mean                              | S       |
| 8   | t-distribution       | E    | Estimating $\sigma$ widens the interval; degrees of freedom; heavier tails that approach the normal as $n$ grows; the $t$ interval | S       |
| 9   | bootstrap            | E    | Resampling the sample; percentile intervals for a median or a ratio, where no formula is handy; when it fails                      | S       |
| 10  | practice-intervals   | P    | $z$ and $t$ intervals, interpreting intervals, choosing $n$                                                                        |         |
| 11  | checkpoint           | C    | All of the above plus a proof (the $n - 1$ sample variance is unbiased)                                                            |         |

**6. Hypothesis testing** (14 items)

| #   | Item                       | Kind | Content                                                                                                                                          | Threads |
| --- | -------------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| 1   | logic-of-tests             | E    | Null hypothesis, test statistic, the null distribution simulated, the p-value as a tail area, the level $\alpha$                                 | S       |
| 2   | errors-and-power           | E    | Type I and II errors as areas under two curves; power against effect size and $n$                                                                | S       |
| 3   | practice-p-values          | P    | p-values from simulated and named null distributions, errors and power in context                                                                |         |
| 4   | t-tests                    | L    | One-sample, two-sample (Welch) and paired tests, one template: (estimate minus null) over standard error                                         | S       |
| 5   | ab-testing                 | L    | Two proportions; sample size from power; peeking inflates false positives (simulated)                                                            | S       |
| 6   | practice-t-and-proportions | P    | t-tests and proportion tests in context, paired or not                                                                                           |         |
| 7   | chi-squared-tests          | E    | $\chi^2$ as a sum of squared standard normals; goodness of fit (a fair die, a traffic split); independence in a contingency table                | S       |
| 8   | fishers-exact-test         | L    | The hypergeometric distribution from counting; exact p-values for small tables, where $\chi^2$'s approximation is poor                           |         |
| 9   | permutation-tests          | E    | Shuffle the labels to build the null distribution with no distribution assumed                                                                   | S       |
| 10  | rank-tests                 | L    | Mann-Whitney (Wilcoxon rank-sum) and Wilcoxon signed-rank as permutation tests on ranks; outliers and skewed data                                | S       |
| 11  | multiple-testing           | E    | Twenty tests at 0.05; Bonferroni; the false discovery rate and Benjamini-Hochberg; p-hacking                                                     | S       |
| 12  | choosing-a-test            | L    | A map from question and data type (paired or not, numeric or categorical, assumptions) to the test; effect sizes and odds ratios beside p-values |         |
| 13  | practice-choosing-tests    | P    | Choose and run the test for a described study; interpret the result                                                                              |         |
| 14  | checkpoint                 | C    | All of the above plus a proof (Bonferroni's bound from the union bound)                                                                          |         |

**7. Bayesian inference** (8 items): prior to posterior for a coin's bias, one flip at a time (the
Beta distribution); conjugate priors and the posterior mean as a weighted average of prior and
data; MAP estimates and regularization (a Gaussian prior is L2, a Laplace prior is L1); credible
intervals beside confidence intervals, as different objects; Bayes factors beside p-values;
naive Bayes as a spam filter; the posterior predictive. B, ML.

**8. Linear models** (13 items; suggested prerequisite: Linear Algebra Orthogonality)

| #   | Item                         | Kind | Content                                                                                                                    | Threads |
| --- | ---------------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | simple-regression            | E    | The least squares line through a point cloud; residuals and their squares drawn; slope from covariance                     | ML      |
| 2   | r-squared                    | L    | Total = explained + residual sum of squares (a right angle, from the projection); $R^2$ and correlation $r$                | ML      |
| 3   | practice-regression          | P    | Fits, residuals, $R^2$, predictions in context                                                                             |         |
| 4   | inference-for-coefficients   | L    | Standard error and $t$ test of a slope, its interval; the $F$ distribution and the $F$ test for the whole model            | S       |
| 5   | multiple-regression          | E    | A plane through a 3D cloud; the design matrix and normal equations; a coefficient as the effect with the others held fixed | ML      |
| 6   | tests-as-linear-models       | E    | A t-test is a regression on a 0 or 1 column; the design matrix makes the familiar tests one model                          | S       |
| 7   | anova                        | L    | One-way ANOVA as a linear model; variance between and within groups; the $F$ test; comparisons after it                    | S       |
| 8   | practice-linear-models       | P    | Coefficient tests, $F$ tests, ANOVA tables read from `statsmodels`                                                         |         |
| 9   | regression-diagnostics       | E    | Residual plots, Q-Q plots, leverage and outliers, unequal variance; Anscombe's quartet                                     |         |
| 10  | categorical-and-interactions | L    | Dummy columns, interaction terms, two-way ANOVA                                                                            |         |
| 11  | logistic-regression          | E    | Odds and log-odds, the sigmoid, fitting by maximum likelihood; coefficients as odds ratios; deviance                       | ML      |
| 12  | practice-logistic-and-anova  | P    | Logistic coefficients and probabilities, two-way designs, diagnostics in context                                           |         |
| 13  | checkpoint                   | C    | All of the above plus a proof (the sum of squares splits because residuals are orthogonal to the fitted values)            |         |

**9. Multivariate distributions** (10 items; suggested prerequisites: Linear Algebra Eigenvalues
and SVD): covariance matrices as ellipses over a point cloud; correlation measures only linear
dependence; $\mathrm{Cov}(A\mathbf{X}) = A\Sigma A^T$ and whitening; the
multivariate normal, its contours and their axes as eigenvectors; Mahalanobis distance;
conditioning a bivariate normal is a regression line (Galton's heights, regression to the mean,
linked to Linear models);
PCA revisited from the covariance side (Linear Algebra 8). D, ML.

**10. Information theory** (7 items): surprise $-\log p$ and entropy (revisiting the DE lesson
`entropy-and-compression`, from the probability side); cross-entropy and KL divergence, with
$D_{KL} \ge 0$ proved and its asymmetry shown; log-loss as cross-entropy as negative
log-likelihood (one quantity, three names); softmax as a distribution over classes; mutual
information. ML.

**11. Random processes** (8 items): Markov chains as a matrix acting on distributions; stationary
distributions as an eigenvector (Linear Algebra Eigen, PageRank); random walks and gambler's ruin;
the Poisson process (arrivals in time, linking Poisson and exponential); a first look at Markov
chain Monte Carlo (Metropolis), for Bayesian ML later. B, S, ML.

### Wish list and placement

- Probabilistic data structures (Bloom filters, HyperLogLog, reservoir sampling) stay in DE unit
  7, after units 2 and 4 here, as decided (cross-area topics in the area they fit best).
- Probability densities in Calculus 2 (Applications of integration) and the Gaussian integral in
  Multivariable 4 link here as applications; they do not repeat this course.
- Linear and logistic regression appear here as statistical models (fit, inference, diagnostics).
  Machine Learning links to them and adds the predictive side (gradient descent, regularization,
  train and test splits, the bias-variance trade-off) without repeating them.
- Measure theory is out of scope. The axioms are stated so that it would extend them, not replace
  them.

### Review decisions (2026-11-17)

1. **Scope** (left to Claude). Nine units as drafted, eleven after decision 3's revision. Information theory and
   Random processes stay here: they are mathematics, and Machine Learning applies them without
   teaching them again, as it does with Linear Algebra.
2. **Order** (owner). The course starts after Calculus 1 Integrals, not before. The suggested
   order puts Applications of derivatives and Integrals first.
3. **Statistics, revised by the owner.** A first answer kept one focused unit and left out the
   named tests. The owner disagreed: StatQuest-style topics (t-tests, ANOVA, chi-squared, Fisher's
   exact test, rank tests, the false discovery rate, linear and logistic regression) are part of
   mastering statistics. Statistics is now three units: Estimation (5), Hypothesis testing (6) and
   Linear models (8), with Bayesian inference between them (7) because it does not need Linear
   Algebra Orthogonality. Each test is built the same way: simulate the null distribution, then
   name it, then state its assumptions.
4. **Simulation on the stage** (owner: yes). An exploration draws random samples while the
   learner watches: dots fall through a Galton board into bins, a histogram grows toward the
   pmf, a running average settles. A "resample" button draws new samples; a seed keeps a run
   reproducible (and shareable in the URL). New kit pieces (`Bars`, a sample stream, a point
   cloud) are expected and built in the first batch that needs them.

## Probability foundations unit plan

Drafted on 2026-12-17 for the owner's review (open questions at the end). Folder
`src/content/mathematics/probability/probability-foundations/`, and the course itself is new
(`src/content/mathematics/probability/course.ts`, title "Probability and Statistics", order after
Linear Algebra). Core unit, 11 items in three batches, as outlined, with two changes put to the
owner (questions 1 and 2): the birthday problem moves before the counting practice, and that
practice also covers the rules of item 2.

The thread: a probability is mass spread over the outcomes, drawn as area in a unit square. Events
are regions; the rules are statements about areas; conditioning keeps only the region $B$ and
rescales it to area 1; Bayes' theorem reads the same square the other way. Simulation runs beside
every picture: a seeded stream of random draws whose frequencies settle near the areas, labeled
as a preview of the law of large numbers (unit 4). Every practice answer is verified by a
different route: counting answers by brute-force enumeration over small cases, probabilities by
summing over the enumerated sample space or by exact fractions computed two ways (the formula and
a tree or table), and the birthday values by the exact product against the generator's formula.

Colors (`docs/DESIGN.md`): the sample space and its cells neutral (grid gray, outline in the
foreground), event $A$ blue (the main object), event $B$ yellow (the comparison, and in item 6 the
region kept by conditioning), $A \cap B$ where the two fills overlap, with its own label;
an exact probability that a step computes teal (the true value); simulated draws as small foreground dots that
take the event's color when they land in it; the running frequency yellow (an approximation) beside
a teal dashed line at the exact probability; a false positive or a collision red. Never color
alone: every region carries its label ($A$, $B$, $A^c$, $A \cap B$).

**Threads.**

- **Mass (D).** Item 1: probability is area, and the square holds total mass 1; unequal outcomes
  are cells of unequal size (a loaded die), so "favorable over total" is never the definition.
  Item 2: each rule is an area fact (complement is what is left, inclusion-exclusion removes the
  overlap counted twice). Item 6: conditioning rescales the mass of $B$ to 1. The bars of a pmf
  wait for Discrete random variables; this unit has events only.
- **Updating (B).** Item 6: $P(A \mid B)$ as the share of $B$ that is also $A$. Item 7:
  independence means learning $B$ does not change the share. Item 8: Bayes' theorem as the same
  square read from the other side; the odds form, posterior odds = prior odds times the likelihood
  ratio, and a second test as a second update (stated with its condition: the two results are
  conditionally independent given the true state). The odds form is the one naive Bayes (Bayesian
  inference) and logistic regression (Linear models, log odds) use, said so in a sentence.
- **Sampling (S).** Item 1: darts thrown at the square, the share inside an event settling near
  its area, labeled as a preview proved in Limit theorems. Item 5: birthdays falling into 365
  buckets until the first collision. Item 10: Monte Carlo estimates (Monty Hall, the birthday
  problem, an area under a curve), their spread over many repeated runs, and the rule that four
  times the draws halves the spread, again labeled as a preview of unit 4. Every simulation is
  seeded: "New draws" picks a new seed, the seed is in the URL, so a run can be shared, and the
  code views use `np.random.default_rng(seed)` for the same reason.
- **Linear approximation (Lin, from `plans/calculus.md`).** Item 5: the exact product
  $\prod (1 - \frac{i}{N})$ becomes $e^{-n(n-1)/(2N)}$ through $\ln(1 - x) \approx -x$ (the
  tangent line of $\ln$ at 1), with the error shown on the stage. The rule of thumb
  $n \approx 1.18\sqrt{N}$ for even odds follows.
- **Integrals (Lz, light).** Item 1: for darts, the probability of a region is its area, and a
  region under a curve has area $\int_0^1 f(x)\,dx$. Item 10: darts estimate
  $\int_0^1 e^{-x^2}\,dx$, the integral `substitution` showed has no elementary antiderivative.
  This is the only use of integrals in the unit; densities arrive in Continuous random variables.
- **Leibniz notation.** Nothing new in this unit (no density yet); said here so the thread is
  not dropped by accident.

**Rules stated with their conditions** (the "statements that must stay true" of the outline, as
they land in this unit):

- Item 1: a probability model is a sample space, a collection of events and a probability on
  them. An event is a set of outcomes. When outcomes are continuous, a single outcome has
  probability 0 and can still happen (the dart lands somewhere); said with the dart.
- Item 2, the axioms: $P(A) \ge 0$; $P(\Omega) = 1$; for any sequence of pairwise disjoint
  events, $P(A_1 \cup A_2 \cup \dots) = P(A_1) + P(A_2) + \dots$ (countable additivity, stated
  so from the start; finite additivity follows). For continuous sample spaces not every subset
  can be given a probability; the events are a collection closed under complements and countable
  unions that contains every region one can describe. One sentence, with the note that measure
  theory makes it precise and is out of scope; nothing later replaces it.
- Item 2: equally likely outcomes give $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$ only
  when $\Omega$ is finite and every outcome has the same probability. The counterexample on the
  stage: the 11 sums of two dice are not equally likely (the 36 ordered pairs are).
- Item 2: the union bound $P(A_1 \cup \dots \cup A_n) \le \sum P(A_i)$, with equality exactly
  when the overlaps have probability 0. Used in item 5 and, much later, in learning theory.
- Item 3: $\binom{n}{k} = \frac{n!}{k!\,(n - k)!}$ for $0 \le k \le n$, and $0! = 1$ with its
  reason (one way to arrange nothing), so the formula covers $k = 0$ and $k = n$.
- Item 6: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ is defined only when $P(B) > 0$, said in the
  definition. $P(\cdot \mid B)$ satisfies the axioms, so every rule of item 2 holds for it.
  $P(A \mid B)$ and $P(B \mid A)$ differ in general (shown with numbers).
- Item 7: independence is defined by $P(A \cap B) = P(A)\,P(B)$, which also covers $P(B) = 0$;
  "$P(A \mid B) = P(A)$" is equivalent only when $P(B) > 0$. Disjoint events with positive
  probabilities are never independent. Mutual independence of three or more events needs every
  subfamily to multiply, and pairwise independence is not enough (the two coins and "they match").
  Conditional independence neither implies nor follows from independence (one example each way).
- Item 8: the law of total probability needs a partition (disjoint events whose union is
  $\Omega$, each with positive probability where it is conditioned on).

**Real scenarios** (only where they add meaning):

- Item 1: a random row from a table of users. An event is a `WHERE` predicate, union is `OR`,
  intersection `AND`, complement `NOT`, and De Morgan's laws are the rewrites a query optimizer
  makes (a data link the owner knows). Dice and darts carry the rest.
- Item 2: none beyond dice; the axioms are the point. "At least one failure among $n$ jobs" by the
  complement, as a check.
- Item 3: the number of join orders of $n$ tables ($n!$ left-deep plans, why optimizers prune), a
  password space ($62^8$ with replacement, ordered), lottery tickets and committees (unordered),
  a deck's $52! \approx 2^{225.6}$ shuffles. The binomial theorem's coefficients as the counts of
  heads, a preview of the binomial distribution.
- Item 5: hash collisions in a table of $N$ buckets (link to DE `hash-partitioning`): with
  $N = 2^{32}$, 77,164 keys give even odds; UUIDs (122 random bits) and why collisions are not
  a practical worry there. 23 people give $P = 0.507$.
- Item 6: the users table as a two-way table (device by churn), conditional shares read as
  `GROUP BY` ratios; cards drawn without replacement on a tree.
- Item 7: replicas that fail independently ($P(\text{both}) = p^2$) and a shared power supply that
  breaks it: the replicas are conditionally independent given the power, not independent. An
  alarm with two independent causes for the other direction (explaining away).
- Item 8: a test for a condition with prevalence 1%, sensitivity 95% and specificity 90%: a
  positive result means $P = 0.088$ (natural frequencies over 1,000 people, and the area
  picture), and a second independent positive brings it to $0.477$. A spam filter's word as a
  second example in the explanation.
- Item 10: Monty Hall, the birthday problem against its exact value, an area under a curve.
- Practice and checkpoint: jobs and retries, passwords, hash buckets, replicas, tests, spam,
  defective parts from two factories; dice, cards and coins where they make the mechanism clearest.

Skills: `events-and-axioms`, `counting`, `birthday-problem`, `conditional-probability`,
`independence`, `bayes-theorem`, `simulation`. Terms (new; none exist in the glossary yet):
`sample-space`, `outcome`, `event`, `complement`, `disjoint-events`, `probability-axioms`,
`inclusion-exclusion`, `union-bound`, `equally-likely-outcomes`, `multiplication-principle`,
`permutation`, `combination`, `binomial-coefficient`, `pascals-triangle`, `conditional-probability`,
`multiplication-rule`, `tree-diagram`, `independent-events`, `mutual-independence`,
`conditional-independence`, `partition`, `law-of-total-probability`, `bayes-theorem`, `prior`,
`posterior`, `likelihood-ratio`, `odds`, `base-rate`, `monte-carlo`, `seed`. DE terms that exist
(hash collisions, buckets) are linked rather than repeated; check their ids when writing.

Library and kit. New `src/lib/probability/` with tests: exact counting (`factorial`,
`permutations`, `combinations` as integers, `BigInt` where they overflow, checked against
enumeration and Pascal's rule), `birthday(n, N)` (exact product) and its approximation,
`enumerate` helpers for finite sample spaces (pairs of dice, coin sequences) that practice
verification uses, and a seeded sampler built on `mulberry32` (`src/lib/math/random.ts`) with
`runningFrequency`. Kit (the pieces the outline's decision 4 expects, built in batch 1):

- `useSampleStream` (`viz-kit/anim`): draws a seeded stream of samples over time at a speed the
  learner sets, with pause, "New draws" (new seed) and the seed in the URL through the existing
  parameter mechanism. Reduced motion shows the final state.
- `SampleDots` (`math-plot`): the draws as dots on a stage, colored by the event they fall in,
  thinned to a cap so ten thousand draws stay fast (counts keep every draw).
- `RunningFrequency`: a small panel plotting the share so far against the number of draws (log
  scale on the draws axis), with the exact value as a dashed line; built on `SeriesPlot` if it fits.
- `Bars` (animated heights, for a histogram of estimates) arrives in batch 3 with item 10, the
  first item that needs it; Discrete random variables reuses it for pmfs.
- `ProbabilitySquare`: the unit square split into cells or strips (rows and columns of given
  sizes), with event regions and the conditioning zoom of item 6 (the region $B$ grows to fill
  the square). Item 8 reuses it.

Every exploration and lesson gets a `code.mdx`: NumPy's `default_rng` for simulation, `math.comb`
and `itertools` for counting and enumeration, plain fractions (`fractions.Fraction`) for exact
answers. SciPy is not needed in this unit.

| #   | Item                        | Kind       | Skills                                               | Content                                                                                                                                                                                                                                                                                                                                                                                 | Status  |
| --- | --------------------------- | ---------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | outcomes-and-events         | explore    | events-and-axioms                                    | Two dice as a 6 by 6 grid in the unit square; events as sets of cells; union, intersection, complement and De Morgan as regions and as `WHERE` predicates on a users table; a loaded die (unequal cells: probability is area, not a count); darts at the square, a region's probability is its area, a single point has probability 0; the running frequency (preview of unit 4)        | planned |
| 2   | axioms-and-rules            | lesson     | events-and-axioms                                    | The three axioms (countable additivity, events as a collection); $P(\varnothing) = 0$, complement, monotonicity, $P \le 1$, inclusion-exclusion for two and three events, the union bound, each derived from the axioms on the square; equally likely outcomes with their condition (sums of two dice as the counterexample); "at least one" by the complement; checks                  | planned |
| 3   | counting                    | explore    | counting                                             | The multiplication principle as a tree; $n!$ and $k$-permutations; combinations as permutations grouped by order ($k!$ to a group); the four cases of ordered or not, with or without replacement (stars and bars for the last); Pascal's triangle and $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ as path counts; the binomial theorem; join orders, passwords, $52!$           | planned |
| 4   | birthday-problem            | explore    | birthday-problem                                     | Birthdays dropping into 365 buckets until a collision (simulated); the exact product by the complement; the union bound $\binom{n}{2}/N$; $e^{-n(n-1)/(2N)}$ from $\ln(1 - x) \approx -x$ and $n \approx 1.18\sqrt{N}$; hash tables with $N = 2^{32}$, UUIDs                                                                                                                            | planned |
| 5   | practice-rules-and-counting | practice   | events-and-axioms, counting, birthday-problem        | Set operations on events, complements and "at least one", inclusion-exclusion (two and three events, a survey or a table), arrangements, committees, hands of cards, passwords, the four counting cases, probabilities with equally likely outcomes (with the choice whether they are), collisions in $N$ buckets, a self-graded proof (the union bound for two events from the axioms) | planned |
| 6   | conditional-probability     | explore    | conditional-probability                              | Keeping only $B$ and rescaling it to the whole square; $P(A \mid B)$ defined when $P(B) > 0$; $P(\cdot \mid B)$ obeys the axioms; the multiplication rule and tree diagrams (cards without replacement); the users table as `GROUP BY` shares; $P(A \mid B) \ne P(B \mid A)$                                                                                                            | planned |
| 7   | independence                | lesson     | independence                                         | $P(A \cap B) = P(A)\,P(B)$ (and the $P(B) > 0$ form); on the square, independent events are a strip crossing a strip; independent is not disjoint; pairwise against mutual (two coins, "they match"); conditional independence both ways (replicas and a shared power supply, an alarm with two causes); complements of independent events are independent; checks                      | planned |
| 8   | bayes-theorem               | explore    | bayes-theorem                                        | The law of total probability over a partition; Bayes as reading the square the other way; the rare condition with 1,000 people and as areas (0.088); prior, likelihood, posterior; the odds form with the likelihood ratio; a second test as a second update (0.477, conditional independence stated); base-rate neglect                                                                | planned |
| 9   | practice-conditional-bayes  | practice   | conditional-probability, independence, bayes-theorem | Conditional probabilities from two-way tables and trees, the multiplication rule, independence checks (from a table, from a description; choice), pairwise against mutual, total probability (two factories), Bayes in context (tests, spam, defects), odds and likelihood ratios, a self-graded proof ($A$, $B$ independent implies $A$, $B^c$ independent)                            | planned |
| 10  | simulation                  | lesson     | simulation                                           | Estimating a probability by the share of seeded draws; Monty Hall simulated, then solved with a tree; the birthday problem against its exact value; darts under $e^{-x^2}$ to estimate an integral; the spread of estimates over many runs as a histogram (`Bars`), and four times the draws halving it (preview of unit 4); seeds and reproducibility; checks                          | planned |
| 11  | checkpoint                  | checkpoint | all                                                  | Generators from items 5 and 9, plus a self-graded proof: inclusion-exclusion for two events from the axioms                                                                                                                                                                                                                                                                             | planned |

**Batches.** 1: items 1 to 4, with the course folder, `src/lib/probability/`, `useSampleStream`,
`SampleDots`, `RunningFrequency` and `ProbabilitySquare`. 2: items 5 to 8. 3: items 9 to 11
with `Bars`, then the self-review of the whole unit. Each batch is one session.

**Open questions for the review** (recommendations first; the owner decides):

1. **Order: the birthday problem before the counting practice.** The outline had counting
   (3), its practice (4), then birthdays (5). Moving birthdays to 4 lets the practice include
   collision problems, and the birthday product uses the counting just learned. Recommended: move.
2. **The first practice covers the rules too.** The outline's `practice-counting` practiced only
   counting, so the axioms and inclusion-exclusion of item 2 had no practice before the
   checkpoint. Renamed `practice-rules-and-counting`, covering both. Recommended: as drafted. The
   alternative is a twelfth item, a separate practice after item 2.
3. **Events as `WHERE` predicates.** Item 1 and item 6 use a users table (filters, `GROUP BY`
   shares) beside dice, because the owner reads predicates fluently and the mapping is exact.
   Recommended: keep. The alternative is dice, cards and darts only.
4. **The course's place in the sidebar and home page.** Probability and Statistics becomes the
   fourth mathematics course after Pre-calculus, Calculus 1 and Linear Algebra (Complex numbers
   keeps its place). Recommended: after Linear Algebra.
