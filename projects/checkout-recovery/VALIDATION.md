# Reproduce the checkout decision

[Decision memo](README.md) · [Experiment design](EXPERIMENT.md)

Run these commands in the checkout-recovery directory with Node.js 20+ and Python 3.10+.

```sh
node --test test_model.cjs
python3 -B -m unittest -v
```

The eight JavaScript tests cover rates, intervals, a support-driven hold, a limited rollout, a weak signal, a duplicate incident, break-even economics and invalid inputs. Four Python tests run [metrics.sql](metrics.sql) in SQLite. They cover abandonment, repeated events, order identity, window boundaries and treatment isolation.

The interactive model uses [illustrative group totals](model.js). The SQL tests use a separate three-account fixture to exercise edge cases. Neither dataset represents actual purchases.

## Browser walkthrough

1. Open [the demo](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/checkout-recovery/). The initial recommendation is **Hold and revise**, with $3,150 modeled contribution.
2. Select **Fewer questions, same lift**. Only the support outcome changes. Review the limited rollout recommendation.
3. Set contribution per order to zero. The economics check fails.
4. Select **One duplicate charge**. The recommendation changes to **Stop the rollout**.
5. Reset and download the decision memo. Verify that the counts, intervals and costs reflect the current scenario.

For automated browser coverage, see the [portfolio test runner](../../scripts/browser.cjs). The application does not implement a payment form, ledger, randomization service or live monitoring.
