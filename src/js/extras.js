import { greetings } from './content.js';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const make = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/* ---------- Back to top ---------- */
const topBtn = make('button', 'to-top');
topBtn.type = 'button';
topBtn.setAttribute('aria-label', 'Back to top');
topBtn.hidden = true;
document.body.append(topBtn);

const updateTop = () => { topBtn.hidden = window.scrollY < 600; };
window.addEventListener('scroll', updateTop, { passive: true });
updateTop();

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  const brand = document.querySelector('.brand');
  if (brand) brand.focus({ preventScroll: true });
});

/* ---------- Greeting pop-up ---------- */
if (greetings && greetings.enabled && greetings.quotes.length) {
  const card = make('aside', 'hello');
  card.setAttribute('aria-label', 'A greeting from Leo District 411A');
  card.setAttribute('aria-live', 'polite');
  card.hidden = true;

  const closeBtn = make('button', 'hello__close', '×');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Close greeting');
  const kicker = make('p', 'hello__kicker');
  const quote = make('blockquote', 'hello__quote');
  const quoteText = make('p');
  const quoteBy = make('footer');
  quote.append(quoteText, quoteBy);
  const moreBtn = make('button', 'hello__more', 'Another one');
  moreBtn.type = 'button';
  card.append(closeBtn, kicker, quote, moreBtn);
  document.body.append(card);

  let last = -1;
  function showQuote() {
    let i;
    do { i = Math.floor(Math.random() * greetings.quotes.length); }
    while (i === last && greetings.quotes.length > 1);
    last = i;
    const q = greetings.quotes[i];
    quoteText.textContent = '“' + q.text + '”';
    quoteBy.textContent = q.by ? '— ' + q.by : '';
    quoteBy.hidden = !q.by;
  }
  function setKicker() {
    const hour = new Date().getHours();
    const part = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    kicker.textContent = part + ', ' + pick(greetings.names) + '.';
  }

  const KEY = 'leo-greeted';
  const alreadySeen = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  const remember = () => { try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* storage blocked: fine */ } };

  function dismiss() { card.hidden = true; remember(); }
  closeBtn.addEventListener('click', dismiss);
  moreBtn.addEventListener('click', showQuote);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !card.hidden) dismiss();
  });

  if (!alreadySeen()) {
    setTimeout(() => { setKicker(); showQuote(); card.hidden = false; }, greetings.delayMs);
  }
}
