(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = '5492914409132';
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
// scroll suave solo con mouse: en el celu el scroll nativo es más liviano
let lenis = null;
if (!quieto && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const sc = document.createElement('script');
  sc.src = 'https://cdn.jsdelivr.net/npm/lenis@1.3.26/dist/lenis.min.js';
  sc.onload = () => { lenis = new Lenis({ lerp: .1, autoRaf: true }); };
  document.head.append(sc);
}
const irA = y => lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: quieto ? 'auto' : 'smooth' });
const plata = n => '$' + n.toLocaleString('es-AR');
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- entrada ---------- */
const intro = $('#intro');
if (document.documentElement.classList.contains('entra')) setTimeout(() => intro.remove(), 1800);
else intro.remove();

/* ---------- menú y anclas ---------- */
const menu = $('#menu'), menuBtn = $('#menuBtn'), cab = $('#cab');
function abrirMenu(v) {
  menu.classList.toggle('abierto', v); menu.inert = !v;
  menuBtn.setAttribute('aria-expanded', v); menuBtn.setAttribute('aria-label', v ? 'Cerrar menú' : 'Abrir menú');
  document.documentElement.classList.toggle('sin-scroll', v);
  if (lenis) v ? lenis.stop() : lenis.start();
}
menuBtn.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
// la sección en la que estás queda marcada en el encabezado
const links = $$('.cab-nav a');
const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  links.forEach(a => a.hash === '#' + en.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}), { rootMargin: '-45% 0px -50% 0px' });
['inicio', 'como', 'carta', 'nosotros', 'pedir'].forEach(id => io.observe(document.getElementById(id)));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); menuBtn.focus(); } });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const el = document.getElementById(a.hash.slice(1)); if (!el) return;
  e.preventDefault(); abrirMenu(false);
  irA(el.id === 'inicio' ? 0 : el.getBoundingClientRect().top + scrollY - 10);
});

/* ---------- ¿hoy hay ritual? ---------- */
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
(() => {
  const d = hoy.getDay(), t = $('#estadoTxt');
  if (d === 4 || d === 5) { t.textContent = `Hoy es ${DIAS[d]}: hay ritual hasta agotar stock`; $('#estado').classList.add('hoy'); }
  else if (d === 3) t.textContent = 'Mañana jueves hay ritual';
  else { const f = (4 - d + 7) % 7; t.textContent = `Faltan ${f} días para el ritual del jueves`; }
})();

/* ---------- carta y pedido ---------- */
const PLATOS = [
  { id: 'fresquita', n: 'La Fresquita', p: 20000 },
  { id: 'only', n: 'Only Cheese', p: 18000 },
  { id: 'bacon', n: 'Bacon Cheese', p: 19500 },
  { id: 'onion', n: 'Onion Cheese', p: 19000 },
  { id: 'crispy', n: 'La Crispy', p: 20000 }];
const cant = Object.fromEntries(PLATOS.map(x => [x.id, 0]));
const elige = $('#elige');
elige.innerHTML = PLATOS.map(x => `<li data-id="${x.id}"><span><span class="n">${x.n}</span><span class="pr">${plata(x.p)}</span></span><div class="paso-n"><button type="button" data-mas="${x.id},-1" aria-label="Una ${x.n} menos">−</button><output aria-label="Cantidad de ${x.n}">0</output><button type="button" data-mas="${x.id},1" aria-label="Una ${x.n} más">+</button></div></li>`).join('');
function pintarSumar() {
  $$('[data-sumar]').forEach(c => {
    const id = c.dataset.sumar, x = PLATOS.find(y => y.id === id), n = cant[id], foco = c.contains(document.activeElement);
    const quiere = n ? `<div class="paso-n"><button type="button" data-mas="${id},-1" aria-label="Una ${x.n} menos">−</button><output aria-label="Cantidad de ${x.n}">${n}</output><button type="button" data-mas="${id},1" aria-label="Una ${x.n} más">+</button></div>`
      : `<button class="b-sumar" type="button" data-mas="${id},1">Sumar al pedido</button>`;
    if (c.dataset.n !== String(n)) {
      const antes = foco && document.activeElement.dataset.mas;
      c.innerHTML = quiere; c.dataset.n = n; c.closest('.plato').classList.toggle('lleva', n > 0);
      if (foco) ($(`[data-mas="${antes}"]`, c) || $('button', c))?.focus();
    }
  });
  $$('li', elige).forEach(li => { const n = cant[li.dataset.id]; $('output', li).textContent = n; li.classList.toggle('lleva', n > 0); });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mas]'); if (!b) return;
  const [id, d] = b.dataset.mas.split(','); cant[id] = lim(cant[id] + +d, 0, 20);
  pintarSumar(); pintarTicket();
});

