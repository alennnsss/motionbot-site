// Ставит тёмную тему до первой отрисовки, чтобы страница не мигала белым. Ключ — тот же, что у useDark (VueUse).
try {
  var theme = localStorage.getItem('vueuse-color-scheme') || 'auto'
  if (theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark')
} catch (e) {}
