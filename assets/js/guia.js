/* LUPOCOMPRAS · página de guía (lee la guía desde datos.js con ?g=id) */
(function () {
  var D = window.LUPO || {};
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var clp = function (n) { return '$' + Math.round(n).toLocaleString('es-CL'); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fecha = function (iso) { return new Date(iso + 'T12:00:00').toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' }); };

  var id = new URLSearchParams(location.search).get('g') || D.guiaDeLaSemana;
  var g = (D.guias || []).filter(function (x) { return x.id === id; })[0] || (D.guias || [])[0];
  if (!g) return;

  document.title = g.titulo + ' · Lupocompras';
  var set = function (k, v) { $$('[data-g="' + k + '"]').forEach(function (el) { el.textContent = v; }); };
  set('categoria', g.categoria);
  set('fecha', 'Revisada el ' + fecha(g.actualizada));
  set('titulo', g.titulo);
  set('bajada', g.bajada);
  set('veredicto', g.veredicto);
  if (D.MODO_EJEMPLO) $$('[data-ejemplo]').forEach(function (el) { el.hidden = false; });

  var top = g.opciones.filter(function (o) { return o.destacada; })[0] || g.opciones[0];
  $$('[data-g="link-top"]').forEach(function (a) { a.href = top.link || '#'; });

  var ml = function (o, cls) {
    return '<a class="btn ' + cls + ' btn-sm" href="' + esc(o.link || '#') + '" target="_blank" rel="sponsored noopener">Ver en Mercado Libre <span class="arr" aria-hidden="true">→</span></a>';
  };

  // tabla comparativa
  var cols = g.opciones;
  var cell = function (o, html) { return '<td' + (o.destacada ? ' class="col-on"' : '') + '>' + html + '</td>'; };
  var rows = [
    ['Precio', function (o) {
      var baja = o.precioAntes && o.precioAntes > o.precio;
      return '<span class="price-v">' + clp(o.precio) + '</span>' + (baja ? '<span class="old">' + clp(o.precioAntes) + '</span><span class="save">Ahorras ' + clp(o.precioAntes - o.precio) + '</span>' : '');
    }, 'price'],
    ['Batería', function (o) { return esc(o.bateria); }],
    ['Cancelación de ruido', function (o) { return esc(o.ruido); }],
    ['Micrófono', function (o) { return esc(o.microfono); }],
    ['Para quién', function (o) { return esc(o.resumen); }],
    ['Comprar', function (o) { return ml(o, o.destacada ? 'btn-accent' : 'btn-ghost'); }]
  ];
  var html = '<thead><tr><th scope="col"><span class="sr-only">Característica</span></th>' + cols.map(function (o) {
    return '<th scope="col"' + (o.destacada ? ' class="col-on"' : '') + '>' + esc(o.etiqueta) + (o.destacada ? '<span class="badge">Recomendada</span>' : '') + '</th>';
  }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
    return '<tr><th scope="row">' + r[0] + '</th>' + cols.map(function (o) {
      var c = r[1](o);
      return r[2] ? '<td class="' + r[2] + (o.destacada ? ' col-on' : '') + '">' + c + '</td>' : cell(o, c);
    }).join('') + '</tr>';
  }).join('') + '</tbody>';
  $('#tabla').innerHTML = html;

  // alternativas por presupuesto
  $('#alts').innerHTML = cols.map(function (o) {
    return '<div class="alt rv' + (o.destacada ? ' on' : '') + '"><span class="tag">' + esc(o.etiqueta) + '</span><span class="name">' + esc(o.nombre) + '</span><span class="p">' + clp(o.precio) + '</span><p>' + esc(o.resumen) + '</p>' + ml(o, o.destacada ? 'btn-accent' : 'btn-ghost') + '</div>';
  }).join('');

  // qué revisamos
  var check = '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="#FFB800"/><path d="M8 14.5l4 4 8-9" fill="none" stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  $('#revisamos').innerHTML = (g.revisamos || []).map(function (t) { return '<li class="rv">' + check + '<div><b>' + esc(t) + '</b></div></li>'; }).join('');

  var anio = $('#anio'); if (anio) anio.textContent = new Date().getFullYear();

  // entradas
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); setTimeout(function () { e.target.classList.add('settled'); }, 1400); } });
  }, { threshold: 0.12 });
  $$('.obs').forEach(function (el) { obs.observe(el); });
  document.addEventListener('visibilitychange', function () { document.body.classList.toggle('paused', document.hidden); });
})();
