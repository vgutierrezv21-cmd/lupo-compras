/* La mascota de Lupocompras, redibujada en vector a partir de marca-referencia/mascota-lobo.png */
(function () {
  var SVG =
    '<svg class="mascot" viewBox="80 30 260 300" xmlns="http://www.w3.org/2000/svg">' +
      '<g class="head">' +
        '<path d="M108 150 L122 58 L172 112 L200 106 L228 112 L278 58 L292 150 L282 250 L200 308 L118 250 Z" fill="#F3F2EE"/>' +
        '<path d="M128 84 L160 120 L126 128 Z" fill="#FFB800"/>' +
        '<path d="M272 84 L240 120 L274 128 Z" fill="#FFB800"/>' +
        '<circle class="blink" cx="162" cy="187" r="10" fill="#0F1B2D"/>' +
        '<path d="M165 232 L235 232 L200 282 Z" fill="#DDD8CC"/>' +
        '<ellipse cx="200" cy="242" rx="15" ry="10" fill="#0F1B2D"/>' +
        '<g class="monocle">' +
          '<line x1="262" y1="212" x2="312" y2="262" stroke="#FFB800" stroke-width="13" stroke-linecap="round"/>' +
          '<circle cx="238" cy="187" r="30" fill="#fff" stroke="#FFB800" stroke-width="10"/>' +
          '<circle class="blink" cx="238" cy="188" r="12" fill="#0F1B2D"/>' +
          '<circle cx="243" cy="182" r="4" fill="#fff"/>' +
        '</g>' +
      '</g>' +
    '</svg>';
  document.querySelectorAll('[data-mascota]').forEach(function (el) { el.innerHTML = SVG; });
})();
