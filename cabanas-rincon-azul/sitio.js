(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = '5492604331776';
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
let lenis = null;
if (!quieto && window.Lenis) lenis = new Lenis({ lerp: .09, autoRaf: true });
const irA = y => lenis ? lenis.scrollTo(y, { duration: 1.3 }) : scrollTo({ top: y, behavior: quieto ? 'auto' : 'smooth' });

/* ---------- menú y anclas ---------- */
const menu = $('#menu'), menuBtn = $('#menuBtn'), cab = $('#cab');
function abrirMenu(v) {
  menu.classList.toggle('abierto', v); menu.inert = !v;
  menuBtn.setAttribute('aria-expanded', v); menuBtn.setAttribute('aria-label', v ? 'Cerrar menú' : 'Abrir menú');
  if (lenis) v ? lenis.stop() : lenis.start();
  alMover();
}
menuBtn.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); menuBtn.focus(); } });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const el = document.getElementById(a.hash.slice(1)); if (!el) return;
  e.preventDefault(); abrirMenu(false);
  const extra = { inicio: 0, dia: 0, fechas: 70 }[el.id] ?? 10;
  irA(el.id === 'inicio' ? 0 : el.getBoundingClientRect().top + scrollY - extra);
  history.replaceState(null, '', a.hash);
});

/* ---------- un día: cielo, sol, luces y fotos según el scroll ---------- */
const dia = $('#dia'), esc = $('#escena'), txts = $$('.dia-txt'), fotos = $$('.dia-marco img'), btns = $$('.dia-nav button'),
  ind = $('.dia-ind'), sol = $('.dia-sol'), luna = $('.dia-luna'), N = txts.length;
const CIELO = [
  { a: [190, 224, 248], b: [253, 241, 221], mon: [170, 205, 233], sol: [255, 232, 160] },
  { a: [86, 178, 236], b: [205, 236, 252], mon: [120, 184, 230], sol: [255, 246, 205] },
  { a: [130, 190, 232], b: [255, 226, 170], mon: [150, 184, 206], sol: [255, 214, 110] },
  { a: [62, 58, 150], b: [246, 148, 128], mon: [52, 44, 112], sol: [255, 138, 76] },
  { a: [9, 16, 52], b: [40, 60, 130], mon: [10, 18, 54], sol: [255, 110, 60] }];
const mezcla = (x, y, t) => `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(' ')})`;
const suave = (t, a, b) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

/* guirnalda como la de la pérgola */
const focos = [];
(() => {
  const svg = $('#luces'), ns = 'http://www.w3.org/2000/svg', y = x => 12 + 4 * 62 * ((x % 400) / 400) * (1 - (x % 400) / 400);
  const p = document.createElementNS(ns, 'path'); let d = 'M0 12'; for (let x = 8; x <= 1200; x += 8) d += ` L${x} ${y(x).toFixed(1)}`;
  p.setAttribute('d', d); svg.append(p);
  for (let x = 28; x < 1200; x += 49) { const g = document.createElementNS(ns, 'g'), c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y(x) + 10); c.setAttribute('r', 6.5); g.append(c); svg.append(g); focos.push(g); }
})();

let actual = -1;
function pintarDia() {
  const r = dia.getBoundingClientRect(), H = esc.offsetHeight, An = esc.offsetWidth;
  if (r.bottom < -200 || r.top > H + 200) return;
  const p = Math.min(1, Math.max(0, -r.top / (dia.offsetHeight - H))), f = p * (N - 1);
  const i = Math.min(N - 2, Math.floor(f)), t = suave(f - i, .3, .7), q = i + t;   // cada momento se queda un rato
  const A = CIELO[i], B = CIELO[i + 1];
  esc.style.setProperty('--a', mezcla(A.a, B.a, t)); esc.style.setProperty('--b', mezcla(A.b, B.b, t));
  esc.style.setProperty('--mon', mezcla(A.mon, B.mon, t)); esc.style.setProperty('--sol', mezcla(A.sol, B.sol, t));
  const noche = suave(q, 3.2, 3.9); esc.style.setProperty('--noche', noche.toFixed(3));
  focos.forEach((g, k) => g.classList.toggle('on', q > 3.55 + (k / focos.length) * .4));
  // el sol sube por la izquierda y se esconde detrás de la sierra
  const s = f / 3.45, sw = sol.offsetWidth;
  sol.style.transform = `translate(${(An * (.03 + .85 * s) - sw / 2).toFixed(1)}px,${(H * (.1 + (s < .42 ? 1.18 : .8) * Math.pow(Math.abs(s - .42) / .58, 2)) - sw / 2).toFixed(1)}px)`;
  luna.style.transform = `translate(${(An * .39).toFixed(1)}px,${(H * (.75 - .55 * suave(f, 3.3, 4))).toFixed(1)}px)`;
  txts.forEach((el, k) => {
    const dif = k - q, o = Math.max(0, 1 - Math.abs(dif) * 2.4);
    el.style.opacity = o.toFixed(3); el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.setProperty('--d', dif.toFixed(3));
  });
  fotos.forEach((el, k) => { const o = k === 0 ? 1 : Math.min(1, Math.max(0, q - k + 1)); el.style.opacity = o.toFixed(3); el.style.transform = `scale(${(1.08 - .08 * Math.min(1, Math.max(0, q - k + 1))).toFixed(4)})`; });
  const n = Math.round(q);
  if (n !== actual) { actual = n; marcarDia(); }
}
function marcarDia() {
  btns.forEach((b, k) => b.setAttribute('aria-current', k === actual));
  const b = btns[actual]; if (b) { ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; }
}
btns.forEach((b, k) => b.addEventListener('click', () => irA(dia.offsetTop + (dia.offsetHeight - esc.offsetHeight) * k / (N - 1))));

