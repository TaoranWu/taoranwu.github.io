'use strict';
const root = document.documentElement;
const langButton = document.getElementById('language');
const themeButton = document.getElementById('theme');
const search = document.getElementById('search');
const english = () => root.lang === 'en';
const dark = () => root.dataset.theme === 'dark';
const choose = (cn, en) => english() ? en : cn;

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch {}
  const current = new URL(location.href);
  if (current.searchParams.has(key)) {
    current.searchParams.set(key, value);
    try { history.replaceState(null, '', current); } catch {}
  }
}
function setLabel(el, text) {
  el.setAttribute('aria-label', text);
  if (el.tagName === 'BUTTON') el.title = text;
}

function refresh() {
  document.title = root.dataset.page === 'home'
    ? choose('吴陶然 · Taoran Wu','Taoran Wu · 吴陶然')
    : choose('论文发表 · Taoran Wu','Publications · Taoran Wu');
  for(const el of document.querySelectorAll('[data-cn]')) {
    const label = choose(el.dataset.cn,el.dataset.en);
    setLabel(el,label);
    if (el === search) el.placeholder = label;
  }
  setLabel(themeButton, dark() ? choose('切换到日间模式','Switch to light mode') : choose('切换到夜间模式','Switch to dark mode'));
  // Preserve preferences when viewing an unpacked copy or using a shared language URL.
  const query = new URLSearchParams(location.search);
  const local = location.protocol === 'file:';
  for (const link of document.querySelectorAll('a[href^="index.html"], a[href^="publications.html"]')) {
    const next = new URLSearchParams();
    if (local || query.has('lang')) next.set('lang', root.lang);
    if (local || query.has('theme')) next.set('theme', root.dataset.theme);
    const path = link.getAttribute('href').split('?')[0];
    link.setAttribute('href', path + (next.size ? '?' + next.toString() : ''));
  }
  if (search) filterPapers();
}

langButton.addEventListener('click', () => {
  root.lang = english() ? 'zh-CN' : 'en';
  remember('lang', root.lang);
  refresh();
});
themeButton.addEventListener('click', () => {
  root.dataset.theme = dark() ? 'light' : 'dark';
  root.dataset.manual = 'true';
  remember('theme', root.dataset.theme);
  refresh();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
  if (!root.dataset.manual) {
    root.dataset.theme = event.matches ? 'dark' : 'light';
    refresh();
  }
});

const filters = [...document.querySelectorAll('[data-filter]')];
const normalize = text => text.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const groups = [...document.querySelectorAll('.year')].map(section => ({
  section,
  rows: [...section.querySelectorAll('.paper')].map(article=>({
    article,
    text: normalize(section.dataset.year+' '+article.textContent)
  }))
}));
function filterPapers() {
  const current = filters.find(f => f.getAttribute('aria-pressed') === 'true').dataset.filter;
  const words = normalize(search.value).split(' ');
  let count = 0;
  for (const {section,rows} of groups) {
    let visible = 0;
    for (const {article,text} of rows) {
      const match = (current === 'all' || article.dataset.type === current) && words.every(word => text.includes(word));
      article.hidden = !match;
      if (match) visible++;
    }
    section.hidden = !visible;
    count += visible;
  }
  document.querySelector('.equal-note').hidden = !document.querySelector('.paper:not([hidden]) .byline sup');
  document.getElementById('empty').hidden = count !== 0;
  document.getElementById('results').textContent = choose('共 '+count+' 项成果',count+(count===1?' result':' results'));
}
function activate(button) {
  for (const f of filters) f.setAttribute('aria-pressed', String(f===button));
  filterPapers();
}
if (search) {
  for (const button of filters) button.addEventListener('click', () => activate(button));
  search.addEventListener('input',filterPapers);
  document.getElementById('reset').addEventListener('click', () => {
    search.value = '';
    activate(filters[0]);
    search.focus();
  });
}
window.addEventListener('pageshow', e => {
  if (!e.persisted) return;
  try {
    const params = new URLSearchParams(location.search);
    if (!params.has('lang')) root.lang = localStorage.getItem('lang') || root.lang;
    if (!params.has('theme')) root.dataset.theme = localStorage.getItem('theme') || root.dataset.theme;
  } catch {}
  refresh();
});
refresh();
