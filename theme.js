const root = document.documentElement;
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const storageKey = 'resume-theme';

try {
  const saved = localStorage.getItem(storageKey);
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
} catch {
  // The system preference still works when storage is unavailable.
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme-toggle');
  const icon = toggle.querySelector('span');
  const isDark = () => (root.dataset.theme || (systemTheme.matches ? 'dark' : 'light')) === 'dark';

  function updateToggle() {
    const label = isDark() ? 'Switch to light mode' : 'Switch to dark mode';
    icon.textContent = isDark() ? '☀' : '';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  }

  toggle.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    updateToggle();
    try {
      localStorage.setItem(storageKey, root.dataset.theme);
    } catch {
      // The selected theme remains active for this page.
    }
  });
  systemTheme.addEventListener('change', updateToggle);
  updateToggle();
  toggle.hidden = false;
});
