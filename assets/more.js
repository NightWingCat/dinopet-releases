/* 상세 기능: one feature at a time. #more opens it, #more-<name> opens that feature. Arrow keys move, Home/End jump. */
(function () {
  var box = document.getElementById('more'); if (!box) return;
  var tabs = [].slice.call(box.querySelectorAll('.dmb')), panes = [].slice.call(box.querySelectorAll('.dmp')), rows = [].slice.call(box.querySelectorAll('.dmr')), list = box.querySelector('.dms');
  box.classList.add('js'); list.setAttribute('role', 'tablist');
  [].forEach.call(box.querySelectorAll('.dmg, .dmr'), function (e) { e.setAttribute('role', 'presentation'); });
  tabs.forEach(function (t, i) { t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', panes[i].id); panes[i].setAttribute('role', 'tabpanel'); panes[i].setAttribute('aria-labelledby', t.id); });
  rows.forEach(function (r) { if (r.children.length > 4) r.classList.add('r2'); r.addEventListener('scroll', edge, { passive: true }); });
  function edge() { rows.forEach(function (r) { r.classList.toggle('end', r.scrollWidth - r.clientWidth - r.scrollLeft > 6); }); }
  function pick(i, focus) {
    tabs.forEach(function (t, k) { var on = k === i; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; panes[k].classList.toggle('on', on); });
    var t = tabs[i], r = t.parentNode; if (focus) t.focus({ preventScroll: true });
    if (r.scrollWidth > r.clientWidth) r.scrollLeft = t.offsetLeft - r.offsetLeft - (r.clientWidth - t.offsetWidth) / 2;
    edge();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function (e) { e.preventDefault(); pick(i); try { history.replaceState(null, '', t.getAttribute('href')); } catch (x) {} });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length, to = { ArrowRight: (i + 1) % n, ArrowDown: (i + 1) % n, ArrowLeft: (i + n - 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1, ' ': i, Enter: i }[e.key];
      if (to === undefined || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); e.stopPropagation(); pick(to, true);
    });
  });
  function fromHash() {
    var h = location.hash; if (h !== '#more' && h.indexOf('#more-') !== 0) return; box.open = true;
    tabs.forEach(function (t, i) { if (t.getAttribute('href') === h) pick(i); }); box.scrollIntoView({ block: 'start' });
  }
  box.addEventListener('toggle', edge); window.addEventListener('resize', edge); window.addEventListener('hashchange', fromHash);
  pick(0); fromHash(); window.addEventListener('load', fromHash);
})();
