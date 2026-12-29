# Experiment plan for checkout recovery

[Decision memo](README.md) · [Customer experience](PRFAQ.md) · [Account-level SQL](metrics.sql) · [Decision rules](model.js)

## Hypothesis and assignment

For signed-in customers with a first eligible decline, switching cards on the same order increases paid orders within 24 hours. The service should also keep the increase in accounts seeking payment help below 0.50 percentage points.

Randomize accounts equally at their first confirmed eligible decline, before rendering the new experience. Persist assignment across devices. Keep one index order per account. Control restarts checkout with the same underlying order reference. Treatment preserves the selection and lets the customer switch cards. Neither flow retries an uncertain charge.

Include every assigned account, even if it never sees the next screen, switches devices or abandons checkout. Concurrent payment experiments, internal accounts and unsupported markets are excluded before assignment.

## Metric contract

| Metric | Numerator | Denominator or action |
| --- | --- | --- |
| Primary recovery | Accounts with a confirmed payment for the index order within 24 hours | All assigned accounts in the arm |
| Support guardrail | Accounts with at least one payment help request for the index order within seven days | All assigned accounts in the arm |
| Duplicate charge | Confirmed repeated capture on an index order | Stop on the first confirmed case, including during follow-up |
| Incremental contribution | Additional paid accounts × order contribution less additional contacting accounts × cost per contacting account | Compare equal-sized arms. Standardize to equal exposure for unequal allocation |

Use half-open UTC windows beginning at assignment. Count accounts once per metric, so repeat contacts cannot inflate the numerator. Monitor contacts per account and total handling time separately to catch repeat work. Review day-30 refunds and cancellations before broad expansion.

Assignments carry an account key, index order, time and arm. Events carry a stable event ID, account key, order key, event type and server timestamp. Keep card numbers and raw provider messages out of analytics. Match captures against the payment ledger. Reject conflicting event IDs during ingestion. Missing ledger coverage invalidates the readout.

## Planning assumptions

The model uses **10,000 accounts per arm**. At two-sided 5% significance and 90% power, a normal approximation for an 18% to 20% recovery change requires about 8,084 accounts per arm. The support check drives sample size. Assuming equal 1.2% contact rates, a one-sided 2.5% test with 90% power and a 0.50 pp margin requires approximately 9,967 per arm.

For recovery, use the pooled variance under the null and separate variances under the alternative. For support, the planning approximation is `2 × p × (1 − p) × (1.96 + 1.282)² / margin²`. Both calculations apply to individual tests. The probability of passing all rollout criteria is lower. In particular, detecting an effect differs from requiring its point estimate to meet a business target.

Before launch, replace these assumptions with actual baselines, traffic mix and delay distributions. Plan balanced randomization blocks, run for at least two weekly cycles and fix the enrollment horizon in advance. Wait seven days after the last assignment plus the ledger ingestion delay. Review sample ratio, missing events, concurrent releases and cross-device leakage before interpreting results. Suspend the analysis if data quality fails.

## Decision at the fixed horizon

1. **Stop** for a confirmed duplicate charge. Monitor continuously for harm. Reconcile any unresolved orders before expanding. Zero incidents in a sample cannot establish zero risk.
2. Require at least **+2.00 pp** absolute recovery lift with a two-sided 95% lower confidence bound above zero.
3. Require the **upper** 95% confidence bound for the support-rate increase to be **below +0.50 pp**. A wide interval leaves the decision on hold.
4. Require positive modeled contribution and review sensitivity with Finance. The point estimate excludes fixed costs, downstream churn and refund effects.

For the two common binary outcomes, report the treatment rate minus control rate, plus or minus 1.96 times the square root of the sum of each arm’s binomial variance divided by its sample size. The demo uses large, equal groups. A rare duplicate charge is an operational incident and gets no normal interval.

Predefine device and decline-category breakdowns for diagnosis. Do not use an attractive subgroup to reverse the main decision. If the signal is weak, close the test and plan a new one. Avoid repeated significance checks.

## Rollout and ownership

| Stage | Owner | Advance or stop |
| --- | --- | --- |
| Prototype and rehearsal | Design and Payments | Check comprehension, late confirmations, repeated taps and rollback before any live treatment |
| Experiment | Analytics and Support | Monitor ledger match, duplicate incidents and service load. Wait for mature windows to evaluate lift |
| 5% then 25% of eligible traffic | Product and Operations | Review one full support window at each stage. Keep a holdout and pause on regressions |
| Wider release | Product and Finance | Review 30-day refunds, cancellations, actual contribution and support capacity before expanding |

Rollback disables new treatment entries while leaving order status, reconciliation and receipts available. Payments owns affected-order review. Support contacts affected customers. Product documents the cause and the evidence required to restart.

All amounts, thresholds and counts are illustrative. This document is a proposed plan.
