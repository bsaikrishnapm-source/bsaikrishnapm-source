/* Synthetic fixed-horizon experiment. Rates are fractions until displayed. */
'use strict';

const checkout = (() => {
  const size = 10000;
  const control = Object.freeze({ paid: 1800, help: 120 });
  const scenarios = {
    friction: { paid: 2100, help: 210, duplicates: 0 },
    clear:    { paid: 2100, help: 130, duplicates: 0 },
    weak:     { paid: 1840, help: 130, duplicates: 0 },
    double:   { paid: 2100, help: 130, duplicates: 1 }
  };

  // Unpooled normal approximation for two independent, equally sized groups.
  // This example only uses large samples with non-rare binary outcomes.
  function difference(base, test) {
    const a = base / size;
    const b = test / size;
    const delta = (test - base) / size;
    const radius = 1.96 * Math.sqrt((a * (1 - a) + b * (1 - b)) / size);
    return { base, test, delta, low: delta - radius, high: delta + radius };
  }

  function analyze(scenario, contribution = 12, supportCost = 5) {
    if (!Object.hasOwn(scenarios, scenario)) throw new RangeError('Unknown scenario');
    for (const cost of [contribution, supportCost]) {
      if (!Number.isFinite(cost) || cost < 0 || cost > 100) {
        throw new RangeError('Each amount must be between $0 and $100.');
      }
    }
    const { paid, help, duplicates } = scenarios[scenario];
    const recovery = difference(control.paid, paid);
    const contacts = difference(control.help, help);
    // Treat support as a cost per contacting account, even with repeat contacts.
    const extraPaid = paid - control.paid;
    const extraHelp = help - control.help;
    const cents = extraPaid * Math.round(contribution * 100) - extraHelp * Math.round(supportCost * 100);
    const checks = [
      { name: 'No confirmed duplicate charge', pass: duplicates === 0 },
      { name: 'Recovery lift of at least 2 pp with a positive lower bound',
        pass: recovery.delta >= .02 && recovery.low > 0 },
      { name: 'Support increase below 0.50 pp at the upper bound', pass: contacts.high < .005 },
      { name: 'Positive incremental contribution', pass: cents > 0 }
    ];
    let decision = 'Review a limited rollout';
    let reason = 'All four checks pass. Start with 5% of eligible accounts and keep the original flow available for rollback.';
    if (!checks[0].pass) {
      decision = 'Stop the rollout';
      reason = 'A duplicate charge takes priority. Disable this flow, reconcile the affected order and contact the customer.';
    } else if (!checks[1].pass) {
      decision = 'Hold for evidence';
      reason = 'The recovery result misses the bar. Close this test as inconclusive for launch and investigate where customers leave.';
    } else if (!checks[2].pass) {
      decision = 'Hold and revise';
      reason = 'More customers finish checkout, but support demand exceeds the agreed limit. Test clearer payment status before expanding.';
    } else if (!checks[3].pass) {
      decision = 'Revisit the economics';
      reason = 'The added support cost consumes the contribution from recovered orders. Recheck unit costs before any rollout.';
    }
    return { scenario, size, contribution, supportCost, recovery, contacts, duplicates,
      extraPaid, extraHelp, net: cents / 100, checks, decision, reason };
  }

  return { analyze };
})();

if (typeof module !== 'undefined') module.exports = checkout;
