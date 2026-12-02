/* Mapa: pines, ruta, food truck y avión (Quintana Roo ⇄ Tijuana). */
import { STOPS } from './data.js';
import { getLang, onLangChange } from './i18n.js';

const NS = 'http://www.w3.org/2000/svg';
const AUTOPLAY_MS = 4200;
const TRUCK_MS = 1600;
const PLANE_MS = 2900;

const svgEl = (tag, attrs) => {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
};

export function initMapa() {
  const section = document.getElementById('equipo');
  if (!section) return;

  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const n = STOPS.length;
  const route = document.getElementById('route');
  const pinsG = document.getElementById('map-pins');
  const truck = document.getElementById('truck');
  const flip = document.getElementById('tflip');
  const plane = document.getElementById('plane');
  const planeRot = document.getElementById('prot');
  const box = document.getElementById('stop');

  /* Pines, halos y etiquetas (en este orden: halos y pines primero, etiquetas encima) */
  const halos = [], pins = [], labels = [], hits = [];
  STOPS.forEach((s, i) => {
    const halo = svgEl('circle', { class: 'map__halo', cx: s.x, cy: s.y, r: 10 });
    const pin = svgEl('circle', { class: 'map__pin', cx: s.x, cy: s.y, r: 9, tabindex: 0, role: 'button' });
    pin.addEventListener('click', () => { go(i); reiniciar(); });
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); reiniciar(); }
    });
    const hit = svgEl('circle', { class: 'map__hit', cx: s.x, cy: s.y, r: 12, 'aria-hidden': 'true' });
    hit.addEventListener('click', () => { go(i); reiniciar(); });
    pinsG.append(halo, pin, hit);
    halos.push(halo); pins.push(pin); hits.push(hit);
  });
  STOPS.forEach((s) => {
    const t = svgEl('text', { class: 'map__lbl', x: s.lbl[0], y: s.lbl[1], 'text-anchor': s.lbl[2] });
    pinsG.append(t);
    labels.push(t);
  });

  /* Zona táctil de los pines: en móvil el pin dibujado mide ~3 px en pantalla */
  const movil = matchMedia('(max-width: 860px)');
  const ajustarHits = () => hits.forEach((h) => h.setAttribute('r', movil.matches ? 28 : 12));
  ajustarHits();
  movil.addEventListener?.('change', ajustarHits);

  /* Ruta: curvas cuadráticas con el control desplazado 18% de la distancia */
  const segs = [];
  let d = `M${STOPS[0].x} ${STOPS[0].y}`;
  for (let k = 0; k < n; k++) {
    const a = STOPS[k], b = STOPS[(k + 1) % n];
    const dx = b.x - a.x, dy = b.y - a.y;
    const cx = (a.x + b.x) / 2 - dy * .18, cy = (a.y + b.y) / 2 + dx * .18;
    const q = `Q${cx.toFixed(0)} ${cy.toFixed(0)} ${b.x} ${b.y}`;
    if (k < n - 1) d += q;
    segs.push(svgEl('path', { d: `M${a.x} ${a.y}${q}` }));
  }
  route.setAttribute('d', d);
  /* Último tramo (Quintana Roo → Tijuana): arco alto por donde vuela el avión */
  {
    const a = STOPS[n - 1], b = STOPS[0];
    segs[n - 1].setAttribute('d', `M${a.x} ${a.y}Q${Math.round((a.x + b.x) / 2)} -260 ${b.x} ${b.y}`);
  }
  const ghost = svgEl('g', {});
  ghost.style.display = 'none';
  segs.forEach((p) => ghost.append(p));
  pinsG.parentNode.append(ghost);

  /* Truck / avión */
  const escala = () => (innerWidth < 860 ? 2.3 : 1.6);
  function colocar(x, y, izquierda) {
    truck.setAttribute('transform', `translate(${x},${y}) scale(${escala()})`);
    flip.setAttribute('transform', izquierda ? 'scale(-1,1)' : '');
  }
  function modoAvion(on) {
    plane.style.display = on ? '' : 'none';
    flip.style.display = on ? 'none' : '';
  }
  function colocarAvion(a, b) {
    const th = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    const izq = b.x < a.x;
    truck.setAttribute('transform', `translate(${a.x},${a.y}) scale(${escala()})`);
    planeRot.setAttribute('transform', izq ? `rotate(${th - 180}) scale(-1,1)` : `rotate(${th})`);
  }

  let actual = 0, anim = 0, timer = null, visible = false, hover = false;
  const easeInOutQuad = (u) => (u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);

  function mover(desde, hasta) {
    cancelAnimationFrame(anim);
    const adelante = hasta === (desde + 1) % n;
    const atras = !adelante && hasta === (desde - 1 + n) % n;
    if (quieto.matches || (!adelante && !atras)) {
      const s = STOPS[hasta];
      modoAvion(false);
      colocar(s.x, s.y, false);
      return;
    }
    const idx = adelante ? desde : hasta;
    const vuela = idx === n - 1;
    modoAvion(vuela);
    const p = segs[idx], len = p.getTotalLength(), t0 = performance.now();
    const dur = vuela ? PLANE_MS : TRUCK_MS;
    const paso = (t) => {
      const u = easeInOutQuad(Math.min(1, (t - t0) / dur));
      const dist = adelante ? len * u : len * (1 - u);
      const a = p.getPointAtLength(dist);
      const b = p.getPointAtLength(Math.max(0, Math.min(len, dist + (adelante ? 2 : -2))));
      if (vuela) {
        if (u > .97) { modoAvion(false); colocar(a.x, a.y, false); } else colocarAvion(a, b);
      } else {
        colocar(a.x, a.y, b.x < a.x - .01);
      }
      if (u < 1) anim = requestAnimationFrame(paso);
    };
    anim = requestAnimationFrame(paso);
  }

  function pintarTexto(conFade) {
    const s = STOPS[actual], en = getLang() === 'en';
    const poner = () => {
      document.getElementById('stop-name').textContent = en ? s.en : s.es;
      document.getElementById('stop-note').textContent = en ? s.noteEn : s.noteEs;
      box.classList.remove('is-fading');
    };
    if (conFade && !quieto.matches) {
      box.classList.add('is-fading');
      setTimeout(poner, 300);
    } else poner();
  }
  function pintarMapa() {
    const en = getLang() === 'en';
    document.getElementById('stop-count').textContent = `${actual + 1} / ${n}`;
    pins.forEach((p, k) => p.classList.toggle('is-on', k === actual));
    halos.forEach((h, k) => h.classList.toggle('is-on', k === actual));
    labels.forEach((l, k) => {
      l.classList.toggle('is-on', k === actual);
      l.textContent = en ? STOPS[k].en : STOPS[k].es;
    });
    pins.forEach((p, k) => p.setAttribute('aria-label', `${en ? STOPS[k].en : STOPS[k].es}: ${en ? STOPS[k].noteEn : STOPS[k].noteEs}`));
  }

  function go(k) {
    const desde = actual;
    actual = (k + n) % n;
    mover(desde, actual);
    pintarTexto(true);
    pintarMapa();
  }

  /* Autoplay: solo con la sección visible y sin mouse encima */
  function parar() { clearInterval(timer); timer = null; }
  function reproducir() {
    parar();
    if (!quieto.matches && visible && !hover) timer = setInterval(() => go(actual + 1), AUTOPLAY_MS);
  }
  function reiniciar() { reproducir(); }

  document.getElementById('stop-next').addEventListener('click', () => { go(actual + 1); reiniciar(); });
  document.getElementById('stop-prev').addEventListener('click', () => { go(actual - 1); reiniciar(); });
  new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; reproducir(); }), { threshold: .3 }).observe(section);
  section.addEventListener('mouseenter', () => { hover = true; parar(); });
  section.addEventListener('mouseleave', () => { hover = false; reproducir(); });

  colocar(STOPS[0].x, STOPS[0].y, false);
  pintarTexto(false);
  pintarMapa();
  onLangChange(() => { pintarTexto(false); pintarMapa(); });
}
