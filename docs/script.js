const root = document.documentElement;
const button = document.getElementById('theme');
const icon = document.getElementById('theme-icon');
let preference;
try { preference = localStorage.getItem('portfolio-theme'); } catch {}
root.dataset.theme = preference === 'light' || preference === 'dark' ? preference : 'dark';
function refresh() {
  const dark = root.dataset.theme === 'dark';
  button.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
  icon.textContent = dark ? '☀' : '☾';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#080b11' : '#f6f7fa';
}
button.hidden = false;
refresh();
button.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
  refresh();
});
