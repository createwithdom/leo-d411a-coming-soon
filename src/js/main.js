import { content } from './content.js';

// Look up a value such as "contact.email" inside content.js
const get = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), content);
const usable = (v) => typeof v === 'string' && v !== '' && v !== 'TODO_VERIFY';

// 1. Fill text and links from content.js. Anything unverified is hidden, never shown.
document.querySelectorAll('[data-bind]').forEach((el) => {
  const v = get(el.dataset.bind);
  if (usable(v)) el.textContent = v; else el.hidden = true;
});
document.querySelectorAll('[data-bind-href]').forEach((el) => {
  const v = get(el.dataset.bindHref);
  if (usable(v)) el.setAttribute('href', v);
});
document.querySelectorAll('[data-bind-mailto]').forEach((el) => {
  const v = get(el.dataset.bindMailto);
  if (!usable(v)) return;
  const subject = el.dataset.subject ? '?subject=' + encodeURIComponent(el.dataset.subject) : '';
  el.setAttribute('href', 'mailto:' + v + subject);
});
document.querySelectorAll('[data-bind-tel]').forEach((el) => {
  const v = get(el.dataset.bindTel);
  if (usable(v)) el.setAttribute('href', 'tel:' + v.replace(/[^\d+]/g, ''));
});
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

// 2. Coming Soon block: switch off in content.js when Phase 2 launches
if (!content.comingSoon.enabled) document.querySelectorAll('[data-soon]').forEach((el) => el.remove());

// 3. Mobile menu
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');
function closeMenu(returnFocus) {
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = 'Menu';
  if (returnFocus) toggle.focus();
}
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
});
menu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu(true);
});

// 4. Scroll reveal
const items = document.querySelectorAll('.reveal');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  items.forEach((i) => io.observe(i));
} else {
  items.forEach((i) => i.classList.add('is-in'));
}

// 5. Country tabs (mouse, touch and keyboard arrows)
const tabs = [...document.querySelectorAll('.country__tab')];
const panels = [...document.querySelectorAll('.country-panel')];
const marks = [...document.querySelectorAll('.chevrons span')];
function selectTab(i, focus) {
  tabs.forEach((t, j) => {
    const on = i === j;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    panels[j].hidden = !on;
    marks[j].classList.toggle('is-on', on);
  });
  if (focus) tabs[i].focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(i));
  t.addEventListener('keydown', (e) => {
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = tabs.length - 1;
    if (n !== null) { e.preventDefault(); selectTab(n, true); }
  });
});
selectTab(0);
