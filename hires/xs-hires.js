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
    y25: '2025', y12: '2012', cmp: 'Compare', diff: 'Change', flat: 'Map', globe: 'Globe', geo: 'Borders',
    legY: 'dark → bright (log scale)', up: 'brighter', same: 'about the same', down: 'dimmer',
    places: 'Jump to a region — number = total light in view, 2025 vs 2012', times: '×',
    load: 'Loading the satellite map…',
    names: ['India', 'East Africa', 'Vietnam', 'Bangladesh', 'Eastern China', 'Middle East (Gulf–Iran)', 'Pakistan', 'United States', 'Japan', 'Nile & Egypt', 'Nigeria', 'Western Europe'],
    note: 'NASA Black Marble VNP46A4 (snow-free annual composite), averaged to ~2 km. Gold = brighter, blue = dimmer. Western Europe looks dimmer partly because the satellite barely sees the blue light of white LED street lamps.'
  } : {
    y25: '2025', y12: '2012', cmp: '比べる', diff: '増減', flat: '地図', globe: '地球儀', geo: '国境・陸地',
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
    '#xs-hires .xh-seg button{background:none;border:0;border-radius:8px;padding:8px 12px;min-height:42px;color:var(--xm);font:inherit;cursor:pointer;white-space:nowrap}' +
    '#xs-hires .xh-seg button[aria-pressed=true]{background:#1e2742;color:var(--xi)}' +
    '#xs-hires .xh-seg button:disabled{opacity:.4}' +
    '#xs-hires .xh-leg{font-size:13px;color:var(--xm);display:flex;gap:12px;flex-wrap:wrap}' +
    '#xs-hires .xh-leg i{display:inline-block;width:26px;height:10px;border-radius:3px;vertical-align:middle;margin-right:5px}' +
    '#xs-hires .xh-stage{position:relative}' +
    '#xs-hires .xh-map,#xs-hires .xh-globe{height:min(70vh,620px);border-radius:10px;background:#04060f;border:1px solid var(--xl);overflow:hidden}' +
    '#xs-hires .xh-globe{display:none;touch-action:none;cursor:grab}' +
    '#xs-hires:fullscreen .xh-map,#xs-hires:fullscreen .xh-globe,#xs-hires.xs-fs-on .xh-map,#xs-hires.xs-fs-on .xh-globe{height:calc(100vh - 86px)}' +
    '#xs-hires:fullscreen .xh-ph,#xs-hires:fullscreen .xh-pl,#xs-hires:fullscreen .xh-note,#xs-hires.xs-fs-on .xh-ph,#xs-hires.xs-fs-on .xh-pl,#xs-hires.xs-fs-on .xh-note{display:none}' +
    '#xs-hires .leaflet-container{background:#04060f;font:inherit}' +
    '#xs-hires .leaflet-control-attribution{background:rgba(4,6,15,.7)!important;color:var(--xm)!important;font-size:11px}' +
    '#xs-hires .leaflet-bar a{background:#111830!important;color:var(--xi)!important;border-color:var(--xl)!important}' +
    '#xs-hires .xh-sw{position:absolute;top:0;bottom:0;width:44px;margin-left:-22px;z-index:800;cursor:ew-resize;display:none;touch-action:none}' +
    '#xs-hires .xh-sw:before{content:"";position:absolute;left:21px;top:0;bottom:0;width:2px;background:#fff;box-shadow:0 0 8px #000}' +
    '#xs-hires .xh-sw span{position:absolute;top:50%;left:6px;width:32px;height:32px;margin-top:-16px;border-radius:50%;background:#fff;color:#000;font-size:14px;display:grid;place-items:center}' +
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
    '@media(max-width:600px){#xs-hires .xh-seg button{padding:8px 10px}#xs-hires .xh-pl{grid-template-columns:1fr 1fr}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  root.innerHTML =
    '<div class="xh-bar"><div class="xh-seg" role="group">' +
    '<button data-v="2025" aria-pressed="true">' + T.y25 + '</button><button data-v="2012" aria-pressed="false">' + T.y12 + '</button>' +
    '<button data-v="cmp" aria-pressed="false">' + T.cmp + '</button><button data-v="diff" aria-pressed="false">' + T.diff + '</button></div>' +
    '<div class="xh-seg" role="group"><button data-m="flat" aria-pressed="true">' + T.flat + '</button><button data-m="globe" aria-pressed="false">' + T.globe + '</button></div>' +
    '<div class="xh-seg"><button data-g aria-pressed="true">' + T.geo + '</button></div>' +
    '<div class="xh-leg"></div></div>' +
    '<div class="xh-stage"><div class="xh-map"></div><div class="xh-globe"></div><div class="xh-load">' + T.load + '</div>' +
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
      if (mode === 'globe') { G.tLat = p[0]; G.tLon = p[1]; G.spin = false; G.tZoom = 1.9; }
      else map.flyTo(ll(p[0], p[1]), p[2], {duration: 1.2});
      q('.xh-stage').scrollIntoView({behavior: 'smooth', block: 'center'});
    };

    var G = {lat: 20, lon: 40, tLat: null, tLon: null, spin: true, zoom: 1, tZoom: 1, tex: {}, r: null};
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
      var drag = null;
      gel.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY, G.lat, G.lon]; G.spin = false; G.tLat = null; gel.setPointerCapture(e.pointerId); });
      gel.addEventListener('pointermove', function (e) { if (!drag) return; var k = 120 / gel.clientHeight / G.zoom; G.lon = drag[3] - (e.clientX - drag[0]) * k; G.lat = Math.max(-75, Math.min(75, drag[2] + (e.clientY - drag[1]) * k)); });
      gel.addEventListener('pointerup', function () { drag = null; });
      gel.addEventListener('wheel', function (e) { e.preventDefault(); G.tZoom = Math.max(.8, Math.min(3, G.tZoom * (e.deltaY > 0 ? .9 : 1.1))); }, {passive: false});
      globeTex();
      (function loop() {
        if (mode === 'globe') {
          if (G.tLat !== null) { G.lat += (G.tLat - G.lat) * .06; G.lon += ((((G.tLon - G.lon) % 360) + 540) % 360 - 180) * .06; }
          else if (G.spin) G.lon += .06;
          G.zoom += (G.tZoom - G.zoom) * .08;
          earth.rotation.set(G.lat * Math.PI / 180, -(G.lon + 90) * Math.PI / 180, 0, 'XYZ');
          cam.position.set(0, 0, 3.9 / G.zoom); cam.lookAt(0, 0, 0);
          r.render(sc, cam);
        }
        requestAnimationFrame(loop);
      })();
    }
    function globeTex() {
      if (!G.r) return;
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
    setView('2025');
  }
})();
