// DinoPet site: shared top bar, footer, icons, language menu, phone menu (no tracking, no cookies)
(function () {
var P = {
 download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 plug:'<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
 qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v3M14 21h3M21 21v-.5M18 18.5h3"/>',
 talk:'<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2zM18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
 term:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M6 15l4-4-4-4M12 16h6"/>',
 send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 watch:'<circle cx="12" cy="12" r="6"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 9v3l2 1"/>',
 refresh:'<path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', x:'<path d="M18 6L6 18M6 6l12 12"/>', check:'<path d="M20 6L9 17l-5-5"/>',
 down:'<path d="M6 9l6 6 6-6"/>', right:'<path d="M9 6l6 6-6 6"/>', left:'<path d="M15 6l-6 6 6 6"/>',
 book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
 full:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M16 21h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
 doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8"/>',
 monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 eye:'<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></g>',
 eyeoff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24M1 1l22 22"/>',
 users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 google:'<path d="M21 12.2H12.4M21 12.2a9 9 0 1 1-2.7-6.4"/>',
 play:'<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/>',
 share:'<path d="M17 3l4 4-4 4M21 7H8M7 21l-4-4 4-4M3 17h13"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 pen:'<path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>'
};
var OS = {
 mac:'<path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>',
 win:'<path fill="currentColor" d="M0 0h11.4v11.4H0zM12.6 0H24v11.4H12.6zM0 12.6h11.4V24H0zM12.6 12.6H24V24H12.6z"/>',
 android:'<path fill="currentColor" d="M18.4395 5.5586c-.675 1.1664-1.352 2.3318-2.0274 3.498-.0366-.0155-.0742-.0286-.1113-.043-1.8249-.6957-3.484-.8-4.42-.787-1.8551.0185-3.3544.4643-4.2597.8203-.084-.1494-1.7526-3.021-2.0215-3.4864a1.1451 1.1451 0 0 0-.1406-.1914c-.3312-.364-.9054-.4859-1.379-.203-.475.282-.7136.9361-.3886 1.5019 1.9466 3.3696-.0966-.2158 1.9473 3.3593.0172.031-.4946.2642-1.3926 1.0177C2.8987 12.176.452 14.772 0 18.9902h24c-.119-1.1108-.3686-2.099-.7461-3.0683-.7438-1.9118-1.8435-3.2928-2.7402-4.1836a12.1048 12.1048 0 0 0-2.1309-1.6875c.6594-1.122 1.312-2.2559 1.9649-3.3848.2077-.3615.1886-.7956-.0079-1.1191a1.1001 1.1001 0 0 0-.8515-.5332c-.5225-.0536-.9392.3128-1.0488.5449zm-.0391 8.461c.3944.5926.324 1.3306-.1563 1.6503-.4799.3197-1.188.0985-1.582-.4941-.3944-.5927-.324-1.3307.1563-1.6504.4727-.315 1.1812-.1086 1.582.4941zM7.207 13.5273c.4803.3197.5506 1.0577.1563 1.6504-.394.5926-1.1038.8138-1.584.4941-.48-.3197-.5503-1.0577-.1563-1.6504.4008-.6021 1.1087-.8106 1.584-.4941z"/>',
 watch:'<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 9v3l2 1"/></g>'
};
function ic(n, c) { return '<svg class="ic' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>'; }
var B = document.body, root = B.dataset.root || '', cur = B.dataset.page, q = new URLSearchParams(location.search);
// 언어 (user 12/24 · 12/25): 한국어 · English · 日本語. Every page is there in all three (rel/en, rel/ja: the same paths)
var LANG = document.documentElement.lang, EN = LANG === 'en', JA = LANG === 'ja', L = function (ko, en, ja) { return JA ? ja : EN ? en : ko; };
var guide_ = /\/guide\/[^\/]*$/.test(location.pathname), here_ = (guide_ ? 'guide/' : '') + (location.pathname.split('/').pop() || 'index.html');
var home = LANG === 'ko' ? root : guide_ ? '../' : '';
var REL = 'https://github.com/NightWingCat/dinopet-releases';
// The Product tab: [Download] [Product] [시작 가이드] [언어 ▾]
var PRODUCT = 'product.html';
function lopt(code, name, on, href) { return on ? '<a class="lopt on" role="menuitemradio" aria-checked="true" lang="' + code + '" href="' + href + '" data-lang="' + code + '"><span>' + name + '</span><span class="r">' + ic('check') + L('사용 중', 'On', '使用中') + '</span></a>'
  : '<a class="lopt" role="menuitemradio" aria-checked="false" lang="' + code + '" href="' + href + '" data-lang="' + code + '"><span>' + name + '</span></a>'; }
var langs = [['ko', '한국어', ''], ['en', 'English', 'en/'], ['ja', '日本語', 'ja/']].map(function (l) { return lopt(l[0], l[1], LANG === l[0], LANG === l[0] ? '#' : root + l[2] + (B.dataset.only ? 'guide/ai.html' : here_)); }).join('');
document.addEventListener('click', function (e) { var a = e.target.closest('[data-lang]'); if (!a) return; try { localStorage.setItem('lang', a.dataset.lang); } catch (x) {} if (a.getAttribute('href') === '#') { e.preventDefault(); set('lang-open', false); } });
function sw(c) { return '<a class="sw' + (c || '') + '" href="' + home + 'dinoworld.html" role="switch" aria-checked="false" aria-label="' + L('DinoPet을 보고 있어요. 누르면 DinoWorld로 가요', 'You are on DinoPet. Press to go to DinoWorld', 'DinoPetを見ています。押すとDinoWorldへ行きます') + '"><span>DinoPet</span><span>DinoWorld</span><i><img class="px" src="' + root + 'dino.png" alt=""><img class="d3" src="' + root + 'dinoworld/dino-face.webp" alt=""></i></a>'; }
function here(k) { return cur === k ? '<span class="r">' + L('지금 여기', 'You are here', '今ここ') + '</span>' : ''; }
document.getElementById('top').innerHTML =
 '<nav class="top" aria-label="' + L('메뉴', 'Menu', 'メニュー') + '"><div class="wrap in"><a class="brand" href="' + home + 'index.html"><img src="' + root + 'dino.png" alt="">DinoPet</a>' + sw() +
 '<div class="menu"><a href="' + home + 'index.html"' + (cur === 'dl' ? ' class="cur" aria-current="page"' : '') + '>' + ic('download') + 'Download</a>' +
 (PRODUCT ? '<a href="' + home + PRODUCT + '"' + (cur === 'product' ? ' class="cur" aria-current="page"' : '') + '>' + ic('monitor') + 'Product</a>' : '') +
 '<a href="' + home + 'guides.html"' + (cur === 'guide' ? ' class="cur" aria-current="page"' : '') + '>' + ic('book') + L('시작 가이드', 'Start guide', 'スタートガイド') + '</a>' +
 '<div class="lang"><button class="lbtn" type="button" aria-haspopup="true" aria-expanded="false">' + ic('globe') + L('언어', 'Language', '言語') + ic('down', 'chev') + '</button><div class="lang-pop" role="menu">' + langs + '</div></div></div>' +
 '<button class="burger" type="button" aria-label="' + L('메뉴 열기', 'Open menu', 'メニューを開く') + '" aria-expanded="false">' + ic('menu', 'm') + ic('x', 'x') + '</button></div>' +
 '<div class="sheet"><a class="srow' + (cur === 'dl' ? ' cur' : '') + '" href="' + home + 'index.html">' + ic('download') + 'Download' + here('dl') + '</a>' +
 (PRODUCT ? '<a class="srow' + (cur === 'product' ? ' cur' : '') + '" href="' + home + PRODUCT + '">' + ic('monitor') + 'Product' + here('product') + '</a>' : '') +
 '<a class="srow' + (cur === 'guide' ? ' cur' : '') + '" href="' + home + 'guides.html">' + ic('book') + L('시작 가이드', 'Start guide', 'スタートガイド') + here('guide') + '</a>' +
 '<a class="srow" href="' + home + 'dinoworld.html"><img src="' + root + 'dinoworld/dino-face.webp" alt="" width="18" height="22">DinoWorld<span class="r">' + L('2027년 말 공개 예정', 'Late 2027', '2027年末 公開予定') + '</span></a><hr>' +
 '<a class="srow lg" role="button" tabindex="0" aria-expanded="false">' + ic('globe') + L('언어', 'Language', '言語') + '<span class="r">' + L('한국어', 'English', '日本語') + ic('down', 'chev') + '</span></a><div class="sub-lang">' + langs + '</div></div></nav>' + (cur === 'dl' ? '<div class="swrow">' + sw() + '</div>' : '') + '<div class="scrim"></div>';
document.getElementById('foot').innerHTML = '<footer><div class="wrap in"><span>© 2026 NightWingCat. All rights reserved. · ' + L('글꼴', 'Font', 'フォント') + ': <a href="' + root + 'Pretendard-OFL.txt">Pretendard (OFL)</a> · ' + L('가이드 영상 목소리', 'Guide video voice', 'ガイド動画の声') + ': <a href="' + root + 'guide/video/CREDITS.txt">Supertonic 3 (' + L('AI 목소리', 'AI voice', 'AIの声') + ', OpenRAIL-M)</a> · ' + L('음악', 'Music', '音楽') + ': <a href="https://opengameart.org/content/peaceful-theme" target="_blank" rel="noopener">peaceful theme, pebonius (CC0)</a></span>' +
 '<span class="links"><a href="' + home + 'terms.html">' + L('이용 약관', 'Terms', '利用規約') + '</a><a href="' + home + 'privacy.html">' + L('개인정보 처리방침', 'Privacy policy', 'プライバシーポリシー') + '</a>' +
 '<a href="mailto:dinopet-support@googlegroups.com">' + L('문의', 'Contact', 'お問い合わせ') + '</a></span></div></footer>';
document.querySelectorAll('[data-ic]').forEach(function (e) { e.outerHTML = ic(e.dataset.ic, e.className); });
document.querySelectorAll('[data-os]').forEach(function (e) { e.outerHTML = '<svg class="os" viewBox="0 0 24 24" aria-hidden="true">' + OS[e.dataset.os] + '</svg>'; });

// a Korean particle never starts a line alone after a bracket or a quote ('[다시 확인]' + '을')
(function () {
  var w = document.createTreeWalker(document.querySelector('main') || B, NodeFilter.SHOW_TEXT), n;
  while ((n = w.nextNode())) if (/[\])’”][가-힣]/.test(n.data)) n.data = n.data.replace(/([\])’”])(?=[가-힣])/g, '$1\u2060');
})();

