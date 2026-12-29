'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { analyze } = require('./model.js');

test('equal denominators and absolute lift', () => {
  const r = analyze('friction');
  assert.equal(r.size, 10000);
  assert.deepEqual([r.recovery.base, r.recovery.test, r.extraPaid, r.recovery.delta], [1800, 2100, 300, .03]);
  assert.deepEqual([r.contacts.base, r.contacts.test, r.extraHelp, r.contacts.delta], [120, 210, 90, .009]);
});
test('the 95% interval uses the two independent variances', () => {
  const r = analyze('friction');
  const rounded = x => (x * 100).toFixed(2);
  assert.deepEqual([r.recovery.low, r.recovery.high].map(rounded), ['1.90', '4.10']);
  assert.deepEqual([r.contacts.low, r.contacts.high].map(rounded), ['0.55', '1.25']);
});
test('positive modeled contribution never excuses excess support demand', () => {
  const r = analyze('friction');
  assert.equal(r.net, 3150);
  assert.deepEqual(r.checks.map(c => c.pass), [true, true, false, true]);
  assert.equal(r.decision, 'Hold and revise');
});
test('holding conversion fixed isolates the support decision', () => {
  const r = analyze('clear');
  assert.deepEqual(r.recovery, analyze('friction').recovery);
  assert.equal(r.extraHelp, 10);
  assert.ok(r.contacts.high < .005);
  assert.ok(r.checks.every(c => c.pass));
  assert.equal(r.decision, 'Review a limited rollout');
});
test('a small positive estimate can be inconclusive', () => {
  const r = analyze('weak');
  assert.ok(r.recovery.delta > 0 && r.recovery.low < 0);
  assert.equal(r.decision, 'Hold for evidence');
});
test('one duplicate overrides all other results', () => {
  assert.equal(analyze('double', 100, 0).decision, 'Stop the rollout');
});
test('break-even is insufficient and prices are calculated in cents', () => {
  assert.equal(analyze('clear', .10, 3).net, 0);
  assert.equal(analyze('clear', .10, 3).decision, 'Revisit the economics');
  assert.equal(analyze('clear', .11, 3).net, 3);
  assert.equal(analyze('clear', .10, 3.01).net, -.1);
});
test('invalid scenarios and costs fail closed', () => {
  for (const name of ['unknown', '__proto__', 'constructor']) assert.throws(() => analyze(name));
  for (const value of [null, NaN, -1, 101, Infinity, '']) {
    assert.throws(() => analyze('clear', value));
    assert.throws(() => analyze('clear', 12, value));
  }
});
