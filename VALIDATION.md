# Portfolio verification

[All case studies](PORTFOLIO.md) · [Reproduce the checks](CONTRIBUTING.md) · [Portfolio CI](https://github.com/bsaikrishnapm-source/bsaikrishnapm-source/actions/runs/52564170358) · [Routing CI](https://github.com/bsaikrishnapm-source/ticket-routing/actions/runs/52562015899)

## December 29, 2026

The review covered all ten browser demos and 154 automated tests across seven repositories. The test count includes Python, SQLite and JavaScript checks. It excludes browser walkthroughs, CLI output checks, baseline scripts and the separate Sentinel parity suite.

| Project | Tests passed | Interaction checked on the published demo |
| --- | ---: | --- |
| [Checkout recovery](projects/checkout-recovery/VALIDATION.md) | 12 | Lower support demand at the same recovery rate changed the hold to a limited rollout review. |
| [Project Sentinel](projects/project-sentinel/VALIDATION.md) | 50 | Switching from Atlas to Pulse showed no active signals and 50% progress against 50% planned. |
| [AgentTrace](projects/agenttrace/VALIDATION.md) | 18 | The clean candidate advanced to human review. |
| [API launch readiness](projects/api-launch-readiness/VALIDATION.md) | 12 | The pilot scenario showed PILOT ONLY. |
| [Workflow adoption](https://github.com/bsaikrishnapm-source/workflow-adoption/blob/main/VALIDATION.md) | 8 | The self-serve segment returned 20% activation. |
| [Enterprise roadmap](https://github.com/bsaikrishnapm-source/enterprise-roadmap/blob/main/VALIDATION.md) | 7 | Lowering routing confidence to 0.40 selected the adoption dashboard and yielded 452 modeled value units. |
| [AI cost and quality](https://github.com/bsaikrishnapm-source/ai-cost-quality-lab/blob/main/VALIDATION.md) | 19 | Doubling review cost changed the hybrid scenario to $430 per month and 57% contribution margin. |
| [Refund approvals](https://github.com/bsaikrishnapm-source/agent-action-approvals/blob/main/VALIDATION.md) | 8 | Changing an approved $40 request to $400 blocked simulated execution. |
| [Support ticket routing](https://github.com/bsaikrishnapm-source/ticket-routing/blob/main/VALIDATION.md) | 12 | The original policy suggested a queue for T18 at 0.95 despite the urgent issue. |
| [Permission-aware retrieval](https://github.com/bsaikrishnapm-source/permission-aware-retrieval/blob/main/VALIDATION.md) | 8 | Conflicting current policies returned a conflict and prompted escalation. |

## Scope

The main repository runs nine verification groups. Its separate Chrome job checks the portfolio, checkout model, API console, AgentTrace and Sentinel using local files and an isolated Sentinel server. The six standalone projects have independent test commands in their READMEs.

The published-demo checks above are a point-in-time review. They cover one path per project. Cross-browser checks, assistive technology review, independent user studies and production evaluation remain open. Synthetic results cannot establish customer demand or business impact.
