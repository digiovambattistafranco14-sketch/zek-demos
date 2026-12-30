(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = '5492914409132';
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
let lenis = null;
if (!quieto && window.Lenis) lenis = new Lenis({ lerp: .1, autoRaf: true });
const irA = y => lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: quieto ? 'auto' : 'smooth' });
const plata = n => '$' + n.toLocaleString('es-AR');
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const tramo = (p, a, b) => { const t = lim((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

/* ---------- menú y anclas ---------- */
const menu = $('#menu'), menuBtn = $('#menuBtn'), cab = $('#cab');
function abrirMenu(v) {
  menu.classList.toggle('abierto', v); menu.inert = !v;
  menuBtn.setAttribute('aria-expanded', v); menuBtn.setAttribute('aria-label', v ? 'Cerrar menú' : 'Abrir menú');
  if (lenis) v ? lenis.stop() : lenis.start();
}
menuBtn.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); menuBtn.focus(); } });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const el = document.getElementById(a.hash.slice(1)); if (!el) return;
  e.preventDefault(); abrirMenu(false);
  irA(el.id === 'inicio' ? 0 : el.getBoundingClientRect().top + scrollY - (el.id === 'smash' ? 0 : 20));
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

/* ---------- el smash ---------- */
const smash = $('#smash'), zona = $('#zona'), palabra = $('#palabra'), prensa = $('#prensa'), queso = $('#queso'),
  pasos = $$('.paso'), barra = $('#barra'), mapa = $('#bordeMapa');
let G = null, pasoAct = -1, bordeAct = -1;
const quesoP = $('#quesoP'); let quesoE = -1;
// la feta: cuadrada al caer, después se aplana, se ensancha y gotea
const GOTAS = [[8, 9, 5], [31, 16, 6], [55, 24, 7], [79, 12, 5], [95, 7, 4]];
function feta(e) {
  const arriba = mix(0, 60, e), base = mix(100, 74, e), abre = mix(0, 7, e), pts = [];
  for (let x = 0; x <= 100; x += 2.5) {
    const g = GOTAS.reduce((s, [c, l, a]) => s + l * Math.exp(-((x - c) ** 2) / (2 * a * a)), 0);
    pts.push(`${(mix(0, 100, x / 100) + (x / 50 - 1) * abre).toFixed(1)} ${(base + g * e).toFixed(1)}`);
  }
  const r = mix(4, 2, e);
  return `M${-abre + r} ${arriba}H${100 + abre - r}Q${100 + abre} ${arriba} ${100 + abre} ${arriba + r}L${pts.reverse().join(' L')}L${-abre} ${arriba + r}Q${-abre} ${arriba} ${-abre + r} ${arriba}Z`;
}
let SY0 = 3.4; const SY1 = .6;
function medir() {
  const W = zona.clientWidth, H = zona.clientHeight;
  palabra.style.fontSize = '100px'; palabra.style.setProperty('--w', 150); palabra.style.setProperty('--sy', 1);
  const w150 = palabra.offsetWidth;
  const fs = W * .97 * 100 / w150; SY0 = Math.min(3.8, H * .82 / (.72 * fs));
  palabra.style.fontSize = fs + 'px';
  const suelo = H * (innerWidth < 861 ? .12 : .16); zona.style.setProperty('--suelo', suelo + 'px');
  palabra.style.setProperty('--w', 50); const ancho0 = palabra.offsetWidth;
  zona.style.setProperty('--pw', Math.max(ancho0 * 1.15, 90) + 'px');
  G = { W, H, fs, piso: H - suelo, alto: fs * .7, ancho: w150 * fs / 100, pH: prensa.offsetHeight };
  queso.style.setProperty('--qw', G.ancho * .56 + 'px');
}
function pintarSmash() {
  if (!G) return;
  const r = smash.getBoundingClientRect(), H = innerHeight;
  if (r.bottom < -100 || r.top > H + 100) return;
  const p = quieto ? .95 : lim(-r.top / (smash.offsetHeight - H));
  const a = tramo(p, .04, .2), b = tramo(p, .22, .48), c = tramo(p, .5, .6), d = tramo(p, .58, .7), e = tramo(p, .7, .86);
  const sy = mix(SY0, SY1, b), w = mix(50, 150, b), tope = G.piso - G.alto * sy;
  palabra.style.setProperty('--w', w.toFixed(1)); palabra.style.setProperty('--sy', sy.toFixed(3));
  const crudo = [216, 128, 126], dorado = [122, 63, 36];
  palabra.style.color = `rgb(${crudo.map((v, i) => Math.round(mix(v, dorado[i], b))).join(' ')})`;
  const borde = Math.round(b * 4);
  if (borde !== bordeAct) { bordeAct = borde; mapa.setAttribute('scale', borde); palabra.style.filter = borde ? 'url(#borde)' : ''; }
  // la prensa baja, aplasta y se va
  const arriba = -G.pH - 30, abajo = c > 0 ? mix(tope, arriba, c) : mix(arriba, tope, a);
  prensa.style.setProperty('--py', (abajo - G.pH) + 'px');
  // el cheddar cae y se derrite
  const qw = G.ancho * .56;
  queso.style.setProperty('--qo', d > 0 ? 1 : 0);
  const u = qw / 100, apoyo = mix(100, 66, e);   // en qué altura de la feta queda la carne
  queso.style.setProperty('--qy', mix(-qw * 1.4, tope - apoyo * u + 3, d) + 'px');
  queso.style.setProperty('--qr', mix(14, 0, e) + 'deg');
  if (Math.abs(e - quesoE) > .004) { quesoE = e; quesoP.setAttribute('d', feta(e)); }
  barra.parentElement.style.setProperty('--p', p.toFixed(3));
  const n = p < .2 ? 0 : p < .5 ? 1 : p < .72 ? 2 : 3;
  if (n !== pasoAct) { pasoAct = n; pasos.forEach((el, k) => el.classList.toggle('ver', k === n)); }
}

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
  pintarSmash();
}
addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(alMover); } }, { passive: true });
addEventListener('resize', () => { medir(); alMover(); });
document.fonts?.ready.then(() => { medir(); pintarSmash(); });
medir(); pintarSumar(); pintarTicket();
})();
