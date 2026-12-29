# Keep your order after a card decline

*Working backwards document by Sai Krishna Banda · Proposed customer announcement for a fictional subscription service*

[Decision memo](README.md) · [Experiment plan](EXPERIMENT.md) · [Try the model](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/checkout-recovery/)

## Draft announcement

### Listeners can now switch cards without starting over

Listeners who get a confirmed card decline can choose another card on the same checkout screen. The service keeps the selected plan and displays the amount, renewal terms and payment status before asking for confirmation.

Previously, a listener who saw a decline had to return to the plan page and rebuild the order. Now, if a card is declined, the listener can choose another supported card or leave checkout. The service never tries a different card on its own.

If the payment provider is still processing the first attempt, the page offers a status check. The option to pay again stays unavailable until the service knows the first attempt failed. A successful payment takes the listener to a receipt.

## Customer FAQ

**How do I know whether I paid?**

You will see one of three states. A confirmed payment links to your receipt. A decline lets you change cards. A pending payment shows a status check and a link to help with your order reference. A temporary bank authorization may still appear while the bank updates its records.

**What if I tap twice or come back on another device?**

The service checks the same order before accepting another payment. If you already paid, you will see the receipt. If the first attempt is still pending, you can check its status.

**Will my price change?**

If an offer expires, checkout shows the updated price and renewal terms and asks you to confirm again. You can leave without purchasing.

## Internal FAQ

**Who gets the first version?**

Start with signed-in customers buying their first monthly subscription on the web in one market with two supported card options. Restrict eligibility to confirmed, recoverable declines. Exclude renewals, blocked attempts, bank authentication challenges and ambiguous provider responses from the experiment. Pending payments still need a safe status screen in both arms.

**Why prioritize this over a new wallet or a discount?**

A discount changes willingness to pay and erodes margin. A new wallet could help more customers but adds provider integration, reconciliation and support work. Switching cards isolates the cost of rebuilding the order. If customers lack a second eligible card, a wallet may deserve priority.

**What would we need before a second market?**

Compare eligible declines, payment-method availability, currency, localized status comprehension, support coverage and contribution per recovered order. Require local operations, finance and legal review. Repeat the experiment where payment behavior differs. The first market cannot establish demand elsewhere.

**What must Engineering guarantee?**

| Situation | Required response | Acceptance evidence |
| --- | --- | --- |
| Confirmed decline | Retain plan, display current price and require explicit confirmation | A different card can complete the same order once |
| Provider timeout or late callback | Show pending and reconcile before offering another attempt | Delayed success opens the receipt and suppresses retry |
| Concurrent tabs or repeated submit | Serialize the order transition and reuse the same attempt key for transport retries | One successful capture and one entitlement |
| Expired terms | Show changed terms before confirming | An outdated price cannot be charged silently |
| Inconsistent ledger or duplicate charge | Disable the recovery flow and start remediation | Reconciliation record, named owner and customer follow-up |

These are proposed acceptance criteria. The [demo](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/checkout-recovery/) models the rollout decision. It never stores card data or calls a payment provider.

**What do we postpone?**

Automated retries, discounts, wallets, lifecycle email and additional markets stay out of the first test. Growth owns eligibility and the decision. Payments Engineering owns reconciliation and rollback. Design owns comprehension tests. Analytics owns assignment and measurement. Support owns contact classification and escalation.
