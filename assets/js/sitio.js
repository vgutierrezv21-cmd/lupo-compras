/* LUPOCOMPRAS · lógica general de la página */
(function () {
  var D = window.LUPO || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var clp = function (n) { return '$' + Math.round(n).toLocaleString('es-CL'); };
  var fechaLarga = function (iso) {
    var d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });
  };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---- guía de la semana ---- */
  var g = (D.guias || []).filter(function (x) { return x.id === D.guiaDeLaSemana; })[0] || (D.guias || [])[0];
  if (g) {
    var set = function (k, v) { $$('[data-g="' + k + '"]').forEach(function (el) { el.textContent = v; }); };
    set('categoria', g.categoria);
    set('fecha', 'Revisada el ' + fechaLarga(g.actualizada));
    set('fecha-corta', fechaLarga(g.actualizada));
    set('titulo', g.titulo);
    set('bajada', g.bajada);
    set('veredicto', g.veredicto);
    set('num-opciones', g.opciones.length + ' opciones');
    $$('[data-g="link-guia"]').forEach(function (a) { a.href = 'guia.html?g=' + encodeURIComponent(g.id); });
    var lineas = $('[data-g="lineas"]');
    if (lineas) lineas.innerHTML = g.opciones.map(function (o) {
      var conPrecio = typeof o.precio === 'number' && o.precio > 0;
      var baja = conPrecio && !o.antesInflado && o.precioAntes && o.precioAntes > o.precio;
      return '<div class="rline' + (o.destacada ? ' on' : '') + '">' +
        '<span class="lbl">' + esc(o.etiqueta) + (o.destacada ? ' <span class="badge">Recomendada</span>' : '') + '</span>' +
        '<span class="price">' + (conPrecio ? clp(o.precio) : 'Por confirmar') + (baja ? '<span class="old"> ' + clp(o.precioAntes) + '</span>' : '') + '</span>' +
        '<span class="why">' + esc(o.resumen) + '</span></div>';
    }).join('');
  }
  if (D.MODO_EJEMPLO) $$('[data-ejemplo]').forEach(function (el) { el.hidden = false; });

  /* ---- categorías ---- */
  var ICONS = {
    tech: '<rect x="6" y="10" width="32" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M2 34h40" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="20" r="4" fill="#FFB800"/>',
    mic: '<rect x="15" y="4" width="14" height="22" rx="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M9 20a13 13 0 0 0 26 0M22 33v7M15 40h14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="13" r="3" fill="#FFB800"/>',
    desk: '<path d="M4 22h36M8 22v16M36 22v16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="12" y="6" width="20" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="34" cy="12" r="3" fill="#FFB800"/>',
    ball: '<circle cx="22" cy="22" r="17" fill="none" stroke="currentColor" stroke-width="3"/><path d="M22 14l7 5-3 8h-8l-3-8z" fill="#FFB800"/><path d="M22 5v9M29 19l9-3M26 27l5 8M18 27l-5 8M15 19l-9-3" stroke="currentColor" stroke-width="2.5"/>',
    gift: '<rect x="6" y="16" width="32" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M4 16h36M22 16v24" stroke="currentColor" stroke-width="3"/><path d="M22 16c-3-8-12-9-12-3 0 3 6 3 12 3 6 0 12 0 12-3 0-6-9-5-12 3z" fill="#FFB800"/>'
  };
  var cats = $('#cats');
  if (cats) cats.innerHTML = (D.categorias || []).map(function (c) {
    var on = c.estado === 'activa';
    var inner = '<svg viewBox="0 0 44 44" aria-hidden="true">' + (ICONS[c.icono] || ICONS.tech) + '</svg>' +
      '<h3>' + esc(c.nombre) + '</h3><span class="pill">' + (on ? 'Ver la guía →' : 'Pronto') + '</span>';
    if (on && c.guia) return '<a class="cat rv activa" href="guia.html?g=' + encodeURIComponent(c.guia) + '">' + inner + '</a>';
    return '<div class="cat rv' + (on ? ' activa' : '') + '">' + inner + '</div>';
  }).join('');

  /* ---- calendario ---- */
  var ev = $('#eventos');
  if (ev) ev.innerHTML = (D.eventos || []).map(function (e) {
    var now = e.estado === 'ahora';
    return '<div class="ev rv' + (now ? ' ahora' : '') + '"><span class="when">' + esc(e.fecha) + '</span><h3>' + esc(e.nombre) + '</h3><p>' + esc(e.texto) + '</p><span class="state">' + (now ? 'Ahora' : 'Próximamente') + '</span></div>';
  }).join('');

  /* ---- TikTok ---- */
  $$('[data-tiktok]').forEach(function (a) { if (D.redes && D.redes.tiktok) a.href = D.redes.tiktok; });
  var anio = $('#anio'); if (anio) anio.textContent = new Date().getFullYear();

  /* ---- entradas coreografiadas ---- */
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add('in');
      obs.unobserve(el);
      setTimeout(function () { el.classList.add('settled'); }, 1400);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  $$('.obs').forEach(function (el) { obs.observe(el); });

  /* ---- menú sólido al salir de la portada ---- */
  var nav = $('#nav'), hero = $('#portada'), solid = null;
  var navCheck = function () {
    var s = hero ? hero.getBoundingClientRect().bottom < 90 : scrollY > 40;
    if (s !== solid) { nav.classList.toggle('solid', s); solid = s; }
  };
  addEventListener('scroll', navCheck, { passive: true }); navCheck();

  /* ---- pausar animaciones con la pestaña oculta ---- */
  document.addEventListener('visibilitychange', function () { document.body.classList.toggle('paused', document.hidden); });

  /* ---- el detector: mantener presionada la lupa ---- */
  var det = $('#det'), btn = $('#holdBtn');
  if (det && btn) {
    var hold = 0, holding = false, raf = null, last = 0, done = false;
    var HOLD_MS = 1300, BACK_MS = 700;
    var paint = function () { det.style.setProperty('--hold', hold.toFixed(3)); };
    var loop = function (now) {
      var dt = Math.min(64, now - (last || now)); last = now;
      if (holding) hold = Math.min(1, hold + dt / HOLD_MS);
      else hold = Math.max(0, hold - dt / BACK_MS);
      paint();
      if (hold >= 1 && !done) { done = true; holding = false; det.classList.add('done'); }
      if ((holding && hold < 1) || (!holding && hold > 0 && !done)) raf = requestAnimationFrame(loop);
      else { raf = null; last = 0; }
    };
    var start = function (e) { if (done) return; if (e) e.preventDefault(); holding = true; if (!raf) raf = requestAnimationFrame(loop); };
    var stop = function () { holding = false; if (!raf && !done) raf = requestAnimationFrame(loop); };
    btn.addEventListener('pointerdown', function (e) { try { btn.setPointerCapture(e.pointerId); } catch (err) {} start(e); });
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointercancel', stop);
    btn.addEventListener('lostpointercapture', stop);
    btn.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
    btn.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') stop(); });
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    var pinFinal = function () { hold = 1; done = true; paint(); det.classList.add('done'); };
    var reset = function () { hold = 0; done = false; paint(); det.classList.remove('done'); };
    var rm = matchMedia('(prefers-reduced-motion: reduce)');
    if (rm.matches) pinFinal();
    var onRm = function (e) { if (e.matches) pinFinal(); else reset(); };
    rm.addEventListener ? rm.addEventListener('change', onRm) : rm.addListener(onRm);
  }
})();
