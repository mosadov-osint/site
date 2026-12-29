/* poster.js — единый образец-плакат: один шаблон, четыре варианта под отделы.
   Макет собран из трёх референсов: призрачный дисплейный титул и рентген-цветы,
   glitch-срезы на костяном фоне, хромовая роза и микрокопирайты по углам. */
(function(){
  'use strict';
  var CSS = '' +
  '.poster-host{position:relative;overflow:hidden;isolation:isolate}' +
  '.poster{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}' +
  '.poster-host > .wrap, .poster-host > .poster-content{position:relative;z-index:2}' +
  '.poster-base{position:absolute;inset:0}' +
  '.poster-grain{position:absolute;inset:-40%;opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'220\' height=\'220\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.85\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'220\' height=\'220\' filter=\'url(%23n)\'/%3E%3C/svg%3E");animation:pgrain 8s steps(6) infinite}' +
  '@keyframes pgrain{0%{transform:translate(0,0)}33%{transform:translate(-2%,2%)}66%{transform:translate(2%,-2%)}100%{transform:translate(1%,1%)}}' +
  '.poster-scratches{position:absolute;inset:0;opacity:.5}' +
  '.poster-word{position:absolute;left:-2%;right:-2%;top:6%;font-family:var(--display);font-weight:900;text-transform:uppercase;line-height:.86;letter-spacing:-.02em;transform:scaleY(1.42);transform-origin:top left;white-space:nowrap;font-size:clamp(64px,15vw,220px)}' +
  '.poster-word .fill{position:absolute;inset:0;opacity:.16}' +
  '.poster-word .line{position:relative;-webkit-text-stroke:1.5px currentColor;color:transparent;opacity:.4}' +
  '.poster-art{position:absolute;right:2%;top:12%;width:min(56vw,620px);height:88%;animation:pdrift 16s cubic-bezier(.2,.8,.2,1) infinite alternate}' +
  '@keyframes pdrift{from{transform:translate3d(-1.5%,0,0) rotate(-.6deg)}to{transform:translate3d(1.5%,2%,0) rotate(.8deg)}}' +
  '.poster-ann{position:absolute;inset:0}' +
  '.poster-micro{position:absolute;font-family:var(--mono);font-size:11px;line-height:1.6;letter-spacing:.06em;max-width:34ch}' +
  '.poster-micro.top{left:clamp(18px,4vw,48px);top:18px;border-top:1px solid currentColor;padding-top:10px;opacity:.85}' +
  '.poster-micro.rail{left:clamp(18px,4vw,48px);bottom:26px;border-left:2px solid currentColor;padding-left:12px;opacity:.9}' +
  '.poster-micro.tr{right:clamp(18px,4vw,48px);top:18px;text-align:right;opacity:.85}' +
  '.poster-num{position:absolute;right:clamp(18px,4vw,48px);bottom:14px;font-family:var(--display);font-weight:900;line-height:.82;text-align:right;opacity:.28;font-size:clamp(44px,7vw,96px)} +
  '.poster-num small{display:block;font-size:.62em;opacity:.8}' +
  '.poster-plus{position:absolute;font-family:var(--mono);font-size:14px;opacity:.7}' +
  '.poster-foot{position:absolute;left:0;right:0;bottom:6px;text-align:center;font-family:var(--mono);font-size:10px;letter-spacing:.5em;opacity:.6}' +
  '.poster-scrim{position:absolute;inset:0}' +
  '.poster-host[data-tone="light"]{color:#141419}' +
  '.poster-host[data-tone="dark"]{color:#EDEDF2}' +
  '.poster-head{padding:calc(var(--nav-h) + clamp(56px,8vw,110px)) 0 clamp(56px,8vw,104px);border-bottom:1px solid var(--line)}' +
  '.poster-head .lead{max-width:70ch}' +
  '.poster-host[data-tone="light"] .poster-head{border-bottom-color:#D8D5CE}' +
  '.poster-host[data-tone="light"] .kicker{color:#B0303A}' +
  '.poster-host[data-tone="light"] .h2{color:#141419}' +
  '.poster-host[data-tone="light"] .h2 span{color:#B0303A}' +
  '.poster-host[data-tone="light"] .lead{color:#4A4A52}' +
  '.poster-plate{position:relative;height:clamp(240px,34vw,400px);border:1.5px solid var(--ink);margin:0 0 clamp(24px,3vw,40px);overflow:hidden;isolation:isolate;color:#EDEDF2}' +
  '.poster-plate .poster-word{font-size:clamp(44px,9vw,120px)}' +
  '.poster-plate .poster-micro.rail{bottom:16px}' +
  '.poster-plate .poster-num{bottom:8px;font-size:clamp(34px,5vw,64px)}' +
  '.poster-layer .poster{opacity:.55}' +
  '.poster-layer .poster-scrim{background:linear-gradient(180deg,rgba(5,5,5,.72),rgba(5,5,5,.55) 40%,rgba(5,5,5,.9))}' +
  '@media (max-width:760px){.poster-art{right:-14%;width:88vw;opacity:.8}.poster-micro.rail{max-width:26ch}.poster-micro.top{max-width:24ch}}' +
  '@media (prefers-reduced-motion:reduce){.poster-grain,.poster-art{animation:none!important}}';

  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function rng(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  var V = {
    services:{ word:'УСЛУГИ', num:'01', tone:'dark', motif:'chrome',
      bg:['#0B0B0E','#1A1016'], hues:['#F2B8C6','#D946EF','#8B5CF6'], ann:'#F2B8C6',
      microTop:'Цены базовые, финальная после вводных. Смета собирается здесь и подставляется в заявку.',
      microRail:'Отдел услуг: шесть ходовых позиций и полный каталог из двадцати четырёх. Каждый факт с источником и уровнем уверенности.',
      tr:'КОЛЛЕКЦИЯ 2026<br>ОТДЕЛ 01', foot:'СМЕТА И ЦЕНЫ' },
    checklists:{ word:'ЧЕК-ЛИСТЫ', num:'02', tone:'dark', motif:'bloom',
      bg:['#0A0A10','#141227'], hues:['#A855F7','#67E8F9','#D946EF'], ann:'#C4B5FD',
      microTop:'54 вопроса с подвохом. Очевидный ответ ведёт к ошибке, разбор открывается сразу после ответа.',
      microRail:'Отдел чек-листов: шесть алгоритмов проверки, где каждый шаг сомневается в предыдущем. Ловушка не в кнопке, а в уверенности.',
      tr:'КОЛЛЕКЦИЯ 2026<br>ОТДЕЛ 02', foot:'ПОДВОХ И РАЗБОР' },
    glossary:{ word:'ГЛОССАРИЙ', num:'03', tone:'light', motif:'glitch',
      bg:['#E9E7E2','#DAD7D0'], hues:['#E5484D','#2DD4BF','#3F3F46'], ann:'#B0303A',
      microTop:'Термины простым языком: что это, где применяется и чем опасно в руках новичка.',
      microRail:'Отдел глоссария: язык расследования без жаргона. Каждое слово привязано к практике, а не к словарной статье.',
      tr:'КОЛЛЕКЦИЯ 2026<br>ОТДЕЛ 03', foot:'ЯЗЫК РАССЛЕДОВАНИЯ' },
    reviews:{ word:'ОБЗОРЫ', num:'04', tone:'dark', motif:'lattice',
      bg:['#081014','#101A20'], hues:['#2DD4BF','#D946EF','#67E8F9'], ann:'#7FF0E0',
      microTop:'18 инструментов проверены в работе: что беру, что осторожно, что мимо. Рейтинги по пятибалльной шкале.',
      microRail:'Отдел обзоров: инструмент оценивается по следу, который оставляет, и по цене ошибки, а не по красоте интерфейса.',
      tr:'КОЛЛЕКЦИЯ 2026<br>ОТДЕЛ 04', foot:'ЧЕСТНЫЕ РАЗБОРЫ' }
  };

  function defs(id, hues, tone){
    var g = '';
    hues.forEach(function(h, i){
      g += '<radialGradient id="' + id + 'p' + i + '" cx="50%" cy="42%" r="65%">' +
           '<stop offset="0%" stop-color="#FFFFFF" stop-opacity=".95"/>' +
           '<stop offset="34%" stop-color="' + h + '" stop-opacity=".8"/>' +
           '<stop offset="100%" stop-color="' + h + '" stop-opacity=".06"/></radialGradient>';
      g += '<linearGradient id="' + id + 'm' + i + '" x1="0" y1="0" x2="1" y2="1">' +
           '<stop offset="0%" stop-color="#FFFFFF" stop-opacity=".9"/>' +
           '<stop offset="45%" stop-color="' + h + '" stop-opacity=".75"/>' +
           '<stop offset="100%" stop-color="#0B0B0E" stop-opacity=".55"/></linearGradient>';
    });
    g += '<filter id="' + id + 'glow" x="-60%" y="-60%" width="220%" height="220%">' +
         '<feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
    return '<defs>' + g + '</defs>';
  }

  function bloom(cx, cy, r, id, hi, petals, metal){
    var s = '<g filter="url(#' + id + 'glow)">';
    for (var i = 0; i < petals; i++){
      var a = (360 / petals) * i + (i % 2 ? 8 : 0);
      var fill = metal ? 'url(#' + id + 'm' + (i % 3) + ')' : 'url(#' + id + 'p' + (i % 3) + ')';
      s += '<path d="M0 0 C ' + (r * .34) + ' ' + (-r * .30) + ', ' + (r * .30) + ' ' + (-r * .86) + ', 0 ' + (-r) +
           ' C ' + (-r * .30) + ' ' + (-r * .86) + ', ' + (-r * .34) + ' ' + (-r * .30) + ', 0 0 Z" fill="' + fill +
           '" opacity="' + (metal ? .8 : .62) + '" transform="translate(' + cx + ' ' + cy + ') rotate(' + a + ')"/>';
      s += '<path d="M0 0 L0 ' + (-r * .92) + '" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1" transform="translate(' + cx + ' ' + cy + ') rotate(' + a + ')"/>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .16) + '" fill="url(#' + id + 'p' + hi + ')" opacity=".95"/>';
    for (var k = 0; k < 10; k++){
      var aa = k * 36 * Math.PI / 180;
      s += '<circle cx="' + (cx + Math.cos(aa) * r * .24) + '" cy="' + (cy + Math.sin(aa) * r * .24) + '" r="2.2" fill="#FFFFFF" opacity=".8"/>';
    }
    return s + '</g>';
  }

  function art(key, id, hues, tone){
    var R = rng(key.length * 977 + 13);
    var s = '<svg viewBox="0 0 620 620" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" aria-hidden="true">' + defs(id, hues, tone);
    if (key === 'chrome' || key === 'bloom'){
      s += bloom(300, 330, 210, id, 0, 12, key === 'chrome');
      s += bloom(452, 208, 132, id, 1, 10, key === 'chrome');
      s += bloom(430, 452, 118, id, 2, 10, key === 'chrome');
      s += '<g stroke="' + hues[1] + '" stroke-opacity=".5" fill="none">' +
           '<circle cx="150" cy="240" r="46"/><circle cx="520" cy="330" r="30"/><circle cx="200" cy="480" r="24"/></g>';
    } else if (key === 'glitch'){
      s += '<g opacity=".9"><ellipse cx="310" cy="270" rx="150" ry="180" fill="#B9B6AF"/>' +
           '<ellipse cx="310" cy="250" rx="120" ry="150" fill="#8E8B85"/>' +
           '<rect x="240" y="400" width="140" height="150" fill="#A5A29B"/></g>';
      for (var i = 0; i < 46; i++){
        var y = 40 + R() * 540, w = 60 + R() * 380, x = 40 + R() * 300, h = 3 + R() * 22;
        var c = hues[i % 2 === 0 ? 0 : 1];
        s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '" opacity="' + (.25 + R() * .55) + '"/>';
        if (i % 4 === 0) s += '<rect x="' + (x + 18) + '" y="' + (y + h + 3) + '" width="' + (w * .5) + '" height="2" fill="' + hues[2] + '" opacity=".6"/>';
      }
      s += '<g stroke="' + hues[0] + '" stroke-opacity=".65" fill="none"><circle cx="150" cy="180" r="40"/><circle cx="480" cy="420" r="34"/></g>';
    } else {
      s += '<g fill="none" stroke="' + hues[0] + '" stroke-opacity=".55">';
      for (var r = 40; r <= 240; r += 40) s += '<circle cx="310" cy="310" r="' + r + '"/>';
      for (var a = 0; a < 24; a++){
        var ang = a * 15 * Math.PI / 180;
        s += '<line x1="310" y1="310" x2="' + (310 + Math.cos(ang) * 240) + '" y2="' + (310 + Math.sin(ang) * 240) + '"/>';
      }
      s += '</g>';
      s += bloom(310, 310, 150, id, 1, 8, false);
      for (var b = 0; b < 14; b++){
        var yy = 60 + R() * 500;
        s += '<rect x="' + (60 + R() * 200) + '" y="' + yy + '" width="' + (120 + R() * 300) + '" height="' + (2 + R() * 8) + '" fill="' + hues[b % 2] + '" opacity="' + (.3 + R() * .4) + '"/>';
      }
      s += '<g stroke="' + hues[2] + '" stroke-opacity=".6" fill="none"><circle cx="140" cy="160" r="36"/><circle cx="500" cy="440" r="28"/></g>';
    }
    return s + '</svg>';
  }

  function scratches(id, tone){
    var R = rng(4242), s = '<svg class="poster-scratches" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">';
    var c = tone === 'light' ? '#3F3F46' : '#FFFFFF';
    for (var i = 0; i < 14; i++){
      var x = R() * 100, y = R() * 100, len = 4 + R() * 16, ang = R() * 180;
      s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + Math.cos(ang) * len) + '" y2="' + (y + Math.sin(ang) * len) + '" stroke="' + c + '" stroke-opacity="' + (.08 + R() * .16) + '" stroke-width=".12"/>';
    }
    return s + '</svg>';
  }

  function render(host){
    var key = host.getAttribute('data-poster');
    var v = V[key]; if (!v) return;
    var mode = host.getAttribute('data-mode') || (host.classList.contains('poster-plate') ? 'plate' : host.classList.contains('poster-layer') ? 'layer' : 'header');
    host.classList.add('poster-host');
    host.setAttribute('data-tone', v.tone);
    var id = 'pg' + key;
    var mesh = 'radial-gradient(58% 62% at 74% 34%, ' + v.hues[0] + '26, transparent 70%),' +
               'radial-gradient(44% 48% at 16% 82%, ' + v.hues[1] + '1f, transparent 72%),' +
               'linear-gradient(160deg, ' + v.bg[0] + ', ' + v.bg[1] + ')';
    var scrim = v.tone === 'light'
      ? 'linear-gradient(180deg, rgba(233,231,226,.5), rgba(233,231,226,.2) 40%, rgba(233,231,226,.86))'
      : 'linear-gradient(180deg, rgba(5,5,5,.42), rgba(5,5,5,.18) 40%, rgba(5,5,5,.82))';
    var ann = '<svg class="poster-ann" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      '<g fill="none" stroke="' + v.ann + '" stroke-opacity=".8" stroke-width=".18">' +
      '<circle cx="70" cy="30" r="7"/><circle cx="86" cy="52" r="4.5"/><circle cx="60" cy="72" r="5.5"/>' +
      '<path d="M70 37 L64 52 L52 56"/><path d="M86 56 L80 66"/></g>' +
      '<g font-family="IBM Plex Mono, monospace" font-size="2.2" fill="' + v.ann + '" opacity=".9">' +
      '<text x="63" y="24">SIG 99.2%</text><text x="80" y="46">OBJ-0' + v.num.slice(1) + '</text><text x="52" y="82">LAT 55.75</text></g></svg>';
    var html = '<div class="poster" aria-hidden="true">' +
      '<div class="poster-base" style="background:' + mesh + '"></div>' +
      scratches(id, v.tone) +
      '<div class="poster-word" style="color:' + v.hues[0] + '"><span class="fill" style="color:' + v.hues[0] + '">' + v.word + '</span><span class="line" style="color:' + v.ann + '">' + v.word + '</span></div>' +
      '<div class="poster-art">' + art(v.motif, id, v.hues, v.tone) + '</div>' +
      ann +
      '<div class="poster-grain"></div>' +
      '<div class="poster-micro top">' + v.microTop + '</div>' +
      '<div class="poster-micro tr">' + v.tr + '</div>' +
      '<div class="poster-micro rail">' + v.microRail + '</div>' +
      '<div class="poster-num">' + v.num + '<small>26</small></div>' +
      '<span class="poster-plus" style="left:8%;top:44%">+</span>' +
      '<span class="poster-plus" style="right:10%;top:20%">+</span>' +
      '<span class="poster-plus" style="left:44%;bottom:18%">+</span>' +
      '<div class="poster-foot">' + v.foot + '</div>' +
      '<div class="poster-scrim" style="background:' + scrim + '"></div>' +
      '</div>';
    host.insertAdjacentHTML('afterbegin', html);
    if (mode === 'layer') host.classList.add('poster-layer');
  }

  function init(){ document.querySelectorAll('[data-poster]').forEach(render); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.MOSPoster = { variants: V, render: render };
})();