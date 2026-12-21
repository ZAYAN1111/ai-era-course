const stepButtons = [...document.querySelectorAll('.step')];
const panels = [...document.querySelectorAll('.stage-panel')];
const status = document.querySelector('.status');
const statusText = document.getElementById('statusText');

function showStep(step) {
  stepButtons.forEach(button => button.classList.toggle('active', button.dataset.step === String(step)));
  panels.forEach(panel => panel.classList.toggle('active', panel.dataset.panel === String(step)));
  status.classList.toggle('ready', step > 1);
  statusText.textContent = ['Ready to plan', 'Plan ready', 'Code under review', 'Verification active'][step - 1];
}

stepButtons.forEach(button => button.addEventListener('click', () => showStep(Number(button.dataset.step))));

document.getElementById('createPlan').addEventListener('click', () => showStep(2));
document.getElementById('approvePlan').addEventListener('click', () => showStep(3));
document.getElementById('continueReview').addEventListener('click', () => showStep(4));

document.getElementById('spotIssue').addEventListener('click', event => {
  event.currentTarget.closest('.review-question').classList.add('solved');
  event.currentTarget.textContent = 'Issue found: malformed JSON';
});

document.getElementById('runTests').addEventListener('click', () => {
  const selected = [...document.querySelectorAll('[data-test]:checked')];
  const output = document.getElementById('testOutput');
  output.classList.remove('pass', 'fail');

  if (selected.length === 0) {
    output.textContent = 'Select at least one test to run.';
    output.classList.add('fail');
    return;
  }

  const count = selected.length;
  output.textContent = `${count}/${count} selected tests passed. The requirement is verified.`;
  output.classList.add('pass');
});
