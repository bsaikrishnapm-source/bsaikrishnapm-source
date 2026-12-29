# API Launch Readiness

[**Open the console**](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/api-launch-readiness/demo/) · [Product brief](PRODUCT.md) · [Decision log](DECISIONS.md) · [Tests](VALIDATION.md)

**A pilot can proceed with a documentation gap. A missing access check must stop it.** A platform PM needs to distinguish these cases even when several teams report that their part is ready. The console uses seven synthetic release checks to show the effect of a missing prerequisite.

## The product decision

Critical failures override the readiness score. A gate counts as clear only when its status is pass, an accountable team and evidence note are present, and its dependencies are clear. The output is a recommendation for human review, never release authorization.

| Scenario | Default result | Why |
| --- | --- | --- |
| Blocked release | HOLD · 40% | Access checks fail, rollback evidence is missing, and pilot acceptance depends on unresolved access checks |
| Pilot candidate | PILOT ONLY · 90% | Critical gates clear; partner documentation is still incomplete |
| Ready for review | READY FOR REVIEW · 100% | Every configured gate clears; an accountable human still decides |

Readiness is a weighted checklist score, **not a probability of success or a risk estimate**. Weights and the 85% threshold are illustrative product assumptions.

## Try it in two minutes

1. Load **Pilot candidate**, then raise minimum readiness to **95**. The recommendation changes to HOLD.
2. Load **Ready for review** and delete the access-check evidence note. Observe the critical blocker and dependent pilot gate.
3. Export the decision CSV to inspect every gate and its rationale.

The demo runs in your browser. Edits reset on reload or scenario change. For offline use, open `projects/api-launch-readiness/demo/index.html` in the extracted repository.

[Decision engine](demo/engine.js) · [Failure cases](test_engine.cjs)

## Run the tests

With Node.js 18 or newer, from this project folder:

```sh
node --test test_engine.cjs
```

## What I would validate

The console treats a submitted note as evidence. It cannot verify who wrote it or whether a test ran. Before connecting a release system, I would observe three platform PMs explain the blocked release, identify the owner and distinguish a recommendation from approval. The next technical step would be authenticated evidence references.

Independent, AI-assisted case study by Sai Krishna Banda. [Back to the portfolio](../../README.md)