/* ---------- al hacer scroll ---------- */
const wa = $('#wa'), fechas = $('#fechas');
let yAntes = scrollY, pend = false;
function alMover() {
  pend = false;
  const y = Math.max(0, scrollY), d = y - yAntes;
  if (Math.abs(d) > 6 || y < 90) {
    if (!menu.classList.contains('abierto')) cab.classList.toggle('oculta', d > 0 && y > 140);
    yAntes = y;
  }
  cab.classList.toggle('fondo', y > 60);
  const enDia = dia.getBoundingClientRect(), enF = fechas.getBoundingClientRect();
  wa.classList.toggle('ver', y > innerHeight * .7 && !(enDia.top < innerHeight * .4 && enDia.bottom > innerHeight * .7) && enF.top > innerHeight * .75);
  pintarDia();
  const deNoche = (enDia.top < 40 && enDia.bottom > innerHeight * .2 && actual >= 3) || enF.top < 40;
  cab.classList.toggle('noche', deNoche && !menu.classList.contains('abierto'));
}
addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(alMover); } }, { passive: true });
addEventListener('resize', () => { alMover(); marcarDia(); });
document.fonts?.ready.then(marcarDia);
alMover();

/* ---------- galerías de las cabañas ---------- */
$$('[data-galeria]').forEach(g => {
  const pista = $('.galeria-pista', g), n = pista.children.length, ctl = document.createElement('div');
  ctl.className = 'galeria-ctl';
  ctl.innerHTML = '<button type="button" aria-label="Foto anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span></span><button type="button" aria-label="Foto siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
  g.append(ctl);
  const pos = () => Math.round(pista.scrollLeft / pista.clientWidth), ver = () => { $('span', ctl).textContent = `${pos() + 1} de ${n}`; };
  const [a, b] = $$('button', ctl), mover = d => pista.scrollTo({ left: ((pos() + d + n) % n) * pista.clientWidth, behavior: quieto ? 'auto' : 'smooth' });
  a.onclick = () => mover(-1); b.onclick = () => mover(1);
  pista.addEventListener('scroll', ver, { passive: true }); ver();
});

