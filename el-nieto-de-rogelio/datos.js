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
  horarios: [],

  // Reseñas REALES, copiadas tal cual. La sección aparece sola cuando hay al menos una.
  // Ej.: [{ texto: '...', nombre: 'Nombre A.', estrellas: 5 }]
  resenas: [],
  // Link a las reseñas de Google (opcional)
  resenasLink: '',

  // precio: número sin puntos (ej.: 12500). Con null dice "Consultá el precio".
  productos: [
    { id: 'especial', cat: 'pizzas', nombre: 'Especial', desc: 'Salsa, jamón, mozzarella, morrones y aceitunas.', precio: null, img: 'pizza-especial', recorte: 'recorte-especial' },
    { id: 'mozzarella', cat: 'pizzas', nombre: 'Mozzarella', desc: 'Salsa, mozzarella y aceitunas.', precio: null, img: 'pizza-mozzarella', recorte: 'recorte-mozzarella' },
    { id: 'pepperoni', cat: 'pizzas', nombre: 'Pepperoni', desc: 'Salsa, mozzarella, pepperoni y aceitunas.', precio: null, img: 'pizza-pepperoni', recorte: 'recorte-pepperoni' },
    { id: 'cuatro-quesos', cat: 'pizzas', nombre: 'Cuatro quesos', desc: 'Salsa, mozzarella, provolone, roquefort, sardo y aceitunas.', precio: null, img: 'pizza-cuatro-quesos', recorte: 'recorte-cuatro-quesos' },
    { id: 'panceta', cat: 'pizzas', nombre: 'Panceta', desc: 'Salsa, mozzarella, panceta ahumada y aceitunas.', precio: null, img: 'pizza-panceta', recorte: 'recorte-panceta' },
    { id: 'fugazzeta', cat: 'pizzas', nombre: 'Fugazzeta', desc: 'Salsa, mozzarella, cebolla dorada y aceitunas.', precio: null, img: 'pizza-fugazzeta', recorte: 'recorte-fugazzeta' },

    { id: 'chipa-clasico', cat: 'chipa', nombre: 'Chipá clásico', desc: 'Extra grande, extra queso.', variantes: [
      { id: 'chipa-clasico-6', unidades: 6, gramos: 240, precio: null, img: 'chipa-clasico-6' },
      { id: 'chipa-clasico-12', unidades: 12, gramos: 480, precio: null, img: 'chipa-clasico-12' },
      { id: 'chipa-clasico-18', unidades: 18, gramos: 720, precio: null, img: 'chipa-clasico-18' }
    ] },
    { id: 'chipa-pepperoni', cat: 'chipa', nombre: 'Chipá con pepperoni', desc: 'El clásico, con pepperoni en la masa.', variantes: [
      { id: 'chipa-pepperoni-6', unidades: 6, gramos: 240, precio: null, img: 'chipa-pepperoni-6' },
      { id: 'chipa-pepperoni-18', unidades: 18, gramos: 720, precio: null, img: 'chipa-pepperoni-18' }
    ] },
    { id: 'chipa-roquefort', cat: 'chipa', nombre: 'Chipá con roquefort', desc: 'El clásico, con roquefort en la masa.', variantes: [
      { id: 'chipa-roquefort-6', unidades: 6, gramos: 240, precio: null, img: 'chipa-roquefort-6' }
    ] },
    { id: 'chipa-mixto', cat: 'chipa', nombre: 'Chipá mixto', desc: '4 clásicos, 4 con pepperoni y 4 con roquefort.', variantes: [
      { id: 'chipa-mixto-12', unidades: 12, gramos: 480, precio: null, img: 'chipa-mixto-12' }
    ] }
  ]
};
