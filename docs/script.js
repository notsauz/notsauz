const root = document.documentElement;
const button = document.getElementById('theme');
const icon = document.getElementById('theme-icon');
const system = window.matchMedia('(prefers-color-scheme: dark)');
let preference;
try { preference = localStorage.getItem('portfolio-theme'); } catch {}
if (preference === 'light' || preference === 'dark') root.dataset.theme = preference;
function currentTheme() { return root.dataset.theme || (system.matches ? 'dark' : 'light'); }
function refresh() {
  const dark = currentTheme() === 'dark';
  button.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
  icon.textContent = dark ? '☀' : '☾';
}
button.hidden = false;
refresh();
button.addEventListener('click', () => {
  root.dataset.theme = currentTheme() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
  refresh();
});
system.addEventListener('change', refresh);
