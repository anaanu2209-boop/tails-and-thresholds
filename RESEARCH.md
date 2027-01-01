# Tail decisions · Research record

Can a Gaussian approximation change whether a small production batch is sent for review?

## Knowledge map

- [Evidence](http://127.0.0.1:8774/tails/references) — Two production lines
- [Method](http://127.0.0.1:8774/tails/knowledge) — Independent quadrature
- [Experiment](http://127.0.0.1:8774/tails/poc) — Vary the review threshold
- [Decision](http://127.0.0.1:8774/tails/idea) — Review or hold
- [Test](http://127.0.0.1:8774/tails/thesis) — Probability of disagreement
- [Remaining gap](http://127.0.0.1:8774/tails/future) — Calibrate actual costs

## Idea

### Why a tail matters

A quality analyst observes one defect in 20. A hypothetical policy requests review when the probability that the defect rate exceeds 5% reaches 70%. The probability, not the posterior mean, drives the decision.

### What changes

The reference tail is about 67.3%. The numerically optimized mean-field family gives 76.8% and full rank 65.6%. The mean-field policy flips the action. These are synthetic, illustrative cutoffs chosen to expose a boundary.

### Research question

Gaussian shape error is established [T1, T2]. How often does it change a chosen action across all possible batches? Distinguish approximation error, optimizer instability and sampling uncertainty. Agreement with a posterior decision does not by itself demonstrate lower real-world cost.

## Thesis proposal

### MSc · Escalate only ambiguous batches

Compare a mean-field-only policy with a prespecified fallback to quadrature or checked sampling near the review boundary. Target at least a 50% reduction in reference disagreements with no more than 25% of cases escalated. Lock thresholds using independent planning data.

### Design

Enumerate counts for the two-line control and expand to multiple batch sizes, true rates and prior widths. Analyze independent simulated factories as clusters. Compare full rank, posterior mean plug-in, mean field and the hybrid. Report missed reviews, excess reviews, wall time and loss using owner-specified costs.

### Evaluation

The two-line conditional experiment has exact binomial weights. For larger models, set simulation size to reach at most one point Monte Carlo SE and use paired uncertainty intervals. Escalate when the numerical reference is ambiguous. Separate parameter recovery from decision quality.

### PhD · Selective inference under asymmetric losses

Develop decision-specific diagnostics for skewed posteriors and costly actions. Compare skew-aware methods [T2] on unseen model families and derive conditions under which a margin around a probability threshold controls excess loss.

## Methods and assumptions

### Useful special case

Take two groups of 20 with predictors −1 and +1. Independent intercept and slope priors each have variance 2. The two group logits are therefore independent N(0,4). Holding B at 10 events, A’s posterior is proportional to exp(kη − 20 log(1+exp η) − η²/8). Quadrature on [−24,24] normalizes it. Skewness is measured on the logit scale.

### Why mean field couples the groups

In intercept–slope coordinates diagonal covariance implies equal logit variances. For fixed marginal variances, zero logit covariance maximizes entropy without changing expected log density. Thus ideal mean field shares one logit variance, while ideal full rank can choose a different variance for each group. This conclusion depends on the chosen coordinates.

### Numerical reference

Use 100-node Gauss–Hermite integration and BFGS on means and log scales to approximate each family optimum. Compare with independent adaptive quadrature and PyMC fits at 0, 1, 4 and 10 A events. The projected NUTS probability is an empirical exceedance count. Zero observed tail draws cannot prove zero tail mass.

### Sampling interpretation

Sum the disagreement indicator for each k weighted by the Binomial(20, true rate) mass. This is conditional on B remaining fixed and concerns the ideal approximations. Changing true rate does not change a posterior given the same count.

### Shared PyMC protocol

Two independent stochastic seeds per VI family. Each gets 15,000 Adam steps at 0.006 with four objective samples per step. Initial and final loss windows contain 500 steps. A fixed budget does not certify convergence. NUTS uses four sequential chains with 700 warmup and 1,000 retained draws each. The display thins traces only. Timings include possible compilation and exclude downstream summaries.

### Screening rule

Flag any divergence, depth 10 hit, BFMI below 0.3, rank R-hat at least 1.01 or bulk or tail ESS below 400. Report the maximum coefficient mean MCSE. These diagnostics cannot rule out every failure or certify precision of a specific tail.

## Future work

### 01 · Parameterization test

Refit with independent group logits. If the shared variance constraint is responsible for disagreement, changing coordinates should reduce that discrepancy.

### 02 · Validate thresholds

Measure sensitivity over every prespecified threshold and cost combination. Add tail-specific Monte Carlo precision checks before using a sample-based policy.

### 03 · Field study

Use approved non-sensitive production logs from a new plant and a locked split by factory and date. Avoid claiming operational utility until the cost model is measured.

## Evidence review · 2026-12-31

Plan §§8,10.3,12. [Skew-aware alternatives](https://arxiv.org/abs/2301.03038)

The default synthetic example flips the decision with mean field. The second group is held fixed. Selected thresholds illustrate the issue and need independent validation.

The design came from a private research plan. The formulas and results here can be assessed without that document.

Targeted search, 31 December 2026. Queries included the following exact strings. We screened primary records, abstracts, repository metadata and methods documentation for relevance and contradictory findings. This is not a systematic review. Full-text quality appraisal, forward citations and a new novelty search are required before manuscript submission.

- site:proceedings.mlr.press Yao Yes but did it work variational
- site:proceedings.mlr.press Huggins validated variational bounds
- Gaussian variational approximation skewness tail logistic regression Durante Pozza skew modal arxiv

This targeted review is preliminary. Repeat the literature search, document exclusions and confirm data rights before claiming novelty or preparing a submission.

## References

- **T1** · Katsevich & Rigollet · arXiv. [On the Approximation Accuracy of Gaussian Variational Inference](https://arxiv.org/abs/2301.02168). Gaussian approximation theory, not a guarantee for threshold decisions.
- **T2** · Durante, Pozza & Szabó · arXiv. [Skewed Bernstein–von Mises theorem and skew-modal approximations](https://arxiv.org/abs/2301.03038). Skew-aware alternative to benchmark.
- **T3** · Yao et al. · ICML 2018. [Yes, but Did It Work? Evaluating Variational Inference](https://proceedings.mlr.press/v80/yao18a.html). Diagnostic alternatives to inspecting a stable loss alone.
- **T4** · Kucukelbir et al. · JMLR 2017. [Automatic Differentiation Variational Inference](https://jmlr.org/papers/v18/16-107.html). Gaussian ADVI and unconstrained parameterizations.
- **T5** · Hoffman & Gelman · JMLR 2014. [The No-U-Turn Sampler](https://jmlr.org/papers/v15/hoffman14a.html). How Hamiltonian trajectory lengths adapt.
- **T6** · Vehtari et al. · Bayesian Analysis 2021. [Rank-normalization, folding, and localization](https://doi.org/10.1214/20-BA1221). Rank R-hat, ESS and practical convergence checks.
