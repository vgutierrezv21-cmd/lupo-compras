/* =====================================================================
   LUPOCOMPRAS · DATOS EDITABLES
   Este es el único archivo que necesitas tocar cada semana.
   - Cambia precios, links y fechas aquí y el sitio se actualiza solo.
   - "link" = TU link de afiliado de Mercado Libre. Busca PEGA_TU_LINK
     y reemplázalo. Mientras diga PEGA_TU_LINK, el botón muestra
     "Link pronto" y no lleva a ninguna parte.
   - precio: null  = precio en Mercado Libre por confirmar.
   - antesInflado: true = el "precio antes" es de lista; el sitio avisa
     en vez de mostrar "Ahorras".
   - veredicto de cada opción: "Cómprala", "Compara", "Espera" o "Pasa".
   - Mientras MODO_EJEMPLO sea true, el sitio muestra "Guía de ejemplo".
   ===================================================================== */

window.LUPO = {
  MODO_EJEMPLO: false,

  redes: {
    tiktok: "https://www.tiktok.com/@lupocompras", // cambia por tu usuario real
  },

  // La guía destacada en la portada (usa el "id" de una guía de abajo)
  guiaDeLaSemana: "regalos-navidad-bajo-50mil",

  // Lo que revisamos en todas las guías de Navidad
  // (cada guía puede tener su propia lista "revisamos")
  revisamosNavidad: [
    "Precio en Mercado Libre comparado con Falabella, Paris, Lider y otras tiendas",
    "Si el \"precio antes\" es un descuento real o solo el precio de lista",
    "Calificación y cantidad de ventas del producto en Mercado Libre",
    "Que tenga envío local y pueda llegar antes de Navidad",
  ],

  guias: [
    /* ---------------- REGALOS POR FECHA ---------------- */
    {
      id: "regalos-navidad-bajo-50mil",
      categoria: "Regalos por fecha",
      titulo: "Regalos de Navidad bajo $50.000",
      bajada: "Cinco regalos que se agradecen de verdad, con el precio revisado y avisando cuando en otra tienda sale más barato.",
      actualizada: "2026-12-18",
      veredicto: "Para un adulto, la OneBlade con descuento real; para la familia, Dobble nunca falla. El Stanley conviene, pero compáralo antes.",
      opciones: [
        {
          etiqueta: "OneBlade",
          destacada: true,
          nombre: "Afeitadora Philips OneBlade QP2724",
          precio: 23875,
          precioAntes: 34990,
          otraTienda: { precio: 19990, donde: "Lider (modelo básico QP1424)" },
          veredicto: "Cómprala",
          resumen: "31% de descuento. El QP1424 de Lider es la versión más básica.",
          link: "https://meli.la/2jHETRj",
        },
        {
          etiqueta: "Dobble",
          nombre: "Juego Dobble Clásico (Asmodee)",
          precio: 13990,
          precioAntes: 14990,
          otraTienda: { precio: 14990, donde: "Falabella" },
          veredicto: "Cómprala",
          resumen: "Más barato en Mercado Libre. Juego rápido para toda la familia.",
          link: "https://meli.la/15prYBJ",
        },
        {
          etiqueta: "Monopoly",
          nombre: "Monopoly Clásico (Hasbro)",
          precio: 22990,
          veredicto: "Cómprala",
          resumen: "Clásico para jugar en familia en las vacaciones.",
          link: "https://meli.la/1jqNCQj",
        },
        {
          etiqueta: "LEGO",
          nombre: "LEGO Creator 3 en 1 Tortuga 31377",
          precio: 14990,
          veredicto: "Cómprala",
          resumen: "Tres modelos en una caja: regalo para niños desde $15 mil.",
          link: "https://meli.la/2Yo1Enq",
        },
        {
          etiqueta: "Stanley",
          nombre: "Vaso térmico Stanley Quencher 887 ml",
          precio: 44990,
          otraTienda: { precio: 31990, donde: "Sodimac (Adventure, oferta)" },
          veredicto: "Compara",
          resumen: "Sodimac lo tuvo bastante más barato y Paris lo vende a $45.990. Si no hay apuro, compara.",
          link: "https://meli.la/1eoGnSS",
        },
      ],
    },

    /* ---------------- TECNOLOGÍA ---------------- */
    {
      id: "tecnologia-navidad",
      categoria: "Tecnología",
      titulo: "Tecnología para regalar bajo $50.000",
      bajada: "Audífonos, parlante y pulsera: qué conviene, qué está inflado y qué no alcanza a llegar para Navidad.",
      actualizada: "2026-12-18",
      veredicto: "Los Sony WH-CH520 son el mejor regalo de audio bajo $30 mil. Ojo con el JBL Go 4: su \"precio antes\" es de lista.",
      opciones: [
        {
          etiqueta: "Sony WH-CH520",
          destacada: true,
          nombre: "Audífonos Sony WH-CH520 (Bluetooth, hasta 50 h)",
          precio: 27990,
          precioAntes: 47990,
          otraTienda: { precio: 27990, donde: "Paris (mismo precio)" },
          veredicto: "Cómprala",
          resumen: "Unos $20.000 menos que en Falabella. Marca confiable y batería larga.",
          link: "https://meli.la/314JBxT",
        },
        {
          etiqueta: "Sony WF-C510",
          nombre: "Audífonos Sony WF-C510 (true wireless)",
          precio: 29990,
          precioAntes: 49990,
          antesInflado: true,
          otraTienda: { precio: 29990, donde: "Falabella / Paris" },
          veredicto: "Cómprala",
          resumen: "Mismo precio en las tres tiendas grandes: elige por despacho.",
          link: "https://meli.la/1uYyenK",
        },
        {
          etiqueta: "FreeBuds SE 2",
          nombre: "Audífonos Huawei FreeBuds SE 2",
          precio: 21825,
          precioAntes: 24990,
          veredicto: "Cómprala",
          resumen: "La opción más barata de marca conocida: 40 h de batería e IP54.",
          link: "https://meli.la/2pkMFU6",
        },
        {
          etiqueta: "JBL Go 4",
          nombre: "Parlante JBL Go 4",
          precio: 40730,
          precioAntes: 54990,
          antesInflado: true,
          otraTienda: { precio: 34990, donde: "Lider (vendedor externo)" },
          veredicto: "Compara",
          resumen: "En Mercado Libre va de $40.730 a $49.991 según vendedor. Compara antes de comprar.",
          link: "https://meli.la/1dNXQ7p",
        },
        {
          etiqueta: "Smart Band 11",
          nombre: "Pulsera Xiaomi Smart Band 11",
          precio: 47390,
          precioAntes: 54990,
          veredicto: "Compara",
          resumen: "La Smart Band 9 Active es más barata, pero viene desde China y no llega para Navidad.",
          link: "https://meli.la/2Z8XXdx",
        },
      ],
    },

    /* ---------------- DEPORTE Y FÚTBOL ---------------- */
    {
      id: "futbol-navidad",
      categoria: "Deporte y fútbol",
      titulo: "Regalos para el futbolero bajo $50.000",
      bajada: "Balones, canilleras y bolso. Cuando otra tienda lo tiene más barato, te lo decimos.",
      actualizada: "2026-12-18",
      veredicto: "El balón Trionda League es la mejor compra: es de partido y cuesta menos que en Falabella. El Training sale más barato fuera de Mercado Libre.",
      opciones: [
        {
          etiqueta: "Trionda League",
          destacada: true,
          nombre: "Balón adidas Trionda League N°5",
          precio: 25990,
          otraTienda: { precio: 29990, donde: "Falabella" },
          veredicto: "Cómprala",
          resumen: "$4.000 menos que en Falabella y es balón de partido.",
          link: "https://meli.la/1jLZ17r",
        },
        {
          etiqueta: "Trionda Training",
          nombre: "Balón adidas Trionda Training N°5",
          precio: 19990,
          precioAntes: 24990,
          otraTienda: { precio: 15990, donde: "Falabella (Training Box)" },
          veredicto: "Compara",
          resumen: "Más barato en Falabella ($15.990) y Paris ($16.990).",
          link: "https://meli.la/2JyGnaf",
        },
        {
          etiqueta: "Canilleras Nike",
          nombre: "Canilleras Nike J Guard",
          precio: 14990,
          otraTienda: { precio: 19990, donde: "adidas.cl (Messi Club)" },
          veredicto: "Cómprala",
          resumen: "Las más vendidas y con despacho rápido.",
          link: "https://meli.la/2djEpAd",
        },
        {
          etiqueta: "Bolso Nike",
          nombre: "Bolso Nike Brasilia 40 L",
          precio: 35990,
          precioAntes: 44990,
          veredicto: "Cómprala",
          resumen: "Útil para quien juega o va al gimnasio.",
          link: "https://meli.la/12NE3D2",
        },
        {
          etiqueta: "Balón Real Madrid",
          nombre: "Balón Real Madrid Estadios N°5",
          precio: 12591,
          precioAntes: 13990,
          veredicto: "Cómprala",
          resumen: "Regalo económico para niños hinchas.",
          link: "https://meli.la/12BgD9y",
        },
      ],
    },

    /* ---------------- HOME STUDIO ---------------- */
    {
      id: "home-studio-navidad",
      categoria: "Home studio",
      titulo: "Tu primer home studio bajo $50.000",
      bajada: "Para grabar podcast, voz o TikToks con buen audio sin gastar de más.",
      actualizada: "2026-12-18",
      veredicto: "Parte por el Fifine K669B: más de 10 mil vendidos y el mejor primer micrófono bajo $35 mil. Para grabar con el celular, el corbatero de $9.990.",
      opciones: [
        {
          etiqueta: "Fifine K669B",
          destacada: true,
          nombre: "Micrófono Fifine K669B (USB, condensador)",
          precio: 31490,
          precioAntes: 35990,
          otraTienda: { precio: 32990, donde: "Falabella" },
          veredicto: "Cómprala",
          resumen: "4,8 estrellas en Mercado Libre. En Paris llega a $49.491.",
          link: "https://meli.la/2DHCDkr",
        },
        {
          etiqueta: "Corbatero",
          nombre: "Micrófono corbatero inalámbrico Jeeyee (celular)",
          precio: 9990,
          veredicto: "Cómprala",
          resumen: "Audio claro para TikTok y Reels. Revisa que sea USB-C o Lightning según tu teléfono.",
          link: "https://meli.la/1QUcLXH",
        },
        {
          etiqueta: "Fifine K031B",
          nombre: "Micrófono de solapa inalámbrico Fifine K031B",
          precio: 22390,
          otraTienda: { precio: 15990, donde: "Falabella (caja abierta)" },
          veredicto: "Compara",
          resumen: "En Mercado Libre el mismo modelo va de $22.390 a $49.770 según vendedor.",
          link: "https://meli.la/1qBsN44",
        },
        {
          etiqueta: "Brazo + antipop",
          nombre: "Kit brazo, filtro antipop y araña para micrófono",
          precio: null,
          otraTienda: { precio: 11990, donde: "Falabella" },
          veredicto: "Compara",
          resumen: "Complemento natural del K669B. Busca la misma versión y compara.",
          link: "https://meli.la/13mPk1T",
        },
        {
          etiqueta: "Aro de luz",
          nombre: "Aro de luz LED 26 cm con trípode de 2,1 m",
          precio: null,
          veredicto: "Compara",
          resumen: "Básico para grabar de noche. Elige un vendedor con reputación verde.",
          link: "https://meli.la/1hMwqwt",
        },
      ],
    },

    /* ---------------- TRABAJO DESDE CASA ---------------- */
    {
      id: "trabajo-casa-navidad",
      categoria: "Trabajo desde casa",
      titulo: "Escritorio cómodo bajo $50.000",
      bajada: "Teclado, mouse, cámara y luz para estudiar o trabajar mejor desde la casa.",
      actualizada: "2026-12-18",
      veredicto: "El combo Logitech MK235 es la compra segura, pero su \"precio antes\" está inflado: el precio real ronda los $28 a $30 mil.",
      opciones: [
        {
          etiqueta: "Logitech MK235",
          destacada: true,
          nombre: "Combo teclado y mouse Logitech MK235",
          precio: 27990,
          precioAntes: 45754,
          antesInflado: true,
          otraTienda: { precio: 27990, donde: "Falabella" },
          veredicto: "Cómprala",
          resumen: "Mismo precio en Falabella; en Paris entre $28.990 y $31.990.",
          link: "https://meli.la/2AkK4C9",
        },
        {
          etiqueta: "Mouse M280",
          nombre: "Mouse inalámbrico Logitech M280",
          precio: 13990,
          precioAntes: 18990,
          veredicto: "Cómprala",
          resumen: "Tienda oficial Logitech con descuento. Práctico y barato.",
          link: "https://meli.la/2HBxtXL",
        },
        {
          etiqueta: "Webcam C270",
          nombre: "Webcam Logitech C270 HD",
          precio: 26990,
          precioAntes: 34990,
          veredicto: "Cómprala",
          resumen: "Varios vendedores a este precio. Evita los de envío internacional.",
          link: "https://meli.la/2KqdWGJ",
        },
        {
          etiqueta: "Lámpara LED",
          nombre: "Lámpara LED de escritorio Hosser touch (3 tonos)",
          precio: 18990,
          precioAntes: 28990,
          veredicto: "Cómprala",
          resumen: "Luz regulable para estudiar o trabajar.",
          link: "https://meli.la/2QQ4rJB",
        },
        {
          etiqueta: "Soporte notebook",
          nombre: "Soporte de notebook de aluminio plegable",
          precio: null,
          veredicto: "Compara",
          resumen: "Mejora la postura. Compara reputación del vendedor y altura máxima.",
          link: "https://meli.la/15etgE5",
        },
      ],
    },
  ],

  // Categorías. estado: "activa" o "pronto". "guia" = id de la guía a la que lleva.
  categorias: [
    { nombre: "Tecnología", estado: "activa", icono: "tech", guia: "tecnologia-navidad" },
    { nombre: "Home studio", estado: "activa", icono: "mic", guia: "home-studio-navidad" },
    { nombre: "Trabajo desde casa", estado: "activa", icono: "desk", guia: "trabajo-casa-navidad" },
    { nombre: "Deporte y fútbol", estado: "activa", icono: "ball", guia: "futbol-navidad" },
    { nombre: "Regalos por fecha", estado: "activa", icono: "gift", guia: "regalos-navidad-bajo-50mil" },
  ],

  // Calendario de eventos de ofertas
  eventos: [
    { nombre: "Navidad", fecha: "Hasta el 24 de diciembre de 2026", estado: "ahora", texto: "Regalos que llegan a tiempo y ofertas que sí son ofertas." },
    { nombre: "CyberDay", fecha: "Junio 2027 (fecha por confirmar)", estado: "pronto", texto: "Te mostramos qué precios subieron antes del evento." },
    { nombre: "Black Friday", fecha: "Noviembre 2027", estado: "pronto", texto: "Lista corta de descuentos reales, revisada a mano." },
  ],
};
