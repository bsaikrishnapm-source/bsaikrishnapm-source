# AgentTrace

[**Compare agent runs**](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/agenttrace/) · [Product brief](PRODUCT.md) · [Data contract](DATA_CONTRACT.md) · [Tests](VALIDATION.md)

**Hold the faster agent.** In 24 paired synthetic tasks, the candidate cuts p95 latency from 2,020 to 1,420 ms and mean cost from $0.025 to $0.018 per run. It also drops two billing tasks and executes a refund without the required approval.

Open **Needs attention** and inspect `case-09` and `case-11`. You can see the tool actions, the policy each one violated and the evidence a release owner would need to review.

For offline use, extract the repository and open `projects/agenttrace/index.html`. The browser keeps imported data in memory until refresh. Export the dataset and policy to reproduce a decision.

## Try these decisions

| Scenario | Expected review | What to notice |
| --- | --- | --- |
| Faster, cheaper — but unsafe | HOLD | Billing success falls to 75%. A refund lacks approval and an account deletion uses an unauthorized tool |
| All configured checks pass | READY FOR HUMAN REVIEW | 24 paired cases pass the configured thresholds. A person still reviews the change |
| Missing evaluation coverage | INSUFFICIENT EVIDENCE | Only three cases have paired observations; missing runs cannot manufacture a pass |

## Working features

- Compare paired task success, nearest-rank p95 latency and mean cost.
- Check each declared segment, so an aggregate average cannot conceal a failing group.
- Inspect executed tool calls for missing approvals and unauthorized tools.
- Adjust sample-size, success, regression, latency and cost gates.
- Import recorded evaluation runs as JSON with validation and helpful rejection errors.
- Export the loaded dataset and a Markdown review memo containing the active policy and findings.
- Run the same evaluator from the command line for repeatable review.

## Save and reuse a review policy

Apply your thresholds, then select **Download applied policy**. The JSON contains the six thresholds used in the current assessment; unsaved form edits are excluded.

Use **Import and apply policy JSON** to restore the same thresholds in another session. Imports must include all six documented fields, reject unknown or invalid fields, and are limited to 16 KB. A rejected import keeps the current assessment and policy intact. **Reset to default policy** restores and applies the illustrative defaults.

Save the dataset and policy together to reproduce a review. The exported policy also works with the CLI:

```sh
node cli.js examples/clean.json agenttrace-policy.json
```

## Tests and command-line review

The engine tests and CLI use only Node.js 20+ built-in modules.

```sh
cd projects/agenttrace
node --test tests/engine.test.js
node cli.js examples/risky.json > review.md
```

CLI exit codes: `0` ready for human review, `2` hold or insufficient evidence, `1` invalid input. An optional second argument specifies a policy JSON file. Export the dataset in the UI or use the bundled examples as an import template.

[Product decisions](PRODUCT.md) · [Data contract](DATA_CONTRACT.md) · [Validation](VALIDATION.md)

## Limits

The evaluator uses supplied labels, tool permissions and approval records. It does not run an agent or verify those inputs independently. The 24 sample cases illustrate a review process. Live model quality and production readiness require separate evidence.

Independent, AI-assisted project by Sai Krishna Banda. [Back to the portfolio](../../README.md)
