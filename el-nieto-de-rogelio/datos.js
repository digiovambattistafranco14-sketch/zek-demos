/* ============================================================
   DATOS DE LA WEB. Para cambiar precios, horarios, reseñas o
   contactos se toca SOLO este archivo.

   Lo que está vacío no se muestra (o sale con un texto natural).
   No poner datos inventados.
   ============================================================ */
window.NIETO = {

  // Solo números, con 549 adelante. Ej.: '5492914000000'
  // Al completarlo, el carrito, los eventos y los botones pasan de Instagram a WhatsApp.
  whatsapp: '5492914181864',

  // Link completo del local en PedidosYa. Al completarlo aparece el botón.
  pedidosya: '',

  instagram: 'elnietoderogelio',

  // Ej.: [{ dia: 'Lunes a viernes', horas: '9 a 13 y 17 a 21' }, { dia: 'Domingo', horas: 'Cerrado' }]
  horarios: [
    { dia: 'Lunes', horas: 'Cerrado' },
    { dia: 'Martes a viernes', horas: '8:30 a 12:30 y 16:30 a 20:30' },
    { dia: 'Sábados', horas: '8:30 a 13:00 y 16:30 a 20:30' },
    { dia: 'Domingos', horas: '8:30 a 13:00' }
  ],

  // Reseñas REALES, copiadas tal cual. La sección aparece sola cuando hay al menos una.
  // Ej.: [{ texto: '...', nombre: 'Nombre A.', estrellas: 5 }]
  resenas: [],
  // Link a las reseñas de Google (opcional)
  resenasLink: '',

  // color: el del nombre en su etiqueta.
  // precio: número sin puntos (ej.: 12500). Con null dice "Consultá el precio".
  productos: [
    { id: 'especial', cat: 'pizzas', color: '#C8D25A', nombre: 'Especial', desc: 'Salsa, jamón, mozzarella, morrones y aceitunas.', precio: 21900, img: 'pizza-especial', recorte: 'recorte-especial' },
    { id: 'mozzarella', cat: 'pizzas', color: '#F0B238', nombre: 'Mozzarella', desc: 'Salsa, mozzarella y aceitunas.', precio: 17000, img: 'pizza-mozzarella', recorte: 'recorte-mozzarella' },
    { id: 'pepperoni', cat: 'pizzas', color: '#FF5A4A', nombre: 'Pepperoni', desc: 'Salsa, mozzarella, pepperoni y aceitunas.', precio: 21900, img: 'pizza-pepperoni', recorte: 'recorte-pepperoni' },
    { id: 'cuatro-quesos', cat: 'pizzas', color: '#74B3F0', nombre: 'Cuatro quesos', desc: 'Salsa, mozzarella, provolone, roquefort, sardo y aceitunas.', precio: 21900, img: 'pizza-cuatro-quesos', recorte: 'recorte-cuatro-quesos' },
    { id: 'panceta', cat: 'pizzas', color: '#DB97E6', nombre: 'Panceta', desc: 'Salsa, mozzarella, panceta ahumada y aceitunas.', precio: 21900, img: 'pizza-panceta', recorte: 'recorte-panceta' },
    { id: 'fugazzeta', cat: 'pizzas', color: '#F8DC58', nombre: 'Fugazzeta', desc: 'Salsa, mozzarella, cebolla dorada y aceitunas.', precio: 20900, img: 'pizza-fugazzeta', recorte: 'recorte-fugazzeta' },

    { id: 'chipa-clasico', cat: 'chipa', color: '#F5A63A', nombre: 'Chipá clásico', desc: 'Extra grande, extra queso.', variantes: [
      { id: 'chipa-clasico-6', unidades: 6, gramos: 240, precio: null, img: 'chipa-clasico-6' },
      { id: 'chipa-clasico-12', unidades: 12, gramos: 480, precio: null, img: 'chipa-clasico-12' },
      { id: 'chipa-clasico-18', unidades: 18, gramos: 720, precio: null, img: 'chipa-clasico-18' }
    ] },
    { id: 'chipa-pepperoni', cat: 'chipa', color: '#FF5A4A', nombre: 'Chipá con pepperoni', desc: 'El clásico, con pepperoni en la masa.', variantes: [
      { id: 'chipa-pepperoni-6', unidades: 6, gramos: 240, precio: null, img: 'chipa-pepperoni-6' },
      { id: 'chipa-pepperoni-18', unidades: 18, gramos: 720, precio: null, img: 'chipa-pepperoni-18' }
    ] },
    { id: 'chipa-roquefort', cat: 'chipa', color: '#4CC5D9', nombre: 'Chipá con roquefort', desc: 'El clásico, con roquefort en la masa.', variantes: [
      { id: 'chipa-roquefort-6', unidades: 6, gramos: 240, precio: null, img: 'chipa-roquefort-6' }
    ] },
    { id: 'chipa-mixto', cat: 'chipa', color: '#FFFEFB', nombre: 'Chipá mixto', desc: '4 clásicos, 4 con pepperoni y 4 con roquefort.', variantes: [
      { id: 'chipa-mixto-12', unidades: 12, gramos: 480, precio: null, img: 'chipa-mixto-12' }
    ] }
  ]
};
