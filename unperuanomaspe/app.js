(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conMouse = window.matchMedia('(pointer: fine)').matches;

  /* ---------- Entrada: se ve una vez por visita ---------- */
  if (html.classList.contains('con-entrada')) {
    try { sessionStorage.setItem('upm-entrada', '1'); } catch (e) {}
    setTimeout(function () { html.classList.remove('con-entrada'); }, 2200);
  }
  if (!quieto) html.classList.add('anima');

  /* ---------- Scroll suave solo con mouse ---------- */
  var lenis = null;
  function arrancarLenis() {
    if (lenis || quieto || !conMouse || !window.Lenis) return;
    lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
    function cuadro(t) { lenis.raf(t); requestAnimationFrame(cuadro); }
    requestAnimationFrame(cuadro);
  }
  window.addEventListener('load', arrancarLenis);

  function irA(hash) {
    var el = hash === '#inicio' ? d.body : d.querySelector(hash);
    if (!el) return;
    if (lenis) lenis.scrollTo(hash === '#inicio' ? 0 : el, { offset: -84 });
    else if (hash === '#inicio') window.scrollTo({ top: 0, behavior: quieto ? 'auto' : 'smooth' });
    else el.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' });
  }

  /* ---------- Header: se esconde al bajar, vuelve al subir ---------- */
  var cab = d.getElementById('cab');
  var portada = d.querySelector('.portada');
  var ultimo = window.scrollY, pendiente = false;
  function alScrollear() {
    var y = window.scrollY;
    if (!menuAbierto) {
      if (y > ultimo + 6 && y > 140) cab.classList.add('oculto');
      else if (y < ultimo - 6 || y < 140) cab.classList.remove('oculto');
    }
    var nuevaPortada = y < portada.offsetHeight - window.innerHeight * .45;
    if (nuevaPortada !== enPortada) { enPortada = nuevaPortada; pintarFlota(); }
    ultimo = y; pendiente = false;
  }
  window.addEventListener('scroll', function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(alScrollear); }
  }, { passive: true });

  /* Marcador de la sección activa */
  var links = d.querySelectorAll('.cab-links a');
  var lista = d.querySelector('.cab-links');
  var marcador = d.createElement('span');
  marcador.className = 'cab-marcador';
  marcador.setAttribute('aria-hidden', 'true');
  lista.appendChild(marcador);
  function marcar(id) {
    var activo = null;
    links.forEach(function (a) {
      var si = a.dataset.sec === id;
      a.classList.toggle('activo', si);
      if (si) { activo = a; a.setAttribute('aria-current', 'true'); } else a.removeAttribute('aria-current');
    });
    if (activo) {
      marcador.style.width = activo.offsetWidth + 'px';
      marcador.style.transform = 'translateX(' + activo.offsetLeft + 'px)';
      marcador.style.opacity = '1';
    } else marcador.style.opacity = '0';
  }
  var secciones = ['videos', 'numeros', 'formatos', 'contacto'].map(function (id) { return d.getElementById(id); });
  var visibles = {};
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { visibles[e.target.id] = e.isIntersecting; });
    var actual = null;
    secciones.forEach(function (s) { if (visibles[s.id]) actual = actual || s.id; });
    marcar(actual);
  }, { rootMargin: '-45% 0px -50% 0px' });
  secciones.forEach(function (s) { io.observe(s); });
  window.addEventListener('resize', function () { var a = d.querySelector('.cab-links a.activo'); if (a) marcar(a.dataset.sec); });

  /* ---------- Menú del celu ---------- */
  var botonMenu = d.querySelector('.cab-menu');
  var menu = d.getElementById('menu-movil');
  var menuAbierto = false;
  function abrirMenu(abrir) {
    menuAbierto = abrir;
    botonMenu.setAttribute('aria-expanded', String(abrir));
    botonMenu.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    menu.hidden = !abrir;
    menu.classList.toggle('abierto', abrir);
    d.body.style.overflow = abrir ? 'hidden' : '';
    if (abrir) { cab.classList.remove('oculto'); menu.querySelector('a').focus(); }
  }
  botonMenu.addEventListener('click', function () { abrirMenu(!menuAbierto); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuAbierto) { abrirMenu(false); botonMenu.focus(); } });

  /* Links internos */
  d.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var hash = a.getAttribute('href');
    if (hash.length < 2) return;
    e.preventDefault();
    if (menuAbierto) abrirMenu(false);
    irA(hash);
    if (hash !== '#inicio') {
      var destino = d.querySelector(hash);
      if (destino) { destino.setAttribute('tabindex', '-1'); destino.focus({ preventScroll: true }); }
    }
  });

  /* ---------- Visor de reels: el embed carga recién al tocar ---------- */
  var visor = d.getElementById('visor');
  var marco = d.getElementById('visor-marco');
  var visorIg = d.getElementById('visor-ig');
  var origen = null;
  d.querySelectorAll('[data-reel]').forEach(function (b) {
    b.addEventListener('click', function () {
      var code = b.dataset.reel;
      var url = 'https://www.instagram.com/reel/' + code + '/';
      if (typeof visor.showModal !== 'function') { window.open(url, '_blank', 'noopener'); return; }
      origen = b;
      marco.innerHTML = '';
      var f = d.createElement('iframe');
      f.src = url + 'embed/';
      f.title = 'Reel de Un Peruano Más en Instagram';
      f.loading = 'eager';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; clipboard-write';
      f.setAttribute('allowfullscreen', '');
      marco.appendChild(f);
      visorIg.href = url;
      visor.showModal();
      if (lenis) lenis.stop();
    });
  });
  function cerrarVisor() { visor.close(); }
  visor.querySelector('.visor-cerrar').addEventListener('click', cerrarVisor);
  visor.addEventListener('click', function (e) { if (e.target === visor) cerrarVisor(); });
  visor.addEventListener('close', function () {
    marco.innerHTML = '';
    if (lenis) lenis.start();
    if (origen) origen.focus({ preventScroll: true });
  });

  /* ---------- Barra de la meta ---------- */
  var meta = d.querySelector('.meta');
  if (meta && 'IntersectionObserver' in window) {
    var ioMeta = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { meta.classList.add('visto'); ioMeta.disconnect(); }
    }, { threshold: .5 });
    ioMeta.observe(meta);
  } else if (meta) meta.classList.add('visto');

  /* ---------- Botón flotante: aparece después de la portada y se va en Contacto ---------- */
  var flota = d.querySelector('.flota');
  var enPortada = true, enContacto = false;
  function pintarFlota() { flota.classList.toggle('fuera', enPortada || enContacto); }
  new IntersectionObserver(function (es) {
    enContacto = es[0].isIntersecting; pintarFlota();
  }, { threshold: .15 }).observe(d.getElementById('contacto'));
  enPortada = window.scrollY < portada.offsetHeight - window.innerHeight * .45;
  pintarFlota();

  /* ---------- Formulario: arma el mensaje para el DM ---------- */
  var form = d.getElementById('form');
  var burbuja = d.getElementById('burbuja');
  var error = d.getElementById('form-error');
  var ok = d.getElementById('form-ok');
  var DM = 'https://ig.me/m/unperuanomaspe';

  function valor(n) { var el = form.elements[n]; return (el && el.value || '').trim(); }
  function mensaje() {
    var marca = valor('marca'), nombre = valor('nombre');
    var tipo = (form.querySelector('input[name="tipo"]:checked') || {}).value || 'meme';
    var frases = {
      meme: 'Nos interesa hacer un meme con nuestra marca en su cuenta.',
      evento: 'Queremos promocionar un evento en su cuenta.',
      colab: 'Nos interesa hacer una colab con ustedes.',
      otra: 'Tenemos una idea para hacer con ustedes.'
    };
    var detalle = valor('detalle'), presu = valor('presupuesto');
    var m = 'Hola, Un Peruano Más. ';
    m += 'Soy ' + (nombre || '[tu nombre]') + ', de ' + (marca || '[tu marca]') + '. ';
    m += frases[tipo] || frases.meme;
    if (detalle) m += '\n\n' + detalle;
    if (presu) m += '\n\nPresupuesto aproximado: ' + presu;
    m += '\n\n¿Cómo lo coordinamos?';
    return m;
  }
  function pintar() { burbuja.textContent = mensaje(); }
  form.addEventListener('input', function (e) {
    pintar();
    if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) e.target.removeAttribute('aria-invalid');
  });
  pintar();

  function copiar(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto).catch(function () { return copiarViejo(texto); });
    }
    return Promise.resolve(copiarViejo(texto));
  }
  function copiarViejo(texto) {
    var t = d.createElement('textarea');
    t.value = texto; t.setAttribute('readonly', '');
    t.style.position = 'fixed'; t.style.opacity = '0';
    d.body.appendChild(t); t.select();
    try { d.execCommand('copy'); } catch (e) {}
    d.body.removeChild(t);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var faltan = [];
    ['marca', 'nombre'].forEach(function (n) {
      var el = form.elements[n];
      if (!el.value.trim()) { el.setAttribute('aria-invalid', 'true'); faltan.push(el); }
    });
    if (faltan.length) {
      error.textContent = faltan.length === 2 ? 'Falta el nombre de tu marca y el tuyo.' : (faltan[0].name === 'marca' ? 'Falta el nombre de tu marca.' : 'Falta tu nombre.');
      error.hidden = false; ok.hidden = true;
      faltan[0].focus();
      return;
    }
    error.hidden = true;
    var texto = mensaje();
    copiar(texto);
    ok.hidden = false;
    window.open(DM, '_blank', 'noopener');
  });
})();
