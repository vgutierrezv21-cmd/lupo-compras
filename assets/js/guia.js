/* LUPOCOMPRAS · página de guía (lee la guía desde datos.js con ?g=id) */
(function () {
  var D = window.LUPO || {};
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var clp = function (n) { return '$' + Math.round(n).toLocaleString('es-CL'); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fecha = function (iso) { return new Date(iso + 'T12:00:00').toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' }); };
  var tieneLink = function (o) { return !!o.link && /^https?:\/\//.test(o.link) && o.link.indexOf('PEGA_TU_LINK') === -1; };
  var tienePrecio = function (o) { return typeof o.precio === 'number' && o.precio > 0; };

  var id = new URLSearchParams(location.search).get('g') || D.guiaDeLaSemana;
  var g = (D.guias || []).filter(function (x) { return x.id === id; })[0] || (D.guias || [])[0];
  if (!g) return;

  document.title = g.titulo + ' · Lupocompras';
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', g.titulo + '. ' + g.bajada);
  var set = function (k, v) { $$('[data-g="' + k + '"]').forEach(function (el) { el.textContent = v; }); };
  set('categoria', g.categoria);
  set('fecha', 'Revisada el ' + fecha(g.actualizada));
  set('titulo', g.titulo);
  set('bajada', g.bajada);
  set('veredicto', g.veredicto);
  if (D.MODO_EJEMPLO) $$('[data-ejemplo]').forEach(function (el) { el.hidden = false; });

  // botón principal: la opción destacada
  var top = g.opciones.filter(function (o) { return o.destacada; })[0] || g.opciones[0];
  $$('[data-g="link-top"]').forEach(function (a) {
    if (tieneLink(top)) {
      a.href = top.link;
    } else {
      a.href = '#t-tab';
      a.removeAttribute('target');
      a.removeAttribute('rel');
      a.innerHTML = 'Ver la tabla comparativa <span class="arr" aria-hidden="true">→</span>';
    }
  });

  var ml = function (o, cls) {
    if (!tieneLink(o)) return '<span class="btn btn-ghost btn-sm is-off" aria-disabled="true">Link pronto</span>';
    return '<a class="btn ' + cls + ' btn-sm" href="' + esc(o.link) + '" target="_blank" rel="sponsored noopener">Ver en Mercado Libre <span class="arr" aria-hidden="true">→</span></a>';
  };
  var veredicto = function (o) {
    if (!o.veredicto) return '—';
    var k = o.veredicto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return '<span class="vd vd-' + esc(k) + '">' + esc(o.veredicto) + '</span>';
  };
  var precio = function (o) {
    if (!tienePrecio(o)) return '<span class="price-v tbd">Por confirmar</span>';
    var html = '<span class="price-v">' + clp(o.precio) + '</span>';
    if (o.precioAntes && o.precioAntes > o.precio) {
      html += o.antesInflado
        ? '<span class="warn">El "antes" de ' + clp(o.precioAntes) + ' es precio de lista, no un descuento real</span>'
        : '<span class="old">' + clp(o.precioAntes) + '</span><span class="save">Ahorras ' + clp(o.precioAntes - o.precio) + '</span>';
    }
    return html;
  };
  var otra = function (o) {
    if (!o.otraTienda || !o.otraTienda.precio) return '<span class="muted">—</span>';
    var masBarato = tienePrecio(o) && o.otraTienda.precio < o.precio;
    return '<span class="price-v sm">' + clp(o.otraTienda.precio) + '</span><span class="where">' + esc(o.otraTienda.donde || '') + '</span>' +
      (masBarato ? '<span class="cheaper">Más barato fuera de Mercado Libre</span>' : '');
  };

  // tabla comparativa
  var cols = g.opciones;
  var rows = [
    ['Producto', function (o) { return '<b class="pname">' + esc(o.nombre) + '</b>'; }],
    ['Precio en Mercado Libre', precio, 'price'],
    ['Veredicto Lupo', veredicto],
    ['En otra tienda', otra]
  ];
  (g.caracteristicas || []).forEach(function (c) {
    rows.push([c.nombre, function (o) { return esc(o[c.clave] == null ? '—' : o[c.clave]); }]);
  });
  rows.push(['Por qué', function (o) { return esc(o.resumen); }]);
  rows.push(['Comprar', function (o) { return ml(o, o.destacada ? 'btn-accent' : 'btn-ghost'); }]);

  var html = '<thead><tr><th scope="col"><span class="sr-only">Característica</span></th>' + cols.map(function (o) {
    return '<th scope="col"' + (o.destacada ? ' class="col-on"' : '') + '>' + esc(o.etiqueta) + (o.destacada ? '<span class="badge">Recomendada</span>' : '') + '</th>';
  }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
    return '<tr><th scope="row">' + r[0] + '</th>' + cols.map(function (o) {
      var cls = [r[2], o.destacada ? 'col-on' : ''].filter(Boolean).join(' ');
      return '<td' + (cls ? ' class="' + cls + '"' : '') + '>' + r[1](o) + '</td>';
    }).join('') + '</tr>';
  }).join('') + '</tbody>';
  var tabla = $('#tabla');
  tabla.innerHTML = html;
  tabla.style.minWidth = (170 + 200 * cols.length) + 'px';

  // alternativas por presupuesto (de menor a mayor precio)
  var porPrecio = cols.slice().sort(function (a, b) {
    return (tienePrecio(a) ? a.precio : Infinity) - (tienePrecio(b) ? b.precio : Infinity);
  });
  $('#alts').innerHTML = porPrecio.map(function (o) {
    return '<div class="alt rv' + (o.destacada ? ' on' : '') + '"><span class="tag">' + esc(o.etiqueta) + '</span><span class="name">' + esc(o.nombre) + '</span>' +
      '<span class="p' + (tienePrecio(o) ? '' : ' tbd') + '">' + (tienePrecio(o) ? clp(o.precio) : 'Precio por confirmar') + '</span>' + veredicto(o) +
      '<p>' + esc(o.resumen) + '</p>' + ml(o, o.destacada ? 'btn-accent' : 'btn-ghost') + '</div>';
  }).join('');

  // qué revisamos
  var check = '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="#FFB800"/><path d="M8 14.5l4 4 8-9" fill="none" stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  $('#revisamos').innerHTML = (g.revisamos || D.revisamosNavidad || []).map(function (t) { return '<li class="rv">' + check + '<div><b>' + esc(t) + '</b></div></li>'; }).join('');

  // otras guías
  var otras = $('#otras');
  if (otras) {
    var lista = (D.guias || []).filter(function (x) { return x.id !== g.id; });
    otras.innerHTML = lista.map(function (x) {
      return '<a class="otra rv" href="guia.html?g=' + encodeURIComponent(x.id) + '"><span class="tag">' + esc(x.categoria) + '</span><span class="name">' + esc(x.titulo) + '</span><span class="arr" aria-hidden="true">→</span></a>';
    }).join('');
    var sec = $('#otras-sec');
    if (sec) sec.hidden = lista.length === 0;
  }

  var anio = $('#anio'); if (anio) anio.textContent = new Date().getFullYear();

  // entradas
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); setTimeout(function () { e.target.classList.add('settled'); }, 1400); } });
  }, { threshold: 0.12 });
  $$('.obs').forEach(function (el) { obs.observe(el); });
  document.addEventListener('visibilitychange', function () { document.body.classList.toggle('paused', document.hidden); });
})();
