// Light by default; the button switches to dark and remembers the choice.
const root = document.documentElement, tb = document.getElementById('theme');
const label = () => tb.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
tb.addEventListener('click', () => {
  if (root.dataset.theme === 'dark') { delete root.dataset.theme; localStorage.removeItem('lair-theme'); }
  else { root.dataset.theme = 'dark'; localStorage.setItem('lair-theme', 'dark'); }
  label();
});
label();

// Short clips play only while they are on screen.
const clips = [...document.querySelectorAll('video[data-loop]')];
if (matchMedia('(prefers-reduced-motion: reduce)').matches) clips.forEach(v => v.controls = true);
else {
  const io = new IntersectionObserver(es => es.forEach(en => en.isIntersecting ? en.target.play().catch(() => {}) : en.target.pause()), { threshold: .25 });
  clips.forEach(v => io.observe(v));
}
// The YouTube player loads only when the play button is pressed.
document.querySelectorAll('.video button').forEach(b => b.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.id + '?autoplay=1&rel=0';
  f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
  b.parentElement.replaceChildren(f);
}));
// Publications: filter by type and search.
const q = document.getElementById('q');
if (q) {
  const items = [...document.querySelectorAll('.pubs li')], tabs = [...document.querySelectorAll('.filters button')];
  const none = document.getElementById('none'); let type = 'all';
  items.forEach(li => li.dataset.text = li.textContent.toLowerCase());
  const render = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    items.forEach(li => { li.hidden = !((type === 'all' || li.dataset.type === type) && words.every(w => li.dataset.text.includes(w))); if (!li.hidden) n++; });
    document.querySelectorAll('.yr').forEach(g => g.hidden = !g.querySelector('li:not([hidden])'));
    none.hidden = n > 0;
  };
  tabs.forEach(b => b.addEventListener('click', () => { type = b.dataset.type; tabs.forEach(t => t.setAttribute('aria-pressed', t === b)); render(); }));
  q.addEventListener('input', render);
}
