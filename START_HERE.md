# Run the product demos

[Open the portfolio](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/) · [All ten demos and source files](PORTFOLIO.md) · [Guided walkthrough](REVIEWER_GUIDE.md)

Every demo runs in a browser with synthetic examples. No account, installation or API key is required. Avoid entering real payment details, customer records or confidential traces.

## Four demos in this repository

| Live demo | Try this | Offline entry point |
| --- | --- | --- |
| [Checkout recovery](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/checkout-recovery/) | Compare the support scenarios and export a decision memo. | `projects/checkout-recovery/index.html` |
| [Project Sentinel](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/project-sentinel/static/) | Compare Atlas with Pulse, acknowledge an alert and update a task. | `projects/project-sentinel/static/index.html` |
| [AgentTrace](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/agenttrace/) | Filter flagged cases, inspect Billing and compare the clean candidate. | `projects/agenttrace/index.html` |
| [API launch readiness](https://bsaikrishnapm-source.github.io/bsaikrishnapm-source/projects/api-launch-readiness/demo/) | Clear the access evidence in the ready scenario and inspect the dependent pilot gate. | `projects/api-launch-readiness/demo/index.html` |

For offline use, select **Code → Download ZIP** from [the repository](https://github.com/bsaikrishnapm-source/bsaikrishnapm-source), extract the archive and open the entry point. Keep the folders together. For the six standalone projects in the [index](PORTFOLIO.md), download the corresponding repository and open `demo/index.html`.

Sentinel stores demo edits in your browser until you choose **Reset demo data**. Other demos hold edits in the current session. Export a copy before closing the page.

## Full local version of Project Sentinel

Run the following from the repository root with Python 3.10 or newer.

```sh
cd projects/project-sentinel
python3 app.py
```

On Windows use `py -3 app.py`. Open **http://127.0.0.1:8765** on the same computer. The local version adds SQLite persistence, scheduled monitoring and an optional local model adapter. Stop the process with **Ctrl+C**.

[Detailed setup](projects/project-sentinel/LAPTOP_SETUP.md) · [Architecture](projects/project-sentinel/ARCHITECTURE.md) · [Run automated checks](CONTRIBUTING.md)
