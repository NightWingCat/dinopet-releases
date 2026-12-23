/* Product page: the five cards overlap a little like train cars. One card has the focus — the one under the pointer,
   or else the one the page has scrolled to: it comes forward and stays crisp, the others step back a little. */
(function () {
  var feats = document.querySelector('.feats'); if (!feats) return;
  var cards = [].slice.call(feats.querySelectorAll('.feat')); if (!cards.length) return;
  var q = new URLSearchParams(location.search), fixed = q.get('on'), hover = -1;
  cards.forEach(function (c, i) {
    var t = document.createElement('span'); t.className = 'nowtag'; t.textContent = '지금 여기'; c.querySelector('.fhd').appendChild(t);
    c.addEventListener('mouseenter', function () { hover = i; look(); });
    c.addEventListener('mouseleave', function () { if (hover === i) hover = -1; look(); });
  });
  function look() {
    var line = innerHeight * 0.45, pick = -1, f = 0.5;
    cards.forEach(function (c, i) { var r = c.getBoundingClientRect(); if (r.top <= line && r.bottom > line) { pick = i; f = (line - r.top) / Math.max(1, r.height); } });
    if (hover >= 0) { if (hover !== pick) f = 0.5; pick = hover; }
    if (fixed) { pick = parseInt(fixed, 10) - 1; f = parseFloat(q.get('f') || '0.5'); }
    cards.forEach(function (c, i) {
      c.classList.toggle('on', i === pick); c.classList.toggle('dim', pick >= 0 && i !== pick);
      var chips = c.querySelectorAll('.flow > span'), n = Math.min(chips.length - 1, Math.floor(f * chips.length));   // inside the card: 1 → 2 → 3 light one after another
      [].forEach.call(chips, function (s, k) { s.classList.toggle('lit', i === pick && k === n); s.classList.toggle('was', i < pick || (i === pick && k < n)); });
    });
  }
  var wait = false;
  function tick() { if (wait) return; wait = true; requestAnimationFrame(function () { wait = false; look(); }); }
  look(); window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', tick);
})();
