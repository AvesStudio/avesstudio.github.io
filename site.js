const root = document.documentElement;
const theme = document.querySelector('#theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Storage unavailable */ }
}

let preference = read('theme');
function applyTheme() {
  const dark = preference ? preference === 'dark' : systemDark.matches;
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.title = root.lang === 'ru'
    ? (dark ? 'Светлая тема' : 'Тёмная тема')
    : (dark ? 'Light theme' : 'Dark theme');
  theme.setAttribute('aria-label', theme.title);
}
systemDark.addEventListener('change', applyTheme);
theme.onclick = () => {
  preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
  save('theme', preference);
  applyTheme();
};

const labels = document.querySelectorAll('[data-en]');
labels.forEach(el => el.dataset.ru = el.textContent);
const buttons = document.querySelectorAll('[data-lang]');
function translate(lang) {
  root.lang = lang;
  labels.forEach(el => el.textContent = el.dataset[lang]);
  buttons.forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.lang === lang));
  document.querySelectorAll('.privacy article').forEach(el => el.hidden = el.lang !== lang);
  if (document.querySelector('.grid')) renderGames(lang);
  document.title = document.querySelector('main > h1, article:not([hidden]) h1').textContent;
  applyTheme();
}
function syncLanguage() {
  const hash = location.hash.slice(1);
  if (['ru', 'en'].includes(hash)) save('lang', hash);
  translate(['ru', 'en'].includes(hash) ? hash : read('lang') === 'en' ? 'en' : 'ru');
}
buttons.forEach(btn => btn.onclick = () => {
  save('lang', btn.dataset.lang);
  if (/^#(ru|en)$/.test(location.hash)) history.replaceState(null, '', '#' + btn.dataset.lang);
  translate(btn.dataset.lang);
});
window.addEventListener('hashchange', syncLanguage);
syncLanguage();
