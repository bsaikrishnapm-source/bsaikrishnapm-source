// Browser workflows for the portfolio, checkout experiment and API release review.
'use strict';

const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { readFileSync, mkdirSync } = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const url = name => pathToFileURL(path.join(root, name, 'index.html')).href;

async function download(page, selector, name) {
  const [file] = await Promise.all([page.waitForEvent('download'), page.click(selector)]);
  assert.equal(file.suggestedFilename(), name);
  return readFileSync(await file.path(), 'utf8');
}

async function checkLayout(page, name) {
  for (const width of [1440, 1024, 960, 768, 650, 390, 320]) {
    await page.setViewportSize({ width, height: 950 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      name + ' overflows at ' + width);
    if (process.env.PREVIEW_DIR && [1440, 390].includes(width)) {
      mkdirSync(process.env.PREVIEW_DIR, {recursive: true});
      await page.screenshot({path: path.join(process.env.PREVIEW_DIR, name + '-' + width + '.png'), fullPage: true});
    }
  }
}

async function run() {
  const browser = await chromium.launch({executablePath: process.env.BROWSER_EXECUTABLE});
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('requestfailed', req => errors.push(req.url()));
    const content = selector => page.locator(selector).textContent();
    await page.goto(url('.'));
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('.directory article').count(), 6);
    assert.equal(await page.locator('.preview').count(), 3);
    assert.ok(await page.locator('img').evaluateAll(images =>
      images.every(img => img.complete && img.naturalWidth > 0)));
    await checkLayout(page, 'portfolio');
    assert.equal(await content('#demand'), '+90');
    assert.equal(await content('#call'), 'Hold and revise');
    await page.focus('[data-case="clear"]');
    await page.keyboard.press('Enter');
    assert.equal(await content('#demand'), '+10');
    assert.equal(await content('#call'), 'Review a limited rollout');
    assert.equal(await page.getAttribute('[data-case="clear"]', 'aria-pressed'), 'true');
    await page.click('.feature .button');
    assert.equal(await content('#decision'), 'Review a limited rollout');
    assert.ok(await page.isChecked('[value="clear"]'));
    await page.goto(url('.'));
    await page.click('[data-case="clear"]');
    await page.click('[data-case="friction"]');
    await page.click('.feature .button');
    assert.equal(await content('#decision'), 'Hold and revise');
    assert.equal(await content('#net'), '$3,150');
    await checkLayout(page, 'checkout');
    await page.check('[value="clear"]');
    assert.equal(await content('#decision'), 'Review a limited rollout');
    await page.focus('#value');
    await page.keyboard.press('Home');
    assert.equal(await content('#decision'), 'Revisit the economics');
    await page.check('[value="weak"]');
    assert.equal(await content('#decision'), 'Hold for evidence');
    await page.check('[value="double"]');
    assert.equal(await content('#decision'), 'Stop the rollout');
    await page.click('#reset');
    const memo = await download(page, '#export', 'checkout-friction.md');
    for (const text of ['Hold and revise', '$3,150', '+0.55 pp to +1.25 pp']) assert.ok(memo.includes(text), text);
    console.log('PASS portfolio layout, experiment states, keyboard pricing, reset and memo download');

    await page.goto(url('projects/api-launch-readiness/demo'));
    assert.equal(await content('#result h2'), 'HOLD');
    await checkLayout(page, 'api');
    await page.selectOption('#scenario', 'pilot');
    assert.equal(await content('#result h2'), 'PILOT ONLY');
    await page.fill('#threshold', '95');
    assert.equal(await content('#result h2'), 'HOLD');
    await page.selectOption('#scenario', 'ready');
    assert.equal(await content('#result h2'), 'READY FOR REVIEW');
    await page.fill('#auth-evidence', '');
    assert.equal(await content('#result h2'), 'HOLD');
    assert.match(await content('#gate-pilot .reason'), /Dependency unresolved: auth/);
    await page.fill('#threshold', '');
    assert.ok(await page.isDisabled('#export'));
    await page.fill('#threshold', '85');
    const csv = await download(page, '#export', 'api-launch-decision.csv');
    assert.equal(csv.split('\r\n').length, 8);
    assert.match(csv, /Evidence note missing/);
    assert.match(csv, /Dependency unresolved: auth/);
    console.log('PASS API scenarios, threshold, missing evidence, dependency propagation and CSV');
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

run().catch(error => {console.error(error); process.exitCode = 1;});
