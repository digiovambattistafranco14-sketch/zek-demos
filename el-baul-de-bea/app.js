(function () {
  'use strict';

  var WA = '34605621317';
  var barra = document.getElementById('barra'), fijarBarraHasta = 0;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var waLink = function (txt) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(txt); };
  var euros = function (n) {
    var s = (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
    return s.replace(/,00$/, '') + ' €';
  };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- Entrada: un corazón que se borda punto a punto ---------- */
  var entrada = $('#entrada');
  if (document.documentElement.classList.contains('con-entrada') && entrada) {
    var patron = ['.XX...XX.', 'XXXX.XXXX', 'XXXXXXXXX', 'XXXXXXXXX', '.XXXXXXX.', '..XXXXX..', '...XXX...', '....X....'];
    var svg = $('#corazon'), ns = 'http://www.w3.org/2000/svg', c = 10, m = 2.2, html = '';
    patron.forEach(function (fila, y) {
      fila.split('').forEach(function (v, x) {
        if (v !== 'X') return;
        var x1 = x * c + m, y1 = y * c + m, x2 = (x + 1) * c - m, y2 = (y + 1) * c - m;
        // primero la media puntada "/" de toda la fila, después la vuelta "\"
        var d1 = (y * 70 + x * 9), d2 = (y * 70 + 360 + (8 - x) * 9);
        html += '<line x1="' + x1 + '" y1="' + y2 + '" x2="' + x2 + '" y2="' + y1 + '" style="animation-delay:' + d1 + 'ms"/>';
        html += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="animation-delay:' + d2 + 'ms"/>';
      });
    });
    svg.innerHTML = html;
    var cerrarEntrada = function () {
      if (entrada.classList.contains('fuera')) return;
      try { sessionStorage.setItem('baul-entrada', '1'); } catch (e) {}
      entrada.classList.add('fuera');
      setTimeout(function () { document.documentElement.classList.remove('con-entrada'); entrada.remove(); }, 650);
    };
    setTimeout(cerrarEntrada, 1650);
    entrada.addEventListener('click', cerrarEntrada);
    window.addEventListener('keydown', cerrarEntrada, { once: true });
  } else if (entrada) {
    entrada.remove();
  }

  /* ---------- Fotos ---------- */
  var DIM = {
    'bolsa-forro': [1200, 1104], 'bolsas-peces-dos': [1129, 1500], 'bordado-corazon': [640, 640], 'cojin-azul': [1000, 1172],
    'faro-cuadro': [900, 1189], 'flor-tela': [1200, 1144], 'jersey-bebe': [1200, 1010], 'jersey-bebe-colcha': [1200, 900],
    'jersey-bebe-cruzado': [1200, 750], 'llavero-sandias': [764, 981], 'llaveros-lauburu-fresa-b': [833, 555],
    'marcapaginas-arcoiris': [1040, 1700], 'patron-cerezas': [1100, 1100], 'patron-jarras': [928, 450], 'patron-monito': [1200, 630],
    'patron-osita': [1100, 1100], 'patron-patitos': [1200, 720], 'posavasos-lauburu': [833, 554], 'reloj-frutas': [929, 928],
    'velero-tira': [697, 820]
  };
  function imgTag(n, alt, sizes, extra) {
    var d = DIM[n], l = Math.min(1100, d[0]), s = Math.min(560, d[0]);
    return '<img src="img/' + n + '-s.webp" srcset="img/' + n + '-s.webp ' + s + 'w, img/' + n + '-l.webp ' + l + 'w" sizes="' + (sizes || '(min-width: 900px) 34vw, 92vw') +
      '" width="' + d[0] + '" height="' + d[1] + '" loading="lazy" decoding="async" alt="' + esc(alt) + '"' + (extra || '') + '>';
  }

  /* ---------- Catálogo (precios de su web y de su Instagram) ---------- */
  var CATS = [
    { id: 'marcapaginas', nombre: 'Marcapáginas', fichas: [{
      titulo: 'Marcapáginas',
      texto: 'Bordados a mano en punto de cruz: corazones, setas, flores o el dibujo que me pidas.',
      cita: 'Casi lo tiro a la basura: al hacer el agujero de la borla, ¡crack!, se abrió la tela. Lo apañé con unas puntaditas y ahí está, con sus fallos y todo.',
      fotos: [
        ['marcapaginas-arcoiris', 'Marcapáginas de corazones del rojo al azul en punto de cruz, con borla de hilos'],
        ['bordado-corazon', 'Marcapáginas a medio bordar con un corazón rojo']
      ],
      grupos: [
        { items: [
          { id: 'mp-basico', nombre: 'Básico', sub: 'Sin borla', precio: 6.5, inicial: true },
          { id: 'mp-clasico', nombre: 'Clásico', sub: 'Con borla', precio: 9, sello: 'El más vendido', inicial: true },
          { id: 'mp-premium', nombre: 'Premium', sub: 'Doble cara', precio: 12, inicial: true }
        ] },
        { titulo: 'Packs', items: [
          { id: 'mp-pack2', nombre: 'Pack 2 «Romántico»', sub: 'Dos marcapáginas', precio: 14 },
          { id: 'mp-pack3', nombre: 'Pack 3 «Colección»', sub: 'Setas, flores o corazones', precio: 18, sello: 'Top ventas' },
          { id: 'mp-pack5', nombre: 'Pack 5 «Lectoras»', sub: 'Cinco marcapáginas', precio: 26 }
        ] }
      ],
      nota: '¿Con tu inicial? Son 3 € más: lo marcas en tu pedido. ¿Más de 10 para una boda, un bautizo o una comunión? Mira los <a href="#encargos">detalles para invitados</a>.'
    }] },
    { id: 'llaveros', nombre: 'Llaveros', fichas: [{
      titulo: 'Llaveros bordados',
      texto: 'Me pedisteis algo más pequeño y rápido, y aquí están: tu inicial o un dibujo, bordado en punto de cruz y colgando de las llaves.',
      fotos: [
        ['llaveros-lauburu-fresa-b', 'Tres llaveros bordados en punto de cruz, con el lauburu, una fresa y la letra B, y su etiqueta de El Baúl de Bea'],
        ['llavero-sandias', 'Llavero rectangular de punto de cruz con rodajas de sandía sobre fondo rosa', 'Para el verano, el de sandías.']
      ],
      grupos: [{ items: [
        { id: 'll-uno', nombre: 'Un llavero', sub: 'Con un dibujo', precio: 9 },
        { id: 'll-pers', nombre: 'Personalizado', sub: 'Inicial y florecita, o un nombre corto', precio: 11, desde: true },
        { id: 'll-pack2', nombre: 'Pack de 2', sub: 'A elegir', precio: 16 },
        { id: 'll-pack3', nombre: 'Pack de 3', sub: 'Letra y frase', precio: 25 },
        { id: 'll-pack5', nombre: 'Pack familiar', sub: 'Cinco llaveros', precio: 40 }
      ] }],
      nota: 'Los colores los eliges tú. Los personalizados tardan 1 o 2 días más.'
    }] },
    { id: 'bolsas', nombre: 'Bolsas', fichas: [{
      titulo: 'Tote bags bordadas',
      texto: 'Bolsa de algodón 100 % y asa larga. Cada dibujo es único, no hay dos iguales. Para regalar o para el día a día.',
      fotos: [['velero-tira', 'Velero de velas roja y azul bordado en punto de cruz sobre tela Aida', 'El velero de mi capazo marinero, todavía en la tela.']],
      grupos: [{ items: [
        { id: 'tb-mini', nombre: 'Mini', sub: '3 florecitas, un corazón o una inicial', precio: 18.9 },
        { id: 'tb-mediana', nombre: 'Mediana', sub: 'Nombre y flores, o un animalito', precio: 26.9 },
        { id: 'tb-grande', nombre: 'Grande o personalizada', sub: 'La que tú imagines', precio: 35, desde: true }
      ] }]
    }, {
      titulo: 'Bolsas de tela de peces',
      texto: 'Cosidas por mí: tela con estampado de peces azules y forro por dentro.',
      fotos: [
        ['bolsas-peces-dos', 'Dos bolsas de tela de peces, una clara y otra azul marino'],
        ['bolsa-forro', 'Interior de una bolsa de peces con su forro']
      ],
      grupos: [{ items: [
        { id: 'bp-mini', nombre: 'Mini', precio: 18.9 },
        { id: 'bp-mediana', nombre: 'Mediana', precio: 26.9 },
        { id: 'bp-grande', nombre: 'Grande', precio: 35, desde: true }
      ] }]
    }] },
    { id: 'bebe', nombre: 'Ropa de bebé', fichas: [{
      titulo: 'Ropa de bebé de punto',
      texto: 'Chaquetas y jerséis de bebé tejidos a mano. Cuéntame para quién es y lo hablamos.',
      fotos: [
        ['jersey-bebe', 'Jersey de bebé rosa de punto con bolsillos y botones'],
        ['jersey-bebe-colcha', 'Jersey de bebé rosa de punto sobre una colcha'],
        ['jersey-bebe-cruzado', 'Chaqueta cruzada de bebé de punto rosa']
      ],
      consulta: 'Hola Bea, me interesa una chaqueta o un jersey de bebé de punto. ¿Qué precio tiene?'
    }] },
    { id: 'casa', nombre: 'Para casa', fichas: [{
      titulo: 'Cojines y cuadros',
      texto: 'Cuadros de punto de cruz con el dibujo que quieras (un faro, un nombre, una fecha) y cojines cosidos a mano.',
      fotos: [
        ['faro-cuadro', 'Cuadro de punto de cruz de un faro azul y blanco'],
        ['cojin-azul', 'Cojín azul de cuadros con florecitas'],
        ['reloj-frutas', 'Esfera de reloj de cocina con frutas en punto de cruz', 'Para un reloj de cocina.']
      ],
      consulta: 'Hola Bea, me interesa un cuadro o un cojín. Mi idea es: '
    }, {
      titulo: 'Posavasos',
      texto: 'Posavasos bordados con el lauburu, en rojo, verde o negro, y con la ikurriña. Para tu mesa o para regalar.',
      fotos: [['posavasos-lauburu', 'Cuatro posavasos de punto de cruz: el lauburu en rojo, en verde y en negro, y la ikurriña']],
      consulta: 'Hola Bea, me interesan los posavasos. ¿Qué precio tienen?'
    }, {
      titulo: 'Flores de tela',
      texto: 'Mi rosa flamenca, hecha a mano con tela.',
      fotos: [['flor-tela', 'Rosa flamenca roja hecha con tela']],
      consulta: 'Hola Bea, me interesa una flor de tela. ¿Qué precio tiene?'
    }] },
    { id: 'patrones', nombre: 'Patrones en PDF', patrones: {
      titulo: 'Patrones en PDF',
      texto: 'Mis diseños para que los bordes en casa. Valen para principiantes y para expertas. Las fotos son de mis bordados de cada patrón.',
      items: [
        { id: 'pt-patitos', nombre: 'Patitos en el agua', precio: 8.9, foto: 'patron-patitos', alt: 'Dos patitos amarillos bordados en punto de cruz', pdf: true },
        { id: 'pt-cerezas', nombre: 'Cerecitas', precio: 7.9, foto: 'patron-cerezas', alt: 'Dos cerezas rojas con hojas bordadas en punto de cruz', pdf: true },
        { id: 'pt-monito', nombre: 'Monito tropical', precio: 9.9, foto: 'patron-monito', alt: 'Una palmera y un mono bordados en punto de cruz', pdf: true },
        { id: 'pt-osita', nombre: 'Osita romántica', precio: 9.9, foto: 'patron-osita', alt: 'Una osita con vestido de lunares bordada en punto de cruz', pdf: true },
        { id: 'pt-jarras', nombre: 'Jarras cerveceras', precio: 8.5, foto: 'patron-jarras', alt: 'Cuatro jarras azules bordadas en punto de cruz', pdf: true }
      ]
    } }
  ];

  var ITEMS = {};
  CATS.forEach(function (c) {
    (c.fichas || []).forEach(function (f) {
      (f.grupos || []).forEach(function (g) {
        g.items.forEach(function (it) { it.producto = f.titulo; it.foto = it.foto || f.fotos[0][0]; ITEMS[it.id] = it; });
      });
    });
    if (c.patrones) c.patrones.items.forEach(function (it) { it.producto = 'Patrón en PDF'; ITEMS[it.id] = it; });
  });

  var ICONO_MAS = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  var ICONO_OK = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function precioHTML(it) {
    return '<span class="fila__precio">' + (it.desde ? '<small>desde</small>' : '') + euros(it.precio) + '</span>';
  }

  function fichaHTML(f) {
    var n = f.fotos.length;
    var fotos = '<div class="ficha__fotos" data-n="' + n + '">' + f.fotos.map(function (p, i) {
      return '<figure>' + imgTag(p[0], p[1], i === 0 ? '(min-width: 900px) 36vw, 92vw' : '(min-width: 900px) 18vw, 46vw') +
        (p[2] ? '<figcaption>' + esc(p[2]) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>';
    var info = '<div class="ficha__info"><h3>' + esc(f.titulo) + '</h3><p>' + esc(f.texto) + '</p>' +
      (f.cita ? '<blockquote class="cita"><p>' + esc(f.cita) + '</p><footer>Bea, del marcapáginas de arcoíris</footer></blockquote>' : '');
    if (f.grupos) {
      info += '<ul class="lista">' + f.grupos.map(function (g) {
        return (g.titulo ? '<li class="lista__grupo">' + esc(g.titulo) + '</li>' : '') + g.items.map(function (it) {
          return '<li class="fila"><span class="fila__nombre"><b>' + esc(it.nombre) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') +
            (it.sello ? '<span class="sello">' + esc(it.sello) + '</span>' : '') + '</span>' + precioHTML(it) +
            '<button class="mas" type="button" data-anadir="' + it.id + '" aria-label="Añadir ' + esc(f.titulo + ' ' + it.nombre) + ' a tu pedido">' + ICONO_MAS + '</button></li>';
        }).join('');
      }).join('') + '</ul>';
    }
    if (f.consulta) {
      info += '<div class="consulta"><span class="consulta__precio">Precio a consultar</span><a class="btn btn--wa" href="' + waLink(f.consulta) +
        '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="#i-wa"/></svg>Pregúntame por WhatsApp</a></div>';
    }
    if (f.nota) info += '<p class="nota">' + f.nota + '</p>';
    info += '</div>';
    return '<article class="ficha' + (f.grupos ? '' : ' ficha--compacta') + '">' + fotos + info + '</article>';
  }

  function patronesHTML(p) {
    return '<div class="cabeza" style="margin-bottom:6px"><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.texto) + '</p></div><div class="patrones">' +
      p.items.map(function (it) {
        return '<div class="patron">' + imgTag(it.foto, it.alt, '(min-width: 900px) 18vw, 46vw') + '<div class="patron__pie"><div><b>' + esc(it.nombre) + '</b><span>' + euros(it.precio) +
          '</span></div><button class="mas" type="button" data-anadir="' + it.id + '" aria-label="Añadir el patrón ' + esc(it.nombre) + ' a tu pedido">' + ICONO_MAS + '</button></div></div>';
      }).join('') + '</div>';
  }

  var pestanas = $('#pestanas'), panel = $('#panel');
  pestanas.innerHTML = CATS.map(function (c, i) {
    return '<button class="pestana" role="tab" type="button" id="tab-' + c.id + '" aria-controls="panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-cat="' + c.id + '">' + esc(c.nombre) + '</button>';
  }).join('');

  function mostrar(id, animar) {
    var c = CATS.filter(function (x) { return x.id === id; })[0];
    $$('.pestana', pestanas).forEach(function (b) {
      var si = b.dataset.cat === id;
      b.setAttribute('aria-selected', si); b.tabIndex = si ? 0 : -1;
      if (si && animar) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducir ? 'auto' : 'smooth' });
    });
    panel.setAttribute('aria-labelledby', 'tab-' + id);
    panel.innerHTML = c.patrones ? patronesHTML(c.patrones) : c.fichas.map(fichaHTML).join('');
    panel.dataset.cols = (!c.patrones && c.fichas.every(function (f) { return !f.grupos; })) ? c.fichas.length : 0;
    if (animar && !reducir) { panel.classList.remove('cambia'); void panel.offsetWidth; panel.classList.add('cambia'); }
  }
  pestanas.addEventListener('click', function (e) {
    var b = e.target.closest('.pestana'); if (b) mostrar(b.dataset.cat, true);
  });
  pestanas.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var tabs = $$('.pestana', pestanas), i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var j = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    mostrar(tabs[j].dataset.cat, true); tabs[j].focus(); e.preventDefault();
  });
  mostrar('marcapaginas', false);

  /* ---------- Pedido ---------- */
  var carrito = [];
  try { carrito = JSON.parse(localStorage.getItem('baul-pedido') || '[]').filter(function (l) { return ITEMS[l.id]; }); } catch (e) { carrito = []; }
  var entregaSel = 'envio';
  var guardar = function () { try { localStorage.setItem('baul-pedido', JSON.stringify(carrito)); } catch (e) {} };
  var cuenta = function () { return carrito.reduce(function (a, l) { return a + l.n; }, 0); };
  var soloPdf = function () { return carrito.length && carrito.every(function (l) { return ITEMS[l.id].pdf; }); };
  var lineaTotal = function (l) { var it = ITEMS[l.id]; return (it.precio + (l.inicial ? 3 : 0)) * l.n; };

  var pedidoN = $('#pedidoN'), btnPedido = $('#abrirPedido');
  function pintarContador(saltar) {
    pedidoN.textContent = cuenta();
    if (saltar && !reducir) { btnPedido.classList.remove('salta'); void btnPedido.offsetWidth; btnPedido.classList.add('salta'); }
  }

  var aviso = $('#aviso'), avisoT;
  function avisar(txt) {
    aviso.innerHTML = '<span>' + esc(txt) + '</span><button type="button" data-ver-pedido>Ver pedido</button>';
    requestAnimationFrame(function () { aviso.classList.add('visible'); });
    waFlota.classList.add('escondida');
    clearTimeout(avisoT);
    avisoT = setTimeout(function () {
      aviso.classList.remove('visible');
      if (pedido.hidden) waFlota.classList.remove('escondida');
    }, 2600);
  }

  function anadir(id, boton) {
    var l = carrito.filter(function (x) { return x.id === id; })[0];
    if (l) l.n++; else carrito.push({ id: id, n: 1, inicial: false });
    guardar(); pintarContador(true); pintarPedido();
    barra.classList.remove('oculta'); fijarBarraHasta = Date.now() + 1800;
    var it = ITEMS[id];
    avisar('Añadido: ' + (it.pdf ? 'patrón ' + it.nombre : it.producto.replace('Tote bags bordadas', 'Tote bag').replace('Bolsas de tela de peces', 'Bolsa de peces').replace('Llaveros bordados', 'Llavero') + ', ' + it.nombre.toLowerCase()));
    if (boton) {
      boton.classList.add('hecho'); boton.innerHTML = ICONO_OK;
      setTimeout(function () { boton.classList.remove('hecho'); boton.innerHTML = ICONO_MAS; }, 1200);
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-anadir]');
    if (b) anadir(b.dataset.anadir, b);
    if (e.target.closest('[data-ver-pedido]')) { aviso.classList.remove('visible'); abrirPedido(); }
  });

  var cuerpo = $('#pedidoCuerpo'), pie = $('#pedidoPie');
  var datos = { nombre: '', nota: '' };

  function pintarPedido() {
    if (!carrito.length) {
      cuerpo.innerHTML = '<div class="vacio"><b>Tu pedido está vacío</b><p>Añade lo que te guste del baúl con el botón + y aquí lo verás.</p><a class="btn btn--granate" href="#baul" data-cerrar-pedido>Ver el baúl</a></div>';
      pie.innerHTML = '';
      return;
    }
    var html = carrito.map(function (l, i) {
      var it = ITEMS[l.id];
      return '<div class="item"><img src="img/' + it.foto + '-s.webp" alt="" loading="lazy"><div><p class="item__nombre">' + esc(it.pdf ? it.nombre : it.producto) +
        '<small>' + esc(it.pdf ? 'Patrón en PDF' : it.nombre + (it.sub ? ', ' + it.sub.toLowerCase() : '')) + '</small></p>' +
        (it.inicial ? '<label class="item__extra"><input type="checkbox" data-inicial="' + i + '"' + (l.inicial ? ' checked' : '') + '> Con mi inicial (+3 €)</label>' : '') +
        '</div><div class="item__lado"><span class="item__precio">' + (it.desde ? 'desde ' : '') + euros(lineaTotal(l)) + '</span>' +
        '<span class="mini"><button type="button" data-menos="' + i + '" aria-label="Quitar uno">' + (l.n === 1 ? '×' : '−') + '</button><span>' + l.n +
        '</span><button type="button" data-mas="' + i + '" aria-label="Añadir uno">+</button></span></div></div>';
    }).join('');
    if (!soloPdf()) {
      html += '<fieldset class="entrega"><legend>¿Cómo te lo hago llegar?</legend>' +
        '<label class="opcion"><input type="radio" name="entrega" value="envio"' + (entregaSel === 'envio' ? ' checked' : '') + '><span>Envío a casa</span><small>3,90 €</small></label>' +
        '<label class="opcion"><input type="radio" name="entrega" value="recogida"' + (entregaSel === 'recogida' ? ' checked' : '') + '><span>Lo recojo en Bilbao</span><small>Gratis</small></label></fieldset>';
    }
    html += '<label class="campo"><span>Tu nombre</span><input type="text" id="pNombre" autocomplete="given-name" value="' + esc(datos.nombre) + '"></label>' +
      '<label class="campo"><span>Algo que quieras contarme <i>(colores, inicial, dibujo…)</i></span><textarea id="pNota" rows="2">' + esc(datos.nota) + '</textarea></label>';
    cuerpo.innerHTML = html;
    pintarPie();
  }
  function pintarPie() {
    if (!carrito.length) return;
    var sub = carrito.reduce(function (a, l) { return a + lineaTotal(l); }, 0);
    var envio = (!soloPdf() && entregaSel === 'envio') ? 3.9 : 0;
    var desde = carrito.some(function (l) { return ITEMS[l.id].desde; });
    pie.innerHTML = '<div class="total"><span>Total' + (envio ? ' con envío' : '') + '</span><b>' + (desde ? 'desde ' : '') + euros(sub + envio) + '</b></div>' +
      (desde ? '<p class="total__nota">Lo personalizado depende de lo que pidas: Bea te confirma el precio.</p>' : '') +
      '<a class="btn btn--wa btn--ancho" id="enviarPedido" href="#" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="#i-wa"/></svg>Enviar pedido por WhatsApp</a>';
  }

  function mensajePedido() {
    var t = '¡Hola Bea! Quiero hacer este pedido:\n';
    carrito.forEach(function (l) {
      var it = ITEMS[l.id];
      var nombre = it.pdf ? 'Patrón en PDF «' + it.nombre + '»' : it.producto + ', ' + it.nombre.toLowerCase();
      t += '\n• ' + l.n + ' × ' + nombre + (l.inicial ? ', con mi inicial' : '') + ': ' + (it.desde ? 'desde ' : '') + euros(lineaTotal(l));
    });
    var sub = carrito.reduce(function (a, l) { return a + lineaTotal(l); }, 0);
    var envio = 0;
    if (!soloPdf()) {
      if (entregaSel === 'envio') { envio = 3.9; t += '\n\nEntrega: envío a casa (3,90 €)'; }
      else t += '\n\nEntrega: lo recojo en Bilbao';
    }
    var desde = carrito.some(function (l) { return ITEMS[l.id].desde; });
    t += '\nTotal: ' + (desde ? 'desde ' : '') + euros(sub + envio);
    if (datos.nota.trim()) t += '\n\nTe cuento: ' + datos.nota.trim();
    if (datos.nombre.trim()) t += '\n\nSoy ' + datos.nombre.trim() + '.';
    return t;
  }

  cuerpo.addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('[data-mas]'))) { carrito[+b.dataset.mas].n++; }
    else if ((b = e.target.closest('[data-menos]'))) {
      var i = +b.dataset.menos; carrito[i].n--; if (carrito[i].n <= 0) carrito.splice(i, 1);
    } else if (e.target.closest('[data-cerrar-pedido]')) { cerrarPedido(); return; }
    else return;
    guardar(); pintarContador(false); pintarPedido();
  });
  cuerpo.addEventListener('change', function (e) {
    if (e.target.dataset.inicial != null) { carrito[+e.target.dataset.inicial].inicial = e.target.checked; guardar(); pintarPedido(); }
    if (e.target.name === 'entrega') { entregaSel = e.target.value; pintarPie(); }
  });
  cuerpo.addEventListener('input', function (e) {
    if (e.target.id === 'pNombre') datos.nombre = e.target.value;
    if (e.target.id === 'pNota') datos.nota = e.target.value;
  });
  pie.addEventListener('click', function (e) {
    var a = e.target.closest('#enviarPedido');
    if (a) a.href = waLink(mensajePedido());
  });

  var pedido = $('#pedido'), velo = $('#velo'), waFlota = $('#waFlota'), ultimoFoco = null;
  function abrirPedido() {
    ultimoFoco = document.activeElement;
    pintarPedido();
    pedido.hidden = false; velo.hidden = false;
    requestAnimationFrame(function () { pedido.classList.add('abierto'); velo.classList.add('visible'); });
    waFlota.classList.add('escondida');
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
    setTimeout(function () { $('#cerrarPedido').focus(); }, 60);
  }
  function cerrarPedido() {
    pedido.classList.remove('abierto'); velo.classList.remove('visible');
    waFlota.classList.remove('escondida');
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
    setTimeout(function () { pedido.hidden = true; velo.hidden = true; }, reducir ? 0 : 420);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  btnPedido.addEventListener('click', abrirPedido);
  $('#cerrarPedido').addEventListener('click', cerrarPedido);
  velo.addEventListener('click', cerrarPedido);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !pedido.hidden) cerrarPedido();
    if (e.key === 'Escape' && !menu.hidden) cerrarMenu();
    if (e.key === 'Tab' && !pedido.hidden) {
      var f = $$('button, a[href], input, textarea', pedido).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { f[f.length - 1].focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { f[0].focus(); e.preventDefault(); }
    }
  });
  pintarContador(false);

  /* ---------- Menú del celu ---------- */
  var menu = $('#menu'), btnMenu = $('#abrirMenu');
  function abrirMenu() {
    menu.hidden = false; menu.classList.add('abierto'); btnMenu.setAttribute('aria-expanded', 'true'); btnMenu.setAttribute('aria-label', 'Cerrar menú');
    document.body.style.overflow = 'hidden'; barra.classList.remove('oculta');
  }
  function cerrarMenu() {
    menu.hidden = true; menu.classList.remove('abierto'); btnMenu.setAttribute('aria-expanded', 'false'); btnMenu.setAttribute('aria-label', 'Abrir menú');
    document.body.style.overflow = '';
  }
  btnMenu.addEventListener('click', function () { menu.hidden ? abrirMenu() : cerrarMenu(); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) cerrarMenu(); });

  /* ---------- Barra: se esconde al bajar, vuelve al subir ---------- */
  var ultimoY = window.scrollY, tick = false;
  function alScroll() {
    var y = window.scrollY;
    if (menu.hidden && Date.now() > fijarBarraHasta) {
      if (y > 140 && y > ultimoY + 6) barra.classList.add('oculta');
      else if (y < ultimoY - 6 || y < 140) barra.classList.remove('oculta');
    }
    ultimoY = y; tick = false;
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(alScroll); } }, { passive: true });
  barra.addEventListener('focusin', function () { barra.classList.remove('oculta'); });

  // sección activa
  var links = $$('.barra__nav a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('activa', a.dataset.seccion === en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', 'baul', 'mar', 'encargos', 'ig', 'contacto'].forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Encargo a medida ---------- */
  var idea = $('#idea'), ideaAviso = $('#ideaAviso');
  idea.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(idea), que = fd.get('que'), para = fd.get('para'), texto = (fd.get('texto') || '').trim(), fecha = (fd.get('fecha') || '').trim();
    if (!que && !texto) { ideaAviso.textContent = 'Elige qué te gustaría o cuéntame tu idea, y te escribo.'; return; }
    ideaAviso.textContent = '';
    var t = 'Hola Bea, quiero hacer un encargo' + (que ? ': ' + que : '') + '.';
    if (para) t += '\n' + para + '.';
    if (texto) t += '\nMi idea: ' + texto;
    if (fecha) t += '\nLo necesito ' + (/^para /i.test(fecha) ? fecha.charAt(0).toLowerCase() + fecha.slice(1) : 'para: ' + fecha) + '.';
    window.open(waLink(t), '_blank', 'noopener');
  });

  /* ---------- Detalles para invitados: el mismo corazón, ya bordado ---------- */
  (function () {
    var g = $('#corazonGrande'); if (!g) return;
    var pat = ['.XX...XX.', 'XXXX.XXXX', 'XXXXXXXXX', 'XXXXXXXXX', '.XXXXXXX.', '..XXXXX..', '...XXX...', '....X....'], h = '';
    pat.forEach(function (fila, y) { fila.split('').forEach(function (v, x) {
      if (v !== 'X') return;
      var a = x * 10 + 2.4, b = y * 10 + 2.4, c2 = x * 10 + 7.6, d = y * 10 + 7.6;
      h += '<path d="M' + a + ' ' + d + 'L' + c2 + ' ' + b + 'M' + a + ' ' + b + 'L' + c2 + ' ' + d + '"/>';
    }); });
    g.innerHTML = h;
  })();

  /* ---------- Detalles para invitados ---------- */
  var invN = 10, invOut = $('#invN'), invBtn = $('#invBtn');
  function pintarInv() {
    invOut.textContent = invN;
    $('#invTxt').textContent = invN + ' marcapáginas';
    $('#invTotal').textContent = euros(invN * 5.5);
    $('[data-inv="-1"]').disabled = invN <= 10;
    invBtn.href = waLink('Hola Bea, quiero ' + invN + ' marcapáginas con tarjetita para un evento (5,50 € la unidad, ' + euros(invN * 5.5) + '). La fecha es el ');
  }
  $$('[data-inv]').forEach(function (b) {
    b.addEventListener('click', function () { invN = Math.max(10, invN + (+b.dataset.inv)); pintarInv(); });
  });
  pintarInv();

  /* ---------- Scroll suave solo con mouse ---------- */
  if (!reducir && window.matchMedia('(pointer: fine) and (hover: hover)').matches) {
    var s = document.createElement('script');
    s.src = 'https://unpkg.com/lenis@1.2.3/dist/lenis.min.js';
    s.onload = function () {
      if (!window.Lenis) return;
      var lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, anchors: { offset: -100 } });
      window.__lenis = lenis;
      if (!pedido.hidden) lenis.stop();
      var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    };
    document.head.appendChild(s);
  }
})();
