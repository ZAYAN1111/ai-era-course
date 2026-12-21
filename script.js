const sections = [...document.querySelectorAll('main section[id]')];
const sidebarLinks = [...document.querySelectorAll('.sidebar-link')];
const readingProgress = document.getElementById('readingProgress');
const sidebarProgress = document.getElementById('sidebarProgress');
const completionText = document.getElementById('completionText');
const sidebar = document.getElementById('sidebar');
const menuButton = document.getElementById('menuButton');

function updateScrollState() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  readingProgress.style.width = `${progress}%`;
  sidebarProgress.style.width = `${progress}%`;
  completionText.textContent = `${Math.round(progress)}% complete`;

  let current = 'overview';
  for (const section of sections) {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  }
  sidebarLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

window.addEventListener('scroll', updateScrollState, { passive: true });
window.addEventListener('resize', updateScrollState);
updateScrollState();

menuButton.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

sidebarLinks.forEach(link => {
  link.addEventListener('click', () => {
    sidebar.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.accordion-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const panel = trigger.nextElementSibling;
    const isOpen = panel.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
    trigger.querySelector('span').textContent = isOpen ? '−' : '+';
  });
});

document.querySelectorAll('.copy-button').forEach(button => {
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(source.innerText);
      button.textContent = 'Copied!';
      setTimeout(() => { button.textContent = 'Copy prompt'; }, 1400);
    } catch {
      button.textContent = 'Copy unavailable';
      setTimeout(() => { button.textContent = 'Copy prompt'; }, 1400);
    }
  });
});

const practiceCards = [...document.querySelectorAll('.practice-grid article')];
const practiceCount = document.getElementById('practiceCount');
const resetProgress = document.getElementById('resetProgress');
let completedDays = new Set(JSON.parse(localStorage.getItem('aiCourseDays') || '[]'));

function renderPractice() {
  practiceCards.forEach(card => {
    const completed = completedDays.has(card.dataset.day);
    card.classList.toggle('completed', completed);
    card.querySelector('button').setAttribute('aria-label', completed ? `Mark day ${card.dataset.day} incomplete` : `Mark day ${card.dataset.day} complete`);
  });
  practiceCount.textContent = `${completedDays.size} of 7 days complete`;
  localStorage.setItem('aiCourseDays', JSON.stringify([...completedDays]));
}

practiceCards.forEach(card => {
  card.querySelector('button').addEventListener('click', () => {
    completedDays.has(card.dataset.day) ? completedDays.delete(card.dataset.day) : completedDays.add(card.dataset.day);
    renderPractice();
  });
});

resetProgress.addEventListener('click', () => {
  completedDays.clear();
  renderPractice();
});

renderPractice();
