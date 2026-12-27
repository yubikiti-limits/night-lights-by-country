/* Xsciens — Night Lights: Higher or Lower (WorldMAP PLAY)
   Embed: <div id="xs-nlhl"></div><script src=".../xs-nlhl.js" defer></script>
   Data: Earth Observation Group VIIRS annual night lights (VNL v2), summed by country by Xsciens; World Bank population. */
(function () {
  var root = document.getElementById('xs-nlhl');
  if (!root) return;
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/xs-nlhl\.js.*$/, '');
  var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = EN ? {
    title: 'Night Lights: Higher or Lower', sub: 'Which country shines more? Keep the streak going.',
    modes: {t: 'Total light 2025', p: 'Per person 2025', g: 'Growth 2012→2025'},
    unit: {t: 'MW/sr', p: 'W/sr per 1,000 people', g: '× since 2012'},
    vs: 'vs', more: '▲ More', less: '▼ Less', q: function (a) { return 'Does it have more or less than ' + a + '?'; },
    streak: 'Streak', best: 'Best', ok: 'Correct!', ng: 'Game over', next: 'Next →', again: 'Play again', copy: 'Copy', copied: 'Copied',
    rank: function (r, n) { return 'No. ' + r + ' of ' + n; }, map: 'Explore the night-lights map →',
    g2: function (a, b) { return a + ' → ' + b + ' MW/sr'; },
    src: 'Data: Earth Observation Group (VIIRS annual night lights, v2), summed by country by Xsciens; population: World Bank. Countries with 2 million people or more.',
    mapUrl: '/en/night-lights-map-en/'
  } : {
    title: '夜の明かり Higher or Lower', sub: 'どちらの国が明るい？ 連続正解を目指そう。',
    modes: {t: '光の量（2025年）', p: '一人あたり（2025年）', g: '伸び（2012→2025年）'},
    unit: {t: 'MW/sr', p: 'W/sr（千人あたり）', g: '倍（2012年比）'},
    vs: 'vs', more: '▲ 多い', less: '▼ 少ない', q: function (a) { return a + 'より多い？ 少ない？'; },
    streak: '連続正解', best: '最高', ok: '正解！', ng: 'ゲームオーバー', next: '次へ →', again: 'もう一度', copy: 'コピー', copied: 'コピーしました',
    rank: function (r, n) { return n + 'か国中 ' + r + '位'; }, map: '夜の明かりマップで見る →',
    g2: function (a, b) { return a + ' → ' + b + ' MW/sr'; },
    src: 'データ: Earth Observation Group（VIIRS 年次夜間光 v2）を Xsciens が国別に合計、人口は世界銀行。人口200万人以上の国。',
    mapUrl: '/night-lights-map/'
  };
  var css = '#xs-nlhl{--b:#05080f;--p:#0d1222;--l:#232b44;--i:#e9ecf4;--m:#97a0b8;--g:#ffc35a;--ok:#3ddc84;--ng:#ff7a6b;background:var(--b);color:var(--i);border-radius:12px;padding:14px;font-size:15px;line-height:1.5;max-width:760px;margin:0 auto}' +
    '#xs-nlhl *{box-sizing:border-box}#xs-nlhl h3{margin:0;font-size:22px;line-height:1.2}' +
    '#xs-nlhl .hl-sub{color:var(--m);margin:2px 0 10px;font-size:14px}' +
    '#xs-nlhl .hl-seg{display:inline-flex;flex-wrap:wrap;background:var(--p);border:1px solid var(--l);border-radius:10px;padding:3px;margin-bottom:10px}' +
    '#xs-nlhl .hl-seg button{background:none;border:0;border-radius:8px;padding:8px 12px;min-height:40px;color:var(--m);font:inherit;font-size:14px;cursor:pointer}' +
    '#xs-nlhl .hl-seg button[aria-pressed=true]{background:#1e2742;color:var(--i)}' +
    '#xs-nlhl .hl-top{display:flex;justify-content:space-between;color:var(--m);font-size:14px;margin-bottom:6px}#xs-nlhl .hl-top b{color:var(--g);font-size:18px}' +
    '#xs-nlhl .hl-cards{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:stretch}' +
    '#xs-nlhl .hl-vs{align-self:center;color:var(--m);font-weight:700}' +
    '#xs-nlhl .hl-c{background:var(--p);border:1px solid var(--l);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}' +
    '#xs-nlhl .hl-c canvas{display:block;width:100%;aspect-ratio:16/10;background:#04070d}' +
    '#xs-nlhl .hl-c .in{padding:8px 10px;text-align:center}#xs-nlhl .hl-c .nm{font-weight:700;font-size:17px}' +
    '#xs-nlhl .hl-c .v{font-size:24px;font-weight:800;color:var(--g);line-height:1.2}#xs-nlhl .hl-c .u{font-size:12px;color:var(--m)}' +
    '#xs-nlhl .hl-c .r{font-size:12px;color:var(--m);margin-top:2px}' +
    '#xs-nlhl .hl-c.ok{border-color:var(--ok)}#xs-nlhl .hl-c.ng{border-color:var(--ng)}' +
    '#xs-nlhl .hl-q{text-align:center;margin:10px 0 6px}#xs-nlhl .hl-ab{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}' +
    '#xs-nlhl .hl-btn{background:var(--g);color:#1b1200;border:0;border-radius:10px;padding:11px 20px;font:inherit;font-weight:700;min-height:46px;min-width:120px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}' +
    '#xs-nlhl .hl-btn.s{background:var(--p);color:var(--i);border:1px solid var(--l);font-weight:400;min-width:0}' +
    '#xs-nlhl .hl-msg{text-align:center;min-height:24px;margin-top:8px;font-weight:700}#xs-nlhl .hl-msg.ok{color:var(--ok)}#xs-nlhl .hl-msg.ng{color:var(--ng)}' +
    '#xs-nlhl .hl-src{font-size:12px;color:var(--m);margin:10px 0 0}#xs-nlhl a{color:var(--g)}' +
    '@media(max-width:520px){#xs-nlhl .hl-cards{grid-template-columns:1fr}#xs-nlhl .hl-vs{text-align:center}#xs-nlhl .hl-c canvas{aspect-ratio:16/7}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  root.innerHTML = '<h3>' + T.title + '</h3><p class="hl-sub">' + T.sub + '</p>' +
    '<div class="hl-seg">' + ['t', 'p', 'g'].map(function (k) { return '<button data-m="' + k + '">' + T.modes[k] + '</button>'; }).join('') + '</div>' +
    '<div class="hl-body"></div><p class="hl-src">' + T.src + '</p>';
  var body = root.querySelector('.hl-body');
  var C = null, IMG = null, mode = store('xs-hl-mode') || 't', S = null;
  function setMode(m) { mode = m; store('xs-hl-mode', m); root.querySelectorAll('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === m); }); start(); }
  root.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { setMode(b.dataset.m); }; });

  fetch(BASE + 'nl-hl-data.json').then(function (r) { return r.json(); }).then(function (d) {
    C = d.map(function (x) { return {cc: x[0], en: x[1], ja: x[2], l12: x[3], l25: x[4], pc: x[5], pop: x[6], bb: x[7]}; });
    var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function () { IMG = im; drawAll(); }; im.src = BASE + '../hires/globe_2025.jpg';
    setMode(mode);
  });
  function val(c, m) { m = m || mode; return m === 't' ? c.l25 : m === 'p' ? c.pc : c.l25 / c.l12; }
  function fmt(v) { return mode === 'g' ? v.toFixed(2) : v >= 100 ? Math.round(v).toLocaleString() : v >= 10 ? v.toFixed(1) : v.toFixed(2); }
  function nm(c) { return EN ? c.en : c.ja; }
  function rankOf(c) { var v = val(c), r = 1; C.forEach(function (x) { if (val(x) > v) r++; }); return r; }
  function flag(cc) { return cc.length === 2 ? String.fromCodePoint(0x1F1E6 + cc.charCodeAt(0) - 65, 0x1F1E6 + cc.charCodeAt(1) - 65) : ''; }
  function pick(a) {
    for (var t = 0; t < 200; t++) {
      var c = C[Math.floor(Math.random() * C.length)];
      if (c === a || S.seen[c.cc]) continue;
      var r = val(c) / val(a);
      if (r > .96 && r < 1.04) continue;   // too close to call
      return c;
    }
    return C[Math.floor(Math.random() * C.length)];
  }
  function start() {
    if (!C) return;
    S = {seen: {}, n: 0};
    S.a = C[Math.floor(Math.random() * C.length)]; S.seen[S.a.cc] = 1;
    S.b = pick(S.a); S.seen[S.b.cc] = 1;
    render(false);
  }
  function card(c, show, cls) {
    return '<div class="hl-c ' + (cls || '') + '"><canvas width="320" height="200" data-cc="' + c.cc + '"></canvas><div class="in">' +
      '<div class="nm">' + flag(c.cc) + ' ' + esc(nm(c)) + '</div>' +
      '<div class="v">' + (show ? fmt(val(c)) : '?') + '</div><div class="u">' + T.unit[mode] + '</div>' +
      (show ? '<div class="r">' + T.rank(rankOf(c), C.length) + (mode === 'g' ? ' · ' + T.g2(c.l12, c.l25) : '') + '</div>' : '') + '</div></div>';
  }
  function render(reveal, ok) {
    var best = +(store('xs-hl-best-' + mode) || 0);
    body.innerHTML = '<div class="hl-top"><span>' + T.streak + ' <b>' + S.n + '</b></span><span>' + T.best + ' ' + best + '</span></div>' +
      '<div class="hl-cards">' + card(S.a, true) + '<div class="hl-vs">' + T.vs + '</div>' + card(S.b, reveal, reveal ? (ok ? 'ok' : 'ng') : '') + '</div>' +
      (reveal ? '' : '<p class="hl-q">' + esc(T.q(nm(S.a))) + '</p><div class="hl-ab"><button class="hl-btn" data-a="1">' + T.more + '</button><button class="hl-btn" data-a="-1">' + T.less + '</button></div>') +
      '<div class="hl-msg"></div><div class="hl-ab hl-after"></div>';
    drawAll();
    body.querySelectorAll('[data-a]').forEach(function (b) { b.onclick = function () { guess(+b.dataset.a); }; });
  }
  function guess(dir) {
    var d = val(S.b) - val(S.a), ok = d === 0 || (d > 0) === (dir > 0);
    render(true, ok);
    var msg = body.querySelector('.hl-msg'), aft = body.querySelector('.hl-after');
    if (ok) {
      S.n++;
      var key = 'xs-hl-best-' + mode; if (S.n > +(store(key) || 0)) store(key, S.n);
      msg.className = 'hl-msg ok'; msg.textContent = T.ok;
      aft.innerHTML = '<button class="hl-btn">' + T.next + '</button>';
      aft.firstChild.onclick = function () { S.a = S.b; S.b = pick(S.a); S.seen[S.b.cc] = 1; if (Object.keys(S.seen).length > C.length - 5) S.seen = {}; render(false); };
      aft.firstChild.focus({preventScroll: true});
    } else {
      var best = Math.max(S.n, +(store('xs-hl-best-' + mode) || 0));
      var text = (EN ? T.title + ' [' + T.modes[mode] + '] streak ' + S.n + ' 🌍💡 #Xsciens' : T.title + '【' + T.modes[mode] + '】連続' + S.n + '問正解 🌍💡 #Xsciens');
      var url = location.href.split('#')[0];
      msg.className = 'hl-msg ng'; msg.textContent = T.ng + ' — ' + T.streak + ' ' + S.n + ' (' + T.best + ' ' + best + ')';
      aft.innerHTML = '<button class="hl-btn" data-x="again">' + T.again + '</button>' +
        '<a class="hl-btn s" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url) + '">X</a>' +
        '<a class="hl-btn s" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '">Facebook</a>' +
        '<button class="hl-btn s" data-x="copy">' + T.copy + '</button><a class="hl-btn s" href="' + T.mapUrl + '">' + T.map + '</a>';
      aft.querySelector('[data-x=again]').onclick = start;
      aft.querySelector('[data-x=copy]').onclick = function () { var b = this; try { navigator.clipboard.writeText(text + ' ' + url).then(function () { b.textContent = T.copied; }); } catch (e) {} };
    }
  }
  // night-light thumbnail cropped from the 2025 globe texture (equirectangular)
  function drawAll() {
    if (!IMG) return;
    body.querySelectorAll('canvas[data-cc]').forEach(function (cv) {
      var c = null; for (var i = 0; i < C.length; i++) if (C[i].cc === cv.dataset.cc) { c = C[i]; break; }
      if (!c) return;
      var b = c.bb, cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
      var w = Math.max(8, (b[2] - b[0]) * 1.25), h = Math.max(5, (b[3] - b[1]) * 1.25);
      if (w / h > 1.6) h = w / 1.6; else w = h * 1.6;
      var W = IMG.width, H = IMG.height, sx = (cx - w / 2 + 180) / 360 * W, sy = (90 - cy - h / 2) / 180 * H;
      var g = cv.getContext('2d'); g.fillStyle = '#04070d'; g.fillRect(0, 0, cv.width, cv.height);
      g.filter = 'brightness(1.35)';
      g.drawImage(IMG, sx, sy, w / 360 * W, h / 180 * H, 0, 0, cv.width, cv.height);
      g.filter = 'none';
    });
  }
})();
