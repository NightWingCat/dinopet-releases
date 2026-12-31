/* Winter on the first page: a hat and a scarf for the dino, a little snow and what has settled.
   To end the season take out the one line that loads this file. Nothing else knows of it. */
(function () {
  var img = document.querySelector('.hero .dino'); if (!img || !window.SVGElement) return;
  var C = { o: '#1f3d1a', r: '#e8453c', R: '#a82a24', w: '#ffffff', W: '#d5e0ee' };
  /* [column, row] of the first dot; the dino is 24 × 24 dots */
  var hat = [7, -4, ['..oo..ooo', '.owwoorrRo', '.owworrrrRo', '..oooorrrrRo', '....orrrrrRo', '....orrrrrrRo', '...owwwwwwwwwo', '...oWWWWWWWWWo']];
  var scarf = [8, 11, ['..rrrrrrRR', '.rR', 'rR']];
  var W = 107, L = 43, T = 5, H = 30;                       /* the drawing: 107 × 30 dots around the dino and its friends */
  function dots(p) {
    var s = '';
    p[2].forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (C[row[x]]) s += '<rect x="' + (p[0] + x) + '" y="' + (p[1] + y) + '" width="1.02" height="1.02" fill="' + C[row[x]] + '"/>'; });
    return s;
  }
  function pile() {                                        /* thin at the ends, over the toes in the middle */
    var s = '', top = [];
    for (var x = 0; x < 101; x++) {
      var d = Math.abs(x - 50) / 50.5, h = d > .98 ? 1 : d > .92 ? 2 : [2, 3, 3, 2, 3, 3, 3, 2][x % 8];
      top[x] = h;
      s += '<rect x="' + (x - 40) + '" y="' + (25 - h) + '" width="1.02" height="' + h + '" fill="' + C.w + '"/>';
      if (d < .93) s += '<rect x="' + (x - 40) + '" y="24" width="1.02" height="1" fill="' + C.W + '"/>';
    }
    return s;
  }
  var box = document.createElement('span'); box.className = 'winter'; box.style.cssText = 'position:relative;display:inline-block;line-height:0;width:100%';
  img.parentNode.insertBefore(box, img); box.appendChild(img);
  var css = 'position:absolute;pointer-events:none;left:' + (-L / 24 * 100) + '%;top:' + (-T / 24 * 100) + '%;width:' + (W / 24 * 100) + '%;height:' + (H / 24 * 100) + '%;max-width:none';
  var art = document.createElement('div'); art.setAttribute('aria-hidden', 'true'); art.style.cssText = css;
  art.innerHTML = '<svg viewBox="' + [-L, -T, W, H].join(' ') + '" width="100%" height="100%" shape-rendering="crispEdges" style="display:block">' + dots(scarf) + dots(hat) + pile() + '</svg>';
  box.appendChild(art);
  if (!window.matchMedia || matchMedia('(prefers-reduced-motion:reduce)').matches || !window.IntersectionObserver) return;
  /* the snow: 48 flakes of one or two dots, moving a dot at a time like the dino's own picture */
  var cv = document.createElement('canvas'), up = 4; cv.width = W * 2; cv.height = (H + up) * 2; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = css.replace(/top:[^;]+/, 'top:' + (-(T + up) / 24 * 100) + '%').replace(/height:[^;]+/, 'height:' + ((H + up) / 24 * 100) + '%') + ';image-rendering:pixelated';
  box.insertBefore(cv, img); img.style.position = 'relative';
  var g = cv.getContext('2d'), end = cv.height - 6, fl = [], seen = false, on = 0, last = 0;
  for (var i = 0; i < 48; i++) fl.push({ x: (i * 97 + 11) % cv.width, y: (i * i * 17 + i * 29) % end, v: 5 + (i * 7) % 6, s: i % 3 ? 1 : 2, a: i });
  function step(t) {
    if (!on) return;
    on = requestAnimationFrame(step);
    if (t - last < 80) return;
    var dt = Math.min(.2, (t - last) / 1000); last = t;
    g.clearRect(0, 0, cv.width, cv.height);
    fl.forEach(function (f) {
      f.y += f.v * dt; f.a += dt * .8; if (f.y > end) { f.y = -2; f.x = Math.random() * cv.width; }
      g.globalAlpha = Math.min(1, (f.y + 2) / 10) * .9; g.fillStyle = '#fff'; g.fillRect(Math.round(f.x + Math.sin(f.a) * 2), Math.round(f.y), f.s, f.s);
    });
  }
  function turn() { var go = seen && !document.hidden; if (go && !on) { last = performance.now(); on = requestAnimationFrame(step); } else if (!go && on) { cancelAnimationFrame(on); on = 0; } }
  new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; turn(); }).observe(box);
  document.addEventListener('visibilitychange', turn);
})();
