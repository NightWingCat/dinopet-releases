// the switch: the knob slides, then the other side opens as a circle from it. Only this trip is remembered, and only until the next page
(function(){var K='dw-from',root=document.documentElement;function put(v){root.style.setProperty('--sx',v[0]+'px');root.style.setProperty('--sy',v[1]+'px')}
try{var v=JSON.parse(sessionStorage.getItem(K)||'0');sessionStorage.removeItem(K);if(v)put(v)}catch(e){}
document.querySelectorAll('.sw').forEach(function(s){var was=s.classList.contains('on');
s.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();var r=s.getBoundingClientRect(),v=[r.left+r.width/2,r.top+r.height/2];put(v);try{sessionStorage.setItem(K,JSON.stringify(v))}catch(x){}
if(!document.getElementById('dw-vt')){var t=document.createElement('style');t.id='dw-vt';t.textContent='@view-transition{navigation:auto}';document.head.appendChild(t)}
s.classList.toggle('on');setTimeout(function(){location.href=s.href},matchMedia('(prefers-reduced-motion: reduce)').matches?0:300)});
addEventListener('pageshow',function(e){if(e.persisted)s.classList.toggle('on',was)})})})();
// 언어 on the DinoWorld page (the other pages: site.js)
;(function(){var d=document.querySelector('.lng');if(!d)return;d.querySelectorAll('[data-lang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('lang',a.dataset.lang)}catch(e){}})});document.addEventListener('click',function(e){if(!d.contains(e.target))d.open=false});document.addEventListener('keydown',function(e){if(e.key==='Escape')d.open=false})})();
