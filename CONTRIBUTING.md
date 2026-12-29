# Working on the portfolio

Start with the relevant project README and validation record. Preserve the synthetic examples and keep personal or confidential records out of fixtures, exports and test screenshots.

## Core checks

Run from the repository root with Python 3.10+ and Node.js 20+. No third-party packages are required.

```sh
python3 scripts/verify.py
```

On Windows use `py -3 scripts/verify.py`. The runner checks checkout decisions and SQL aggregation, Sentinel’s Python and HTTP workflows, browser-engine parity, AgentTrace and API release rules, and three AgentTrace command-line scenarios. Sentinel uses temporary databases and a local test server. An AgentTrace hold or insufficient-evidence scenario has an expected exit code of 2.

## Browser checks

Install Playwright and Chromium from the repository root, then run the three scripts below. The Sentinel runner starts its own temporary local server.

```sh
npm install --no-save --ignore-scripts playwright@1.62.1
npx playwright install chromium
node scripts/browser.cjs
node projects/agenttrace/tests/browser.cjs
node projects/project-sentinel/tests/browser.cjs
```

To use an installed Chrome executable, set `BROWSER_EXECUTABLE` to its path. The first script checks portfolio navigation, checkout decisions and downloads, API scenarios and narrow layouts. The project scripts cover AgentTrace and Sentinel. The Sentinel test writes example screenshots in its assets directory. Review local changes before committing.

[GitHub Actions](https://github.com/bsaikrishnapm-source/bsaikrishnapm-source/actions/workflows/verify.yml) runs both groups on pushes to main and pull requests. The six independent repositories have their own instructions.

## Product changes

- Explain the customer problem, trade-off and evidence that would change the decision.
- Keep the checkout assumptions, SQL contract, policy tests and displayed figures consistent.
- Preserve Sentinel’s original baseline, AgentTrace’s segment checks and API release blockers.
- Add a failing scenario for each material rule change. Document untested behavior and limitations.
