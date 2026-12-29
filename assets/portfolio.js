'use strict';

// Use the full experiment's decision rules, including its confidence interval check.
(() => {
  const panel = document.querySelector('.readout');
  const picker = panel.querySelector('.switch');
  const scenarios = picker.querySelectorAll('button');
  const experiment = document.getElementById('experiment');
  const base = experiment.getAttribute('href');

  function show(scenario) {
    const result = checkout.analyze(scenario);
    const pilot = result.checks.every(check => check.pass);
    const capacity = result.size * .005;
    panel.classList.toggle('pilot', pilot);
    for (const button of scenarios) {
      button.setAttribute('aria-pressed', String(button.dataset.case === scenario));
    }
    panel.querySelector('#demand').textContent = '+' + result.extraHelp;
    panel.querySelector('#bar').style.width = (100 * result.extraHelp / (2 * capacity)) + '%';
    panel.querySelector('#call').textContent = result.decision;
    panel.querySelector('#why').textContent = pilot
      ? 'All four checks pass. I’d start with 5% of eligible accounts and keep the original checkout available.'
      : 'Demand exceeds capacity by ' + (result.extraHelp - capacity) +
        ' customers. I’d test clearer payment status before expanding.';
    experiment.setAttribute('href', base + '?scenario=' + scenario);
  }

  for (const button of scenarios) button.addEventListener('click', () => show(button.dataset.case));
  show('friction');
  picker.hidden = false;
})();