// menus: 언어 ▾ (PC) and ☰ (phone); a click outside or Esc closes
function set(cls, on) {
  B.classList.toggle(cls, on);
  var b = cls === 'menu-open' ? document.querySelector('.burger') : null;
  if (b) { b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', on ? L('메뉴 닫기', 'Close menu', 'メニューを閉じる') : L('메뉴 열기', 'Open menu', 'メニューを開く')); }
  if (cls === 'lang-open') document.querySelectorAll('.lbtn, .srow.lg').forEach(function (e) { e.setAttribute('aria-expanded', on); });
}
document.querySelector('.lbtn').onclick = function (e) { e.stopPropagation(); set('lang-open', !B.classList.contains('lang-open')); };
document.querySelector('.burger').onclick = function (e) { e.stopPropagation(); var on = !B.classList.contains('menu-open'); set('menu-open', on); if (!on) set('lang-open', false); };
var lg = document.querySelector('.srow.lg');
lg.onclick = function (e) { e.preventDefault(); e.stopPropagation(); set('lang-open', !B.classList.contains('lang-open')); };
lg.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') lg.onclick(e); };
document.querySelector('.scrim').onclick = function () { set('menu-open', false); set('lang-open', false); };
document.addEventListener('click', function (e) { if (!e.target.closest('.lang, .sheet')) set('lang-open', false); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set('lang-open', false); set('menu-open', false); } });
// for the check pictures only: ?menu=1&lang=1&w=390
if (q.get('menu')) set('menu-open', true);
if (q.get('lang')) set('lang-open', true);
if (q.get('w')) { document.documentElement.style.width = q.get('w') + 'px'; document.documentElement.style.margin = '0 auto'; }

