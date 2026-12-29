# AgentTrace verification

[Passing portfolio run](https://github.com/bsaikrishnapm-source/bsaikrishnapm-source/actions/runs/52563350527) · [Reproduction instructions](../../CONTRIBUTING.md)

## Engine and command line

Eighteen Node tests passed. They cover paired cases, missing evidence, coverage by segment, sample sizes, thresholds, nearest-rank p95, duplicate identities, policy violations and memo content.

| Sample | Expected and observed verdict | CLI exit code |
| --- | --- | ---: |
| Risky | HOLD | 2 |
| Clean | READY FOR HUMAN REVIEW | 0 |
| Sparse | INSUFFICIENT EVIDENCE | 2 |

## Browser

The [browser runner](tests/browser.cjs) passed 11 workflow checks in Chrome. These include the initial hold, attention filter, trace expansion, clean and sparse samples, threshold changes, invalid and valid JSON imports, treating imported markup as text, memo and dataset downloads, and a 390-pixel overflow check.

The separate [DOM tests](tests/dom.cjs) use jsdom and simulated file APIs to cover policy import, validation, reset, export and round trips. Run them with `npm install --no-save jsdom` followed by `node projects/agenttrace/tests/dom.cjs` from the repository root. Policy-file round trips remain a separate manual check in a real browser.

## Limits

This evaluation compares recorded examples. The checks do not establish model quality, statistical confidence, customer impact, authenticated approval, accessibility compliance or production readiness. Further work includes cross-browser checks and independent review of trace labels.
