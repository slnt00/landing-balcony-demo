const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

function closeMenu() {
  if (!menuButton || !nav) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
  nav.classList.remove('is-open');
}

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
    nav.classList.toggle('is-open', !isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const quizSteps = [...document.querySelectorAll('.quiz-step')];
const progress = document.querySelector('#quiz-progress');
const progressLabel = document.querySelector('#quiz-progress-label');
const progressBar = document.querySelector('#quiz-progress-bar');
const quizStatus = document.querySelector('#quiz-status');
const stepLabels = ['Выбор задачи', 'Известные детали', 'Контакт'];
let currentStep = 1;

function showStep(step) {
  currentStep = Math.min(Math.max(step, 1), quizSteps.length);
  quizSteps.forEach((element) => {
    element.hidden = Number(element.dataset.step) !== currentStep;
  });

  if (progress) progress.textContent = `Шаг ${currentStep} из ${quizSteps.length}`;
  if (progressLabel) progressLabel.textContent = stepLabels[currentStep - 1] || '';
  if (progressBar) progressBar.style.width = `${(currentStep / quizSteps.length) * 100}%`;
  if (quizStatus) quizStatus.textContent = '';
}

function selectGoal(value) {
  const option = document.querySelector(`input[name="goal"][value="${value}"]`);
  if (option) {
    option.checked = true;
    showStep(1);
  }
}

document.querySelectorAll('[data-prefill]').forEach((link) => {
  link.addEventListener('click', () => selectGoal(link.dataset.prefill));
});

document.querySelectorAll('.quiz-next').forEach((button) => {
  button.addEventListener('click', () => {
    if (currentStep === 1 && !document.querySelector('input[name="goal"]:checked')) {
      if (quizStatus) quizStatus.textContent = 'Выберите вариант или «Пока не знаю — помогите выбрать».';
      document.querySelector('input[name="goal"]')?.focus();
      return;
    }
    showStep(currentStep + 1);
  });
});

document.querySelectorAll('.quiz-back').forEach((button) => {
  button.addEventListener('click', () => showStep(currentStep - 1));
});

document.querySelector('#demo-submit')?.addEventListener('click', () => {
  if (quizStatus) quizStatus.textContent = 'Это демо-концепт: контактные данные не отправляются на сервер и не записываются в браузерное хранилище сайта. Автозаполнение зависит от браузера.';
});

document.querySelector('#quick-submit')?.addEventListener('click', () => {
  const message = document.querySelector('#quick-message');
  if (message) message.textContent = 'Это демо-концепт: данные не отправляются на сервер и не записываются в браузерное хранилище сайта. Автозаполнение зависит от браузера.';
});

showStep(1);

