(() => {
  const key = 'rumah-bersama-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice = 'system';

  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') choice = saved;
  } catch {
    // The theme can still be changed for the current page.
  }

  function applyTheme() {
    document.documentElement.dataset.theme = choice === 'system'
      ? (system.matches ? 'dark' : 'light')
      : choice;
  }

  applyTheme();
  system.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    const group = document.querySelector('.theme-control');
    const buttons = group.querySelectorAll('[data-theme-choice]');

    function updateButtons() {
      group.dataset.choice = choice;
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.dataset.themeChoice === choice));
      }
    }

    for (const button of buttons) {
      button.addEventListener('click', () => {
        choice = button.dataset.themeChoice;
        applyTheme();
        updateButtons();
        group.open = false;
        group.querySelector('summary').focus();
        try {
          localStorage.setItem(key, choice);
        } catch {
          // Keep the selected theme for the current page.
        }
      });
    }

    updateButtons();
    group.hidden = false;
  });
})();