/* ---------- tira del parque: flechas y arrastre ---------- */
const tira = $('#tira'), fa = $('#antes'), fd = $('#despues');
const verTira = () => { fa.disabled = tira.scrollLeft < 8; fd.disabled = tira.scrollLeft > tira.scrollWidth - tira.clientWidth - 8; };
const pasoTira = d => tira.scrollBy({ left: d * tira.clientWidth * .7, behavior: quieto ? 'auto' : 'smooth' });
fa.onclick = () => pasoTira(-1); fd.onclick = () => pasoTira(1);
tira.addEventListener('scroll', verTira, { passive: true }); addEventListener('resize', verTira); addEventListener('load', verTira); verTira();
let ar = null;
tira.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) { ar = { x: e.clientX, s: tira.scrollLeft }; tira.classList.add('arrastra'); } });
addEventListener('pointermove', e => { if (ar) tira.scrollLeft = ar.s - (e.clientX - ar.x); });
['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => { ar = null; tira.classList.remove('arrastra'); }));

/* ---------- calendario ---------- */
const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
const cont = { adultos: 2, menores: 0 }, MIN = { adultos: 1, menores: 0 };
let ini = null, fin = null, mes0 = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
const corto = d => d.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/[.,]/g, '');
const largo = d => d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '');
const noches = () => Math.round((fin - ini) / 864e5);
const nn = (n, s, p) => `${n} ${n === 1 ? s : p}`;
function pintarCal(foco) {
  const caja = $('#calMeses'); caja.textContent = '';
  for (let m = 0; m < 2; m++) {
    const f = new Date(mes0.getFullYear(), mes0.getMonth() + m, 1), div = document.createElement('div'); div.className = 'mes';
    const h = document.createElement('h3'); h.textContent = f.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' }); div.append(h);
    const g = document.createElement('div'); g.className = 'mes-d';
    g.innerHTML = [['lu', 'lunes'], ['ma', 'martes'], ['mi', 'miércoles'], ['ju', 'jueves'], ['vi', 'viernes'], ['sá', 'sábado'], ['do', 'domingo']].map(x => `<abbr title="${x[1]}">${x[0]}</abbr>`).join('');
    for (let k = 1, tot = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate(); k <= tot; k++) {
      const d = new Date(f.getFullYear(), f.getMonth(), k), b = document.createElement('button');
      b.type = 'button'; b.textContent = k; b.disabled = d < hoy; b.dataset.d = +d; b.setAttribute('aria-label', largo(d));
      if (k === 1) b.style.gridColumnStart = (d.getDay() + 6) % 7 + 1;
      const punta = (ini && +d === +ini) || (fin && +d === +fin);
      b.classList.toggle('punta', !!punta); b.classList.toggle('entre', !!(ini && fin && d > ini && d < fin)); b.setAttribute('aria-pressed', !!punta);
      g.append(b);
    }
    div.append(g); caja.append(div);
  }
  $('#calAntes').disabled = mes0 <= hoy;
  $('#calBorrar').hidden = !ini;
  $('#calRes').textContent = !ini ? 'Elegí el día de llegada' : !fin ? `Llegás el ${corto(ini)}. ¿Qué día te vas?` : `${corto(ini)} al ${corto(fin)}, ${nn(noches(), 'noche', 'noches')}`;
  if (foco) $(`[data-d="${foco}"]`, caja)?.focus({ preventScroll: true });
  pintarMsj();
}
$('#calMeses').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = new Date(+b.dataset.d);
  if (!ini || fin || d <= ini) { ini = d; fin = null; } else fin = d;
  pintarCal(b.dataset.d);
});
const moverMes = n => { mes0 = new Date(mes0.getFullYear(), mes0.getMonth() + n, 1); pintarCal(); };
$('#calAntes').onclick = () => moverMes(-1); $('#calDespues').onclick = () => moverMes(1);
$('#calBorrar').onclick = () => { ini = fin = null; pintarCal(); };

/* ---------- el mensaje se escribe solo ---------- */
const form = $('#datos');
function texto() {
  const tipo = form.elements.tipo.value, gente = nn(cont.adultos, 'adulto', 'adultos') + (cont.menores ? ` y ${nn(cont.menores, 'menor', 'menores')}` : '');
  const cuando = ini && fin ? `del ${largo(ini)} al ${largo(fin)} (${nn(noches(), 'noche', 'noches')})` : ini ? `desde el ${largo(ini)}` : null;
  return `Hola, quiero consultar disponibilidad en Rincón Azul${cuando ? ' ' + cuando : ''}.\nSomos ${gente}${$('#mascota').checked ? ' y vamos con mascota' : ''}.` +
    (tipo ? `\nNos interesa ${tipo === 'mono' ? 'un monoambiente' : 'un bungalow'}.` : '') + (cuando ? '' : '\nTodavía no tengo las fechas cerradas.') + '\n¿Tienen lugar y cuánto sale?';
}
function pintarMsj() { $('#mensaje').textContent = texto(); }
form.addEventListener('click', e => {
  const b = e.target.closest('[data-paso]'); if (!b) return;
  const [k, n] = b.dataset.paso.split(','); cont[k] = Math.min(12, Math.max(MIN[k], cont[k] + +n)); $('#' + k).textContent = cont[k]; pintarMsj();
});
form.addEventListener('change', pintarMsj);
form.addEventListener('submit', e => { e.preventDefault(); open(`https://wa.me/${WA}?text=${encodeURIComponent(texto())}`, '_blank', 'noopener'); });
$$('[data-elegir]').forEach(b => b.addEventListener('click', () => {
  form.elements.tipo.value = b.dataset.elegir; pintarMsj(); irA(fechas.getBoundingClientRect().top + scrollY - 70);
}));
pintarCal();
})();