// download page: the visitor's device card first-marked, the newest Android file name, the update list
var cards = document.querySelectorAll('.dc');
if (cards.length) {
  var ua = navigator.userAgent, want = q.get('sel');
  var k = want && document.querySelector('.dc[data-k="' + want + '"]') ? want : (/iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? '' : /Android/.test(ua) ? 'android' : /Win/.test(ua) ? 'win' : /Mac/.test(ua) ? 'mac' : '');
  cards.forEach(function (c) { c.classList.toggle('on', c.dataset.k === k); });
}
var list = document.getElementById('ulist');
if (list) (function () {
  var PER = 5, page = 0, data = [], pager = document.getElementById('pager'), box = document.getElementById('updates');
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function render() {
    list.textContent = '';
    data.slice(page * PER, page * PER + PER).forEach(function (u, i) {
      var d = el('details', 'ver'); if (page === 0 && i === 0) d.open = true;
      var s = el('summary'); s.appendChild(el('span', 'v', 'v' + u.version)); s.appendChild(el('span', 'd', u.date || ''));
      if (page === 0 && i === 0) s.appendChild(el('span', 'badge', L('최신', 'Latest', '最新')));
      d.appendChild(s);
      var ul = el('ul', 'items');
      (u.items || []).forEach(function (t) {
        var li = el('li'), m = /^\[([^\]]+)\]\s*(.*)$/.exec(t);
        if (m) { li.appendChild(el('b', null, m[1] + ' · ')); li.appendChild(document.createTextNode(m[2])); } else li.textContent = t;
        ul.appendChild(li);
      });
      if (LANG !== 'ko') ul.lang = 'ko';
      d.appendChild(ul);
      var said = (u.fixes || []).filter(function (x) { return typeof x === 'string' && !/^https?:/.test(x); });
      if (said.length) { d.appendChild(el('p', 'fixes', L('고친 것', 'Fixed', '直したこと'))); var fl = el('ul'); if (LANG !== 'ko') fl.lang = 'ko'; said.forEach(function (x) { var li = el('li'); li.textContent = x; fl.appendChild(li); }); d.appendChild(fl); }
      else if (u.fixes && u.fixes.length) d.appendChild(el('p', 'fixes', L('고친 접수: ', 'Fixed reports: ', '直した報告：') + u.fixes.map(function (_, n) { return '#' + (n + 1); }).join(' ')));   // plain text only
      list.appendChild(d);
    });
    var pages = Math.ceil(data.length / PER);
    pager.hidden = pages <= 1;
    document.getElementById('prev').disabled = page === 0;
    document.getElementById('next').disabled = page >= pages - 1;
    document.getElementById('pinfo').textContent = (page + 1) + ' / ' + pages;
  }
  document.getElementById('prev').onclick = function () { if (page > 0) { page--; render(); } };
  document.getElementById('next').onclick = function () { page++; render(); };
  var opener = document.getElementById('upd-open');
  function show(on, scroll) { box.hidden = !on; opener.setAttribute('aria-expanded', on); if (on && scroll) box.scrollIntoView({ block: 'start' }); }
  opener.onclick = function (e) { e.preventDefault(); show(box.hidden, true); };
  if (location.hash === '#updates' || q.get('updates')) show(true, location.hash === '#updates');
  fetch(root + 'updates.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) {
    data = Array.isArray(j) ? j : []; render();
    if (location.hash === '#updates' && !box.hidden) box.scrollIntoView({ block: 'start' });   // the page was too short to scroll before the list came
    // 📱 the Android button gives DinoPet_<version>.apk from 1.42.1 on
    var v = data[0] && data[0].version, a = document.querySelector('a[href$="DinoPet-android.apk"]');
    function num(s) { var p = String(s).split('.'); return (+p[0] || 0) * 10000 + (+p[1] || 0) * 100 + (+p[2] || 0); }
    if (a && v && /^\d+(\.\d+){2}$/.test(v) && num(v) >= 14201) a.href = REL + '/releases/download/v' + v + '/DinoPet_' + v + '.apk';
  }).catch(function () { list.innerHTML = '<p class="hint">' + L('업데이트 내역을 불러오지 못했어요.', 'Could not load the list.', '更新の一覧を読み込めませんでした。') + '</p>'; });
})();

