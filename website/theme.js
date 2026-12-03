// NotchFlow — Light / Dark Theme Toggle
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const getCurrentTheme = () => {
    const attr = root.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const syncAria = (theme) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    toggleBtn.setAttribute('aria-label', `Switch to ${next} mode`);
    toggleBtn.setAttribute('title', `Switch to ${next} mode`);
    toggleBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  };

  const initialTheme = getCurrentTheme();
  root.setAttribute('data-theme', initialTheme);
  syncAria(initialTheme);

  toggleBtn.addEventListener('click', () => {
    const current = getCurrentTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('notchflow-theme', next);
    } catch (_) {
      // Ignore storage errors in restricted browsing contexts
    }
    syncAria(next);
  });
});
