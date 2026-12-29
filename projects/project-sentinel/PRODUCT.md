# Project Sentinel product brief

[Live demo](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/project-sentinel/static/) · [Sample assessment](examples/atlas-assessment.json) · [Architecture](ARCHITECTURE.md) · [Validation](VALIDATION.md)

## Why I built it

A due date moves by a week. Two tasks join the plan. The dashboard still says “in progress.” At the next review, the product owner needs to explain what changed since kickoff, which customer commitment is exposed and who can act today.

I designed Sentinel around a weekly delivery review. Its main constraint is simple. Editing today’s plan must preserve the original commitment. This makes slippage visible even when every task has a plausible new date.

## A decision from the Atlas example

Atlas has completed **35.5%** of the original work against **69.9%** expected by the review date. Scope has grown by 25%. With that extra work included, completion is only 28.4%. These figures answer two different questions.

| Question | Measure | Action |
| --- | --- | --- |
| Are we meeting the commitment? | Progress on original scope versus plan | Ask owners of overdue dependencies for a recovery path. |
| How much of today’s work is done? | Completion across current scope | Decide which additions to delay or fund. |
| Is the release ready? | Two critical defects and 19 failing tests out of 120 | Ask QA and Engineering to review defects before setting a release date. |

I would first resolve the release decision and unblock the authentication contract. Moving the deadline without addressing those conditions would hide the reason for the delay. The figures are synthetic and the signals alone cannot establish causation.

## Product choices

| Choice | Benefit | Cost |
| --- | --- | --- |
| Keep the original baseline | Reviewers can explain changes after kickoff. | An approved replan needs a separate versioning workflow. |
| Separate acknowledgement from resolution | Reading an alert cannot make the underlying risk disappear. | An owner may see the same issue across multiple reviews. |
| Use explicit rules for signals | A reviewer can verify the evidence behind an alert. | Thresholds may be too noisy for some teams. |
| Offer optional local AI drafting | A PM can summarize several issues without delegating changes. | Drafts require human verification and a local model. |
| Start with single-user storage | A PM can explore projects without a managed service. | Shared access and integrations remain future work. |

## Acceptance criteria

- A PM creates a baseline without JSON, updates work and adds scope without overwriting the original plan.
- Changes to tasks, spend, quality, capacity and pending decisions rerun the assessment. Invalid inputs preserve the previous valid project.
- Each action identifies its owner and evidence. Acknowledgement persists across reloads. Changed evidence can reopen an alert. Clearing the condition resolves it.
- The drift chart shows change over time. Browser and Python engines agree on the shared verification cases.
- The local Python monitor runs with the browser closed while its process is active. The standalone demo requires an open tab for monitoring.
- Optional AI drafting cannot edit project state or override the underlying checks.

## Proposed pilot

Ask three product owners to review the same synthetic project. Record the time to identify the most consequential issue, the evidence and the owner. Ask each person to update a task and explain why acknowledging a risk leaves it active. Track missed issues and alerts judged irrelevant.

If the same irrelevant alerts dominate, tune thresholds first. If the main barrier is stale data, prioritize one authenticated connector. If approved replanning is the main friction, add a versioned baseline with a reason, approver and comparison against the original plan. No usability sessions or delivery savings are claimed.