// guide page: the step strip follows the video; a step in the strip jumps the video there
var video = document.querySelector('.player video'), sts = document.querySelectorAll('.strip .st');
if (video && sts.length) {
  var tr = video.textTracks && video.textTracks[0]; if (tr) tr.mode = 'showing';
  function mark() {
    var t = video.currentTime, now = 0;
    sts.forEach(function (s, i) { if (t >= +s.dataset.t - 0.05) now = i; });
    sts.forEach(function (s, i) { s.classList.toggle('now', i === now); var w = s.querySelector('.w'); if (w) w.textContent = i < now ? L('봤어요', 'Seen', '見た') : i === now ? L('지금', 'Now', '今') : L('다음', 'Next', '次'); });
  }
  video.addEventListener('timeupdate', mark); video.addEventListener('seeked', mark); mark();
  sts.forEach(function (s, i) { s.onclick = function () { video.currentTime = +s.dataset.t + 0.01; video.play(); if (window.stepGo) window.stepGo(i); }; });
}
// guide tree: on phones the list folds into one bar at the top
var gt = document.querySelector('.gtree'), gtog = gt && gt.querySelector('.gtog');
if (gtog) {
  gt.classList.add('js'); gtog.hidden = false;
  gtog.onclick = function () { var o = gt.classList.toggle('open'); gtog.setAttribute('aria-expanded', o); };
  if (q.get('tree')) gtog.onclick();
}
// step pager: one step at a time — arrows on both sides, numbered dots, '3 / 6', ← → keys, swipe; the video's step buttons move it too
var stp = document.querySelector('.stp'), pages = stp ? [].slice.call(stp.querySelectorAll('.row')) : [];
if (pages.length > 1) (function () {
  var n = pages.length, at = -1, rows = stp.querySelector('.rows');
  function btn(cls, icon, label) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.innerHTML = ic(icon); return b; }
  var prev = btn('sta p', 'left', L('이전 단계', 'Previous step', '前のステップ')), next = btn('sta n', 'right', L('다음 단계', 'Next step', '次のステップ')), bar = document.createElement('div'), dots = document.createElement('div'), cnt = document.createElement('span');
  bar.className = 'stb'; dots.className = 'dots'; cnt.className = 'stc'; cnt.setAttribute('aria-live', 'polite'); cnt.setAttribute('aria-atomic', 'true');
  pages.forEach(function (p, i) { var d = document.createElement('button'); d.type = 'button'; d.className = 'dot'; d.textContent = i + 1; d.setAttribute('aria-label', L((i + 1) + '단계 보기', 'Show step ' + (i + 1), 'ステップ' + (i + 1) + 'を見る')); d.onclick = function () { pick(i); }; dots.appendChild(d); });
  bar.appendChild(dots); bar.appendChild(cnt); stp.insertBefore(prev, rows); stp.appendChild(next); stp.appendChild(bar); stp.classList.add('js');
  function go(i) {
    i = Math.max(0, Math.min(n - 1, i)); if (i === at) return;
    pages.forEach(function (p, k) { p.style.setProperty('--dx', (k < i ? -28 : 28) + 'px'); p.classList.toggle('on', k === i); p.setAttribute('aria-hidden', k !== i); p.inert = k !== i; });
    [].forEach.call(dots.children, function (d, k) { if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
    prev.disabled = i === 0; next.disabled = i === n - 1; at = i;
    cnt.innerHTML = '<span aria-hidden="true">' + (i + 1) + ' / ' + n + '</span><span class="sr">' + L(n + '단계 중 ' + (i + 1) + '단계', 'Step ' + (i + 1) + ' of ' + n, n + 'ステップ中 ステップ' + (i + 1)) + '</span>';
  }
  // a step the visitor chose is kept in the address (reload and a copied link open the same step; no extra Back presses)
  function pick(i) { go(i); if (window.history && history.replaceState) history.replaceState(history.state, '', '#s' + (at + 1)); }
  window.stepGo = pick; prev.onclick = function () { pick(at - 1); }; next.onclick = function () { pick(at + 1); };
  function even() { stp.style.removeProperty('--rth'); var h = 0; pages.forEach(function (p) { h = Math.max(h, p.querySelector('.rt').offsetHeight); }); stp.style.setProperty('--rth', h + 'px'); measure(); }
  function inView() { var r = stp.getBoundingClientRect(), vh = window.innerHeight; return Math.min(r.bottom, vh) - Math.max(r.top, 0) >= Math.min(r.height, vh) * 0.5; }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' || e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target, tag = t && t.tagName; if (/^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(tag) || t.isContentEditable) return;
    if (!stp.contains(t) && !inView()) return;
    pick(at + (e.key === 'ArrowRight' ? 1 : -1)); e.preventDefault();
  });
  var sx = 0, sy = 0;   // swipe: sideways only, so the page still scrolls up and down
  rows.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  rows.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) pick(at + (dx < 0 ? 1 : -1)); }, { passive: true });
  var h = /^#s(\d+)$/.exec(location.hash); go(+(q.get('step') || (h && h[1]) || 1) - 1);
  window.addEventListener('hashchange', function () { var m = /^#s(\d+)$/.exec(location.hash); if (m) go(+m[1] - 1); });
  window.addEventListener('resize', even); window.addEventListener('load', even); setTimeout(even, 0);
})();
// page height for the check pictures
function measure() { B.style.minHeight = '0'; document.documentElement.dataset.h = Math.ceil(B.getBoundingClientRect().height); B.style.minHeight = ''; }
measure(); window.addEventListener('load', measure);
})();
