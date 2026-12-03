import { defineUnit } from '@/catalog/types'

export const unit = defineUnit({
  title: 'Integrals',
  description:
    'Riemann sums, the definite integral, the fundamental theorem, substitution, net change, average value and area between curves.',
  order: 4,
  skills: [
    { id: 'riemann-sums', title: 'Approximating area with Riemann sums' },
    { id: 'definite-integral', title: 'Definite integrals as signed areas and their rules' },
    { id: 'fundamental-theorem', title: 'The fundamental theorem of calculus' },
    { id: 'antiderivatives', title: 'Antiderivatives and initial values' },
    { id: 'substitution', title: 'Integration by substitution' },
    { id: 'net-change-and-average', title: 'Net change, distance and average value' },
    { id: 'area-between-curves', title: 'Area between curves, in x and in y' },
  ],
  terms: [
    {
      id: 'sigma-notation',
      title: 'Sigma notation',
      tex: '\\sum_{k=m}^{n} a_k',
      summary:
        'Shorthand for the sum $a_m + a_{m+1} + \\dots + a_n$: the index $k$ runs through the whole numbers from $m$ to $n$, and each value gives one term. The index is a dummy: any other letter gives the same sum.',
      introducedIn: 'riemann-sums',
    },
    {
      id: 'riemann-sum',
      title: 'Riemann sum',
      tex: '\\sum_{k} f(x_k^*)\\,\\Delta x',
      summary:
        'The total area of rectangles of width $\\Delta x = \\frac{b - a}{n}$ and height $f(x_k^*)$ at a sample point in each strip. Left, right, midpoint and trapezoid rules pick the heights differently. Strips may also have unequal widths $\\Delta x_k$.',
      introducedIn: 'riemann-sums',
    },
    {
      id: 'definite-integral',
      title: 'Definite integral',
      tex: '\\int_a^b f(x)\\,dx',
      summary:
        'The limit of Riemann sums as the widest strip shrinks to $0$, when every choice of strips and sample points gives the same limit: the signed area between the graph of $f$ and the $x$-axis from $a$ to $b$. Continuous functions, and bounded functions with finitely many jumps, have one.',
      introducedIn: 'riemann-sums',
    },
    {
      id: 'integrand',
      title: 'Integrand',
      summary: 'The function being integrated: $f$ in $\\int_a^b f(x)\\,dx$.',
      introducedIn: 'definite-integral',
    },
    {
      id: 'signed-area',
      title: 'Signed area',
      summary:
        'Area above the $x$-axis counted positive and area below counted negative. The definite integral is the signed area between the graph and the axis.',
      introducedIn: 'definite-integral',
    },
    {
      id: 'integrable',
      title: 'Integrable function',
      summary:
        'A function whose Riemann sums on $[a, b]$ tend to one number as the widest strip shrinks to $0$, for every choice of strips and sample points. Continuous functions are integrable, and so are bounded functions with finitely many jumps; the function that is $1$ on rationals and $0$ elsewhere is not.',
      introducedIn: 'definite-integral',
    },
    {
      id: 'accumulation-function',
      title: 'Accumulation function',
      tex: 'A(x) = \\int_a^x f(t)\\,dt',
      summary:
        'The signed area under $f$ from a fixed $a$ to a variable $x$, as a function of $x$. For continuous $f$ its derivative is $f$.',
      introducedIn: 'accumulation-functions',
    },
    {
      id: 'variable-of-integration',
      title: 'Variable of integration',
      summary:
        'The letter after $d$ in an integral, such as $t$ in $\\int_a^x f(t)\\,dt$: it runs between the bounds and is a dummy, so renaming it changes nothing.',
      introducedIn: 'accumulation-functions',
    },
    {
      id: 'fundamental-theorem-of-calculus',
      title: 'Fundamental theorem of calculus',
      summary:
        "Part 1: if $f$ is continuous on an interval containing $a$, then $A(x) = \\int_a^x f(t)\\,dt$ has $A'(x) = f(x)$. Part 2: if $f$ is continuous on $[a, b]$ and $F' = f$ there, then $\\int_a^b f(x)\\,dx = F(b) - F(a)$. Integration builds an antiderivative, and an antiderivative evaluates integrals.",
      introducedIn: 'accumulation-functions',
    },
    {
      id: 'antiderivative',
      title: 'Antiderivative',
      tex: "F' = f",
      summary:
        'A function $F$ whose derivative is $f$ on an interval. On an interval, all antiderivatives of $f$ are $F + C$ for a constant $C$; on a domain made of several intervals, each piece has its own constant.',
      introducedIn: 'antiderivatives',
    },
    {
      id: 'initial-value',
      title: 'Initial value',
      tex: 'F(x_0) = y_0',
      summary:
        "A known value of the function being found, which fixes the constant of an antiderivative: $C = y_0 - F(x_0)$. Finding $F$ from $F' = f$ and $F(x_0) = y_0$ is an initial value problem.",
      introducedIn: 'antiderivatives',
    },
    {
      id: 'indefinite-integral',
      title: 'Indefinite integral',
      tex: '\\int f(x)\\,dx = F(x) + C',
      summary:
        'The family of all antiderivatives of $f$ on an interval, written with the integral sign and no bounds. The fundamental theorem is why the same sign serves both: a definite integral is evaluated with any member of the family.',
      introducedIn: 'fundamental-theorem',
    },
    {
      id: 'substitution-rule',
      title: 'Substitution rule',
      tex: "\\int_a^b f(g(x))\\,g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du",
      summary:
        "The chain rule read backward: with $u = g(x)$ and $du = g'(x)\\,dx$, an integral in $x$ becomes one in $u$. It holds when $g'$ is continuous on $[a, b]$ and $f$ is continuous on the values of $g$; $g$ need not be one-to-one.",
      introducedIn: 'substitution',
    },
    {
      id: 'net-change-theorem',
      title: 'Net change theorem',
      tex: "\\int_a^b F'(t)\\,dt = F(b) - F(a)",
      summary:
        "The integral of a rate of change over $[a, b]$ is the net change of the quantity, when $F'$ is continuous. Displacement is $\\int_a^b v\\,dt$; distance traveled is $\\int_a^b \\lvert v \\rvert\\,dt$.",
      introducedIn: 'net-change-and-average-value',
    },
    {
      id: 'average-value',
      title: 'Average value of a function',
      tex: '\\bar{f} = \\frac{1}{b - a}\\int_a^b f(x)\\,dx',
      summary:
        'The height of the rectangle on $[a, b]$ with the same signed area as $f$: the limit of the mean of $n$ equally spaced samples of $f$ as $n \\to \\infty$, for integrable $f$.',
      introducedIn: 'net-change-and-average-value',
    },
    {
      id: 'mean-value-theorem-for-integrals',
      title: 'Mean value theorem for integrals',
      tex: '\\int_a^b f(x)\\,dx = f(c)(b - a)',
      summary:
        'If $f$ is continuous on $[a, b]$, then $f(c)$ equals the average value of $f$ for some $c$ in $[a, b]$. Proved from the extreme value theorem and the intermediate value theorem.',
      introducedIn: 'net-change-and-average-value',
    },
    {
      id: 'lorenz-curve',
      title: 'Lorenz curve',
      tex: 'L(p)',
      summary:
        'The share $L(p)$ of all income held by the poorest fraction $p$ of a population, for $p$ from $0$ to $1$. Equal incomes give the line $L(p) = p$; inequality bends the curve below it.',
      introducedIn: 'area-between-curves',
    },
    {
      id: 'gini-coefficient',
      title: 'Gini coefficient',
      tex: 'G = 2\\int_0^1 \\bigl(p - L(p)\\bigr)\\,dp',
      summary:
        'Twice the area between the line of equality and the Lorenz curve: $0$ for equal incomes, close to $1$ when one person holds almost everything. In machine learning the same number scores a ranking model ($G = 2\\,\\text{AUC} - 1$); Gini impurity of decision trees is a different quantity.',
      introducedIn: 'area-between-curves',
    },
  ],
})
