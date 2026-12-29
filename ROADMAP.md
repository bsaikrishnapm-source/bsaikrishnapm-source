# Product roadmap

[Portfolio index](PORTFOLIO.md) · [Demo guide](START_HERE.md) · [Project board](https://github.com/users/bsaikrishnapm-source/projects/1)

## What I would prioritize next

The ten prototypes make the decision rules visible. The biggest uncertainty is whether customers and operators interpret the choices as intended. I would spend the next round of work on that question before adding more integrations.

| Priority | Customer question | Next step | Evidence that would change the plan |
| --- | --- | --- | --- |
| 1 · [Checkout recovery](projects/checkout-recovery) | Can listeners tell whether they have paid? | Test decline, pending and receipt screens with realistic tasks. | A second payment attempt during a pending state blocks a live test. Limited card access would shift work toward payment options. |
| 2 · [Project Sentinel](projects/project-sentinel) | Can a PM find the risk that needs a decision today? | Observe three PMs reviewing the same drifting project. Record missed issues and time to identify an owner. | If irrelevant alerts dominate, tune thresholds before building a connector. |
| 3 · [AgentTrace](projects/agenttrace) | Can release owners spot a segment regression and a policy violation? | Ask PM and evaluation partners to review sanitized traces independently. | Disagreement over task success would make label quality the first priority. |
| 4 · [API launch readiness](projects/api-launch-readiness) | Can the release lead explain why a pilot is blocked? | Test the missing-evidence path with a platform team. | Confusion about who can approve a launch would move role clarity ahead of more gates. |

## What stays out of scope

- **Money movement.** A live payment path requires order reconciliation, operational ownership and a tested recovery path.
- **Automated high-impact actions.** A browser simulation cannot establish reviewer identity, enforce access or execute a durable transaction.
- **Claims about business impact.** The datasets support reproducible examples. They cannot tell us whether customers would adopt the product.

## Engineering backlog

Follow the linked issues for current scope and status.

| Area | Work to validate |
| --- | --- |
| Refunds | [Exact-action approval, authority and durable execution](https://github.com/bsaikrishnapm-source/agent-action-approvals/issues/1) |
| Support | [Urgency detection on independently labeled examples](https://github.com/bsaikrishnapm-source/ticket-routing/issues/1) |
| Knowledge retrieval | [Access rechecks](https://github.com/bsaikrishnapm-source/permission-aware-retrieval/issues/1), [contradictory policies](https://github.com/bsaikrishnapm-source/permission-aware-retrieval/issues/2), [semantic retrieval](https://github.com/bsaikrishnapm-source/permission-aware-retrieval/issues/3) and [audit history](https://github.com/bsaikrishnapm-source/permission-aware-retrieval/issues/4) |
| Product analytics | [Model assumptions](https://github.com/bsaikrishnapm-source/ai-cost-quality-lab/issues/1), [onboarding event quality](https://github.com/bsaikrishnapm-source/workflow-adoption/issues/1) and [roadmap rationale](https://github.com/bsaikrishnapm-source/enterprise-roadmap/issues/1) |

## Verification

The [portfolio workflow](https://github.com/bsaikrishnapm-source/bsaikrishnapm-source/actions/workflows/verify.yml) runs Python, SQL, Node.js and browser checks. Each project records its own limitations. Accessibility review with assistive technologies, cross-browser testing and user studies remain open.
