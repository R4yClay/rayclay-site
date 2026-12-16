// Apply the saved preference before the first paint, even if the rest of the site is still loading.
(() => {
  const key = 'rayclay_theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const labels = { system: 'Как в системе', light: 'Светлая', dark: 'Тёмная' };
  let mode = 'system';

  function readMode(value) {
    return value === 'dark' || value === 'light' ? value : 'system';
  }
  try {
    mode = readMode(localStorage.getItem(key));
  } catch {
    // The theme switch also works without persistent storage.
  }

  function apply() {
    const theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#111214' : '#ffffff';
    const trigger = document.querySelector('#theme-toggle');
    if (!trigger) return;
    trigger.setAttribute('aria-label', 'Тема оформления: ' + labels[mode]);
    trigger.title = 'Тема оформления: ' + labels[mode];
    document.querySelectorAll('[data-mode]').forEach(button => {
      button.setAttribute('aria-pressed', String(mode === button.dataset.mode));
    });
  }

  apply();
  system.addEventListener('change', () => {
    if (mode === 'system') apply();
  });
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    mode = readMode(event.newValue);
    apply();
  });

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('.theme-picker');
    const trigger = document.querySelector('#theme-toggle');
    const options = document.querySelector('#theme-options');
    picker.hidden = false;
    apply();
    function toggle(open) {
      options.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    }
    trigger.addEventListener('click', () => {
      trigger.focus({ preventScroll: true });
      toggle(options.hidden);
    });
    options.addEventListener('click', event => {
      const button = event.target.closest('[data-mode]');
      if (!button) return;
      mode = button.dataset.mode;
      apply();
      try {
        if (mode === 'system') localStorage.removeItem(key);
        else localStorage.setItem(key, mode);
      } catch {
        // Keep the new mode for the current page.
      }
      toggle(false);
      trigger.focus({ preventScroll: true });
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !options.hidden) {
        toggle(false);
        trigger.focus();
      }
    });
    for (const event of ['pointerdown', 'focusin']) {
      document.addEventListener(event, e => {
        if (!picker.contains(e.target)) toggle(false);
      });
    }
  });
})();
