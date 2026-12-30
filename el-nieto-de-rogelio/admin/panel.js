/* Panel: cambia precios y stock. Los nombres y las fotos salen de datos.js; los permisos los pone Supabase (panel/1-base.sql). */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var B = window.NIETO_BASE || {}, CONECTADA = !!(B.url && B.clave);
  var LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js';
  var LIB_HASH = 'sha384-8iyj9fdzaHyaEbnrpV+/XO7DfQDpyCLUCXjvf8ZUSCdo2V6Tl2aFEkgp+PKsaN+p';
  var ESTADOS = { venta: 'En venta', sin_stock: 'Sin stock', oculta: 'No mostrar' };

  // con la web conectada, se entra siempre por el link principal: ahí queda guardada la sesión
  if (CONECTADA && /\.github\.io$/.test(location.hostname)) { location.replace('https://elnietoderogelio.vercel.app/admin/'); return; }

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function plata(n) { return '$\u00a0' + Number(n).toLocaleString('es-AR'); }
  function miles(n) { return n ? Number(n).toLocaleString('es-AR') : ''; }
  // "21.900", "21900" y "$ 21.900,00" son lo mismo. Vacío es sin precio.
  function leerPrecio(t) {
    var d = String(t).replace(/,\d{0,2}\s*$/, '').replace(/\D/g, '');
    return d ? parseInt(d, 10) : null;
  }

  // ---------- los productos, en el orden de la web ----------
  var items = [], porId = {};
  window.NIETO.productos.forEach(function (p) {
    (p.variantes || [p]).forEach(function (x) {
      var it = { id: x.id, cat: p.cat, nombre: p.nombre + (p.variantes ? ' x ' + x.unidades : ''), img: x.img, precio: x.precio, estado: 'venta' };
      items.push(it); porId[it.id] = it;
    });
  });

  // ---------- de dónde lee y dónde guarda ----------
  // Los errores llevan .tipo: 'red', 'datos', 'sesion' o 'permiso'
  function falla(tipo) { var e = new Error(tipo); e.tipo = tipo; return e; }

  var PRUEBA = {
    sesion: function () { return Promise.resolve(true); },
    leer: function () { var f = []; try { f = JSON.parse(localStorage.getItem('nieto-panel-prueba') || '[]'); } catch (e) {} return Promise.resolve(f); },
    guardar: function (it, cambio) {
      return PRUEBA.leer().then(function (f) {
        var fila = { id: it.id, precio: 'precio' in cambio ? cambio.precio : it.precio, estado: cambio.estado || it.estado };
        try { localStorage.setItem('nieto-panel-prueba', JSON.stringify(f.filter(function (x) { return x.id !== it.id; }).concat(fila))); } catch (e) { throw falla('red'); }
        return fila;
      });
    },
    salir: function () { try { localStorage.removeItem('nieto-panel-prueba'); } catch (e) {} return Promise.resolve(); }
  };

  function conSupabase(sb) {
    // Supabase devuelve { data, error, status }; acá se traduce a un resultado o a una falla con nombre
    function listo(r) {
      if (!r.error) return r.data;
      if (r.status === 401) throw falla('sesion');
      if (r.status === 403 || r.error.code === '42501') throw falla('permiso');
      throw falla(r.status ? 'datos' : 'red');
    }
    function admin() { return sb.rpc('soy_admin').then(listo).then(function (si) { if (si !== true) throw falla('permiso'); return true; }); }
    return {
      sesion: function () { return sb.auth.getSession().then(function (r) { return r.data && r.data.session ? admin() : false; }); },
      entrar: function (mail, clave) {
        return sb.auth.signInWithPassword({ email: mail, password: clave }).then(function (r) {
          if (!r.error) return admin();
          throw falla(r.error.status === 429 ? 'muchos' : r.error.status >= 400 && r.error.status < 500 ? 'clave' : 'red');
        });
      },
      leer: function () { return sb.from('productos').select('id,precio,estado').then(listo); },
      guardar: function (it, cambio) {
        return sb.from('productos').update(cambio).eq('id', it.id).select('id,precio,estado').then(listo).then(function (f) {
          if (f.length) return f[0];
          // no se tocó ninguna fila: o el producto es nuevo en datos.js, o la cuenta perdió el permiso
          return sb.from('productos').insert({ id: it.id, precio: 'precio' in cambio ? cambio.precio : it.precio, estado: cambio.estado || it.estado })
            .select('id,precio,estado').then(listo).then(function (n) { return n[0]; });
        });
      },
      salir: function () { return sb.auth.signOut({ scope: 'local' }); }
    };
  }

  // ---------- vistas ----------
  var api = PRUEBA;
  function ver(cual) { ['vistaEntrar', 'vistaPanel', 'vistaAviso'].forEach(function (v) { $(v).hidden = v !== cual; }); }
  var alTocarAviso = null;
  function avisar(titulo, texto, boton, hacer) {
    $('avisoTitulo').textContent = titulo; $('avisoTexto').textContent = texto; $('avisoBoton').textContent = boton;
    alTocarAviso = hacer; ver('vistaAviso');
  }
  $('avisoBoton').addEventListener('click', function () { if (alTocarAviso) alTocarAviso(); });
  function recargar() { location.reload(); }

  function pedirEntrada(mensaje) {
    $('errorEntrar').textContent = mensaje || ''; $('clave').value = '';
    ver('vistaEntrar');
  }
  function sinPermiso() {
    avisar('Esta cuenta no puede usar el panel', 'La contraseña está bien, pero falta darle permiso. Avisale a quien te hizo la web.', 'Entrar con otra cuenta', function () { api.salir().then(pedirEntrada.bind(null, ''), recargar); });
  }
  function algoFallo(e) {
    if (e && e.tipo === 'permiso') sinPermiso();
    else if (e && e.tipo === 'sesion') pedirEntrada('Se venció la sesión. Entrá de nuevo.');
    else avisar('No pudimos traer los precios', 'Puede ser internet. La web sigue andando igual para tus clientes.', 'Probar de nuevo', recargar);
  }

  // ---------- entrar y salir ----------
  $('formEntrar').addEventListener('submit', function (e) {
    e.preventDefault();
    var mail = $('mail').value.trim(), clave = $('clave').value, b = $('botonEntrar');
    if (!mail || !clave) { $('errorEntrar').textContent = 'Completá el mail y la contraseña.'; $(mail ? 'clave' : 'mail').focus(); return; }
    b.disabled = true; b.textContent = 'Entrando…'; $('errorEntrar').textContent = '';
    api.entrar(mail, clave).then(abrirPanel).catch(function (x) {
      if (x.tipo === 'permiso') return sinPermiso();
      $('errorEntrar').textContent = x.tipo === 'clave' ? 'El mail o la contraseña no están bien.' : x.tipo === 'muchos' ? 'Demasiados intentos. Esperá unos minutos y probá de nuevo.' : 'No hay conexión. Revisá internet y probá de nuevo.';
    }).then(function () { b.disabled = false; b.textContent = 'Entrar'; });
  });
  $('verClave').addEventListener('click', function () {
    var se = $('clave').type === 'password';
    $('clave').type = se ? 'text' : 'password'; this.textContent = se ? 'Ocultar' : 'Mostrar'; this.setAttribute('aria-pressed', se); $('clave').focus();
  });
  $('salir').addEventListener('click', function () { api.salir().then(recargar, recargar); });

  // ---------- la lista ----------
  function fila(it) {
    return '<li class="fila" data-id="' + it.id + '" data-estado="' + it.estado + '"><img src="../img/' + it.img + '.webp" alt="" width="60" height="60" loading="lazy">' +
      '<h3 id="n-' + it.id + '">' + esc(it.nombre) + '</h3>' +
      '<div class="plata"><span aria-hidden="true">$</span><input inputmode="numeric" autocomplete="off" maxlength="14" placeholder="Sin precio" value="' + miles(it.precio) + '" aria-label="Precio de ' + esc(it.nombre) + '"></div>' +
      '<div class="estados" role="group" aria-labelledby="n-' + it.id + '">' + Object.keys(ESTADOS).map(function (k) {
        return '<button type="button" value="' + k + '" aria-pressed="' + (it.estado === k) + '">' + ESTADOS[k] + '</button>';
      }).join('') + '</div><div class="pie" hidden></div></li>';
  }
  function grupo(titulo, cat) {
    return '<section class="grupo"><h2>' + titulo + '</h2><ul class="filas">' + items.filter(function (i) { return i.cat === cat; }).map(fila).join('') + '</ul></section>';
  }
  function cuantas(k) { return items.filter(function (i) { return i.estado === k; }).length; }
  function resumir() {
    var s = cuantas('sin_stock'), o = cuantas('oculta'), p = items.filter(function (i) { return !i.precio && i.estado !== 'oculta'; }).length;
    var t = [cuantas('venta') + ' en venta'];
    if (s) t.push(s + ' sin stock');
    if (o) t.push(o + ' sin mostrar');
    $('resumen').textContent = t.join(', ') + '.' + (p ? ' ' + p + ' sin precio: la web dice "Consultá el precio".' : '');
  }
  function tomar(f) { var it = porId[f.id]; if (it) { it.precio = f.precio; it.estado = ESTADOS[f.estado] ? f.estado : 'venta'; } }

  function abrirPanel() {
    ver('vistaPanel');
    $('lista').innerHTML = '<div class="cargando"></div><div class="cargando"></div><div class="cargando"></div>';
    return api.leer().then(function (filas) {
      filas.forEach(tomar);
      $('lista').innerHTML = grupo('Pizzas', 'pizzas') + grupo('Chipá', 'chipa');
      $('lista').setAttribute('aria-busy', 'false');
      resumir();
    }).catch(algoFallo);
  }

  // ---------- guardar ----------
  function liDe(id) { return document.querySelector('.fila[data-id="' + id + '"]'); }
  function pintar(it) {
    var li = liDe(it.id); if (!li) return;
    li.setAttribute('data-estado', it.estado);
    li.querySelectorAll('.estados button').forEach(function (b) { b.setAttribute('aria-pressed', b.value === it.estado); });
    resumir();
  }
  function pie(li, html) { var p = li.querySelector('.pie'); p.innerHTML = html; p.hidden = !html; }
  function mandar(it, cambio) {
    var li = liDe(it.id); li.setAttribute('aria-busy', 'true');
    return api.guardar(it, cambio).then(function (f) { tomar(f); pintar(it); }).then(function () { li.removeAttribute('aria-busy'); }, function (e) {
      li.removeAttribute('aria-busy'); pintar(it);
      if (e.tipo === 'permiso' || e.tipo === 'sesion') { algoFallo(e); throw e; }
      pie(li, '<p class="mal">No se guardó. Revisá internet y probá de nuevo.</p>' + (li.classList.contains('cambiada') ? BOTONES : ''));
      throw e;
    });
  }

  var reloj = 0, volver = null;
  function nota(texto, deshacer) {
    clearTimeout(reloj); volver = deshacer || null;
    $('notaTexto').textContent = texto; $('deshacer').hidden = !deshacer; $('nota').classList.add('ver');
    reloj = setTimeout(cerrarNota, 7000);
  }
  function cerrarNota() { clearTimeout(reloj); $('nota').classList.remove('ver'); volver = null; }
  $('deshacer').addEventListener('click', function () { var v = volver; cerrarNota(); if (v) v(); });

  var DICE = { venta: 'está en venta', sin_stock: 'quedó sin stock', oculta: 'ya no aparece en la web' };
  function cambiarEstado(it, nuevo, esVuelta) {
    var antes = it.estado; if (nuevo === antes) return;
    var li = liDe(it.id); if (!li.classList.contains('cambiada')) pie(li, '');
    // se marca enseguida; si no se pudo guardar, vuelve solo a como estaba
    li.querySelectorAll('.estados button').forEach(function (b) { b.setAttribute('aria-pressed', b.value === nuevo); });
    mandar(it, { estado: nuevo }).then(function () {
      nota(it.nombre + ' ' + DICE[nuevo] + '.', esVuelta ? null : function () { cambiarEstado(it, antes, true); });
    }, function () {});
  }

  var BOTONES = '<button type="button" data-hacer="cancelar">Cancelar</button><button type="button" class="guardar" data-hacer="guardar">Guardar precio</button>';
  function limpiar(li, it) { li.classList.remove('cambiada'); li.querySelector('input').value = miles(it.precio); pie(li, ''); }
  function cambiarPrecio(it, precio, confirmado, esVuelta) {
    var li = liDe(it.id), antes = it.precio;
    if (precio === antes) { limpiar(li, it); return; }
    if (precio !== null && (precio < 1 || precio > 10000000)) { pie(li, '<p class="mal">Ese precio no puede ser.</p>' + BOTONES); return; }
    // un cero de más o de menos se pregunta antes de que lo vean los clientes
    var raro = precio !== null && (precio < 1000 || (antes && (precio < antes / 2 || precio > antes * 2)));
    if (raro && !confirmado) {
      pie(li, '<p>' + (antes ? 'Antes costaba ' + plata(antes) + '. ' : '') + '¿Seguro que son ' + plata(precio) + '?</p><button type="button" data-hacer="cancelar">Cancelar</button><button type="button" class="guardar" data-hacer="confirmar">Sí, guardar</button>');
      return;
    }
    mandar(it, { precio: precio }).then(function () {
      limpiar(li, it);
      nota(it.nombre + (precio === null ? ' quedó sin precio.' : ' ahora cuesta ' + plata(precio) + '.'), esVuelta ? null : function () { cambiarPrecio(it, antes, true, true); });
    }, function () {});
  }

  $('lista').addEventListener('click', function (e) {
    var b = e.target.closest('button'), li = e.target.closest('.fila'); if (!b || !li) return;
    var it = porId[li.getAttribute('data-id')], hacer = b.getAttribute('data-hacer');
    if (!hacer) return cambiarEstado(it, b.value);
    if (hacer === 'cancelar') limpiar(li, it);
    else cambiarPrecio(it, leerPrecio(li.querySelector('input').value), hacer === 'confirmar');
  });
  $('lista').addEventListener('input', function (e) {
    cerrarNota(); // que no tape los botones de guardar
    var li = e.target.closest('.fila'), it = porId[li.getAttribute('data-id')], distinto = leerPrecio(e.target.value) !== it.precio;
    li.classList.toggle('cambiada', distinto); pie(li, distinto ? BOTONES : '');
  });
  $('lista').addEventListener('focusin', function (e) { if (e.target.tagName === 'INPUT') e.target.select(); });
  $('lista').addEventListener('focusout', function (e) { if (e.target.tagName === 'INPUT') e.target.value = miles(leerPrecio(e.target.value)); });
  $('lista').addEventListener('keydown', function (e) {
    if (e.target.tagName !== 'INPUT') return;
    var li = e.target.closest('.fila'), it = porId[li.getAttribute('data-id')];
    if (e.key === 'Enter') { e.preventDefault(); var si = li.querySelector('.guardar'); if (si) si.click(); e.target.blur(); }
    if (e.key === 'Escape') limpiar(li, it);
  });
  // no perder un precio escrito y sin guardar
  window.addEventListener('beforeunload', function (e) { if (document.querySelector('.fila.cambiada')) { e.preventDefault(); e.returnValue = ''; } });

  // ---------- arranque ----------
  function esSecreta(k) {
    if (/^sb_secret_/.test(k)) return true;
    try { return JSON.parse(atob(k.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role === 'service_role'; } catch (e) { return false; }
  }
  if (!CONECTADA) {
    $('prueba').hidden = false; $('verWeb').href = '../?prueba'; $('salir').textContent = 'Borrar prueba';
    abrirPanel(); return;
  }
  if (esSecreta(B.clave)) { avisar('Esa clave no va acá', 'En supabase.js está la clave secreta. Cambiala por la publicable y generá una secreta nueva en Supabase.', 'Probar de nuevo', recargar); return; }
  var s = document.createElement('script');
  s.src = LIB; s.integrity = LIB_HASH; s.crossOrigin = 'anonymous';
  s.onerror = function () { algoFallo(); };
  s.onload = function () {
    var sb = window.supabase.createClient(B.url, B.clave);
    api = conSupabase(sb);
    api.sesion().then(function (si) { return si ? abrirPanel() : pedirEntrada(''); }).catch(algoFallo);
  };
  document.head.appendChild(s);
})();
