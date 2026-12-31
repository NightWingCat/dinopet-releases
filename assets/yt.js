// a film on YouTube, played inside the page: only our own picture until it is pressed (nothing goes to YouTube before that)
(function () {
  var box = document.querySelector('.yt'); if (!box) return;
  var lang = document.documentElement.lang || 'ko', W = { ko: ['재생', '영상이 안 나오나요?', '유튜브에서 보기'], en: ['Play', 'Is the video not playing?', 'Watch on YouTube'], ja: ['再生', '動画が再生されませんか？', 'YouTubeで見る'] }[lang] || ['Play', '', 'YouTube'];
  var id = box.dataset.yt, player = null, ready = false, want = null, told = false, cc = false, timer = 0, sts = document.querySelectorAll('.strip .st');
  var btn = box.querySelector('button'), help = document.createElement('p'); help.className = 'ythelp'; help.hidden = true; help.innerHTML = '<span></span> <a target="_blank" rel="noopener"></a>';
  help.firstChild.textContent = W[1]; help.lastChild.textContent = W[2]; help.lastChild.href = 'https://youtu.be/' + id; box.parentNode.insertBefore(help, box.nextSibling); btn.setAttribute('aria-label', W[0] + ': ' + box.dataset.name);
  function fail() { clearTimeout(slow); help.hidden = false; } var slow = 0;
  function mark() {
    if (!ready || !player.getCurrentTime) return; var t = player.getCurrentTime(), now = 0; sts.forEach(function (s, i) { if (t >= +s.dataset.t - 0.05) now = i; });
    var L = { ko: ['봤어요', '지금', '다음'], en: ['Seen', 'Now', 'Next'], ja: ['見た', '今', '次'] }[lang]; sts.forEach(function (s, i) { s.classList.toggle('now', i === now); var w = s.querySelector('.w'); if (w) w.textContent = L[i < now ? 0 : i === now ? 1 : 2]; });
  }
  function start() {
    if (told) return; told = true; slow = setTimeout(fail, 9000); box.classList.add('on'); var hole = document.createElement('div'); box.appendChild(hole);
    window.onYouTubeIframeAPIReady = function () {
      player = new YT.Player(hole, { host: 'https://www.youtube-nocookie.com', videoId: id, width: '100%', height: '100%', playerVars: { autoplay: 1, playsinline: 1, rel: 0, hl: lang, start: Math.floor(want || 0), origin: location.origin },
        events: { onReady: function () { ready = true; clearTimeout(slow); btn.hidden = true; if (want !== null) player.seekTo(want, true); player.playVideo(); var f = player.getIframe(); f.title = box.dataset.name; f.focus(); },
          onStateChange: function (e) { clearInterval(timer); if (e.data === 1 && sts.length) timer = setInterval(mark, 300); mark(); }, onError: fail,
          // the film has its own line of words: YouTube's captions start off (they would cover it), [CC] turns them on
          onApiChange: function () { if (!cc) { cc = true; player.setOption('captions', 'track', {}); } } } });
    };
    var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = fail; document.head.appendChild(s);
  }
  btn.onclick = start;
  sts.forEach(function (s, i) { s.onclick = function () { want = +s.dataset.t + 0.01; if (ready) { player.seekTo(want, true); player.playVideo(); } else start(); if (window.stepGo) window.stepGo(i); }; });
})();
