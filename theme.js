(() => {
  const modes = ['system','light','dark'];
  const key = 'tradiplant-theme-v1';
  const media = window.matchMedia?.('(prefers-color-scheme: dark)');
  let choice = 'system';
  let effective = 'light';
  const listeners = new Set();

  try {
    const saved = localStorage.getItem(key);
    if (modes.includes(saved)) choice = saved;
  } catch {}

  function apply() {
    effective = choice === 'system' ? (media?.matches ? 'dark' : 'light') : choice;
    const root = document.documentElement;
    if (root) root.dataset.theme = effective;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute?.('content',effective === 'dark' ? '#151e19' : '#f5f5eb');
    window.webkit?.messageHandlers?.appearance?.postMessage(choice);
    window.TradiAppearance?.setDark(effective === 'dark');
    listeners.forEach(listener => listener());
  }

  window.tradiTheme = {
    get choice() {return choice;},
    get dark() {return effective === 'dark';},
    set(mode) {
      if (!modes.includes(mode)) return;
      choice = mode;
      try {localStorage.setItem(key,mode);} catch {}
      apply();
    },
    subscribe(listener) {
      listeners.add(listener);
      listener();
    }
  };
  media?.addEventListener?.('change',() => {if (choice === 'system') apply();});
  apply();
})();
