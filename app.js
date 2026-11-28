(() => {
  const root = document.getElementById('svitlo-yellow');
  if (!root) return;

  const site = root.querySelector('.sv-site');
  const lightSwitch = site.querySelector('.sv-switch');
  const lightLabel = site.querySelector('.sv-switch-label');

  lightSwitch.addEventListener('click', () => {
    const isOn = site.dataset.lit !== 'true';
    site.dataset.lit = String(isOn);
    lightSwitch.setAttribute('aria-pressed', String(isOn));
    lightLabel.textContent = isOn ? 'Вимкнути' : 'Увімкнути';
  });

  site.querySelectorAll('[data-go]').forEach(button => {
    button.addEventListener('click', () => {
      const destination = button.dataset.go;
      let target;
      if (destination === 'contact') {
        target = site.querySelector('.sv-contact-full');
        const selectedTask = site.querySelector('.sv-selected-task');
        selectedTask.textContent = button.dataset.task
          ? `Ваше завдання: ${button.dataset.task}.`
          : '';
      } else if (destination === 'services') {
        target = site.querySelector('.sv-real-services');
      } else if (destination === 'top') {
        target = site.querySelector('.sv-header');
      }
      if (target) {
        target.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          block: 'start'
        });
      }
    });
  });
})();
