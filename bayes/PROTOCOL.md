# Beyond Approximation · pilot protocol

Design recorded 31 December 2026 before running the fitted comparisons. This is an exploratory protocol, not a registration. Source is the supplied plan, sections 7–13, 19 and 20.

## 004 · Does a tail decision flip?

Construct a controlled two-group logistic model. Group A has x=−1 and group B has x=1. Use independent N(0,2) priors on intercept and slope (variance 2). ηA and ηB are independent N(0,4) before seeing outcomes. Group B has 10/20 events. Vary group A counts. Its exact unnormalized marginal for ηA is exp(kη−20 log(1+exp η)−η²/8). Normalize by one-dimensional quadrature. Verify skewness directly. Compare P(pA > threshold) and central intervals with both Gaussian families and NUTS. Evaluate a binary review rule at multiple thresholds without assuming an operational loss. A full covariance handles dependence but cannot represent asymmetric marginals.

## Implementation gates

Use four chains, 700 tuning and 1,000 retained draws each. Flag any divergence, max depth hit, min BFMI below 0.3, maximum rank R-hat ≥1.01 or minimum bulk/tail ESS below 400. These screens are necessary checks for this pilot, never a proof. Compare NUTS against an independent reference even if screens pass. Record mean MCSE. Use the same fixed 15,000 ADVI steps for both variational families with two seeds. Retain losses and fitted moments. Report instability and no convergence claim. Evaluate all common fitted parameters before projection. Keep raw draws separate. Timing includes fit setup and tuning, excludes later summaries. No universal winner or novel algorithm is hypothesized.
