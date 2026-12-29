# Product portfolio

[Portfolio site](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/) · [Profile](README.md) · [Five-minute walkthrough](REVIEWER_GUIDE.md) · [Run locally](START_HERE.md)

Ten independent case studies by Sai Krishna Banda. Each has a browser demo, a written decision and a way to reproduce the analysis. All examples use synthetic data.

## Payments and growth

| Project | Product decision | Evidence |
| --- | --- | --- |
| [Checkout recovery](projects/checkout-recovery) | Would you ship higher conversion if support demand exceeded capacity? | [Experiment](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/checkout-recovery/) · [PR/FAQ](projects/checkout-recovery/PRFAQ.md) · [SQL](projects/checkout-recovery/metrics.sql) |
| [Workflow adoption](https://github.com/bsaikrishnapm-source/workflow-adoption) | Which onboarding step deserves the next test? | [Funnel](https://bsaikrishnapm-source.github.io/workflow-adoption/demo/) · [Experiment plan](https://github.com/bsaikrishnapm-source/workflow-adoption/blob/main/EXPERIMENT.md) |
| [Refund approvals](https://github.com/bsaikrishnapm-source/agent-action-approvals) | Should an approval survive a change in refund amount? | [Simulator](https://bsaikrishnapm-source.github.io/agent-action-approvals/demo/) · [Requirements](https://github.com/bsaikrishnapm-source/agent-action-approvals/blob/main/PRODUCT.md) |

## Platforms and execution

| Project | Product decision | Evidence |
| --- | --- | --- |
| [Project Sentinel](projects/project-sentinel) | When should a project owner intervene after kickoff? | [Dashboard](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/project-sentinel/static/) · [Brief](projects/project-sentinel/PRODUCT.md) · [Architecture](projects/project-sentinel/ARCHITECTURE.md) |
| [API launch readiness](projects/api-launch-readiness) | What blocks a limited pilot even when most gates pass? | [Console](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/api-launch-readiness/demo/) · [Decision log](projects/api-launch-readiness/DECISIONS.md) |
| [Enterprise roadmap](https://github.com/bsaikrishnapm-source/enterprise-roadmap) | Which work deserves funding when capacity is fixed? | [Planner](https://bsaikrishnapm-source.github.io/enterprise-roadmap/demo/) · [Stakeholder memo](https://github.com/bsaikrishnapm-source/enterprise-roadmap/blob/main/STAKEHOLDER_MEMO.md) |

## AI products and operations

| Project | Product decision | Evidence |
| --- | --- | --- |
| [AgentTrace](projects/agenttrace) | Which customer segment regresses after a faster agent release? | [Workbench](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/agenttrace/) · [Release criteria](projects/agenttrace/PRODUCT.md) |
| [AI cost and quality](https://github.com/bsaikrishnapm-source/ai-cost-quality-lab) | How much human review can a pilot afford? | [Cost model](https://bsaikrishnapm-source.github.io/ai-cost-quality-lab/demo/) · [Decision memo](https://github.com/bsaikrishnapm-source/ai-cost-quality-lab/blob/main/PRODUCT.md) |
| [Support ticket routing](https://github.com/bsaikrishnapm-source/ticket-routing) | How can a correct queue still leave an urgent case unattended? | [Triage](https://bsaikrishnapm-source.github.io/ticket-routing/demo/) · [Evaluation](https://github.com/bsaikrishnapm-source/ticket-routing/blob/main/EVALUATION.md) |
| [Permission-aware retrieval](https://github.com/bsaikrishnapm-source/permission-aware-retrieval) | When should a knowledge assistant withhold an answer? | [Evidence review](https://bsaikrishnapm-source.github.io/permission-aware-retrieval/demo/) · [Requirements](https://github.com/bsaikrishnapm-source/permission-aware-retrieval/blob/main/PRODUCT.md) |

## How to interpret the results

I use AI assistance in development. The demos use constructed examples and explicit rules. Ticket confidence values and AgentTrace outcomes are supplied inputs. Sentinel’s optional local model adapter has mock tests. Production integrations, live model quality and customer impact remain unverified.

[Test results](VALIDATION.md) · [Verification guide](CONTRIBUTING.md) · [Automated runs](https://github.com/bsaikrishnapm-source/bsaikrishnapm-source/actions/workflows/verify.yml) · [Product roadmap](ROADMAP.md)
