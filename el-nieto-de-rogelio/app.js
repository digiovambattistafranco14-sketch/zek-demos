(function () {
  'use strict';
  var D = window.NIETO;
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };
  var WA = String(D.whatsapp || '').replace(/\D/g, '');
  var IG_DM = 'https://ig.me/m/' + D.instagram;
  var CANAL = WA ? { nombre: 'WhatsApp', ico: 'i-wa', url: 'https://wa.me/' + WA } : { nombre: 'Instagram', ico: 'i-ig', url: IG_DM };

  // en el celular WhatsApp se abre en la misma pestaña: así pasa directo a la app y nadie lo bloquea
  var TACTIL = window.matchMedia('(pointer:coarse)').matches, DESTINO = TACTIL ? '' : ' target="_blank" rel="noopener"';

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function icono(id) { return '<svg class="ico" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function plata(n) { return '$ ' + Number(n).toLocaleString('es-AR'); }
  // de cada foto hay versiones livianas: -m para el celular y -mini para el carrito (las arma achicar.py)
  function foto(n) { return 'img/' + n + '.webp'; }

  // ---------- íconos de Tabler Icons (MIT), carrito y botones flotantes: comunes a todas las páginas ----------
  var ICONOS = {
    'i-ig': 'M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z|M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0|M16.5 7.5v.01',
    'i-wa': 'M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9|M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1',
    'i-moto': 'M18 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0|M5 16v1a2 2 0 0 0 4 0v-5h-3a3 3 0 0 0 -3 3v1h10a6 6 0 0 1 5 -4v-5a2 2 0 0 0 -2 -2h-1|M6 9l3 0',
    'i-bolsa': 'M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304z|M9 11v-5a3 3 0 0 1 6 0v5',
    'i-mas': 'M12 5l0 14|M5 12l14 0', 'i-menos': 'M5 12l14 0', 'i-x': 'M18 6l-12 12|M6 6l12 12',
    'i-pin': 'M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0|M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z',
    'i-tel': 'M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2',
    'i-menu': 'M4 6l16 0|M4 12l16 0|M4 18l16 0',
    'i-menu-carta': 'M19 3v12h-5c-.023 -3.681 .184 -7.406 5 -12zm0 12v6h-1v-3m-10 -14v17m-3 -17v3a3 3 0 1 0 6 0v-3',
    'i-flecha': 'M5 12l14 0|M13 18l6 -6|M13 6l6 6',
    'i-abajo': 'M12 5l0 14|M18 13l-6 6|M6 13l6 6',
    'i-estrella': 'M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z',
    'i-pizza': 'M12 21.5c-3.04 0 -5.952 -.714 -8.5 -1.983l8.5 -16.517l8.5 16.517a19.09 19.09 0 0 1 -8.5 1.983z|M5.38 15.866a14.94 14.94 0 0 0 6.815 1.634a14.944 14.944 0 0 0 6.502 -1.479|M13 11.01v-.01|M11 14v-.01',
    'i-heladera': 'M5 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z|M5 10h14|M9 13v3|M9 6v1',
    'i-fuego': 'M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.621 -2.333 5.588c0 3.704 3.134 6.706 7 6.706s7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235'
  };
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    Object.keys(ICONOS).map(function (k) {
      return '<symbol id="' + k + '" viewBox="0 0 24 24">' + ICONOS[k].split('|').map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</symbol>';
    }).join('') + '</svg>');

  document.body.insertAdjacentHTML('beforeend',
    '<a class="dm' + (WA ? '' : ' ig') + '" href="' + CANAL.url + '" target="_blank" rel="noopener" aria-label="Escribinos por ' + CANAL.nombre + '">' + icono(CANAL.ico) + '</a>' +
    '<button class="barra" id="barra"><span class="mini"><img id="barraImg" alt="" width="52" height="52"><span class="badge" id="barraN"></span></span><span><b id="barraTit"></b><small id="barraTxt"></small></span><span class="ver">Ver mi pedido</span></button>' +
    '<div class="velo" id="velo"></div>' +
    '<aside class="panel" id="panel" role="dialog" aria-modal="true" aria-labelledby="panelT" data-lenis-prevent>' +
      '<div class="panel-cab"><h2 id="panelT">Tu pedido</h2><button class="cerrar" id="cerrar" aria-label="Cerrar el pedido">' + icono('i-x') + '</button></div>' +
      '<div class="panel-cuerpo"><p class="aviso-stock" id="avisoStock" role="status" hidden></p><ul class="items" id="items"></ul>' +
        '<div class="vacio" id="vacio">' + icono('i-pizza') + '<p>Todavía no agregaste nada. Elegí lo que más te guste.</p><a class="btn btn-linea" href="#menu" id="irCarta">Ver menú</a></div>' +
        '<form class="form" id="form" novalidate>' +
          '<div class="campo"><label for="nombre">Nombre <span>(opcional)</span></label><input id="nombre" autocomplete="name"></div>' +
          '<div class="campo"><label for="cuando">¿Cuándo pasás a buscarlo? <span>(opcional)</span></label><input id="cuando" placeholder="Ej.: mañana a la tarde"></div>' +
          '<div class="campo"><label for="notas">Aclaraciones <span>(opcional)</span></label><textarea id="notas" placeholder="Ej.: si no hay Especial, cambiala por Mozzarella"></textarea></div>' +
          '<p class="retiro">' + icono('i-pin') + 'Retirás en Donado 695, Bahía Blanca.</p>' +
        '</form></div>' +
      '<div class="panel-pie" id="panelPie"><p class="total" id="total" hidden></p>' +
        '<p class="listo" id="listo" role="status"></p>' +
        '<a class="btn btn-carbon" id="enviarPedido" href="' + CANAL.url + '"' + DESTINO + ' data-enviar="pedido"></a>' +
        '<p class="alt">' + (WA ? 'Se abre el chat con el pedido escrito.' : 'Copiamos el pedido y se abre el chat.') + ' También podés llamar al <a href="tel:+542914539072">0291 453-9072</a>.</p></div>' +
    '</aside>');

  document.querySelectorAll('[data-enviar]').forEach(function (b) { b.innerHTML = icono(CANAL.ico) + 'Enviar ' + b.getAttribute('data-enviar') + ' por ' + CANAL.nombre; });

  // ---------- precios y stock: vienen de Supabase (los cambia el dueño en /admin). Si no responde, valen los de datos.js ----------
  var BASE = window.NIETO_BASE || {}, CONECTADA = /^https:\/\/[^/]+$/.test(BASE.url || '') && /^(sb_publishable_|eyJ)/.test(BASE.clave || '');
  // sin conectar, "Ver la web" desde el panel de prueba muestra esos cambios solo en ese navegador
  var PRUEBA = !CONECTADA && /[?&]prueba\b/.test(location.search), GUARDADO = PRUEBA ? 'nieto-panel-prueba' : 'nieto-base';
  function aplicar(filas) {
    var m = {}, cambio = false;
    if (Array.isArray(filas)) filas.forEach(function (f) { m[f.id] = f; });
    D.productos.forEach(function (p) {
      (p.variantes || [p]).forEach(function (x) {
        var f = m[x.id]; if (!f) return;
        if (x.precio !== f.precio || estado(x) !== f.estado) { x.precio = f.precio; x.estado = f.estado; cambio = true; }
      });
    });
    return cambio;
  }
  function estado(x) { return x.estado || 'venta'; }
  if (CONECTADA || PRUEBA) try { aplicar(JSON.parse(localStorage.getItem(GUARDADO) || '[]')); } catch (e) {}

  // ---------- productos ----------
  var porId = {}, prods = {};
  function indexar() {
    D.productos.forEach(function (p) {
      prods[p.id] = p;
      if (p.variantes) p.variantes.forEach(function (v) { porId[v.id] = { nombre: p.nombre + ' x ' + v.unidades, precio: v.precio, img: v.img, estado: estado(v) }; });
      else porId[p.id] = { nombre: p.nombre, precio: p.precio, img: p.img, estado: estado(p) };
    });
  }
  indexar();
  function precioDe(id) { var n = porId[id].precio; return n ? '<span class="precio hay">' + plata(n) + '</span>' : '<span class="precio">Consultá el precio</span>'; }

  var pedido = {};
  try { pedido = JSON.parse(localStorage.getItem('nieto-pedido') || '{}') || {}; } catch (e) { pedido = {}; }
  Object.keys(pedido).forEach(function (k) { if (!porId[k] || !(pedido[k] > 0)) delete pedido[k]; });
  var sacados = sacarAgotados();
  function guardar() { try { localStorage.setItem('nieto-pedido', JSON.stringify(pedido)); } catch (e) {} }

  // lo que se quedó sin stock sale del pedido, y se avisa
  function sacarAgotados() {
    var fuera = Object.keys(pedido).filter(function (k) { return porId[k].estado !== 'venta'; });
    fuera.forEach(function (k) { delete pedido[k]; });
    if (fuera.length) guardar();
    return fuera;
  }
  function avisarSacados(ids) {
    if (!ids.length) return;
    $('avisoStock').textContent = 'Sacamos de tu pedido: ' + ids.map(function (k) { return porId[k].nombre; }).join(', ') + '. Por ahora no hay stock.';
    $('avisoStock').hidden = false;
  }

  function control(id) {
    var n = pedido[id] || 0, nom = esc(porId[id].nombre);
    if (!n) return '<button class="sumar" data-mas="' + id + '" aria-label="Agregar ' + nom + ' al pedido">' + icono('i-mas') + '<span>Agregar</span></button>';
    return '<span class="contador"><button data-menos="' + id + '" aria-label="Sacar ' + nom + '">' + icono('i-menos') + '</button>' +
      '<output aria-live="polite" aria-label="Cantidad de ' + nom + '">' + n + '</output>' +
      '<button data-mas="' + id + '" aria-label="Sumar ' + nom + '">' + icono('i-mas') + '</button></span>';
  }
  function pie(id) { return precioDe(id) + '<span data-ctrl="' + id + '">' + control(id) + '</span>'; }
  function peso(v) { return v.unidades + ' unidades, ' + v.gramos + ' g'; }

  // lo que no tiene stock no se dibuja; de un chipá con tamaños se muestran los que quedan
  function de(cat) {
    return D.productos.filter(function (p) { return p.cat === cat && (p.variantes || [p]).some(hay); });
  }
  function hay(x) { return estado(x) === 'venta'; }
  function nada(que) { return '<p class="sin-nada">Por ahora no hay ' + que + '.</p>'; }

  var elegida = {};
  function dibujarMenu() {
    $('listaPizzas').innerHTML = de('pizzas').map(function (p, i) {
      return '<article class="pizza" data-prod="' + p.id + '" style="--c:' + p.color + ';--i:' + i + '"><img src="' + foto(p.recorte) + '" srcset="' + foto(p.recorte + '-m') + ' 400w, ' + foto(p.recorte) + ' 860w" sizes="(max-width:560px) 132px, (max-width:1080px) 176px, 238px" alt="Pizza ' + esc(p.nombre) + '" width="860" height="860" loading="lazy" decoding="async">' +
        '<h3 class="sabor">' + esc(p.nombre) + '</h3><p class="desc">' + esc(p.desc) + '</p><div class="pie">' + pie(p.id) + '</div></article>';
    }).join('') || nada('pizzas');

    $('listaChipa').innerHTML = de('chipa').map(function (p) {
      var vs = p.variantes.filter(hay);
      var v = vs.filter(function (x) { return x.id === elegida[p.id]; })[0] || vs[0];
      var tam = vs.length < 2 ? '' :
        '<div class="tamanos" role="group" aria-label="Unidades por bolsa">' + vs.map(function (x) { return '<button data-var="' + x.id + '" aria-pressed="' + (x === v) + '" aria-label="' + x.unidades + ' unidades">x ' + x.unidades + '</button>'; }).join('') + '</div>';
      return '<article class="chipa" data-prod="' + p.id + '" style="--c:' + p.color + '"><div class="foto"><picture><source media="(max-width:560px)" srcset="' + foto(v.img + '-m') + '"><img src="' + foto(v.img) + '" alt="Bolsa de ' + esc(p.nombre) + '" width="720" height="960" loading="lazy" decoding="async"></picture></div>' +
        '<div class="cuerpo"><h3 class="sabor">' + esc(p.nombre) + '</h3><p class="desc">' + esc(p.desc) + '</p>' + tam + '<span class="peso">' + peso(v) + '</span><div class="pie">' + pie(v.id) + '</div></div></article>';
    }).join('') || nada('chipá');
  }
  dibujarMenu();

  // ---------- cabecera: se esconde al bajar y vuelve al subir ----------
  var cab = $('cab'), yAntes = window.scrollY;
  function mostrarCab() { cab.classList.remove('oculta'); cab.classList.toggle('solida', window.scrollY > 8 || $('menuMovil').classList.contains('abierto')); }
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y <= 8) { yAntes = y; mostrarCab(); return; }
    if (Math.abs(y - yAntes) < 6) return;
    if (y < yAntes) mostrarCab();
    else if (y > 80 && !$('menuMovil').classList.contains('abierto')) cab.classList.add('oculta');
    yAntes = y;
  }, { passive: true });
  cab.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) mostrarCab(); });
  mostrarCab();

  // ---------- carrito ----------
  var items = $('items'), form = $('form'), badge = $('badge'), botPedido = $('abrirPedido');
  function pintar(cambio, agregado) {
    document.querySelectorAll('[data-ctrl]').forEach(function (el) {
      var id = el.getAttribute('data-ctrl'), tenia = el.querySelector('.contador') !== null, tiene = (pedido[id] || 0) > 0;
      if (tenia && tiene) el.querySelector('output').textContent = pedido[id];
      else if (tenia !== tiene) el.innerHTML = control(id);
    });
    var ids = Object.keys(pedido), n = 0, suma = 0, faltan = false;
    items.innerHTML = ids.map(function (id) {
      var p = porId[id]; n += pedido[id];
      if (p.precio) suma += p.precio * pedido[id]; else faltan = true;
      return '<li><img src="' + foto(p.img + '-mini') + '" alt=""><div><b>' + esc(p.nombre) + '</b><small>' + (p.precio ? plata(p.precio * pedido[id]) : 'Consultá el precio') + '</small></div>' + control(id) + '</li>';
    }).join('');
    $('vacio').hidden = n > 0; form.hidden = n === 0; $('panelPie').hidden = n === 0;
    $('total').hidden = !suma;
    $('total').innerHTML = '<span>' + (faltan ? 'Total parcial, falta confirmar precios' : 'Total') + '</span><b>' + plata(suma) + '</b>';
    document.body.classList.toggle('con-pedido', n > 0);
    badge.textContent = n; badge.hidden = !n; botPedido.setAttribute('aria-label', 'Ver tu pedido, ' + n + (n === 1 ? ' producto' : ' productos'));
    if (n) {
      var ult = agregado || ids[ids.length - 1];
      $('barraImg').src = foto(porId[ult].img + '-mini');
      $('barraTit').innerHTML = agregado ? '<i>Agregaste </i>' + esc(porId[agregado].nombre) : 'Tu pedido';
      $('barraN').textContent = n;
      $('barraTxt').innerHTML = suma && !faltan ? '<i>Total </i>' + plata(suma) : n + (n === 1 ? ' producto' : ' productos');
      $('barra').classList.remove('late');
      if (agregado) { void $('barra').offsetWidth; $('barra').classList.add('late'); }
    }
    if (cambio && !quieto) { botPedido.classList.remove('salta'); void botPedido.offsetWidth; botPedido.classList.add('salta'); }
    armarLink(suma, faltan);
  }

  document.addEventListener('click', function (e) {
    var va = e.target.closest('[data-var]');
    if (va) {
      var art = va.closest('[data-prod]'), p = prods[art.getAttribute('data-prod')], id = va.getAttribute('data-var');
      var v = p.variantes.filter(function (x) { return x.id === id; })[0];
      elegida[p.id] = id;
      art.querySelectorAll('[data-var]').forEach(function (b) { b.setAttribute('aria-pressed', b === va); });
      art.querySelector('.foto source').srcset = foto(v.img + '-m'); art.querySelector('.foto img').src = foto(v.img);
      art.querySelector('.peso').textContent = peso(v);
      art.querySelector('.pie').innerHTML = pie(id);
      return;
    }
    var mas = e.target.closest('[data-mas]'), menos = e.target.closest('[data-menos]');
    if (!mas && !menos) return;
    var sku = (mas || menos).getAttribute(mas ? 'data-mas' : 'data-menos');
    var caja = e.target.closest('[data-ctrl]'), enPanel = e.target.closest('#items');
    pedido[sku] = (pedido[sku] || 0) + (mas ? 1 : -1);
    if (pedido[sku] <= 0) delete pedido[sku];
    $('avisoStock').hidden = true;
    guardar(); pintar(true, mas ? sku : null);
    if (mas && caja) volar(caja.closest('[data-prod]').querySelector('img'));
    $('listo').classList.remove('ver');
    // el botón tocado se vuelve a dibujar: el foco no se pierde
    var f = caja ? caja.querySelector('[data-mas]') : enPanel && (items.querySelector((mas ? '[data-mas="' : '[data-menos="') + sku + '"]') || $('cerrar'));
    if (f) f.focus({ preventScroll: true });
  });

  // la foto viaja al pedido: confirma que se agregó, dura medio segundo
  function volar(img) {
    if (quieto || !img.animate) return;
    // va a la foto de la tarjeta. offset* da el lugar final aunque la tarjeta todavía esté subiendo
    var a = img.getBoundingClientRect(), barra = $('barra'), bx = barra.getBoundingClientRect().left + 36, by = barra.offsetTop + barra.offsetHeight / 2;
    var t = Math.min(a.width, 170), c = new Image(); c.src = img.currentSrc || img.src; c.className = 'vuela'; c.alt = '';
    c.style.cssText = 'width:' + t + 'px;height:' + t + 'px;left:' + (a.left + a.width / 2 - t / 2) + 'px;top:' + (a.top + a.height / 2 - t / 2) + 'px';
    document.body.appendChild(c);
    c.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + (bx - a.left - a.width / 2) + 'px,' + (by - a.top - a.height / 2) + 'px) rotate(200deg) scale(' + 52 / t + ')', opacity: .6 }],
      { duration: 520, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = function () { c.remove(); };
  }

  var panel = $('panel'), velo = $('velo'), ultimoFoco = null;
  function abrir() {
    ultimoFoco = document.activeElement;
    traer();
    panel.classList.add('abierto'); velo.classList.add('abierto');
    if (window.lenisInst) window.lenisInst.stop();
    setTimeout(function () { $('cerrar').focus(); }, 60);
  }
  function cerrar() {
    panel.classList.remove('abierto'); velo.classList.remove('abierto');
    if (window.lenisInst) window.lenisInst.start();
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus({ preventScroll: true });
  }
  botPedido.addEventListener('click', abrir); $('barra').addEventListener('click', abrir);
  $('cerrar').addEventListener('click', cerrar); $('irCarta').addEventListener('click', cerrar); velo.addEventListener('click', cerrar);
  panel.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = [].filter.call(panel.querySelectorAll('button,a[href],input,textarea'), function (x) { return x.offsetParent !== null; });
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  // datos de la persona, guardados para la próxima
  ['nombre', 'cuando', 'notas'].forEach(function (k) {
    var el = $(k);
    try { var v = localStorage.getItem('nieto-' + k); if (v) el.value = v; } catch (e) {}
    el.addEventListener('input', function () { try { localStorage.setItem('nieto-' + k, el.value); } catch (e) {} });
  });
  document.addEventListener('input', function (e) { var c = e.target.closest('.campo.error'); if (c && e.target.value.trim()) { c.classList.remove('error'); e.target.removeAttribute('aria-invalid'); } });

  function copiarViejo(txt) {
    var t = document.createElement('textarea'); t.value = txt; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} t.remove();
  }
  function copiar(txt) {
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(txt).catch(function () { copiarViejo(txt); }); return; }
    copiarViejo(txt);
  }
  // valida [[campo, estáMal]] y pone el foco en el primero que falla
  function validar(pares) {
    var malo = null;
    pares.forEach(function (par) {
      par[0].closest('.campo').classList.toggle('error', par[1]);
      if (par[1]) par[0].setAttribute('aria-invalid', 'true'); else par[0].removeAttribute('aria-invalid');
      if (par[1] && !malo) malo = par[0];
    });
    if (malo) malo.focus();
    return !malo;
  }
  function link(txt) { return WA ? CANAL.url + '?text=' + encodeURIComponent(txt) : IG_DM; }
  function avisar(txt, aviso, que) {
    if (!WA) copiar(txt);
    aviso.textContent = WA ? 'Te abrimos WhatsApp con ' + que + '. Solo falta que lo mandes.' : 'Copiamos ' + que + '. Pegalo en el chat de Instagram que se abrió y mandalo.';
    aviso.classList.add('ver');
  }

  // El botón del pedido es un link común que ya tiene el mensaje: no depende de ventanas emergentes ni de datos obligatorios
  var textoPedido = '', total = [0, false];
  function armarLink(suma, faltan) {
    if (suma !== undefined) total = [suma, faltan];
    var l = ['¡Hola! Quiero hacer un pedido:'];
    Object.keys(pedido).forEach(function (id) { var p = porId[id]; l.push('- ' + pedido[id] + ' de ' + p.nombre + (p.precio ? ' (' + plata(p.precio * pedido[id]) + ')' : '')); });
    if (total[0]) l.push((total[1] ? 'Total parcial: ' : 'Total: ') + plata(total[0]));
    var nombre = $('nombre').value.trim(), cuando = $('cuando').value.trim(), notas = $('notas').value.trim();
    l.push('');
    if (nombre) l.push('Nombre: ' + nombre);
    l.push('Retiro en Donado 695' + (cuando ? ': ' + cuando : ''));
    if (notas) l.push('Aclaraciones: ' + notas);
    textoPedido = l.join('\n');
    $('enviarPedido').href = link(textoPedido);
  }
  form.addEventListener('input', function () { armarLink(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  $('enviarPedido').addEventListener('click', function () { armarLink(); avisar(textoPedido, $('listo'), 'tu pedido'); });

  pintar(false); avisarSacados(sacados);

  // pide lo último al entrar, al volver a la pestaña y al abrir el pedido (como mucho una vez por minuto)
  var ultimaVez = 0;
  function traer() {
    if (!CONECTADA || Date.now() - ultimaVez < 6e4) return;
    ultimaVez = Date.now();
    fetch(BASE.url + '/rest/v1/productos?select=id,precio,estado', { headers: { apikey: BASE.clave }, cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (filas) {
        try { localStorage.setItem(GUARDADO, JSON.stringify(filas)); } catch (e) {}
        if (!aplicar(filas)) return;
        indexar(); $('listaPizzas').classList.remove('entran'); dibujarMenu();
        var fuera = sacarAgotados(); pintar(false); avisarSacados(fuera);
      })
      .catch(function () { ultimaVez = 0; });
  }
  traer();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) traer(); });

  // ---------- navegación del celular ----------
  var menuBtn = $('menuBtn'), menu = $('menuMovil');
  function menuToggle(si) {
    menu.classList.toggle('abierto', si);
    menuBtn.setAttribute('aria-expanded', si ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', si ? 'Cerrar navegación' : 'Abrir navegación');
    if (si || window.scrollY <= 8) mostrarCab();
  }
  menuBtn.addEventListener('click', function () { menuToggle(!menu.classList.contains('abierto')); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#menuMovil,#menuBtn')) menuToggle(false); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) menuToggle(false); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; menuToggle(false); if (panel.classList.contains('abierto')) cerrar(); });

  // ---------- portada: el video se pide último, cuando la web ya se ve y se puede usar ----------
  var video = $('videoHero'), red = navigator.connection || {};
  function ponerVideo() {
    video.muted = true;
    video.src = 'video/portada-' + (window.matchMedia('(max-width:860px)').matches ? 'v' : 'h') + '.mp4';
    video.addEventListener('loadedmetadata', function () { video.currentTime = .96; }, { once: true }); // el cuadro de la foto: no se nota el cambio
    video.addEventListener('playing', function () { video.classList.add('corre'); }, { once: true });
    // solo corre mientras se ve la portada
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { var pr = video.play(); if (pr) pr.catch(function () {}); } else video.pause();
    }).observe(video.closest('.hero'));
  }
  // con ahorro de datos o internet lento queda la foto
  if (!quieto && !red.saveData && !/2g|3g/.test(red.effectiveType || '')) {
    if (document.readyState === 'complete') setTimeout(ponerVideo, 1500);
    else window.addEventListener('load', function () { setTimeout(ponerVideo, 1500); });
  }

  // el mapa se pide recién al acercarse
  var ioMapa = new IntersectionObserver(function (en) {
    if (!en[0].isIntersecting) return;
    ioMapa.disconnect(); $('mapa').src = $('mapa').getAttribute('data-src');
  }, { rootMargin: '700px 0px' });
  ioMapa.observe($('mapa'));

  // en el celular, el WhatsApp flotante no tapa los botones de agregar ni el de la reserva
  var viendo = {}, ioM = new IntersectionObserver(function (en) {
    en.forEach(function (x) { viendo[x.target.id] = x.isIntersecting; });
    document.body.classList.toggle('en-menu', !!(viendo.menu || viendo.chipa || viendo.eventos));
  }, { rootMargin: '-60% 0px 0px 0px' });
  ioM.observe($('menu')); ioM.observe($('chipa')); ioM.observe($('eventos'));

  // ---------- links ----------
  var links = $('links');
  if (links) {
    var L = [['#menu', 'i-menu-carta', 'Menú']];
    if (WA) L.push([CANAL.url, 'i-wa', 'WhatsApp']);
    L.push(['https://www.instagram.com/' + D.instagram + '/', 'i-ig', 'Instagram']);
    if (D.pedidosya) L.push([D.pedidosya, 'i-moto', 'PedidosYa']);
    links.innerHTML = L.map(function (x) {
      return '<li><a href="' + esc(x[0]) + '"' + (/^http/.test(x[0]) ? ' target="_blank" rel="noopener"' : '') + '>' + icono(x[1]) + x[2] + '</a></li>';
    }).join('');
  }

  // ---------- las pizzas entran rodando, una sola vez y sin frenar a nadie ----------
  var lp = $('listaPizzas');
  if (!quieto && lp.getBoundingClientRect().top > window.innerHeight * .9) {
    lp.classList.add('por-entrar');
    var ioP = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      ioP.disconnect(); lp.classList.remove('por-entrar'); lp.classList.add('entran');
    }, { rootMargin: '0px 0px -8% 0px' });
    ioP.observe(lp);
  }

  // ---------- reserva para eventos ----------
  var fe = $('formEvento');
  if (fe) {
    var hoy = new Date(), iso = new Date(hoy - hoy.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), fecha = $('evFecha');
    fecha.min = iso;
    fecha.addEventListener('input', function () { fecha.classList.toggle('puesta', !!fecha.value); });
    fe.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = $('evNombre'), per = $('evPersonas'), notas = $('evNotas').value.trim();
      var bien = validar([[n, !n.value.trim()], [per, !(+per.value >= 1)], [fecha, !fecha.value || fecha.value < iso]]);
      if (!bien) return;
      var l = ['¡Hola! Quiero reservar para un evento:', 'Nombre: ' + n.value.trim(), 'Fecha: ' + fecha.value.split('-').reverse().join('/'), 'Personas: ' + per.value];
      if (notas) l.push('Me gustaría: ' + notas);
      var txt = l.join('\n'), w = null;
      avisar(txt, $('listoEvento'), 'tu reserva');
      if (!TACTIL) { w = window.open(link(txt), '_blank'); if (w) w.opener = null; }
      if (!w) location.href = link(txt); // celular, o ventana bloqueada
    });
  }

  // ---------- reseñas y horarios: aparecen cuando hay datos ----------
  if ($('resenas') && D.resenas.length) {
    $('resenas').hidden = false;
    $('resLista').innerHTML = D.resenas.map(function (r) {
      var n = Math.max(1, Math.min(5, r.estrellas || 5));
      return '<li><div class="estrellas" role="img" aria-label="' + n + ' de 5 estrellas">' + Array(n + 1).join(icono('i-estrella')) + '</div><blockquote>' + esc(r.texto) + '</blockquote><cite>' + esc(r.nombre) + '</cite></li>';
    }).join('');
    if (D.resenasLink) { $('resLink').href = D.resenasLink; $('resLink').hidden = false; }
  }
  if ($('horas') && D.horarios.length) {
    $('horas').innerHTML = D.horarios.map(function (h) { return '<li><b>' + esc(h.dia) + '</b><span>' + '<i>' + esc(h.horas).split(' y ').join(' y</i> <i>') + '</i>' + '</span></li>'; }).join('');
    $('horas').hidden = false; $('avisoHoras').hidden = true;
  }

  // ---------- scroll suave con la rueda: Lenis 1.3.26, lerp 0.09, autoRaf. En el celular ya es suave y no se carga ----------
  if (!quieto && !TACTIL) {
    var sc = document.createElement('script');
    sc.src = 'https://cdn.jsdelivr.net/npm/lenis@1.3.26/dist/lenis.min.js'; sc.async = true;
    sc.onload = function () {
      if (!window.Lenis) return;
      var lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
      window.lenisInst = lenis;
      document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return;
        var id = a.getAttribute('href'); if (id.length < 2) return;
        var el = $(id.slice(1)); if (!el) return;
        e.preventDefault();
        lenis.scrollTo(id === '#inicio' ? 0 : el, { duration: 1.1 });
        history.pushState(null, '', id);
      });
    };
    document.head.appendChild(sc);
  }
})();
