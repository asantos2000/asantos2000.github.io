(() => {
  const root = document.documentElement;
  let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch { /* Storage can be unavailable for local files. */ }

  function setTheme(value) {
    root.dataset.theme = value;
    try {
      localStorage.setItem('theme', value);
    } catch { /* Keep the choice for this page. */ }
  }
  setTheme(theme);

  const icons = {
    moon: '<path d="M20.5 13.4A8.7 8.7 0 0 1 10.6 3.5a8.7 8.7 0 1 0 9.9 9.9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    print: '<path d="M7 8V3h10v5M7 17H4V9h16v8h-3"/><path d="M7 14h10v7H7zM16 11h1"/>',
  };

  function configureButton(button, label, icon) {
    button.type = 'button';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.innerHTML = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + icon + '</svg>';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const group = document.querySelector('.article-tools');
    const toggle = document.createElement('button');
    const print = document.createElement('button');
    function updateToggle() {
      const dark = root.dataset.theme === 'dark';
      configureButton(toggle, dark ? 'Ativar tema claro' : 'Ativar tema escuro', dark ? icons.sun : icons.moon);
    }
    updateToggle();
    toggle.addEventListener('click', () => {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
      updateToggle();
    });
    configureButton(print, 'Imprimir ou salvar em PDF', icons.print);
    print.addEventListener('click', () => window.print());
    group.append(toggle, print);
  });
})();
