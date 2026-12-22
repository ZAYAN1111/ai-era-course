const badPrompt = `make me a landing page for a startup. make it look cool.`;

const goodPrompt = `Create a responsive SaaS landing page for "Orbit", a project-management app.

Goal:
- Communicate that Orbit helps small teams plan work without meetings.
- Use a clear headline, supporting text, and one primary CTA.

Context:
- Plain HTML, CSS, and JavaScript only.
- No external libraries or generated images.
- Desktop and mobile must work.

Constraints:
- Semantic HTML
- Accessible keyboard navigation
- No hard-coded fake data
- Keep CSS organized and readable

Verification:
- Explain the plan before code
- Check mobile at 375px
- Test keyboard focus
- List any assumptions or remaining risks`;

const modeButtons = [...document.querySelectorAll('.mode')];
const typedPrompt = document.getElementById('typedPrompt');
const promptType = document.getElementById('promptType');
const promptScore = document.getElementById('promptScore');
const promptScoreValue = document.getElementById('promptScoreValue');
const promptAnatomy = document.getElementById('promptAnatomy');
const runButton = document.getElementById('runPrompt');
const resetButton = document.getElementById('resetDemo');
const aiState = document.getElementById('aiState');
const aiLog = document.getElementById('aiLog');
const previewBody = document.getElementById('previewBody');
const runStatus = document.querySelector('.run-status');
const runStatusText = document.getElementById('runStatus');

let selectedMode = 'bad';
let typingTimer;

function setMode(mode) {
  selectedMode = mode;
  modeButtons.forEach(button => button.classList.toggle('active', button.dataset.mode === mode));
  resetDemo();
}

function typePrompt(text) {
  clearInterval(typingTimer);
  typedPrompt.textContent = '';
  let index = 0;
  typingTimer = setInterval(() => {
    typedPrompt.textContent += text[index] || '';
    index += 1;
    if (index > text.length) {
      clearInterval(typingTimer);
      runButton.disabled = false;
    }
  }, selectedMode === 'bad' ? 35 : 11);
}

function updatePromptQuality() {
  const isGood = selectedMode === 'good';
  promptType.textContent = isGood ? 'Senior-level prompt' : 'Vague prompt';
  promptScore.style.width = isGood ? '94%' : '12%';
  promptScore.style.background = isGood ? '#57bd77' : '#ff635b';
  promptScoreValue.textContent = isGood ? '94%' : '12%';

  const labels = isGood
    ? ['Clear', 'Specific', 'Explicit', 'Testable']
    : ['Unclear', 'Missing', 'Missing', 'Missing'];
  [...promptAnatomy.children].forEach((item, index) => {
    item.classList.toggle('present', isGood);
    item.classList.toggle('missing', !isGood);
    item.querySelector('span').textContent = labels[index];
  });
}

function resetDemo() {
  clearInterval(typingTimer);
  runButton.disabled = true;
  aiState.textContent = 'Waiting';
  runStatus.className = 'run-status';
  runStatusText.textContent = 'Ready to type';
  aiLog.innerHTML = '<p><i>01</i><span>Waiting for a prompt...</span></p>';
  previewBody.innerHTML = '<div class="preview-placeholder"><span>&lt;/&gt;</span><p>The generated website appears here.</p></div>';
  updatePromptQuality();
  typePrompt(selectedMode === 'bad' ? badPrompt : goodPrompt);
  resetResult();
}

function addLog(text, type = '') {
  const number = String(aiLog.children.length + 1).padStart(2, '0');
  const paragraph = document.createElement('p');
  paragraph.className = type;
  paragraph.innerHTML = `<i>${number}</i><span>${text}</span>`;
  aiLog.appendChild(paragraph);
  aiLog.scrollTop = aiLog.scrollHeight;
}

function renderBadPreview() {
  previewBody.innerHTML = `
    <div class="preview-site bad">
      <div class="mock-nav"><b>Startup</b><span>Menu</span></div>
      <div class="mock-hero"><h3>Welcome to our thing!</h3><p>We make the future better with technology.</p><button>Click here</button></div>
      <div class="mock-card"><p>Generic feature card with no clear purpose.</p></div>
    </div>`;
}

