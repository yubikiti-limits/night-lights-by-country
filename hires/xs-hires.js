/* Xsciens — world night lights, high-resolution view (NASA Black Marble VNP46A4, 2012 & 2025, ~2 km)
   Embed: <div id="xs-hires"></div><script src=".../xs-hires.js" defer></script> */
(function () {

  // ---- fullscreen helper (also used for the existing country-level maps on the same page) ----
  var EN0 = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var FSL = EN0 ? ['⛶ Full screen', '✕ Exit full screen'] : ['⛶ 全画面', '✕ 全画面を閉じる'];
  (function () {
    var st = document.createElement('style');
    st.textContent = '.xs-fsb{background:rgba(13,18,34,.85);color:#e9ecf4;border:1px solid #2c3656;border-radius:8px;padding:7px 11px;font:inherit;font-size:13px;cursor:pointer;min-height:36px;white-space:nowrap}' +
      '.xs-fsb:hover{border-color:#5a6aa0}.xs-fsb:focus-visible{outline:2px solid #ffc35a;outline-offset:2px}' +
      '.xs-fs-abs{position:absolute;top:8px;right:8px;z-index:30}' +
      '.xs-fs-on{position:fixed!important;inset:0!important;z-index:100000!important;width:100vw!important;max-width:none!important;height:100vh!important;margin:0!important;overflow:auto!important;border-radius:0!important;box-sizing:border-box}' +
      ':fullscreen.xs-fs-t{width:100vw;height:100vh;max-width:none;margin:0;overflow:auto;border-radius:0;box-sizing:border-box}' +
      '.xs-fs-t:fullscreen .grid,.xs-fs-on .grid{grid-template-columns:minmax(0,1fr) 270px}' +
      '@media(max-width:700px){.xs-fs-t:fullscreen .grid,.xs-fs-on .grid{grid-template-columns:1fr}}' +
      '.xs-fs-t:fullscreen .stage canvas,.xs-fs-on .stage canvas{width:100%!important;height:auto!important}';
    document.head.appendChild(st);
  })();
  function addFS(target, host, cls, onChange) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'xs-fsb ' + (cls || ''); b.textContent = FSL[0];
    target.classList.add('xs-fs-t');
    function isOn() { return document.fullscreenElement === target || target.classList.contains('xs-fs-on'); }
    function sync() { b.textContent = isOn() ? FSL[1] : FSL[0]; if (onChange) setTimeout(onChange, 60); }
    b.onclick = function () {
      if (isOn()) {
        if (document.fullscreenElement) document.exitFullscreen(); else { target.classList.remove('xs-fs-on'); document.documentElement.style.overflow = ''; sync(); }
        return;
      }
      if (target.requestFullscreen && document.fullscreenEnabled !== false) {
        target.requestFullscreen().catch(function () { target.classList.add('xs-fs-on'); document.documentElement.style.overflow = 'hidden'; sync(); });
      } else { target.classList.add('xs-fs-on'); document.documentElement.style.overflow = 'hidden'; sync(); }
    };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && target.classList.contains('xs-fs-on')) { target.classList.remove('xs-fs-on'); document.documentElement.style.overflow = ''; sync(); } });
    host.appendChild(b);
    return b;
  }
  function addExisting() {
    document.querySelectorAll('canvas[data-r=cv]').forEach(function (c) {
      var box = c.closest('[id^=xm]'), stage = c.closest('.stage');
      if (!box || !stage || box.querySelector('.xs-fsb')) return;
      addFS(box, stage, 'xs-fs-abs', function () { window.dispatchEvent(new Event('resize')); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addExisting); else addExisting();

  var root = document.getElementById('xs-hires');
  if (!root) return;
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/xs-hires\.js.*$/, '') ||
    'https://cdn.jsdelivr.net/gh/yubikiti-limits/night-lights-by-country@main/hires/';
  var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = EN ? {
    y25: '2025', y12: '2012', cmp: 'Compare', diff: 'Change', flat: 'Map', globe: 'Globe', geo: 'Borders', rot: '⟳ Rotate', sp: ['Slow', 'Medium', 'Fast'], mus: 'Music', tr: ['Night Earth (ambient)', 'Twinkling stars', 'Starlit piano'], play: '▶ Play', stop: '■ Stop', vol: 'Volume', mute: 'Mute', unmute: 'Unmute',
    legY: 'dark → bright (log scale)', up: 'brighter', same: 'about the same', down: 'dimmer',
    places: 'Jump to a region — number = total light in view, 2025 vs 2012', times: '×',
    load: 'Loading the satellite map…',
    names: ['India', 'East Africa', 'Vietnam', 'Bangladesh', 'Eastern China', 'Middle East (Gulf–Iran)', 'Pakistan', 'United States', 'Japan', 'Nile & Egypt', 'Nigeria', 'Western Europe'],
    note: 'NASA Black Marble VNP46A4 (snow-free annual composite), averaged to ~2 km. Gold = brighter, blue = dimmer. Western Europe looks dimmer partly because the satellite barely sees the blue light of white LED street lamps.'
  } : {
    y25: '2025', y12: '2012', cmp: '比べる', diff: '増減', flat: '地図', globe: '地球儀', geo: '国境・陸地', rot: '⟳ 回転', sp: ['ゆっくり', 'ふつう', 'はやい'], mus: '音楽', tr: ['夜の地球（アンビエント）', '星のまたたき', '星空のピアノ'], play: '▶ 再生', stop: '■ 停止', vol: '音量', mute: '消音', unmute: '消音を解除',
    legY: '暗い → 明るい（対数目盛り）', up: '明るくなった', same: 'ほぼ同じ', down: '暗くなった',
    places: '地域へ移動（数字は表示範囲の光の量、2012年に対する2025年の倍率）', times: '倍',
    load: '衛星の地図を読み込んでいます…',
    names: ['インド', '東アフリカ', 'ベトナム', 'バングラデシュ', '中国東部', '中東（湾岸〜イラン）', 'パキスタン', '米国', '日本', 'ナイル川とエジプト', 'ナイジェリア', '西ヨーロッパ'],
    note: 'NASA Black Marble VNP46A4（雪のない時期の年合成）を約2kmに平均。金色は明るくなった所、青は暗くなった所。西ヨーロッパが暗く見えるのは、白色LEDの街灯の青い光を衛星がほとんど拾わない影響も含みます。'
  };
  var P = [[22, 80, 2, 2.31], [2, 36, 2, 4.44], [16, 106, 3, 2.54], [23.7, 90.4, 3, 2.24], [31, 114, 2, 2.11], [31, 48, 2, 2.04],
    [30, 70, 2, 1.85], [38, -96, 1, 1.25], [36, 138, 2, 1.19], [27, 31, 2, 1.04], [9, 8, 2, 1.06], [49, 6, 2, 0.78]];

  var css = '#xs-hires{--xb:#04060f;--xp:#0d1222;--xl:#232b44;--xi:#e9ecf4;--xm:#97a0b8;--xg:#ffc35a;--xu:#5aa8ff;background:var(--xb);color:var(--xi);border-radius:12px;padding:10px;font-size:15px;line-height:1.5}' +
    '#xs-hires *{box-sizing:border-box}' +
    '#xs-hires .xh-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px}' +
    '#xs-hires .xh-seg{display:flex;background:var(--xp);border:1px solid var(--xl);border-radius:10px;padding:3px}' +
    '#xs-hires .xh-seg{flex-wrap:wrap;max-width:100%}' +
    '#xs-hires .xh-seg button{background:none;border:0;border-radius:8px;padding:8px 12px;min-height:42px;color:var(--xm);font:inherit;cursor:pointer;white-space:nowrap}' +
    '#xs-hires .xh-seg button[aria-pressed=true]{background:#1e2742;color:var(--xi)}' +
    '#xs-hires .xh-seg button:disabled{opacity:.4}' +
    '#xs-hires .xh-trk{background:transparent;color:var(--xi);border:0;font:inherit;padding:0 8px;min-height:42px;max-width:270px}' +
    '#xs-hires .xh-trk option{background:#0d1222}' +
    '#xs-hires .xh-vol{display:flex;align-items:center;gap:6px;padding:0 8px;color:var(--xm);font-size:13px}' +
    '#xs-hires .xh-vol input{width:90px;accent-color:#ffc35a}' +
    '#xs-hires .xh-leg{font-size:13px;color:var(--xm);display:flex;gap:12px;flex-wrap:wrap}' +
    '#xs-hires .xh-leg i{display:inline-block;width:26px;height:10px;border-radius:3px;vertical-align:middle;margin-right:5px}' +
    '#xs-hires .xh-stage{position:relative}' +
    '#xs-hires .xh-map,#xs-hires .xh-globe{height:min(70vh,620px);border-radius:10px;background:#04060f;border:1px solid var(--xl);overflow:hidden}' +
    '#xs-hires .xh-globe{display:none;touch-action:none;cursor:grab}' +
    '#xs-hires:fullscreen .xh-map,#xs-hires:fullscreen .xh-globe,#xs-hires.xs-fs-on .xh-map,#xs-hires.xs-fs-on .xh-globe{height:calc(100vh - 140px)}' +
    '#xs-hires:fullscreen .xh-ph,#xs-hires:fullscreen .xh-pl,#xs-hires:fullscreen .xh-note,#xs-hires.xs-fs-on .xh-ph,#xs-hires.xs-fs-on .xh-pl,#xs-hires.xs-fs-on .xh-note{display:none}' +
    '#xs-hires .leaflet-container{background:#04060f;font:inherit}' +
    '#xs-hires .leaflet-control-attribution{background:rgba(4,6,15,.7)!important;color:var(--xm)!important;font-size:11px}' +
    '#xs-hires .leaflet-bar a{background:#111830!important;color:var(--xi)!important;border-color:var(--xl)!important}' +
    '#xs-hires .xh-sw{position:absolute;top:0;bottom:0;width:44px;margin-left:-22px;z-index:800;cursor:ew-resize;display:none;touch-action:none}' +
    '#xs-hires .xh-sw:before{content:"";position:absolute;left:21px;top:0;bottom:0;width:2px;background:#fff;box-shadow:0 0 8px #000}' +
    '#xs-hires .xh-sw span{position:absolute;top:50%;left:6px;width:32px;height:32px;margin-top:-16px;border-radius:50%;background:#fff;color:#000;font-size:14px;display:grid;place-items:center}' +
    '#xs-hires .xh-gz{position:absolute;left:10px;top:10px;z-index:5;display:none;flex-direction:column;gap:4px}' +
    '#xs-hires .xh-gz button{width:38px;height:38px;border-radius:8px;background:#111830;color:#e9ecf4;border:1px solid #2c3656;font-size:20px;line-height:1;cursor:pointer}' +
    '#xs-hires .xh-tag{position:absolute;top:10px;z-index:801;background:rgba(4,6,15,.75);border-radius:6px;padding:1px 9px;font-weight:700;display:none}' +
    '#xs-hires .xh-tl{left:52px}#xs-hires .xh-tr{right:12px;color:var(--xg)}' +
    '#xs-hires .xh-load{position:absolute;inset:0;display:grid;place-items:center;color:var(--xm);pointer-events:none}' +
    '#xs-hires .xh-ph{margin:12px 0 6px;font-size:13px;color:var(--xm)}' +
    '#xs-hires .xh-pl{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}' +
    '#xs-hires .xh-pl button{text-align:left;background:var(--xp);border:1px solid var(--xl);border-radius:9px;padding:9px 11px;color:var(--xi);font:inherit;cursor:pointer}' +
    '#xs-hires .xh-pl b{display:block;font-size:14px}' +
    '#xs-hires .xh-pl span{display:flex;align-items:center;gap:8px;font-size:13px;margin-top:4px}' +
    '#xs-hires .xh-pl i{flex:1;height:5px;border-radius:3px;background:#1a2138;position:relative;overflow:hidden}' +
    '#xs-hires .xh-pl i:after{content:"";position:absolute;inset:0 auto 0 0;width:var(--w);background:var(--c)}' +
    '#xs-hires .xh-pl em{font-style:normal;font-weight:700;color:var(--c)}' +
    '#xs-hires .xh-note{font-size:12px;color:var(--xm);margin:10px 2px 0}' +
    '@media(max-width:600px){#xs-hires .xh-map,#xs-hires .xh-globe{height:min(70vh,115vw)}#xs-hires .xh-seg button{padding:8px 10px}#xs-hires .xh-trk{max-width:150px}#xs-hires .xh-pl{grid-template-columns:1fr 1fr}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  root.innerHTML =
    '<div class="xh-bar"><div class="xh-seg" role="group">' +
    '<button data-v="2025" aria-pressed="true">' + T.y25 + '</button><button data-v="2012" aria-pressed="false">' + T.y12 + '</button>' +
    '<button data-v="cmp" aria-pressed="false">' + T.cmp + '</button><button data-v="diff" aria-pressed="false">' + T.diff + '</button></div>' +
    '<div class="xh-seg" role="group"><button data-m="flat" aria-pressed="false">' + T.flat + '</button><button data-m="globe" aria-pressed="true">' + T.globe + '</button></div>' +
    '<div class="xh-seg"><button data-g aria-pressed="true">' + T.geo + '</button></div>' +
    '<div class="xh-leg"></div></div>' +
    '<div class="xh-bar xh-bar2"><div class="xh-seg xh-rotg" role="group"><button data-rot aria-pressed="true">' + T.rot + '</button>' +
    '<button data-sp="0" aria-pressed="true">' + T.sp[0] + '</button><button data-sp="1" aria-pressed="false">' + T.sp[1] + '</button><button data-sp="2" aria-pressed="false">' + T.sp[2] + '</button></div>' +
    '<div class="xh-seg xh-mus"><select class="xh-trk" aria-label="' + T.mus + '">' + T.tr.map(function (t, i) { return '<option value="' + (i + 1) + '">♪ ' + t + '</option>'; }).join('') + '</select>' +
    '<button data-play aria-pressed="false">' + T.play + '</button><button data-mute aria-pressed="false" aria-label="' + T.mute + '" title="' + T.mute + '">🔊</button>' +
    '<label class="xh-vol"><span>' + T.vol + '</span><input type="range" min="0" max="100" value="50" aria-label="' + T.vol + '"></label></div></div>' +
    '<div class="xh-stage"><div class="xh-map"></div><div class="xh-globe"></div><div class="xh-gz"><button data-gz="1" aria-label="+">+</button><button data-gz="-1" aria-label="-">−</button></div><div class="xh-load">' + T.load + '</div>' +
    '<div class="xh-sw"><span>⇔</span></div><div class="xh-tag xh-tl">2012</div><div class="xh-tag xh-tr">2025</div></div>' +
    '<p class="xh-ph">' + T.places + '</p><div class="xh-pl"></div><p class="xh-note">' + T.note + '</p>';
  var q = function (s) { return root.querySelector(s); }, qa = function (s) { return root.querySelectorAll(s); };

  function load(src, isCss) {
    return new Promise(function (res, rej) {
      if (isCss) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = src; l.onload = res; l.onerror = res; document.head.appendChild(l); return; }
      var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }
  var started = false;
  function start() {
    if (started) return; started = true;
    Promise.all([
      load('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css', true),
      window.L ? 0 : load('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'),
      fetch(BASE + 'b/2025/index.json').then(function (r) { return r.json(); }),
      fetch(BASE + 'b/2012/index.json').then(function (r) { return r.json(); }),
      fetch(BASE + 'b/diff/index.json').then(function (r) { return r.json(); }),
      fetch(BASE + 'borders.json').then(function (r) { return r.json(); }).catch(function () { return []; })
    ]).then(function (a) { init({'2025': new Set(a[2]), '2012': new Set(a[3]), 'diff': new Set(a[4])}, decode(a[5])); });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); start(); } }, {rootMargin: '400px'});
    io.observe(root);
  } else start();

  // rings of [lon, lat] (delta-encoded, 0.01 degree)
  function decode(R) {
    return R.map(function (d) {
      var out = [], x = 0, y = 0;
      for (var i = 0; i < d.length; i += 2) { x += d[i]; y += d[i + 1]; out.push([x / 100, y / 100]); }
      return out;
    });
  }
  function init(IDX, RINGS) {
    q('.xh-load').style.display = 'none';
    var MW = 1350, MH = 675;
    var ll = function (lat, lon) { return [-(90 - lat) / 180 * MH, (lon + 180) / 360 * MW]; };
    var BLK = {};
    function block(n, k) {
      var id = n + '/' + k;
      if (!BLK[id]) BLK[id] = new Promise(function (res) { var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = BASE + 'b/' + id + '.webp'; });
      return BLK[id];
    }
    var Layer = L.GridLayer.extend({
      createTile: function (c, done) {
        var cv = document.createElement('canvas'); cv.width = cv.height = 512;
        var g = cv.getContext('2d'); g.fillStyle = '#05081a'; g.fillRect(0, 0, 512, 512);
        var n = this.options.n, k = c.z + '_' + (c.x >> 2) + '_' + (c.y >> 2);
        if (IDX[n].has(k)) block(n, k).then(function (im) { if (im) g.drawImage(im, (c.x & 3) * 512, (c.y & 3) * 512, 512, 512, 0, 0, 512, 512); done(null, cv); });
        else setTimeout(function () { done(null, cv); }, 0);
        return cv;
      }
    });
    function mk(n, pane) { return new Layer({n: n, pane: pane, tileSize: 512, minZoom: -2, maxZoom: 6, minNativeZoom: 0, maxNativeZoom: n === 'diff' ? 3 : 4, noWrap: true, bounds: [[-MH, 0], [0, MW]], keepBuffer: 2}); }
    var el = q('.xh-map');
    var map = L.map(el, {crs: L.CRS.Simple, minZoom: -2, maxZoom: 6, zoomSnap: .25, scrollWheelZoom: false, maxBounds: [[-MH - 60, -80], [60, MW + 80]], maxBoundsViscosity: .8});
    map.attributionControl.setPrefix(false).addAttribution('NASA Black Marble VNP46A4 · Xsciens');
    map.on('focus click', function () { map.scrollWheelZoom.enable(); });
    map.createPane('xhleft'); map.getPane('xhleft').style.zIndex = 250;
    var lay = {'2025': mk('2025', 'tilePane'), '2012': mk('2012', 'xhleft'), 'diff': mk('diff', 'tilePane')};
    map.createPane('xhgeo'); var gp = map.getPane('xhgeo'); gp.style.zIndex = 420; gp.style.pointerEvents = 'none'; gp.style.mixBlendMode = 'screen';
    var geo = L.polygon(RINGS.map(function (r) { return [r.map(function (p) { return ll(p[1], p[0]); })]; }),
      {pane: 'xhgeo', renderer: L.canvas({pane: 'xhgeo'}), interactive: false, color: '#9fb4dc', weight: .8, opacity: .5, fillColor: '#4a5f96', fillOpacity: .17});
    var showGeo = true; geo.addTo(map);
    var w = el.clientWidth;
    map.setView(ll(w < 700 ? 30 : 20, w < 700 ? 40 : 10), Math.max(-2, Math.log2(w / (MW * (w < 700 ? .55 : .92)))));
    var view = '2025', mode = 'flat', sx = .5;
    function clip() {
      var p = map.getPane('xhleft');
      if (view !== 'cmp') { p.style.clip = ''; return; }
      var s = map.getSize(), nw = map.containerPointToLayerPoint([0, 0]), se = map.containerPointToLayerPoint(s);
      p.style.clip = 'rect(' + nw.y + 'px,' + (nw.x + s.x * sx) + 'px,' + se.y + 'px,' + nw.x + 'px)';
      q('.xh-sw').style.left = (s.x * sx) + 'px';
    }
    var LEG = {
      year: '<span><i style="background:linear-gradient(90deg,#05081a,#cd691c,#ffc855,#fffceb)"></i>' + T.legY + '</span>',
      diff: '<span><i style="background:#ffbe3c"></i>' + T.up + '</span><span><i style="background:#969aa0"></i>' + T.same + '</span><span><i style="background:#46a0ff"></i>' + T.down + '</span>'
    };
    function setView(v) {
      view = v;
      qa('[data-v]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === v); });
      for (var k in lay) map.removeLayer(lay[k]);
      if (v === 'cmp') { lay['2025'].addTo(map); lay['2012'].addTo(map); } else lay[v].addTo(map);
      var c = v === 'cmp' && mode === 'flat' ? 'block' : 'none';
      q('.xh-sw').style.display = q('.xh-tl').style.display = q('.xh-tr').style.display = c;
      q('.xh-leg').innerHTML = v === 'diff' ? LEG.diff : LEG.year;
      clip(); globeTex();
    }
    map.on('move zoom resize', clip);
    qa('[data-v]').forEach(function (b) { b.onclick = function () { setView(b.dataset.v); }; });
    (function () {
      var h = q('.xh-sw'), on = false;
      h.addEventListener('pointerdown', function (e) { on = true; h.setPointerCapture(e.pointerId); map.dragging.disable(); });
      h.addEventListener('pointermove', function (e) { if (!on) return; var r = el.getBoundingClientRect(); sx = Math.min(.98, Math.max(.02, (e.clientX - r.left) / r.width)); clip(); });
      h.addEventListener('pointerup', function () { on = false; map.dragging.enable(); });
    })();
    q('.xh-pl').innerHTML = P.map(function (p, i) {
      var r = p[3], wd = Math.min(100, Math.abs(Math.log2(r)) / 2.2 * 100), col = r >= 1 ? 'var(--xg)' : 'var(--xu)';
      return '<button data-i="' + i + '"><b>' + esc(T.names[i]) + '</b><span style="--c:' + col + ';--w:' + wd + '%"><i></i><em>' + (EN ? T.times + r.toFixed(2) : r.toFixed(2) + T.times) + '</em></span></button>';
    }).join('');
    q('.xh-pl').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var p = P[b.dataset.i];
      if (mode === 'globe') { G.tLat = p[0]; G.tLon = p[1]; setSpin(false); G.tZoom = p[2] >= 3 ? 7 : p[2] >= 2 ? 4 : 2.5; }
      else map.flyTo(ll(p[0], p[1]), p[2], {duration: 1.2});
      q('.xh-stage').scrollIntoView({behavior: 'smooth', block: 'center'});
    };

    var G = {lat: 20, lon: 40, tLat: null, tLon: null, spin: true, spd: .03, drag: false, zoom: 1, tZoom: 1, tex: {}, r: null};
    function globeInit() {
      if (G.r) return;
      var gel = q('.xh-globe');
      var r = new THREE.WebGLRenderer({antialias: true}); r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      gel.appendChild(r.domElement);
      var sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 100);
      var mat = new THREE.MeshBasicMaterial({color: 0xffffff});
      var earth = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), mat); sc.add(earth);
      sc.add(new THREE.Mesh(new THREE.SphereGeometry(1.025, 64, 48), new THREE.ShaderMaterial({
        transparent: true, side: THREE.BackSide, depthWrite: false,
        vertexShader: 'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'varying vec3 n;void main(){float a=pow(max(0.,.35-n.z),2.)*1.6;gl_FragColor=vec4(.3,.55,1.,a);}'
      })));
      var pts = [];
      for (var i = 0; i < 1500; i++) { var v = new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(); pts.push(v.x * 40, v.y * 40, v.z * 40); }
      var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      sc.add(new THREE.Points(sg, new THREE.PointsMaterial({color: 0x8090b0, size: .08})));
      G.r = r; G.mat = mat;
      function size() { var w = gel.clientWidth, h = gel.clientHeight; if (!w) return; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      new ResizeObserver(size).observe(gel); size();
      var drag = null, PT = {}, pinch = null;
      function dist() { return 1 + 2.9 * (cam.aspect < 1 ? .85 / cam.aspect : 1) / G.zoom; }
      function zoomTo(z) { G.tZoom = Math.max(.8, Math.min(24, z)); }
      G.zoomTo = zoomTo;
      gel.addEventListener('pointerdown', function (e) {
        PT[e.pointerId] = [e.clientX, e.clientY]; gel.setPointerCapture(e.pointerId);
        var ids = Object.keys(PT);
        if (ids.length === 2) { var a = PT[ids[0]], b = PT[ids[1]]; pinch = [Math.hypot(a[0] - b[0], a[1] - b[1]), G.tZoom]; drag = null; return; }
        drag = [e.clientX, e.clientY, G.lat, G.lon]; G.drag = true; G.tLat = null;
      });
      gel.addEventListener('pointermove', function (e) {
        if (!PT[e.pointerId]) return; PT[e.pointerId] = [e.clientX, e.clientY];
        var ids = Object.keys(PT);
        if (pinch && ids.length === 2) { var a = PT[ids[0]], b = PT[ids[1]]; zoomTo(pinch[1] * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch[0]); return; }
        if (!drag) return;
        var k = (dist() - 1) * 0.6 * 57.3 / gel.clientHeight;   // degrees per pixel, follows the zoom
        G.lon = drag[3] - (e.clientX - drag[0]) * k; G.lat = Math.max(-80, Math.min(80, drag[2] + (e.clientY - drag[1]) * k));
      });
      function up(e) { delete PT[e.pointerId]; if (Object.keys(PT).length < 2) pinch = null; if (!Object.keys(PT).length) { drag = null; G.drag = false; } }
      gel.addEventListener('pointerup', up); gel.addEventListener('pointercancel', up);
      gel.addEventListener('wheel', function (e) { e.preventDefault(); zoomTo(G.tZoom * (e.deltaY > 0 ? .87 : 1.15)); }, {passive: false});
      qa('[data-gz]').forEach(function (b) { b.onclick = function () { zoomTo(G.tZoom * (b.dataset.gz > 0 ? 1.6 : 1 / 1.6)); }; });

      // ---- high-resolution patch: when zoomed in, the visible area is redrawn from the map blocks ----
      var PATCH = {mesh: null, key: '', busy: false, t: 0};
      var GAIN = {'2025': [1.7, -6], '2012': [1.7, -6], 'diff': [1.6, -5]};
      function patchWanted() {
        var d = dist(); if (G.zoom < 1.9) return null;
        var spanLat = Math.min(150, 2.6 * 57.3 * (d - 1) * 0.315);
        var asp = Math.max(1, cam.aspect || 1);
        var spanLon = Math.min(360, spanLat * asp / Math.max(.25, Math.cos(G.lat * Math.PI / 180)));
        var n = view === 'diff' ? 'diff' : view === '2012' ? '2012' : '2025';
        var z = spanLat < 40 && n !== 'diff' ? 4 : 3;
        var step = spanLat / 4;   // snap the centre so small moves reuse the patch
        var lat0 = Math.round(G.lat / step) * step, lon0 = Math.round(G.lon / step) * step;
        var top = Math.min(90, lat0 + spanLat / 2), bot = Math.max(-90, lat0 - spanLat / 2);
        return {n: n, z: z, top: top, bot: bot, west: lon0 - spanLon / 2, span: spanLon, geo: showGeo, key: [n, z, top.toFixed(2), bot.toFixed(2), (lon0 - spanLon / 2).toFixed(2), spanLon.toFixed(2), showGeo].join('|')};
      }
      function buildPatch(P) {
        PATCH.busy = true;
        var W = 21600 >> (4 - P.z), H = W / 2, B = 2048;
        var x0 = (P.west + 180) / 360 * W, y0 = (90 - P.top) / 180 * H, w = P.span / 360 * W, h = (P.top - P.bot) / 180 * H;
        var sc2 = Math.min(1, 4096 / w, 4096 / h), cw = Math.max(2, Math.round(w * sc2)), ch = Math.max(2, Math.round(h * sc2));
        var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; var g = cv.getContext('2d');
        g.fillStyle = '#05081a'; g.fillRect(0, 0, cw, ch);
        var jobs = [], nbx = Math.ceil(W / B);
        for (var by = Math.floor(y0 / B); by <= Math.floor((y0 + h - 1) / B); by++) {
          for (var bxx = Math.floor(x0 / B); bxx <= Math.floor((x0 + w - 1) / B); bxx++) {
            (function (bxx, by) {
              var bx = ((bxx % nbx) + nbx) % nbx, k = P.z + '_' + bx + '_' + by;
              if (!IDX[P.n].has(k)) return;
              jobs.push(block(P.n, k).then(function (im) {
                if (!im) return;
                var sx = Math.max(0, x0 - bxx * B), sy = Math.max(0, y0 - by * B);
                var ex = Math.min(im.width, x0 + w - bxx * B), ey = Math.min(im.height, y0 + h - by * B);
                if (ex <= sx || ey <= sy) return;
                g.drawImage(im, sx, sy, ex - sx, ey - sy, (bxx * B + sx - x0) * sc2, (by * B + sy - y0) * sc2, (ex - sx) * sc2, (ey - sy) * sc2);
              }));
            })(bxx, by);
          }
        }
        Promise.all(jobs).then(function () {
          var gn = GAIN[P.n], f0 = P.z === 4 ? .72 : .85; gn = [1 + (gn[0] - 1) * f0, gn[1] * f0]; var d = g.getImageData(0, 0, cw, ch), a = d.data, L = new Uint8ClampedArray(256);
          for (var i = 0; i < 256; i++) L[i] = i * gn[0] + gn[1];
          for (var j = 0; j < a.length; j += 4) { a[j] = L[a[j]]; a[j + 1] = L[a[j + 1]]; a[j + 2] = L[a[j + 2]]; }
          g.putImageData(d, 0, 0);
          if (P.geo) {
            g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(74,95,150,.20)'; g.strokeStyle = 'rgba(159,180,220,.6)'; g.lineWidth = 1.2;
            var fx = cw / P.span, fy = ch / (P.top - P.bot);
            g.beginPath();
            [-360, 0, 360].forEach(function (off) {
              RINGS.forEach(function (r) {
                r.forEach(function (p, i) { var x = (p[0] + off - P.west) * fx, y = (P.top - p[1]) * fy; if (i) g.lineTo(x, y); else g.moveTo(x, y); });
                g.closePath();
              });
            });
            g.fill('evenodd'); g.stroke();
          }
          var tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8;
          var geo2 = new THREE.SphereGeometry(1.0006, 96, 64, (P.west + 180) * Math.PI / 180, P.span * Math.PI / 180, (90 - P.top) * Math.PI / 180, (P.top - P.bot) * Math.PI / 180);
          var m2 = new THREE.Mesh(geo2, new THREE.MeshBasicMaterial({map: tex}));
          if (PATCH.mesh) { earth.remove(PATCH.mesh); PATCH.mesh.geometry.dispose(); PATCH.mesh.material.map.dispose(); PATCH.mesh.material.dispose(); }
          PATCH.mesh = m2; PATCH.key = P.key; earth.add(m2);
          PATCH.busy = false;
        });
      }
      function patchTick(now) {
        var P = patchWanted();
        if (!P) { if (PATCH.mesh) PATCH.mesh.visible = false; return; }
        if (PATCH.mesh) PATCH.mesh.visible = true;
        if (P.key === PATCH.key || PATCH.busy) return;
        if (Math.abs(G.tZoom - G.zoom) > .05 * G.zoom || G.drag) { PATCH.t = now; return; }   // wait until the view settles
        if (now - PATCH.t < 250) return;
        buildPatch(P);
      }
      G.patchReset = function () { PATCH.key = ''; };
      globeTex();
      (function loop() {
        if (mode === 'globe') {
          if (G.tLat !== null) { G.lat += (G.tLat - G.lat) * .06; G.lon += ((((G.tLon - G.lon) % 360) + 540) % 360 - 180) * .06; }
          else if (G.spin && !G.drag) G.lon -= G.spd / Math.max(1, G.zoom * .7);
          G.zoom += (G.tZoom - G.zoom) * .08;
          earth.rotation.set(G.lat * Math.PI / 180, -(G.lon + 90) * Math.PI / 180, 0, 'XYZ');
          cam.position.set(0, 0, dist()); cam.near = Math.max(.002, (dist() - 1) * .3); cam.updateProjectionMatrix(); cam.lookAt(0, 0, 0);
          patchTick(performance.now());
          r.render(sc, cam);
        }
        requestAnimationFrame(loop);
      })();
    }
    function globeTex() {
      if (!G.r) return;
      if (G.patchReset) G.patchReset();
      var n = view === 'diff' ? 'diff' : view === '2012' ? '2012' : '2025', key = n + (showGeo ? 'g' : '');
      if (G.tex[key]) { G.mat.map = G.tex[key]; G.mat.needsUpdate = true; return; }
      var im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = function () {
        var W = im.width, H = im.height, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
        var g = cv.getContext('2d'); g.drawImage(im, 0, 0);
        if (showGeo) {
          g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(74,95,150,.20)'; g.strokeStyle = 'rgba(159,180,220,.55)'; g.lineWidth = Math.max(1, W / 2800);
          g.beginPath();
          RINGS.forEach(function (r) { r.forEach(function (p, i) { var x = (p[0] + 180) / 360 * W, y = (90 - p[1]) / 180 * H; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); });
          g.fill('evenodd'); g.stroke();
        }
        var t = new THREE.CanvasTexture(cv); t.anisotropy = 8; G.tex[key] = t;
        var cur = (view === 'diff' ? 'diff' : view === '2012' ? '2012' : '2025') + (showGeo ? 'g' : '');
        if (cur === key) { G.mat.map = t; G.mat.needsUpdate = true; }
      };
      im.src = BASE + 'globe_' + n + '.jpg';
    }
    function setMode(m) {
      mode = m;
      qa('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === m); });
      el.style.display = m === 'flat' ? 'block' : 'none'; q('.xh-globe').style.display = m === 'globe' ? 'block' : 'none';
      q('[data-v=cmp]').disabled = m === 'globe';
      q('.xh-rotg').style.display = m === 'globe' ? 'flex' : 'none';
      q('.xh-gz').style.display = m === 'globe' ? 'flex' : 'none';
      if (m === 'globe') {
        if (view === 'cmp') view = '2025';
        var go = function () { globeInit(); setView(view); };
        if (window.THREE) go(); else load('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js').then(go);
        return;
      }
      map.invalidateSize(); setView(view);
    }
    qa('[data-m]').forEach(function (b) { b.onclick = function () { setMode(b.dataset.m); }; });
    addFS(root, q('.xh-bar'), '', function () { map.invalidateSize(); clip(); });
    q('[data-g]').onclick = function () {
      showGeo = !showGeo; this.setAttribute('aria-pressed', showGeo);
      if (showGeo) geo.addTo(map); else map.removeLayer(geo);
      globeTex();
    };
    // rotation controls (globe only)
    var SPD = [.03, .09, .25];
    function setSpin(on) { G.spin = on; q('[data-rot]').setAttribute('aria-pressed', on); if (on) G.tLat = null; }
    q('[data-rot]').onclick = function () { setSpin(!G.spin); };
    qa('[data-sp]').forEach(function (b) { b.onclick = function () { G.spd = SPD[+b.dataset.sp]; qa('[data-sp]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); setSpin(true); }; });
    // music (generated in the browser with Web Audio; no recordings)
    var M = {ac: null, mv: null, g: null, tm: null, kind: 0, step: 0, vol: .5, mute: false, play: false};
    function mvol() { return M.mute ? 0 : M.vol; }
    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    function mStop() {
      if (M.tm) { clearInterval(M.tm); M.tm = null; }
      if (M.g) { var g = M.g; try { g.gain.cancelScheduledValues(M.ac.currentTime); g.gain.setTargetAtTime(0, M.ac.currentTime, .4); } catch (e) {} setTimeout(function () { try { g.disconnect(); } catch (e) {} }, 2500); M.g = null; }
      M.kind = 0;
    }
    function mStart(kind) {
      mStop();
      try {
        if (!M.ac) { M.ac = new (window.AudioContext || window.webkitAudioContext)(); M.mv = M.ac.createGain(); M.mv.gain.value = mvol(); M.mv.connect(M.ac.destination); }
        M.ac.resume();
      } catch (e) { return; }
      var AC = M.ac, g = AC.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(kind === 1 ? .32 : .24, AC.currentTime, 1.2);
      var dl = AC.createDelay(2); dl.delayTime.value = kind === 1 ? .45 : .33; var fb = AC.createGain(); fb.gain.value = .45;
      var lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = kind === 1 ? 1400 : 3200;
      dl.connect(fb); fb.connect(lp); lp.connect(dl); g.connect(M.mv); dl.connect(M.mv);
      var send = function (n) { n.connect(g); n.connect(dl); };
      M.g = g; M.kind = kind; M.step = 0;
      if (kind === 1) {
        var CH = [[45, 52, 57, 60, 64, 71], [41, 48, 53, 57, 60, 67], [43, 50, 55, 59, 62, 69], [40, 47, 52, 55, 59, 66]];
        var chord = function () {
          var c = CH[M.step % CH.length]; M.step++; var t0 = AC.currentTime;
          for (var j = 0; j < c.length; j++) {
            var o = AC.createOscillator(); o.type = j < 2 ? 'sine' : 'triangle'; o.frequency.value = hz(c[j]); o.detune.value = (Math.random() - .5) * 8;
            var e = AC.createGain(), pk = j < 2 ? .22 : .08;
            e.gain.setValueAtTime(0, t0); e.gain.linearRampToValueAtTime(pk, t0 + 3.5); e.gain.linearRampToValueAtTime(pk * .7, t0 + 7); e.gain.linearRampToValueAtTime(0, t0 + 11);
            o.connect(e); send(e); o.start(t0); o.stop(t0 + 11.2);
          }
        };
        chord(); M.tm = setInterval(chord, 8000);
      } else if (kind === 2) {
        var PN = [69, 72, 74, 76, 79, 81, 84, 86, 88, 91];
        var note = function () {
          if (Math.random() < .22) return;
          var t0 = AC.currentTime, m = PN[Math.floor(Math.random() * PN.length)];
          var o = AC.createOscillator(); o.type = 'triangle'; o.frequency.value = hz(m);
          var o2 = AC.createOscillator(); o2.type = 'sine'; o2.frequency.value = hz(m) * 2.01;
          var e = AC.createGain(); e.gain.setValueAtTime(0, t0); e.gain.linearRampToValueAtTime(.28, t0 + .008); e.gain.exponentialRampToValueAtTime(.001, t0 + 1.8);
          var e2 = AC.createGain(); e2.gain.value = .25; o.connect(e); o2.connect(e2); e2.connect(e); send(e);
          o.start(t0); o2.start(t0); o.stop(t0 + 1.9); o2.stop(t0 + 1.9);
        };
        note(); M.tm = setInterval(note, 380);
      } else {
        var PC = [[62, 66, 69, 73, 76], [59, 62, 66, 69, 74], [55, 59, 62, 66, 71], [57, 61, 64, 69, 73]];
        var pi = function () {
          var ch = PC[Math.floor(M.step / 8) % PC.length], m = ch[M.step % ch.length] + (M.step % 8 > 4 ? 12 : 0); M.step++; var t0 = AC.currentTime;
          var e = AC.createGain(); e.gain.setValueAtTime(0, t0); e.gain.linearRampToValueAtTime(.3, t0 + .01); e.gain.exponentialRampToValueAtTime(.001, t0 + 3.2);
          for (var h = 1; h <= 3; h++) { var o = AC.createOscillator(); o.type = 'sine'; o.frequency.value = hz(m) * h; var eg = AC.createGain(); eg.gain.value = h === 1 ? 1 : (h === 2 ? .35 : .12); o.connect(eg); eg.connect(e); o.start(t0); o.stop(t0 + 3.3); }
          send(e);
          if (M.step % 8 === 1) {
            var b = AC.createOscillator(); b.type = 'sine'; b.frequency.value = hz(ch[0] - 24); var eb = AC.createGain();
            eb.gain.setValueAtTime(0, t0); eb.gain.linearRampToValueAtTime(.25, t0 + .05); eb.gain.exponentialRampToValueAtTime(.001, t0 + 5);
            b.connect(eb); send(eb); b.start(t0); b.stop(t0 + 5.1);
          }
        };
        pi(); M.tm = setInterval(pi, 560);
      }
    }
    function setVol() { if (M.mv) M.mv.gain.setTargetAtTime(mvol(), M.ac.currentTime, .08); }
    var pb = q('[data-play]'), mb = q('[data-mute]'), tr = q('.xh-trk'), vr = q('.xh-vol input');
    pb.onclick = function () {
      M.play = !M.play; pb.setAttribute('aria-pressed', M.play); pb.textContent = M.play ? T.stop : T.play;
      if (M.play) mStart(+tr.value); else mStop();
    };
    tr.onchange = function () { if (M.play) mStart(+tr.value); };
    mb.onclick = function () { M.mute = !M.mute; mb.setAttribute('aria-pressed', M.mute); mb.textContent = M.mute ? '🔇' : '🔊'; mb.title = mb.ariaLabel = M.mute ? T.unmute : T.mute; setVol(); };
    vr.oninput = function () { M.vol = vr.value / 100; if (M.mute && M.vol > 0) mb.onclick(); setVol(); };
    document.addEventListener('visibilitychange', function () { if (M.ac) { if (document.hidden) M.ac.suspend(); else if (M.play) M.ac.resume(); } });
    setView('2025');
    setMode('globe');
  }
})();
