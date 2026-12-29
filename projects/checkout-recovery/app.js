'use strict';

const get = id => document.getElementById(id);
const money = number => number.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const pp = n => (n > 0 ? '+' : '') + (n * 100).toFixed(2) + ' pp';
const rate = (count, size) => (count * 100 / size).toFixed(1) + '%';
const interval = metric => pp(metric.low) + ' to ' + pp(metric.high);
const radios = [...document.querySelectorAll('input[name=case]')];
let result;
const requested = new URLSearchParams(window.location.search).get("scenario");
const initial = radios.find(input => input.value === requested);
if (initial) initial.checked = true;

function update() {
  const scenario = radios.find(input => input.checked).value;
  result = checkout.analyze(scenario, get('value').valueAsNumber, get('cost').valueAsNumber);
  const r = result;
  const fields = {
    order: money(r.contribution), help: money(r.supportCost),
    decision: r.decision, reason: r.reason,
    lift: pp(r.recovery.delta), demand: pp(r.contacts.delta), net: money(r.net),
    orders: r.extraPaid + ' more paid orders', requests: r.extraHelp + ' more accounts',
    math: r.extraPaid + ' × ' + money(r.contribution) + ' − ' + r.extraHelp + ' × ' + money(r.supportCost),
    dupes: r.duplicates
  };
  for (const [key, metric] of [['rec', r.recovery], ['sup', r.contacts]]) {
    fields[key + '-a'] = rate(metric.base, r.size);
    fields[key + '-b'] = rate(metric.test, r.size);
    fields[key + '-ci'] = interval(metric);
  }
  for (const [id, value] of Object.entries(fields)) get(id).textContent = value;
  get('checks').replaceChildren(...r.checks.map(check => {
    const row = document.createElement('li');
    const status = document.createElement('b');
    status.textContent = check.pass ? 'PASS' : 'FAIL';
    if (!check.pass) status.className = 'fail';
    row.append(status, check.name);
    return row;
  }));
}

function memo(r) {
  const lines = ['# Checkout recovery', '', 'Independent simulation by Sai Krishna Banda. Synthetic data only.',
    '', '## ' + r.decision, '', r.reason, '', '## Evidence', '',
    'Each group contains ' + r.size + ' assigned accounts. Changes are in percentage points (pp).', ''];
  for (const [name, m] of [['24-hour recovery', r.recovery], ['7-day support', r.contacts]]) {
    lines.push('- ' + name + ' moved from ' + m.base + ' to ' + m.test + ' accounts (' + pp(m.delta) + ', 95% interval ' + interval(m) + ').');
  }
  lines.push('- Confirmed duplicate charges in the new flow were ' + r.duplicates + '.',
    '', '## Economics', '', r.extraPaid + ' extra paid orders × ' + money(r.contribution) +
    ' less ' + r.extraHelp + ' extra accounts seeking help × ' + money(r.supportCost) +
    ' gives ' + money(r.net) + ' incremental contribution before fixed costs.', '', '## Criteria', '');
  for (const check of r.checks) lines.push('- ' + (check.pass ? 'Pass' : 'Fail') + ' — ' + check.name);
  lines.push('', '[Experiment design](https://github.com/bsaikrishnapm-source/bsaikrishnapm-source/blob/main/projects/checkout-recovery/EXPERIMENT.md)', '');
  return lines.join('\n');
}

for (const input of [...radios, get('value'), get('cost')]) input.addEventListener('input', update);
get('reset').addEventListener('click', () => {
  radios[0].checked = true;
  for (const id of ['value', 'cost']) get(id).value = get(id).defaultValue;
  update();
});
get('export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([memo(result)], { type: 'text/markdown;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'checkout-' + result.scenario + '.md';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
update();
