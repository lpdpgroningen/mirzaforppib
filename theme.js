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
    const select = document.querySelector('#theme-choice');
    select.value = choice;
    select.closest('.theme-control').hidden = false;

    select.addEventListener('change', () => {
      choice = select.value;
      applyTheme();
      try {
        localStorage.setItem(key, choice);
      } catch {
        // Keep the selected theme for the current page.
      }
    });
  });
})();
