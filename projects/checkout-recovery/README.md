# Should we expand checkout recovery?

[**Explore the experiment**](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/checkout-recovery/) · [Customer announcement and FAQ](PRFAQ.md) · [Experiment design](EXPERIMENT.md) · [SQL](metrics.sql) · [Verification](VALIDATION.md)

*Independent case study by Sai Krishna Banda · Fictional subscription service · Synthetic results*

**Hold the rollout.** The new flow recovers 300 additional orders per 10,000 eligible accounts. It also sends 90 more customers to support. Even the low end of the estimated increase in support demand exceeds our limit. I would fund a clearer payment-status screen before expanding to more customers.

## The customer problem

A listener tries to start a subscription and sees a card decline. They have another card, but the service sends them back to the start of checkout. Before they try again, they need to know whether they have already paid, whether the price changed and whether their selection is still there.

My first hypothesis is that preserving the order and explaining its status will make it easier to finish. A second, competing hypothesis is that some listeners need a payment method the service does not offer. A better error screen would do little for that group.

## The business case

The example compares two equally sized groups of 10,000 accounts each. The control starts checkout again. The treatment keeps the order and offers a different card after a confirmed decline.

| Account outcome | Current flow | New flow | Difference | Approximate 95% interval for change |
| --- | ---: | ---: | ---: | ---: |
| Paid for the same order within 24 hours | 1,800 | 2,100 | +3.00 pp | +1.90 to +4.10 pp |
| Sought payment help within seven days | 120 | 210 | +0.90 pp | +0.55 to +1.25 pp |
| Confirmed duplicate charge | 0 | 0 | 0 | Immediate stop on any case |

The recovery rate goes from **18% to 21%**. That is a 3 percentage point increase, or 16.7% relative growth. The support threshold is a **0.50 percentage point increase**, equivalent to 50 additional accounts seeking help per 10,000. It reflects an illustrative support capacity limit.

At **$12** contribution per paid order and **$5** per account seeking help, the example adds **$3,150** before fixed costs. This is a point estimate for these two groups. It excludes engineering costs, future renewals and any change in refund rates. A positive estimate cannot tell us whether listeners understood the charge.

## What I would do next

1. **Diagnose the extra contacts.** Ask Support to classify a blinded sample by payment uncertainty, card eligibility, price and other reasons. Compare reason rates per assigned account. If eligibility dominates, reconsider the market and payment mix.
2. **Test comprehension before another live test.** Give customers a confirmed decline, a pending payment and a successful order in a prototype. Ask what they think happened and what they would do next. Any attempt to pay again while pending warrants a redesign.
3. **Retest one change.** Keep the same card options and add explicit status and receipt language. Run a fresh, preplanned test. Do not reuse the original participants or relax the support threshold after seeing the result.

## What would change my decision?

In the [interactive model](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/checkout-recovery/), choose **Fewer questions, same lift**. Recovery stays at 21% while support drops to 1.3%. The support interval now tops out at +0.41 pp. I would bring a 5% rollout to review. Select **One duplicate charge** to see what overrides both conversion and margin.

These scenarios are alternatives designed to test the decision rule. No experiment has run and no customer outcome is claimed.

[Back to the portfolio](../../README.md)