function renderGoodPreview() {
  previewBody.innerHTML = `
    <div class="preview-site good">
      <div class="mock-nav"><b>ORBIT</b><span>Product · Method · Sign in</span></div>
      <div class="mock-hero">
        <div class="mock-copy"><span>PROJECT MANAGEMENT FOR SMALL TEAMS</span><h3>Plan work.<br>Skip the meeting.</h3><p>Orbit gives your team one clear place to decide what matters and move it forward.</p><button>Start planning →</button></div>
        <div class="mock-art">&lt;/&gt;</div>
      </div>
    </div>`;
}

function runPrompt() {
  if (runButton.disabled) return;
  runButton.disabled = true;
  aiState.textContent = 'Generating';
  runStatus.className = 'run-status running';
  runStatusText.textContent = 'AI is working';
  aiLog.innerHTML = '';

  const isGood = selectedMode === 'good';
  const steps = isGood
    ? [
        ['Reading goal and constraints...', ''],
        ['Planning semantic page structure...', 'success'],
        ['Creating responsive layout and states...', 'success'],
        ['Checking keyboard focus and 375px layout...', 'success'],
        ['Result ready — assumptions listed.', 'success']
      ]
    : [
        ['Interpreting “make it cool”...', 'warning'],
        ['Choosing generic colors and layout...', ''],
        ['Adding placeholder content...', 'warning'],
        ['Skipping requirements and edge cases...', 'warning'],
        ['Result ready — no verification performed.', 'warning']
      ];

  let index = 0;
  const timer = setInterval(() => {
    addLog(steps[index][0], steps[index][1]);
    index += 1;
    if (index === steps.length) {
      clearInterval(timer);
      aiState.textContent = 'Complete';
      runStatus.className = 'run-status done';
      runStatusText.textContent = isGood ? 'Verified result' : 'Unverified result';
      isGood ? renderGoodPreview() : renderBadPreview();
      updateResult();
      runButton.disabled = false;
    }
  }, isGood ? 520 : 420);
}

function updateResult() {
  const isGood = selectedMode === 'good';
  document.getElementById('resultTitle').textContent = isGood
    ? 'A clear system that can be explained, changed, and verified.'
    : 'A website that looks finished—but is not owned.';

  const ring = document.getElementById('qualityRing');
  ring.style.borderColor = isGood ? '#57bd77' : '#ff635b';
  ring.querySelector('b').textContent = isGood ? '94' : '12';

  const data = isGood
    ? {
        requirements:['The prompt defines the audience, message, and CTA.', 'PASS'],
        readability:['Structure and naming are intentional and explainable.', 'CLEAR'],
        edge:['Mobile, focus, and remaining risks are explicitly checked.', 'CHECKED'],
        maintain:['HTML, CSS, and behavior can be changed independently.', 'HIGH']
      }
    : {
        requirements:['The prompt never specified what “good” means.', 'FAIL'],
        readability:['Generated names and structure are hard to explain.', 'WEAK'],
        edge:['No behavior was defined for mobile, errors, or empty states.', 'MISSING'],
        maintain:['A small change may break unrelated parts.', 'LOW']
      };

  ['Requirements','Readability','Edge','Maintain'].forEach(key => {
    const lower = key.toLowerCase();
    document.getElementById(`signal${key}`).textContent = data[lower][0];
    const scoreId = lower === 'requirements' ? 'requirementScore' : `${lower}Score`;
    document.getElementById(scoreId).textContent = data[lower][1];
    document.getElementById(scoreId).style.color = isGood ? '#438b58' : '#ff635b';
  });
}

function resetResult() {
  const ring = document.getElementById('qualityRing');
  ring.style.borderColor = '#ff635b';
  ring.querySelector('b').textContent = '12';
  document.getElementById('resultTitle').textContent = 'A website that looks finished—but is not owned.';
  const defaults = [
    ['signalRequirements','The prompt never specified what “good” means.','requirementScore','FAIL'],
    ['signalReadability','Generated names and structure are hard to explain.','readabilityScore','WEAK'],
    ['signalEdge','No behavior was defined for mobile, errors, or empty states.','edgeScore','MISSING'],
    ['signalMaintain','A small change may break unrelated parts.','maintainScore','LOW']
  ];
  defaults.forEach(([textId,text,scoreId,score]) => {
    document.getElementById(textId).textContent = text;
    document.getElementById(scoreId).textContent = score;
    document.getElementById(scoreId).style.color = '#ff635b';
  });
}

modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)));
runButton.addEventListener('click', runPrompt);
resetButton.addEventListener('click', resetDemo);

document.querySelectorAll('.foundation-map article').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.foundation-map article').forEach(item => item.classList.remove('active'));
    card.classList.add('active');
  });
});

resetDemo();
