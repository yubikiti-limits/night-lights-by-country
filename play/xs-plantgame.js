/* Xsciens — Plant Finder / 工場当て (WorldMAP PLAY)
   Embed: <div id="xs-plantgame"></div><script src=".../xs-plantgame.js" defer></script>
   Data: Xsciens World Semiconductor Fab Map and World Auto Plant Map. */
(function () {
  var root = document.getElementById('xs-plantgame');
  if (!root) return;
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/xs-plantgame\.js.*$/, '');
  var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var startMode = root.getAttribute('data-mode');   // 'semi' or 'auto' on the map pages; empty on the games page
  var T = EN ? {
    title: 'Plant Finder', sub: 'Whose factory is this? 4 quick rounds.',
    semi: 'Chip fabs', auto: 'Car plants', easy: 'Easy (city & country shown)', hard: 'Hard (map only)',
    q: 'Which company runs this site?', round: 'Round', score: 'Score', next: 'Next →', result: 'See result →',
    ok: 'Correct!', ng: 'Not quite —', it: 'it is', again: 'Play again', best: 'Best', share: 'Share',
    copy: 'Copy', copied: 'Copied', list: 'All plants of this company →', map: 'Open the map →',
    types: {L: 'Logic fab', M: 'Memory fab', P: 'Back-end / packaging', S: 'Analog, power & specialty', v: 'Vehicle assembly', p: 'Powertrain', b: 'Battery', a: 'Parts & stamping'},
    st: ['Operating', 'Under construction', 'Planned'], since: 'since',
    titles: [[4, 'Plant Master'], [3, 'Sharp Analyst'], [2, 'Shop-floor Trainee'], [1, 'Lost Rookie'], [0, 'Holding the Map Upside Down']],
    src: 'Data: Xsciens World Semiconductor Fab Map and World Auto Plant Map (company announcements, Wikipedia).',
    mapUrl: {semi: '/en/semi-fab-map-en/', auto: '/en/auto-plant-map-en/'}
  } : {
    title: '工場当て', sub: 'この工場はどの会社？ 全4問。',
    semi: '半導体工場', auto: '自動車工場', easy: 'かんたん（都市と国を表示）', hard: 'むずかしい（地図だけ）',
    q: 'この拠点を持つ会社は？', round: '問', score: '正解', next: '次へ →', result: '結果を見る →',
    ok: '正解！', ng: '残念、', it: 'でした', again: 'もう一度', best: '最高', share: 'シェア',
    copy: 'コピー', copied: 'コピーしました', list: 'この会社の工場一覧 →', map: '地図で見る →',
    types: {L: 'ロジック', M: 'メモリ', P: '後工程・パッケージ', S: 'アナログ・パワーなど', v: '完成車の組立', p: 'エンジン・駆動系', b: '電池', a: '部品・プレス'},
    st: ['稼働中', '建設中', '計画中'], since: '',
    titles: [[4, '工場マスター'], [3, '敏腕アナリスト'], [2, '現場見習い'], [1, '迷子の新人'], [0, '地図を逆さに持つ人']],
    src: 'データ: Xsciens の世界の半導体工場マップ・世界の自動車拠点マップ（各社の発表、Wikipedia など）。',
    mapUrl: {semi: '/semi-fab-map/', auto: '/auto-plant-map/'}
  };

  var css = '#xs-plantgame{--b:#05080f;--p:#0d1222;--l:#232b44;--i:#e9ecf4;--m:#97a0b8;--g:#ffc35a;--ok:#3ddc84;--ng:#ff7a6b;background:var(--b);color:var(--i);border-radius:12px;padding:14px;font-size:15px;line-height:1.5;max-width:760px;margin:0 auto}' +
    '#xs-plantgame *{box-sizing:border-box}' +
    '#xs-plantgame h3{margin:0;font-size:22px;line-height:1.2}' +
    '#xs-plantgame .pg-sub{color:var(--m);margin:2px 0 10px;font-size:14px}' +
    '#xs-plantgame .pg-bar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}' +
    '#xs-plantgame .pg-seg{display:flex;flex-wrap:wrap;background:var(--p);border:1px solid var(--l);border-radius:10px;padding:3px}' +
    '#xs-plantgame .pg-seg button{background:none;border:0;border-radius:8px;padding:8px 12px;min-height:40px;color:var(--m);font:inherit;font-size:14px;cursor:pointer}' +
    '#xs-plantgame .pg-seg button[aria-pressed=true]{background:#1e2742;color:var(--i)}' +
    '#xs-plantgame .pg-top{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:var(--m);margin-bottom:6px}' +
    '#xs-plantgame .pg-dots{display:flex;gap:4px}#xs-plantgame .pg-dots i{width:10px;height:10px;border-radius:50%;background:#1e2742;display:block}' +
    '#xs-plantgame .pg-dots i.o{background:var(--ok)}#xs-plantgame .pg-dots i.x{background:var(--ng)}#xs-plantgame .pg-dots i.c{outline:2px solid var(--g)}' +
    '#xs-plantgame svg{display:block;width:100%;height:auto;aspect-ratio:16/9;background:#04070d;border:1px solid var(--l);border-radius:10px}' +
    '#xs-plantgame .pg-hint{margin:8px 0 4px;font-size:15px}#xs-plantgame .pg-hint b{color:var(--g)}' +
    '#xs-plantgame .pg-q{font-weight:700;margin:6px 0}' +
    '#xs-plantgame .pg-ch{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '#xs-plantgame .pg-ch button{background:var(--p);border:1px solid var(--l);border-radius:10px;color:var(--i);font:inherit;padding:12px 10px;min-height:48px;cursor:pointer;text-align:center}' +
    '#xs-plantgame .pg-ch button:hover:not(:disabled){border-color:#4a5a90}' +
    '#xs-plantgame .pg-ch button.ok{border-color:var(--ok);background:#0f2a1d}#xs-plantgame .pg-ch button.ng{border-color:var(--ng);background:#2d1414}' +
    '#xs-plantgame .pg-fb{margin-top:10px;padding:10px 12px;background:var(--p);border-radius:10px;border:1px solid var(--l);display:none}' +
    '#xs-plantgame .pg-fb .h{font-weight:700}#xs-plantgame .pg-fb .h.ok{color:var(--ok)}#xs-plantgame .pg-fb .h.ng{color:var(--ng)}' +
    '#xs-plantgame .pg-fb p{margin:4px 0;color:var(--m);font-size:14px}#xs-plantgame a{color:var(--g)}' +
    '#xs-plantgame .pg-act{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}' +
    '#xs-plantgame .pg-btn{text-decoration:none;display:inline-flex;align-items:center;background:var(--g);color:#1b1200;border:0;border-radius:10px;padding:10px 16px;font:inherit;font-weight:700;min-height:44px;cursor:pointer}' +
    '#xs-plantgame .pg-btn.s{background:var(--p);color:var(--i);border:1px solid var(--l);font-weight:400}' +
    '#xs-plantgame .pg-res{text-align:center;padding:10px 0}#xs-plantgame .pg-res .n{font-size:44px;font-weight:800;color:var(--g);line-height:1.1}' +
    '#xs-plantgame .pg-res .t{font-size:20px;font-weight:700;margin:4px 0}#xs-plantgame .pg-res .act{justify-content:center}' +
    '#xs-plantgame .pg-src{font-size:12px;color:var(--m);margin:10px 0 0}' +
    '@keyframes pgp{0%{r:3}70%{r:12;opacity:0}100%{r:12;opacity:0}}#xs-plantgame .pulse{animation:pgp 1.6s ease-out infinite}' +
    '@media(prefers-reduced-motion:reduce){#xs-plantgame .pulse{animation:none}}' +
    '@media(max-width:480px){#xs-plantgame .pg-ch{grid-template-columns:1fr}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  root.innerHTML = '<h3>' + T.title + '</h3><p class="pg-sub">' + T.sub + '</p>' +
    '<div class="pg-bar"><div class="pg-seg" data-g="mode"><button data-v="semi">' + T.semi + '</button><button data-v="auto">' + T.auto + '</button></div>' +
    '<div class="pg-seg" data-g="lv"><button data-v="easy">' + T.easy + '</button><button data-v="hard">' + T.hard + '</button></div></div>' +
    '<div class="pg-body"></div><p class="pg-src">' + T.src + '</p>';
  var body = root.querySelector('.pg-body');

  var D = null, LAND = null, mode = startMode || store('xs-pg-mode') || 'semi', lv = store('xs-pg-lv') || 'easy';
  var G = null, N = 4;
  function seg(g, v) { root.querySelectorAll('[data-g=' + g + '] button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === v); }); }
  root.querySelectorAll('[data-g] button').forEach(function (b) {
    b.onclick = function () {
      var g = b.parentNode.dataset.g;
      if (g === 'mode') { mode = b.dataset.v; store('xs-pg-mode', mode); } else { lv = b.dataset.v; store('xs-pg-lv', lv); }
      seg('mode', mode); seg('lv', lv); start();
    };
  });
  seg('mode', mode); seg('lv', lv);

  Promise.all([fetch(BASE + 'plant-data.json').then(function (r) { return r.json(); }), fetch(BASE + 'land.json').then(function (r) { return r.json(); })])
    .then(function (a) { D = a[0]; LAND = a[1].map(function (d) { return '<path d="' + d + '"/>'; }).join(''); start(); });

  function makers() { return mode === 'semi' ? D.sm : D.am; }
  function list() { return mode === 'semi' ? D.semi : D.auto; }
  function cname(cc) { var c = D.cn[cc]; return c ? (EN ? c[0] : c[1]) : cc; }
  function mname(k) { var m = makers()[k]; return m ? (EN ? m[0] : m[1]) : k; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function start() {
    if (!D) return;
    var L = list(), used = {}, qs = [];
    // spread the questions across companies: one per company per game
    var per = {};
    var order = shuffle(L.slice());
    for (var i = 0; i < order.length && qs.length < N; i++) {
      var s = order[i], k = s[0];
      if (per[k]) continue;
      if (lv === 'easy' && !s[4]) continue;
      per[k] = (per[k] || 0) + 1; qs.push(s);
    }
    G = {qs: qs, i: 0, score: 0, marks: []};
    ask();
  }
  function choices(s) {
    var L = list(), same = {}, all = Object.keys(makers()), c = [s[0]];
    L.forEach(function (x) { if (x[1] === s[1] && x[0] !== s[0]) same[x[0]] = 1; });
    var pool = shuffle(Object.keys(same));
    // in "hard", pick rivals from the same country first; in "easy", mix in others so the city clue matters
    if (lv === 'easy') pool = pool.slice(0, 1);
    pool.concat(shuffle(all)).forEach(function (k) { if (c.length < 4 && c.indexOf(k) < 0 && makers()[k]) c.push(k); });
    return shuffle(c);
  }
  function mapSvg(s) {
    var w = mode === 'semi' ? 230 : 260, h = w * 9 / 16, x = Math.max(0, Math.min(960 - w, s[5] - w / 2)), y = Math.max(0, Math.min(500 - h, s[6] - h / 2));
    var dots = list().map(function (q) {
      if (q === s || Math.abs(q[5] - s[5]) > w || Math.abs(q[6] - s[6]) > w) return '';
      return '<circle cx="' + q[5] + '" cy="' + q[6] + '" r="1" fill="#6d7aa6" fill-opacity=".55"/>';
    }).join('');
    var r = w / 240;
    return '<svg viewBox="' + x.toFixed(1) + ' ' + y.toFixed(1) + ' ' + w + ' ' + h.toFixed(1) + '" role="img" aria-label="map">' +
      '<g fill="#18203a" stroke="#34406a" stroke-width="' + (0.35 * r).toFixed(2) + '">' + LAND + '</g>' + dots +
      '<circle class="pulse" cx="' + s[5] + '" cy="' + s[6] + '" r="3" fill="none" stroke="#ffc35a" stroke-width="' + (0.6 * r).toFixed(2) + '"/>' +
      '<circle cx="' + s[5] + '" cy="' + s[6] + '" r="' + (2.2 * r).toFixed(2) + '" fill="#ffc35a" stroke="#05080f" stroke-width="' + (0.5 * r).toFixed(2) + '"/></svg>';
  }
  function dots() {
    var h = '';
    for (var i = 0; i < N; i++) h += '<i class="' + (G.marks[i] === 1 ? 'o' : G.marks[i] === 0 ? 'x' : (i === G.i ? 'c' : '')) + '"></i>';
    return h;
  }
  function ask() {
    if (G.i >= G.qs.length) return result();
    var s = G.qs[G.i], ch = choices(s);
    var hint = lv === 'easy' ? '<p class="pg-hint">📍 <b>' + esc(s[4]) + '</b>, ' + esc(cname(s[1])) + ' · ' + esc(T.types[s[2]] || '') + '</p>' : '';
    body.innerHTML = '<div class="pg-top"><span>' + (EN ? T.round + ' ' + (G.i + 1) + '/' + N : '第' + (G.i + 1) + T.round + ' / ' + N) + '</span><span class="pg-dots">' + dots() + '</span><span>' + T.score + ' ' + G.score + '</span></div>' +
      mapSvg(s) + hint + '<p class="pg-q">' + T.q + '</p><div class="pg-ch">' +
      ch.map(function (k) { return '<button data-k="' + esc(k) + '">' + esc(mname(k)) + '</button>'; }).join('') + '</div><div class="pg-fb"></div>';
    body.querySelectorAll('.pg-ch button').forEach(function (b) { b.onclick = function () { answer(s, b.dataset.k); }; });
  }
  function link(k) {
    var slug = makers()[k] && makers()[k][2]; if (!slug) return '';
    var kind = mode === 'semi' ? 'fab' : 'plant';
    return EN ? '/en/' + slug + '-' + kind + '-locations/' : '/' + slug + '-' + kind + '-locations-ja/';
  }
  function answer(s, k) {
    var ok = k === s[0];
    if (ok) G.score++;
    G.marks[G.i] = ok ? 1 : 0;
    body.querySelectorAll('.pg-ch button').forEach(function (b) {
      b.disabled = true;
      if (b.dataset.k === s[0]) b.classList.add('ok'); else if (b.dataset.k === k) b.classList.add('ng');
    });
    var stt = T.st[s[7]] + (s[8] ? (EN ? ' (' + T.since + ' ' + s[8] + ')' : '（' + s[8] + '年〜）') : '');
    var u = link(s[0]);
    var fb = body.querySelector('.pg-fb');
    fb.innerHTML = '<div class="h ' + (ok ? 'ok' : 'ng') + '">' + (ok ? T.ok : (EN ? T.ng + ' ' + T.it + ' ' + esc(mname(s[0])) : T.ng + esc(mname(s[0])) + T.it)) + '</div>' +
      '<p><b>' + esc(s[3]) + '</b> — ' + esc(s[4] ? s[4] + ', ' : '') + esc(cname(s[1])) + '</p>' +
      '<p>' + esc(T.types[s[2]] || '') + ' · ' + esc(stt) + '</p>' +
      (u ? '<p><a href="' + u + '">' + T.list + '</a></p>' : '') +
      '<div class="pg-act"><button class="pg-btn">' + (G.i === N - 1 ? T.result : T.next) + '</button></div>';
    fb.style.display = 'block';
    body.querySelector('.pg-top .pg-dots').innerHTML = dots();
    fb.querySelector('.pg-btn').onclick = function () { G.i++; ask(); };
    fb.querySelector('.pg-btn').focus({preventScroll: true});
  }
  function title(n) { for (var i = 0; i < T.titles.length; i++) if (n >= T.titles[i][0]) return T.titles[i][1]; return ''; }
  function result() {
    var key = 'xs-pg-best4-' + mode + '-' + lv, best = Math.max(+(store(key) || 0), G.score); store(key, best);
    var tt = title(G.score), label = (mode === 'semi' ? T.semi : T.auto) + ' · ' + (lv === 'easy' ? T.easy.split(/[（(]/)[0].trim() : T.hard.split(/[（(]/)[0].trim());
    var text = (EN ? T.title + ' [' + label + '] ' + G.score + '/' + N + ' 🏭 ' + tt + ' #Xsciens' : T.title + '【' + label + '】' + G.score + '/' + N + ' 🏭 称号「' + tt + '」 #Xsciens');
    var url = location.href.split('#')[0];
    body.innerHTML = '<div class="pg-res"><div class="pg-dots" style="justify-content:center;margin-bottom:8px">' + dots() + '</div>' +
      '<div class="n">' + G.score + ' / ' + N + '</div><div class="t">' + esc(tt) + '</div><p class="pg-sub">' + esc(label) + ' · ' + T.best + ' ' + best + '/' + N + '</p>' +
      '<div class="pg-act act"><button class="pg-btn" data-a="again">' + T.again + '</button>' +
      '<a class="pg-btn s" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url) + '">X</a>' +
      '<a class="pg-btn s" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '">Facebook</a>' +
      '<button class="pg-btn s" data-a="copy">' + T.copy + '</button>' +
      '<a class="pg-btn s" href="' + T.mapUrl[mode] + '">' + T.map + '</a></div></div>';
    body.querySelector('[data-a=again]').onclick = start;
    body.querySelector('[data-a=copy]').onclick = function () {
      var b = this; try { navigator.clipboard.writeText(text + ' ' + url).then(function () { b.textContent = T.copied; }); } catch (e) {}
    };
  }
})();