// los dos próximos días de ritual
const dias = [];
for (let k = 0; dias.length < 2 && k < 8; k++) { const d = new Date(hoy); d.setDate(d.getDate() + k); if (d.getDay() === 4 || d.getDay() === 5) dias.push(d); }
$('#dias').innerHTML = dias.map((d, k) => `<label><input type="radio" name="dia" value="${k}" ${k ? '' : 'checked'}><span>${+d === +hoy ? 'hoy, ' : ''}${DIAS[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}</span></label>`).join('');

const form = $('#pedido'), campoDir = $('#campoDir');
const total = () => PLATOS.reduce((s, x) => s + x.p * cant[x.id], 0), unidades = () => PLATOS.reduce((s, x) => s + cant[x.id], 0);
const diaElegido = () => dias[+form.elements.dia.value], fechaLarga = d => `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
function pintarTicket() {
  const lineas = PLATOS.filter(x => cant[x.id]);
  $('#tLineas').innerHTML = lineas.length ? lineas.map(x => `<li><span>${cant[x.id]} × ${x.n}</span><span>${plata(x.p * cant[x.id])}</span></li>`).join('')
    : '<li class="vacio">Sumá las burgers que quieras</li>';
  $('#tTotal').textContent = plata(total());
  const d = diaElegido(); $('#tDia').textContent = 'Para el ' + fechaLarga(d);
  const deli = form.elements.entrega.value === 'delivery';
  campoDir.hidden = !deli;
  $('#tEntrega').textContent = deli ? 'Todas salen con papas. Si el envío tiene costo, te lo dicen por WhatsApp.' : 'Todas salen con papas. Por WhatsApp te dicen dónde y a qué hora pasar.';
  const u = unidades(); $('#bCant').textContent = u === 1 ? '1 burger' : `${u} burgers`; $('#bTotal').textContent = plata(total());
  if (u) $('#avisoVacio').textContent = '';
  alMover();
}
form.addEventListener('change', pintarTicket);
form.addEventListener('input', e => { if (e.target.name === 'dir') { campoDir.classList.remove('mal'); $('#avisoDir').textContent = ''; } });
function mensaje() {
  const f = form.elements, deli = f.entrega.value === 'delivery';
  const lineas = PLATOS.filter(x => cant[x.id]).map(x => `- ${cant[x.id]} ${x.n}`).join('\n');
  return `Hola HAMBRE! Quiero reservar para el ${fechaLarga(diaElegido())}:\n${lineas}\nTotal según la carta: ${plata(total())}\n` +
    (deli ? `Delivery a: ${f.dir.value.trim()}` : 'Paso a retirar') +
    (f.nombre.value.trim() ? `\nA nombre de: ${f.nombre.value.trim()}` : '') +
    (f.nota.value.trim() ? `\nAclaración: ${f.nota.value.trim()}` : '') + '\n¿Hay cupo?';
}
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!unidades()) { $('#avisoVacio').textContent = 'Sumá al menos una burger para armar el pedido.'; $('button', elige).focus(); return; }
  if (form.elements.entrega.value === 'delivery' && !form.elements.dir.value.trim()) {
    campoDir.classList.add('mal'); $('#avisoDir').textContent = 'Poné la dirección para el delivery.'; form.elements.dir.focus(); return;
  }
  open(`https://wa.me/${WA}?text=${encodeURIComponent(mensaje())}`, '_blank', 'noopener');
});

/* ---------- al hacer scroll ---------- */
const wa = $('#wa'), bolsita = $('#bolsita'), pedir = $('#pedir');
let yAntes = scrollY, pend = false;
function alMover() {
  pend = false;
  const y = Math.max(0, scrollY), dy = y - yAntes;
  if (Math.abs(dy) > 6 || y < 90) { if (!menu.classList.contains('abierto')) cab.classList.toggle('oculta', dy > 0 && y > 160); yAntes = y; }
  cab.classList.toggle('fondo', y > 40);
  const rp = pedir.getBoundingClientRect(), enPedir = rp.top < innerHeight * .75 && rp.bottom > innerHeight * .25;
  wa.classList.toggle('ver', y > innerHeight * .6 && !enPedir);
  bolsita.classList.toggle('ver', unidades() > 0 && !enPedir && !menu.classList.contains('abierto'));
}
addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(alMover); } }, { passive: true });
addEventListener('resize', alMover, { passive: true });
pintarSumar(); pintarTicket();
})();
