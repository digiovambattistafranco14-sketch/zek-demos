(function () {
  'use strict';

  var WA = '34605621317';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var waLink = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var euros = function (n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ',').replace(/,00$/, '') + ' €'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var barra = $('#barra'), waFlota = $('#waFlota'), fijarBarra = 0;

  /* Los hilos de Bea: cada color tiene su cuadradito para WhatsApp */
  var HILOS = [
    { id: 'rojo', c: '#E4322B', e: '🟥', n: 'Rojo' },
    { id: 'naranja', c: '#F2894E', e: '🟧', n: 'Naranja' },
    { id: 'amarillo', c: '#F7CB27', e: '🟨', n: 'Amarillo' },
    { id: 'verde', c: '#17944D', e: '🟩', n: 'Verde' },
    { id: 'azul', c: '#2A55D8', e: '🟦', n: 'Azul' },
    { id: 'lila', c: '#A27BD6', e: '🟪', n: 'Lila' },
    { id: 'marron', c: '#8A5A3B', e: '🟫', n: 'Marrón' },
    { id: 'negro', c: '#1B1B1F', e: '⬛', n: 'Negro' }
  ];
  var COLOR = {}; HILOS.forEach(function (h) { COLOR[h.id] = h; });

  /* ---------- Entrada: la pantalla se llena de puntadas y se deshace ---------- */
  (function () {
    var cv = $('#entrada');
    if (!document.documentElement.classList.contains('con-entrada') || !cv) { if (cv) cv.remove(); return; }
    var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = innerWidth, H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    var cols = W < 700 ? 8 : 16, s = Math.ceil(W / cols), rows = Math.ceil(H / s);
    var banda = ['#E4322B', '#F2894E', '#F7CB27', '#17944D', '#7DB6E8', '#2A55D8', '#A27BD6'];
    var t0 = performance.now(), ENTRA = 380, SALE0 = 620, SALE = 520, fin = false;
    function dibujar(t) {
      var e = t - t0; ctx.clearRect(0, 0, W, H);
      var diag = cols + rows, vivas = 0;
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
        var d = (x + y) / diag;
        var a = Math.min(1, Math.max(0, (e - d * ENTRA * .6) / (ENTRA * .5)));
        var b = Math.min(1, Math.max(0, (e - SALE0 - d * SALE) / 220));
        var k = a * (1 - b); if (k <= 0) continue; vivas++;
        k = 1 - Math.pow(1 - k, 3);
        var m = (s * (1 - k)) / 2 + 1.5;
        ctx.fillStyle = banda[Math.floor(y * 7 / rows) % 7];
        ctx.fillRect(x * s + m, y * s + m, s - m * 2, s - m * 2);
      }
      if (e > SALE0 && !vivas) return cerrar();
      if (!fin) requestAnimationFrame(dibujar);
    }
    function cerrar() {
      if (fin) return; fin = true;
      try { sessionStorage.setItem('baul-pix', '1'); } catch (er) {}
      document.documentElement.classList.remove('con-entrada'); cv.remove();
    }
    requestAnimationFrame(dibujar);
    setTimeout(cerrar, 2400);
    cv.addEventListener('click', cerrar);
  })();

  /* ---------- Iconos de píxeles ---------- */
  var PIX = {
    camion: { c: '#2A55D8', p: ['........', 'XXXXX...', 'XXXXXXX.', 'XXXXX.XX', 'XXXXXXXX', '.O...O..', '........'] },
    pin: { c: '#E4322B', p: ['..XXX...', '.XXXXX..', '.XX.XX..', '.XXXXX..', '..XXX...', '...X....', '........'] },
    charla: { c: '#17944D', p: ['.XXXXXX.', 'XXXXXXXX', 'X.X.X.XX', 'XXXXXXXX', '.XXXXXX.', '.XX.....', '........'] }
  };
  $$('[data-pix]').forEach(function (svg) {
    var d = PIX[svg.dataset.pix], h = '';
    svg.setAttribute('viewBox', '0 0 8 7');
    d.p.forEach(function (f, y) { f.split('').forEach(function (v, x) {
      if (v === 'X') h += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + d.c + '"/>';
      if (v === 'O') h += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#121214"/>';
    }); });
    svg.innerHTML = h;
  });

  /* ---------- Fotos ---------- */
  var DIM = {
    'bolsa-forro': [1200, 1104], 'bolsas-peces-dos': [1129, 1500], 'bordado-corazon': [640, 640], 'cojin-azul': [1000, 1172],
    'concha': [1093, 1092], 'estrella': [893, 892], 'faro-cuadro': [900, 1189], 'faro-tira': [697, 780], 'flor-tela': [1200, 1144],
    'jersey-bebe': [1200, 1010], 'jersey-bebe-colcha': [1200, 900], 'jersey-bebe-cruzado': [1200, 750], 'llavero-sandias': [764, 981],
    'llaveros-lauburu-fresa-b': [833, 555], 'marcapaginas-arcoiris': [1040, 1700], 'patron-cerezas': [1100, 1100], 'patron-jarras': [928, 450],
    'patron-monito': [1200, 630], 'patron-osita': [1100, 1100], 'patron-patitos': [1200, 720], 'posavasos-lauburu': [833, 554],
    'reloj-frutas': [929, 928], 'velero-tira': [697, 820]
  };
  function img(n, alt, sizes, lazy) {
    var d = DIM[n];
    return '<img src="img/' + n + '-s.webp" srcset="img/' + n + '-s.webp ' + Math.min(560, d[0]) + 'w, img/' + n + '-l.webp ' + Math.min(1100, d[0]) + 'w" sizes="' + sizes +
      '" width="' + d[0] + '" height="' + d[1] + '"' + (lazy === false ? '' : ' loading="lazy"') + ' decoding="async" alt="' + esc(alt) + '">';
  }

  /* ---------- Piezas (datos de su web y su Instagram) ---------- */
  var CATS = [
    { id: 'todo', n: 'Todo', c: 'var(--tinta)' },
    { id: 'marcapaginas', n: 'Marcapáginas', c: 'var(--rojo)' },
    { id: 'llaveros', n: 'Llaveros', c: 'var(--amarillo)' },
    { id: 'bolsas', n: 'Bolsas', c: 'var(--azul)' },
    { id: 'casa', n: 'Para casa', c: 'var(--verde)' },
    { id: 'bebe', n: 'Bebé', c: 'var(--celeste)' },
    { id: 'patrones', n: 'Patrones PDF', c: 'var(--lila)' },
    { id: 'eventos', n: 'Eventos', c: 'var(--naranja)' }
  ];
  var CCAT = {}; CATS.forEach(function (c) { CCAT[c.id] = c.c; });

  var PIEZAS = [
    { id: 'marcapaginas', cat: 'marcapaginas', n: 'Marcapáginas', desde: 6.5,
      fotos: [['marcapaginas-arcoiris', 'Marcapáginas de corazones arcoíris con borla'], ['bordado-corazon', 'Marcapáginas a medio bordar con un corazón rojo']],
      t: 'Bordados en punto de cruz con corazones, setas, flores o el dibujo que pidas. Elige si lo quieres sin borla, con borla o a doble cara.',
      op: [
        { id: 'basico', n: 'Básico', s: 'Sin borla', p: 6.5 },
        { id: 'clasico', n: 'Clásico', s: 'Con borla', p: 9, sello: 'El más pedido' },
        { id: 'premium', n: 'Premium', s: 'A doble cara', p: 12 },
        { g: 'Packs' },
        { id: 'pack2', n: 'Pack 2 «Romántico»', s: 'Dos marcapáginas', p: 14 },
        { id: 'pack3', n: 'Pack 3 «Colección»', s: 'Setas, flores o corazones', p: 18, sello: 'Top ventas' },
        { id: 'pack5', n: 'Pack 5 «Lectoras»', s: 'Cinco marcapáginas', p: 26 }
      ], inicial: true,
      nota: '¿Más de 10 para una boda o una comunión? Mira <a href="#eventos" data-cerrar>los detalles para invitados</a>. ¿Un dibujo tuyo? <a href="#disena" data-cerrar>Diséñalo aquí</a>.' },
    { id: 'llaveros', cat: 'llaveros', n: 'Llaveros bordados', desde: 9,
      fotos: [['llaveros-lauburu-fresa-b', 'Llaveros con el lauburu, una fresa y la letra B']],
      t: 'Pequeños y rápidos: tu inicial o un dibujo en punto de cruz, para colgar de las llaves. Los colores los eliges tú.',
      op: [
        { id: 'uno', n: 'Un llavero', s: 'Con un dibujo', p: 9 },
        { id: 'pers', n: 'Personalizado', s: 'Inicial y florecita, o un nombre corto', p: 11, desde: true },
        { id: 'pack2', n: 'Pack de 2', s: 'A elegir', p: 16 },
        { id: 'pack3', n: 'Pack de 3', s: 'Letra y frase', p: 25 },
        { id: 'pack5', n: 'Pack familiar', s: 'Cinco llaveros', p: 40 }
      ], nota: 'Los personalizados tardan 1 o 2 días más.' },
    { id: 'posavasos', cat: 'casa', n: 'Posavasos del lauburu', consulta: 'me interesan los posavasos del lauburu. ¿Qué precio tienen?',
      fotos: [['posavasos-lauburu', 'Posavasos con el lauburu en rojo, verde y negro, y con la ikurriña']],
      t: 'Con el lauburu en rojo, verde o negro, y con la ikurriña. Para tu mesa o para regalar.' },
    { id: 'tote', cat: 'bolsas', n: 'Tote bag bordada', desde: 18.9,
      fotos: [['velero-tira', 'Velero bordado en punto de cruz, todavía en la tela']],
      t: 'Bolsa de algodón 100 % con asa larga y un dibujo bordado que no se repite en ninguna otra. En la foto, un velero recién bordado.',
      op: [
        { id: 'mini', n: 'Mini', s: '3 florecitas, un corazón o una inicial', p: 18.9 },
        { id: 'mediana', n: 'Mediana', s: 'Nombre y flores, o un animalito', p: 26.9 },
        { id: 'grande', n: 'Grande o personalizada', s: 'La que imagines', p: 35, desde: true }
      ] },
    { id: 'peces', cat: 'bolsas', n: 'Bolsa de tela de peces', desde: 18.9,
      fotos: [['bolsas-peces-dos', 'Dos bolsas de tela de peces, una clara y otra azul marino'], ['bolsa-forro', 'Interior de la bolsa de peces con su forro']],
      t: 'Cosida a mano con tela de peces azules y forrada por dentro.',
      op: [{ id: 'mini', n: 'Mini', p: 18.9 }, { id: 'mediana', n: 'Mediana', p: 26.9 }, { id: 'grande', n: 'Grande', p: 35, desde: true }] },
    { id: 'mar', cat: 'casa', n: 'Cuadros del mar', consulta: 'me interesa un cuadro o una pieza marinera. Mi idea es: ',
      fotos: [['faro-cuadro', 'Cuadro de un faro azul y blanco en punto de cruz'], ['faro-tira', 'Faro naranja y amarillo bordado'], ['concha', 'Concha de mar azul bordada'], ['estrella', 'Estrella de mar azul bordada']],
      t: 'Faros, veleros, conchas y estrellas de mar en punto de cruz, para enmarcar o para llevar en una bolsa.' },
    { id: 'casa', cat: 'casa', n: 'Cojines y reloj de cocina', consulta: 'me interesa un cojín o una pieza para casa. Mi idea es: ',
      fotos: [['cojin-azul', 'Cojín de cuadros azules con florecitas'], ['reloj-frutas', 'Esfera de reloj de cocina con frutas en punto de cruz']],
      t: 'Cojines cosidos a mano y bordados para casa, como esta esfera de reloj con frutas. Con el dibujo, el nombre o la fecha que quieras.' },
    { id: 'flor', cat: 'casa', n: 'Rosa de tela', consulta: 'me interesa una flor de tela. ¿Qué precio tiene?',
      fotos: [['flor-tela', 'Rosa flamenca roja hecha con tela']], t: 'Una rosa flamenca hecha a mano con tela.' },
    { id: 'bebe', cat: 'bebe', n: 'Ropa de bebé de punto', consulta: 'me interesa una chaqueta o un jersey de bebé de punto. Es para: ',
      fotos: [['jersey-bebe', 'Jersey de bebé rosa con bolsillos'], ['jersey-bebe-cruzado', 'Chaqueta cruzada de bebé rosa'], ['jersey-bebe-colcha', 'Jersey de bebé sobre una colcha']],
      t: 'Chaquetas y jerséis tejidos a mano. Cuéntale a Bea para quién es y lo habláis.' },
    { id: 'pt-patitos', cat: 'patrones', n: 'Patrón «Patitos en el agua»', pdf: true, op: [{ id: 'pdf', n: 'PDF para bordar en casa', p: 8.9 }],
      fotos: [['patron-patitos', 'Dos patitos amarillos bordados']] },
    { id: 'pt-cerezas', cat: 'patrones', n: 'Patrón «Cerecitas»', pdf: true, op: [{ id: 'pdf', n: 'PDF para bordar en casa', p: 7.9 }],
      fotos: [['patron-cerezas', 'Dos cerezas rojas bordadas']] },
    { id: 'pt-monito', cat: 'patrones', n: 'Patrón «Monito tropical»', pdf: true, op: [{ id: 'pdf', n: 'PDF para bordar en casa', p: 9.9 }],
      fotos: [['patron-monito', 'Una palmera y un mono bordados']] },
    { id: 'pt-osita', cat: 'patrones', n: 'Patrón «Osita romántica»', pdf: true, op: [{ id: 'pdf', n: 'PDF para bordar en casa', p: 9.9 }],
      fotos: [['patron-osita', 'Una osita con vestido de lunares bordada']] },
    { id: 'pt-jarras', cat: 'patrones', n: 'Patrón «Jarras cerveceras»', pdf: true, op: [{ id: 'pdf', n: 'PDF para bordar en casa', p: 8.5 }],
      fotos: [['patron-jarras', 'Cuatro jarras azules bordadas']] }
  ];
  var TEXTO_PDF = 'Los diseños de Bea en PDF, para que los bordes tú. Valen para quien empieza y para quien ya tiene práctica. La foto es su bordado del patrón.';
  var PZ = {}; PIEZAS.forEach(function (p) {
    PZ[p.id] = p; if (p.pdf) p.t = TEXTO_PDF;
    if (!p.desde && p.op) p.desde = p.op[0].p;
  });
  function precioCorto(p) {
    if (p.consulta) return 'Precio a consultar';
    return (p.op.filter(function (o) { return o.p; }).length > 1 ? 'desde ' : '') + '<b>' + euros(p.desde) + '</b>';
  }

  function corazonSVG(c) {
    var pat = ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], h = '';
    pat.forEach(function (f, y) { f.split('').forEach(function (v, x) { if (v === 'X') h += '<path d="M' + (x + .18) + ' ' + (y + .82) + 'L' + (x + .82) + ' ' + (y + .18) + 'M' + (x + .18) + ' ' + (y + .18) + 'L' + (x + .82) + ' ' + (y + .82) + '"/>'; }); });
    return '<svg viewBox="-1 -1 9 8" aria-hidden="true" fill="none" stroke="' + c + '" stroke-width=".26" stroke-linecap="round">' + h + '</svg>';
  }
  /* filtros y rejilla */
  var filtros = $('#filtros'), rejilla = $('#rejilla'), catActual = 'todo';
  filtros.innerHTML = CATS.map(function (c) {
    return '<button class="filtro" type="button" data-cat="' + c.id + '" aria-pressed="' + (c.id === 'todo') + '" style="--c:' + c.c + '">' + c.n + '</button>';
  }).join('');
  function pintarRejilla(animar) {
    var lista = catActual === 'eventos' ? [] : PIEZAS.filter(function (p) { return catActual === 'todo' ? !p.pdf : p.cat === catActual; });
    var html = lista.map(function (p) {
      return '<button class="pieza" type="button" data-abrir="' + p.id + '" style="--c:' + CCAT[p.cat] + '"><span class="pieza__foto">' +
        img(p.fotos[0][0], p.fotos[0][1], '(min-width: 900px) 22vw, (min-width: 600px) 31vw, 46vw') + '<span class="pieza__pie"><b>' + esc(p.n) +
        '</b><span>' + precioCorto(p) + '</span></span></span></button>';
    }).join('');
    if (catActual === 'todo') {
      html += '<button class="pieza" type="button" data-ir-cat="patrones" style="--c:var(--lila)"><span class="pieza__foto">' + img('patron-jarras', 'Patrón de jarras cerveceras bordado', '(min-width: 900px) 22vw, 46vw') +
        '<span class="pieza__pie"><b>Patrones en PDF</b><span>5 diseños desde 7,90 €</span></span></span></button>';
    }
    if (catActual === 'todo' || catActual === 'eventos' || catActual === 'marcapaginas') {
      html += '<a class="pieza pieza--pix" href="#eventos" style="--c:var(--naranja)"><span class="pieza__foto">' + corazonSVG('#fff') +
        '<span class="pieza__pie"><b>Detalles para invitados</b><span>5,50 € la unidad, desde 10</span></span></span></a>';
    }
    rejilla.innerHTML = html; rejilla.dataset.cat = catActual;
    if (animar && !reducir) { rejilla.classList.remove('cambia'); void rejilla.offsetWidth; rejilla.classList.add('cambia'); }
  }
  rejilla.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ir-cat]'); if (b) $('.filtro[data-cat="' + b.dataset.irCat + '"]', filtros).click();
  });
  filtros.addEventListener('click', function (e) {
    var b = e.target.closest('.filtro'); if (!b) return;
    catActual = b.dataset.cat;
    $$('.filtro', filtros).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    pintarRejilla(true);
  });
  pintarRejilla(false);

  /* ---------- Hojas: ficha y pedido ---------- */
  var velo = $('#velo'), ficha = $('#ficha'), pedido = $('#pedido'), hojaAbierta = null, focoAntes = null;
  function abrirHoja(h) {
    if (hojaAbierta && hojaAbierta !== h) cerrarHoja(true);
    focoAntes = focoAntes || document.activeElement; hojaAbierta = h;
    h.hidden = false; velo.hidden = false;
    requestAnimationFrame(function () { h.classList.add('abierta'); velo.classList.add('visible'); });
    waFlota.classList.add('escondida'); document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
    setTimeout(function () { var c = $('[data-cerrar]', h); if (c) c.focus(); }, 60);
  }
  function cerrarHoja(rapido) {
    var h = hojaAbierta; if (!h) return; hojaAbierta = null;
    h.classList.remove('abierta');
    setTimeout(function () { if (hojaAbierta !== h) h.hidden = true; }, rapido || reducir ? 0 : 400);
    if (rapido) return;
    velo.classList.remove('visible'); setTimeout(function () { if (!hojaAbierta) velo.hidden = true; }, reducir ? 0 : 300);
    waFlota.classList.remove('escondida'); document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
    if (focoAntes && focoAntes.focus) focoAntes.focus({ preventScroll: true }); focoAntes = null;
  }
  velo.addEventListener('click', function () { cerrarHoja(); });
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-cerrar]'); if (c && hojaAbierta) { cerrarHoja(); }
    var a = e.target.closest('[data-abrir]'); if (a) abrirFicha(a.dataset.abrir);
    if (e.target.closest('[data-ver-pedido]')) { aviso.classList.remove('visible'); abrirPedido(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (hojaAbierta) cerrarHoja(); else if (!menu.hidden) cerrarMenu(); }
    if (e.key === 'Tab' && hojaAbierta) {
      var f = $$('button, a[href], input, textarea', hojaAbierta).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { f[f.length - 1].focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { f[0].focus(); e.preventDefault(); }
    }
  });

  var sel = null;
  function abrirFicha(id) {
    var p = PZ[id]; if (!p) return;
    var primera = p.op ? p.op.filter(function (o) { return o.id; })[0] : null;
    var pre = p.op ? (p.op.filter(function (o) { return o.sello === 'El más pedido'; })[0] || primera) : null;
    sel = { p: p, op: pre ? pre.id : null, n: 1, inicial: false };
    var h = '<div class="ficha__galeria">' + p.fotos.map(function (f, i) { return img(f[0], f[1], '(min-width: 900px) 440px, 86vw', i > 0 ? undefined : false); }).join('') + '</div>';
    h += '<div class="ficha__lado"><div class="ficha__info"><h3 id="fichaTitulo">' + esc(p.n) + '</h3><p>' + esc(p.t) + '</p>';
    if (p.op) {
      h += '<fieldset class="opciones"><legend>' + (p.pdf ? 'Formato' : 'Elige') + '</legend>' + p.op.map(function (o) {
        if (o.g) return '<p class="opciones__grupo">' + esc(o.g) + '</p>';
        return '<label class="opcion"><input type="radio" name="op" value="' + o.id + '"' + (o.id === sel.op ? ' checked' : '') + '><span class="opcion__txt"><b>' + esc(o.n) + '</b>' +
          (o.s ? '<small>' + esc(o.s) + '</small>' : '') + (o.sello ? '<span class="sello">' + esc(o.sello) + '</span>' : '') + '</span><span class="opcion__precio">' +
          (o.desde ? '<small>desde</small>' : '') + euros(o.p) + '</span></label>';
      }).join('') + '</fieldset>';
      if (p.inicial) h += '<label class="extra"><input type="checkbox" id="fInicial"><span>Con tu inicial bordada</span><b>+3 €</b></label>';
    } else {
      h += '<p><b>Precio a consultar.</b> Pregúntale a Bea y te lo dice.</p>';
    }
    if (p.nota) h += '<p class="ficha__nota">' + p.nota + '</p>';
    h += '</div><div class="ficha__pie">';
    if (p.op) {
      h += (p.pdf ? '' : '<span class="cant"><button type="button" data-fc="-1" aria-label="Uno menos">−</button><span id="fN">1</span><button type="button" data-fc="1" aria-label="Uno más">+</button></span>') +
        '<button type="button" class="btn btn--tinta" id="fAnadir">Añadir · <span id="fTotal"></span></button>';
    } else {
      h += '<a class="btn btn--wa" href="' + waLink('¡Hola, Bea! Vengo de tu web y ' + p.consulta) + '" target="_blank" rel="noopener"><svg width="20" height="20" aria-hidden="true"><use href="#i-wa"/></svg>Preguntar por WhatsApp</a>';
    }
    h += '</div></div>';
    $('#fichaCuerpo').innerHTML = h;
    pintarTotalFicha();
    abrirHoja(ficha);
    $('#fichaCuerpo').scrollTop = 0;
  }
  function opcionDe(p, oid) { return p.op.filter(function (o) { return o.id === oid; })[0]; }
  function pintarTotalFicha() {
    var t = $('#fTotal'); if (!t || !sel) return;
    var o = opcionDe(sel.p, sel.op);
    t.textContent = (o.desde ? 'desde ' : '') + euros((o.p + (sel.inicial ? 3 : 0)) * sel.n);
  }
  ficha.addEventListener('change', function (e) {
    if (e.target.name === 'op') sel.op = e.target.value;
    if (e.target.id === 'fInicial') sel.inicial = e.target.checked;
    pintarTotalFicha();
  });
  ficha.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fc]');
    if (b) { sel.n = Math.max(1, sel.n + (+b.dataset.fc)); $('#fN').textContent = sel.n; pintarTotalFicha(); }
    if (e.target.closest('#fAnadir')) {
      anadir(sel.p.id, sel.op, sel.n, sel.inicial);
      cerrarHoja();
    }
  });

  /* ---------- Pedido ---------- */
  var carro = [];
  try { carro = JSON.parse(localStorage.getItem('baul-carro') || '[]').filter(function (l) { return PZ[l.pid] && PZ[l.pid].op && opcionDe(PZ[l.pid], l.oid); }); } catch (e) { carro = []; }
  var entrega = 'envio', datos = { nombre: '', nota: '' };
  var guardar = function () { try { localStorage.setItem('baul-carro', JSON.stringify(carro)); } catch (e) {} };
  var unidades = function () { return carro.reduce(function (a, l) { return a + l.n; }, 0); };
  var soloPdf = function () { return carro.length && carro.every(function (l) { return PZ[l.pid].pdf; }); };
  var importe = function (l) { return (opcionDe(PZ[l.pid], l.oid).p + (l.inicial ? 3 : 0)) * l.n; };
  var hayDesde = function () { return carro.some(function (l) { return opcionDe(PZ[l.pid], l.oid).desde; }); };
  var nombreLinea = function (l) { var p = PZ[l.pid], o = opcionDe(p, l.oid); return p.pdf ? p.n.replace('Patrón ', 'Patrón en PDF ') : p.n + ', ' + o.n.toLowerCase(); };

  var pedidoN = $('#pedidoN'), btnPedido = $('#abrirPedido');
  function contador(saltar) {
    pedidoN.textContent = unidades();
    if (saltar && !reducir) { btnPedido.classList.remove('salta'); void btnPedido.offsetWidth; btnPedido.classList.add('salta'); }
  }
  var aviso = $('#aviso'), avisoT;
  function avisar(t) {
    aviso.innerHTML = '<span>' + esc(t) + '</span><button type="button" data-ver-pedido>Ver pedido</button>';
    requestAnimationFrame(function () { aviso.classList.add('visible'); });
    clearTimeout(avisoT); avisoT = setTimeout(function () { aviso.classList.remove('visible'); }, 2800);
  }
  function anadir(pid, oid, n, inicial) {
    var l = carro.filter(function (x) { return x.pid === pid && x.oid === oid && !!x.inicial === !!inicial; })[0];
    if (l) l.n += n; else carro.push({ pid: pid, oid: oid, n: n, inicial: !!inicial });
    guardar(); contador(true);
    barra.classList.remove('oculta'); fijarBarra = Date.now() + 2000;
    avisar('Añadido: ' + PZ[pid].n.replace(/^Patrón /, 'patrón '));
  }

  var cuerpo = $('#pedidoCuerpo'), pie = $('#pedidoPie');
  function pintarPedido() {
    if (!carro.length) {
      cuerpo.innerHTML = '<div class="vacio"><b>Aún no has elegido nada</b><p>Toca una pieza, elige acabado y pulsa «Añadir».</p><a class="btn btn--tinta" href="#piezas" data-cerrar>Ver piezas</a></div>';
      pie.innerHTML = ''; return;
    }
    var h = carro.map(function (l, i) {
      var p = PZ[l.pid], o = opcionDe(p, l.oid);
      return '<div class="linea"><img src="img/' + p.fotos[0][0] + '-s.webp" alt="" loading="lazy"><div><p class="linea__nombre">' + esc(p.n) + '<small>' + esc(o.n + (o.s ? ', ' + o.s.toLowerCase() : '') + (l.inicial ? ', con inicial (+3 €)' : '')) +
        '</small></p></div><div class="linea__lado"><span class="linea__precio">' + (o.desde ? 'desde ' : '') + euros(importe(l)) + '</span><span class="cant cant--mini"><button type="button" data-menos="' + i +
        '" aria-label="Quitar uno">' + (l.n === 1 ? '×' : '−') + '</button><span>' + l.n + '</span><button type="button" data-mas="' + i + '" aria-label="Añadir uno">+</button></span></div></div>';
    }).join('');
    if (!soloPdf()) {
      h += '<fieldset class="entrega"><legend>¿Cómo te llega?</legend>' +
        '<label class="opcion"><input type="radio" name="entrega" value="envio"' + (entrega === 'envio' ? ' checked' : '') + '><span class="opcion__txt"><b>Envío a casa</b><small>A toda España</small></span><span class="opcion__precio">3,90 €</span></label>' +
        '<label class="opcion"><input type="radio" name="entrega" value="recogida"' + (entrega === 'recogida' ? ' checked' : '') + '><span class="opcion__txt"><b>Recogida en Bilbao</b><small>La concretáis por WhatsApp</small></span><span class="opcion__precio">Gratis</span></label></fieldset>';
    }
    h += '<label class="campo"><span>Tu nombre</span><input type="text" id="pNombre" autocomplete="given-name" value="' + esc(datos.nombre) + '"></label>' +
      '<label class="campo"><span>Detalles para Bea <i>(colores, inicial, dibujo…)</i></span><textarea id="pNota" rows="2">' + esc(datos.nota) + '</textarea></label>';
    cuerpo.innerHTML = h; pintarPie();
  }
  function pintarPie() {
    if (!carro.length) return;
    var sub = carro.reduce(function (a, l) { return a + importe(l); }, 0), env = (!soloPdf() && entrega === 'envio') ? 3.9 : 0;
    pie.innerHTML = '<div class="total"><span>Total' + (env ? ' con envío' : '') + '</span><b>' + (hayDesde() ? 'desde ' : '') + euros(sub + env) + '</b></div>' +
      (hayDesde() ? '<p class="total__nota">Lo personalizado depende del dibujo: Bea te confirma el precio.</p>' : '') +
      '<a class="btn btn--wa btn--ancho" id="enviarPedido" href="#" target="_blank" rel="noopener"><svg width="20" height="20" aria-hidden="true"><use href="#i-wa"/></svg>Enviar pedido por WhatsApp</a>';
  }
  function mensaje() {
    var t = '¡Hola, Bea! Te hago este pedido desde tu web:\n';
    carro.forEach(function (l) { t += '\n• ' + l.n + ' × ' + nombreLinea(l) + (l.inicial ? ', con inicial' : '') + ': ' + (opcionDe(PZ[l.pid], l.oid).desde ? 'desde ' : '') + euros(importe(l)); });
    var sub = carro.reduce(function (a, l) { return a + importe(l); }, 0), env = 0;
    if (!soloPdf()) { if (entrega === 'envio') { env = 3.9; t += '\n\nEnvío a casa: 3,90 €'; } else t += '\n\nLo recojo en Bilbao'; }
    t += '\nTotal: ' + (hayDesde() ? 'desde ' : '') + euros(sub + env);
    if (datos.nota.trim()) t += '\n\nDetalles: ' + datos.nota.trim();
    if (datos.nombre.trim()) t += '\n\nSoy ' + datos.nombre.trim() + '.';
    return t;
  }
  cuerpo.addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('[data-mas]'))) carro[+b.dataset.mas].n++;
    else if ((b = e.target.closest('[data-menos]'))) { var i = +b.dataset.menos; if (--carro[i].n <= 0) carro.splice(i, 1); }
    else return;
    guardar(); contador(false); pintarPedido();
  });
  cuerpo.addEventListener('change', function (e) { if (e.target.name === 'entrega') { entrega = e.target.value; pintarPie(); } });
  cuerpo.addEventListener('input', function (e) {
    if (e.target.id === 'pNombre') datos.nombre = e.target.value;
    if (e.target.id === 'pNota') datos.nota = e.target.value;
  });
  pie.addEventListener('click', function (e) { var a = e.target.closest('#enviarPedido'); if (a) a.href = waLink(mensaje()); });
  function abrirPedido() { pintarPedido(); abrirHoja(pedido); }
  btnPedido.addEventListener('click', abrirPedido);
  contador(false);

  /* ---------- Diseña tu marcapáginas ---------- */
  (function () {
    var cv = $('#lienzo'); if (!cv) return;
    var COLS = 9, ROWS = 26, S = 30, ctx = cv.getContext('2d');
    cv.width = COLS * S; cv.height = ROWS * S;
    var celdas = new Array(COLS * ROWS).fill(null), historia = [], hilo = 'rojo', pintando = false, valor = null;

    var CORAZON = ['.X.X.', 'XXXXX', '.XXX.', '..X..'];
    var SETA = ['.RRR.', 'RWRRR', 'RRRWR', '..M..', '..M..'];
    var FLOR = ['.R.', 'RAR', '.R.', '.V.'];
    var LETRA_B = ['XXXX.', 'X...X', 'X...X', 'XXXX.', 'X...X', 'X...X', 'XXXX.'];
    function estampa(pat, x0, y0, mapa) {
      pat.forEach(function (f, y) { f.split('').forEach(function (v, x) { if (mapa[v] !== undefined) celdas[(y0 + y) * COLS + x0 + x] = mapa[v]; }); });
    }
    var MODELOS = {
      corazones: { n: 'Corazones arcoíris', f: function () {
        ['rojo', 'naranja', 'amarillo', 'verde', 'azul'].forEach(function (c, i) { estampa(CORAZON, 2, 1 + i * 5, { X: c }); });
      } },
      setas: { n: 'Setas', f: function () {
        for (var y = 1; y < ROWS - 1; y++) for (var x = 1; x < COLS - 1; x++) celdas[y * COLS + x] = 'verde';
        [2, 10, 18].forEach(function (y0) { estampa(SETA, 2, y0, { R: 'rojo', W: null, '.': 'verde', M: 'marron' }); });
      } },
      inicial: { n: 'Inicial con flores', f: function () {
        estampa(LETRA_B, 2, 2, { X: 'azul' });
        estampa(FLOR, 1, 12, { R: 'rojo', A: 'amarillo', V: 'verde' });
        estampa(FLOR, 5, 15, { R: 'lila', A: 'amarillo', V: 'verde' });
        estampa(FLOR, 2, 19, { R: 'naranja', A: 'amarillo', V: 'verde' });
      } },
      blanco: { n: 'Tela en blanco', f: function () {} }
    };

    function dibujar() {
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#E4E4E0';
      for (var y = 0; y <= ROWS; y++) for (var x = 0; x <= COLS; x++) ctx.fillRect(x * S - 1.5, y * S - 1.5, 3, 3);
      ctx.lineCap = 'round';
      for (var i = 0; i < celdas.length; i++) {
        var c = celdas[i]; if (!c) continue;
        var cx = (i % COLS) * S, cy = Math.floor(i / COLS) * S, m = 6;
        ctx.lineWidth = 8.5; ctx.strokeStyle = COLOR[c].c;
        ctx.beginPath(); ctx.moveTo(cx + m, cy + S - m); ctx.lineTo(cx + S - m, cy + m); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + m, cy + m); ctx.lineTo(cx + S - m, cy + S - m); ctx.stroke();
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.28)';
        ctx.beginPath(); ctx.moveTo(cx + m + 1, cy + m - 1); ctx.lineTo(cx + S - m, cy + S - m - 2); ctx.stroke();
      }
    }
    function cargar(id) {
      historia.push(celdas.slice()); celdas.fill(null); MODELOS[id].f(); dibujar();
      $$('#modelos .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === id); });
    }
    $('#modelos').innerHTML = Object.keys(MODELOS).map(function (k) { return '<button type="button" class="chip" data-m="' + k + '" aria-pressed="false">' + MODELOS[k].n + '</button>'; }).join('');
    $('#modelos').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) cargar(b.dataset.m); });

    var hilosEl = $('#hilos');
    hilosEl.innerHTML = HILOS.map(function (h, i) {
      return '<button type="button" class="hilo" role="radio" aria-checked="' + (i === 0) + '" aria-label="Hilo ' + h.n.toLowerCase() + '" data-h="' + h.id + '" style="--c:' + h.c + '"></button>';
    }).join('') + '<button type="button" class="hilo hilo--goma" role="radio" aria-checked="false" aria-label="Borrar puntadas" data-h="goma"></button>';
    hilosEl.addEventListener('click', function (e) {
      var b = e.target.closest('.hilo'); if (!b) return; hilo = b.dataset.h;
      $$('.hilo', hilosEl).forEach(function (x) { x.setAttribute('aria-checked', x === b); });
    });

    function celdaDe(e) {
      var r = cv.getBoundingClientRect();
      var x = Math.floor((e.clientX - r.left) / r.width * COLS), y = Math.floor((e.clientY - r.top) / r.height * ROWS);
      return (x < 0 || y < 0 || x >= COLS || y >= ROWS) ? -1 : y * COLS + x;
    }
    function pinta(e) { var i = celdaDe(e); if (i < 0 || celdas[i] === valor) return; celdas[i] = valor; dibujar(); }
    cv.addEventListener('pointerdown', function (e) {
      var i = celdaDe(e); if (i < 0) return;
      historia.push(celdas.slice()); if (historia.length > 40) historia.shift();
      valor = hilo === 'goma' ? null : (celdas[i] === hilo ? null : hilo);
      pintando = true; cv.setPointerCapture(e.pointerId); pinta(e);
    });
    cv.addEventListener('pointermove', function (e) { if (pintando) pinta(e); });
    ['pointerup', 'pointercancel'].forEach(function (t) { cv.addEventListener(t, function () { pintando = false; }); });
    $('#deshacer').addEventListener('click', function () { if (historia.length) { celdas = historia.pop(); dibujar(); } });
    $('#limpiar').addEventListener('click', function () { cargar('blanco'); });

    $('#enviarDiseno').addEventListener('click', function () {
      if (!celdas.some(Boolean)) { avisoSimple('Pinta algún cuadro o elige un modelo para empezar.'); return; }
      var filas = [];
      for (var y = 0; y < ROWS; y++) {
        var f = ''; for (var x = 0; x < COLS; x++) { var c = celdas[y * COLS + x]; f += c ? COLOR[c].e : '⬜'; }
        filas.push(f);
      }
      while (filas.length && /^(⬜)+$/.test(filas[0])) filas.shift();
      while (filas.length && /^(⬜)+$/.test(filas[filas.length - 1])) filas.pop();
      var nota = $('#disenaNota').value.trim();
      var t = '¡Hola, Bea! He diseñado este marcapáginas en tu web. ¿Me dices precio y plazo?\n\n' + filas.join('\n') + (nota ? '\n\n' + nota : '');
      window.open(waLink(t), '_blank', 'noopener');
    });
    cargar('corazones'); historia = [];
  })();
  function avisoSimple(t) {
    aviso.innerHTML = '<span>' + esc(t) + '</span>';
    requestAnimationFrame(function () { aviso.classList.add('visible'); });
    clearTimeout(avisoT); avisoT = setTimeout(function () { aviso.classList.remove('visible'); }, 2800);
  }

  /* ---------- Eventos ---------- */
  var inv = 10;
  function pintarInv() {
    $('#invN').textContent = inv; $('#invTxt').textContent = inv + ' marcapáginas × 5,50 €'; $('#invTotal').textContent = euros(inv * 5.5);
    $$('[data-inv^="-"]').forEach(function (b) { b.disabled = inv + (+b.dataset.inv) < 10; });
  }
  $$('[data-inv]').forEach(function (b) { b.addEventListener('click', function () { inv = Math.max(10, inv + (+b.dataset.inv)); pintarInv(); }); });
  pintarInv();
  $('#invBtn').addEventListener('click', function () {
    var q = $('#invFecha').value.trim();
    this.href = waLink('¡Hola, Bea! Quiero ' + inv + ' marcapáginas con tarjetita para invitados (5,50 € cada uno, ' + euros(inv * 5.5) + ').' + (q ? '\nEs para ' + q.replace(/^(es )?para /i, '') + '.' : '\nEs para: '));
  });
  $('#ideaBtn').addEventListener('click', function () {
    var q = $('#ideaTxt').value.trim();
    this.href = waLink('¡Hola, Bea! Tengo una idea para un encargo' + (q ? ': ' + q : ': '));
  });

  /* ---------- Menú del celu ---------- */
  var menu = $('#menu'), btnMenu = $('#abrirMenu');
  function abrirMenu() { menu.hidden = false; menu.classList.add('abierto'); btnMenu.setAttribute('aria-expanded', 'true'); btnMenu.setAttribute('aria-label', 'Cerrar menú'); document.body.style.overflow = 'hidden'; barra.classList.remove('oculta'); }
  function cerrarMenu() { menu.hidden = true; menu.classList.remove('abierto'); btnMenu.setAttribute('aria-expanded', 'false'); btnMenu.setAttribute('aria-label', 'Abrir menú'); document.body.style.overflow = ''; }
  btnMenu.addEventListener('click', function () { menu.hidden ? abrirMenu() : cerrarMenu(); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) cerrarMenu(); });

  /* ---------- Barra: se esconde al bajar ---------- */
  var ultY = scrollY, tic = false;
  addEventListener('scroll', function () {
    if (tic) return; tic = true;
    requestAnimationFrame(function () {
      var y = scrollY;
      if (menu.hidden && Date.now() > fijarBarra) {
        if (y > 160 && y > ultY + 6) barra.classList.add('oculta');
        else if (y < ultY - 6 || y < 160) barra.classList.remove('oculta');
      }
      ultY = y; tic = false;
    });
  }, { passive: true });
  barra.addEventListener('focusin', function () { barra.classList.remove('oculta'); });
  var links = $$('.barra__nav a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle('activa', a.dataset.sec === en.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', 'piezas', 'disena', 'eventos', 'bea', 'hablamos'].forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Scroll suave solo con mouse ---------- */
  if (!reducir && matchMedia('(pointer: fine) and (hover: hover)').matches) {
    var sc = document.createElement('script');
    sc.src = 'https://unpkg.com/lenis@1.2.3/dist/lenis.min.js';
    sc.onload = function () {
      if (!window.Lenis) return;
      var l = new window.Lenis({ duration: 1.05, anchors: { offset: -90 }, prevent: function (n) { return !!(n.closest && n.closest('.hoja')); } });
      window.__lenis = l; if (hojaAbierta) l.stop();
      (function raf(t) { l.raf(t); requestAnimationFrame(raf); })(0);
    };
    document.head.appendChild(sc);
  }
})();
