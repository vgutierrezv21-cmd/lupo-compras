/* =====================================================================
   LUPOCOMPRAS · DATOS EDITABLES
   Este es el único archivo que necesitas tocar cada semana.
   - Cambia precios, links y fechas aquí y el sitio se actualiza solo.
   - Los links de Mercado Libre deben ser TUS links de afiliado.
   - Mientras MODO_EJEMPLO sea true, el sitio muestra una etiqueta
     "Guía de ejemplo". Ponlo en false cuando cargues tu primera guía real.
   ===================================================================== */

window.LUPO = {
  MODO_EJEMPLO: true,

  redes: {
    tiktok: "https://www.tiktok.com/@lupocompras", // cambia por tu usuario real
  },

  // La guía que aparece destacada en la portada (usa el "id" de una guía de abajo)
  guiaDeLaSemana: "audifonos-bajo-40mil",

  guias: [
    {
      id: "audifonos-bajo-40mil",
      categoria: "Tecnología",
      titulo: "Audífonos inalámbricos bajo $40.000",
      bajada: "Para la micro, el gym y las clases online. Tres opciones que valen lo que cuestan.",
      actualizada: "2026-12-18",
      veredicto: "Si solo compras uno, que sea la opción Equilibrio: suena mejor que el resto de su rango y la batería aguanta la semana.",
      // Opciones de la tabla comparativa. "link" = tu link de afiliado de Mercado Libre.
      opciones: [
        {
          etiqueta: "Ahorro",
          nombre: "Opción Ahorro (reemplaza con el modelo real)",
          precio: 14990,
          precioAntes: 19990,
          bateria: "20 h",
          ruido: "No",
          microfono: "Básico",
          resumen: "Cumple para escuchar música. No lo uses para llamadas largas.",
          link: "#",
        },
        {
          etiqueta: "Equilibrio",
          destacada: true,
          nombre: "Opción Equilibrio (reemplaza con el modelo real)",
          precio: 27990,
          precioAntes: 32990,
          bateria: "32 h",
          ruido: "Sí, básica",
          microfono: "Bueno",
          resumen: "El punto justo entre precio y calidad. Es la que más recomendamos.",
          link: "#",
        },
        {
          etiqueta: "Top",
          nombre: "Opción Top (reemplaza con el modelo real)",
          precio: 39990,
          precioAntes: 39990,
          bateria: "40 h",
          ruido: "Sí, buena",
          microfono: "Muy bueno",
          resumen: "Para quien pasa horas en videollamadas o viaja seguido.",
          link: "#",
        },
      ],
      // Qué revisamos para esta guía
      revisamos: [
        "Precio de los últimos 90 días en Mercado Libre",
        "Opiniones de compradores con más de 3 meses de uso",
        "Costo total si pagas en cuotas",
        "Garantía y reputación del vendedor",
      ],
    },
  ],

  // Categorías. estado: "activa" o "pronto"
  categorias: [
    { nombre: "Tecnología", estado: "activa", icono: "tech" },
    { nombre: "Home studio", estado: "pronto", icono: "mic" },
    { nombre: "Trabajo desde casa", estado: "pronto", icono: "desk" },
    { nombre: "Deporte y fútbol", estado: "pronto", icono: "ball" },
    { nombre: "Regalos por fecha", estado: "pronto", icono: "gift" },
  ],

  // Calendario de eventos de ofertas
  eventos: [
    { nombre: "Navidad", fecha: "Hasta el 24 de diciembre de 2026", estado: "ahora", texto: "Regalos que llegan a tiempo y ofertas que sí son ofertas." },
    { nombre: "CyberDay", fecha: "Junio 2027 (fecha por confirmar)", estado: "pronto", texto: "Te mostramos qué precios subieron antes del evento." },
    { nombre: "Black Friday", fecha: "Noviembre 2027", estado: "pronto", texto: "Lista corta de descuentos reales, revisada a mano." },
  ],
};
