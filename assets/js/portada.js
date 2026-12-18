/* =====================================================================
   PORTADA · recorrido con 4 imágenes controlado por el desplazamiento
   Las imágenes se funden entre sí con un leve acercamiento y una bajada,
   como si la cámara descendiera junto a la lupa.
   Si más adelante hay un video, este mismo mapa de bandas lo controla.
   ===================================================================== */
(function () {
  var hero = document.getElementById('portada');
  if (!hero) return;
  var stage = hero.querySelector('.stage');
  var frames = [].slice.call(hero.querySelectorAll('.frame'));
  var bands = [].slice.call(hero.querySelectorAll('.band'));
  var dots = [].slice.call(hero.querySelectorAll('.hero-progress span'));
  var cue = hero.querySelector('.cue');
  var SRC = ['assets/img/portada-1.jpg', 'assets/img/portada-2.jpg', 'assets/img/portada-3.jpg', 'assets/img/portada-4.jpg'];
  // momento (0..1) en que cada imagen queda completamente visible
  var STOPS = [0, 0.30, 0.62, 0.92];

  var smoothstep = function (p, e0, e1) {
    var t = Math.min(1, Math.max(0, (p - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };
  var clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };

  /* ---- dividir títulos en palabras con umbral escalonado (semilla fija) ---- */
  function rng(seed) { var s = seed >>> 0; return function () { return (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }; }
  var rand = rng(20261218);
  hero.querySelectorAll('[data-split]').forEach(function (h) {
    var targets = h.querySelectorAll('.split-target');
    var all = [];
    targets.forEach(function (t) {
      var walk = function (node) {
        [].slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
              var w = document.createElement('span'); w.className = 'w'; w.textContent = part; frag.appendChild(w); all.push(w);
            });
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1) walk(n);
        });
      };
      walk(t);
    });
    all.forEach(function (w, i) { w.style.setProperty('--th', (i / Math.max(1, all.length) * 0.5 + rand() * 0.05).toFixed(3)); });
  });

  /* ---- estado ---- */
  bands.forEach(function (b) { b.a = parseFloat(b.dataset.a); b.b = parseFloat(b.dataset.b); b.op = -1; b.k = -1; b.live = null; });
  frames.forEach(function (f) { f.op = -1; f.tf = ''; });
  var target = 0, shown = 0, rafId = null, lastTick = 0, heroOnScreen = true, scrubOn = false, lastDot = -1, cueOn = true;
  var loadK = 0, loadStart = performance.now();

  function heroProgress() {
    var r = hero.getBoundingClientRect();
    var dist = hero.offsetHeight - window.innerHeight;
    return dist > 0 ? clamp(-r.top / dist, 0, 1) : 0;
  }

  function render(p, now) {
    // imágenes
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i];
      var op = i === 0 ? 1 : smoothstep(p, STOPS[i - 1] + (STOPS[i] - STOPS[i - 1]) * 0.35, STOPS[i]);
      var next = STOPS[i + 1] !== undefined ? STOPS[i + 1] : 1.05;
      var local = clamp((p - STOPS[i]) / (next - STOPS[i] + 0.0001), -1, 1);
      var scale = (1.06 - 0.05 * clamp(local + 0.5, 0, 1.5) / 1.5).toFixed(4);
      var ty = (2.2 - 3.4 * clamp(local + 0.5, 0, 1.5) / 1.5).toFixed(2);
      var tf = 'translate3d(0,' + ty + '%,0) scale(' + scale + ')';
      op = Math.round(op * 1000) / 1000;
      if (op !== f.op) { f.style.opacity = op; f.op = op; }
      if (tf !== f.tf) { f.style.transform = tf; f.tf = tf; }
    }
    // bandas de texto
    for (var j = 0; j < bands.length; j++) {
      var b = bands[j], a = b.a, e = b.b, first = j === 0, last = j === bands.length - 1;
      // transiciones de ~18vh (portada de 500vh = 400vh de recorrido)
      var fd = Math.min(0.045, (e - a) / 4);
      var fadeIn = first ? 1 : smoothstep(p, a, a + fd);
      var fadeOut = last ? 1 : 1 - smoothstep(p, e - fd, e);
      var o = fadeIn * fadeOut;
      var ramp = parseFloat(b.dataset.ramp) || Math.min(0.05, (e - a) * 0.35);
      var k = clamp((p - a) / ramp, 0, 1);
      if (first) k = Math.max(k, loadK);
      o = Math.round(o * 1000) / 1000;
      if (o !== b.op) { b.style.opacity = o; b.op = o; }
      if (Math.abs(k - b.k) > 0.008 || (k === 1 && b.k !== 1) || (k === 0 && b.k !== 0)) { b.style.setProperty('--k', k.toFixed(3)); b.k = k; }
      var live = o > 0.5;
      if (live !== b.live) { b.classList.toggle('live', live); b.live = live; }
    }
    // puntos de progreso y señal de bajar
    var d = p < 0.32 ? 0 : p < 0.67 ? 1 : 2;
    if (d !== lastDot) { dots.forEach(function (s, n) { s.classList.toggle('on', n === d); }); lastDot = d; }
    var c = p < 0.04;
    if (c !== cueOn) { cue.style.opacity = c ? 1 : 0; cueOn = c; }
  }

  function tick(now) {
    var dt = Math.min(100, now - (lastTick || now));
    lastTick = now;
    var settlingLoad = loadK < 1;
    if (settlingLoad) loadK = clamp((now - loadStart) / 1100, 0, 1);
    shown += (target - shown) * (1 - Math.pow(1 - 0.14, dt / 16.667));
    if (Math.abs(target - shown) < 0.0004 && !settlingLoad) {
      shown = target; rafId = null; lastTick = 0;
    } else {
      rafId = requestAnimationFrame(tick);
    }
    render(shown, now);
  }

  function onScroll() {
    target = heroProgress();
    if (rafId === null && heroOnScreen && scrubOn) rafId = requestAnimationFrame(tick);
  }

  var io = new IntersectionObserver(function (es) {
    heroOnScreen = es[0].isIntersecting;
    if (heroOnScreen) onScroll();
  });
  io.observe(hero);

  /* ---- carga de imágenes solo en modo recorrido ---- */
  var loaded = false;
  function initHeroOnce() {
    if (loaded) return; loaded = true;
    frames[0].style.backgroundImage = "url('" + SRC[0] + "')";
    var first = new Image();
    var rest = function () {
      for (var i = 1; i < frames.length; i++) frames[i].style.backgroundImage = "url('" + SRC[i] + "')";
    };
    first.onload = rest; first.onerror = rest; first.src = SRC[0];
    setTimeout(rest, 3000);
  }

  /* ---- las cinco condiciones de portada estática (idénticas al CSS) ---- */
  var GATES = [
    '(max-width: 720px)',
    '(orientation: portrait) and (max-width: 1024px)',
    '(orientation: portrait) and (pointer: coarse)',
    '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
    '(prefers-reduced-motion: reduce)'
  ];
  function enableScrub() {
    if (scrubOn) return; scrubOn = true;
    initHeroOnce();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
    bands.forEach(function (b) { b.op = -1; b.k = -1; b.live = null; });
    frames.forEach(function (f) { f.op = -1; f.tf = ''; });
    shown = target = heroProgress();
    loadStart = performance.now();
    render(shown, performance.now());
    rafId = requestAnimationFrame(tick);
  }
  function disableScrub() {
    if (!scrubOn) return; scrubOn = false;
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onScroll);
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
  }
  function applyHeroMode() {
    if (GATES.some(function (q) { return matchMedia(q).matches; })) disableScrub();
    else enableScrub();
  }
  var MQLS = GATES.map(function (q) { return matchMedia(q); });
  MQLS.forEach(function (m) { (m.addEventListener ? m.addEventListener('change', applyHeroMode) : m.addListener(applyHeroMode)); });
  applyHeroMode();

  window.LUPO_PORTADA = { progress: heroProgress };
})();
