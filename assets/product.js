/* Product page pager: one card at a time — arrows on both sides, numbered dots, '3 / 6', ← → keys, swipe.
   The same behaviour as the guides' step pager (site.js); without this script every page is simply stacked. */
(function () {
  var pgr = document.querySelector('.pgr'), box = pgr && pgr.querySelector('.feats'), pages = box ? [].slice.call(box.querySelectorAll('.feat')) : [];
  if (pages.length < 2) return;
  var n = pages.length, at = -1;
  function btn(cls, path, label) {
    var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label);
    b.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>'; return b;
  }
  function name(p) { return p.querySelector('h3').firstChild.textContent; }   // the title without its small line
  var prev = btn('pga p', 'M15 6l-6 6 6 6', '이전 장'), next = btn('pga n', 'M9 6l6 6-6 6', '다음 장');
  var bar = document.createElement('div'), dots = document.createElement('div'), cnt = document.createElement('span');
  bar.className = 'pgb'; dots.className = 'pgd'; cnt.className = 'pgc'; cnt.setAttribute('aria-live', 'polite'); cnt.setAttribute('aria-atomic', 'true');
  pages.forEach(function (p, i) {
    var d = document.createElement('button'); d.type = 'button'; d.textContent = i + 1; d.setAttribute('aria-label', (i + 1) + '장 보기: ' + name(p));
    d.onclick = function () { pick(i); }; dots.appendChild(d);
  });
  bar.appendChild(dots); bar.appendChild(cnt); pgr.insertBefore(prev, box); pgr.appendChild(next); pgr.appendChild(bar); pgr.classList.add('js');
  function go(i) {
    i = Math.max(0, Math.min(n - 1, i)); if (i === at) return;
    pages.forEach(function (p, k) { p.style.setProperty('--dx', (k < i ? -28 : 28) + 'px'); p.classList.toggle('on', k === i); p.setAttribute('aria-hidden', k !== i); p.inert = k !== i; });
    [].forEach.call(dots.children, function (d, k) { if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
    prev.disabled = i === 0; next.disabled = i === n - 1; at = i;
    cnt.innerHTML = '<span aria-hidden="true">' + (i + 1) + ' / ' + n + '</span><span class="sr"></span>';
    play();
    cnt.lastChild.textContent = n + '장 중 ' + (i + 1) + '장: ' + name(pages[i]);
  }
  // the last page lights its icons up once each time it is opened. At rest (no .play) everything is lit with its halo, so whatever stops the motion — its end,
  // leaving the page or the tab, a stalled start — only ever takes .play away
  var fin = box.querySelector('.fin'), late = 0;
  function rest() { clearTimeout(late); if (fin) fin.classList.remove('play'); }
  function play() { rest(); if (fin && pages[at] === fin && !document.hidden) { fin.classList.add('play'); late = setTimeout(rest, 4500); } }
  if (fin) fin.addEventListener('animationend', function (e) { if (e.animationName === 'pghalo') rest(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) rest(); });
  window.addEventListener('pagehide', rest);
  // a page the visitor chose is kept in the address (reload and a copied link open the same one; no extra Back presses)
  function pick(i) { go(i); if (window.history && history.replaceState) history.replaceState(history.state, '', '#p' + (at + 1)); }
  prev.onclick = function () { pick(at - 1); }; next.onclick = function () { pick(at + 1); };
  function inView() { var r = pgr.getBoundingClientRect(), vh = window.innerHeight; return Math.min(r.bottom, vh) - Math.max(r.top, 0) >= Math.min(r.height, vh) * 0.5; }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' || e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target; if (/^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(t.tagName) || t.isContentEditable) return;
    if (!pgr.contains(t) && !inView()) return;
    pick(at + (e.key === 'ArrowRight' ? 1 : -1)); e.preventDefault();
  });
  var sx = 0, sy = 0, one = false;   // swipe: one finger, sideways only, so the page still scrolls up and down
  box.addEventListener('touchstart', function (e) { one = e.touches.length === 1; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (!one) return; one = false;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) pick(at + (dx < 0 ? 1 : -1));
  }, { passive: true });
  function hash() { var m = /^#p(\d+)$/.exec(location.hash); return m ? +m[1] : 0; }   // product.html#p3 opens the third page
  go((hash() || 1) - 1); void pgr.offsetHeight; pgr.classList.add('ready');   // the first page is simply there; only later turns slide
  window.addEventListener('hashchange', function () { if (hash()) go(hash() - 1); });
})();
