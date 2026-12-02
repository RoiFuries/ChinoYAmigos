/* Carrusel de platillos: platos que giran y se deslizan, fondo que cambia,
   autoplay 4 s solo con la sección visible, pausa con hover, swipe y puntos. */
import { DISHES } from './data.js';
import { getLang, onLangChange } from './i18n.js';

const AUTOPLAY_MS = 4000;
const SWIPE_PX = 40;

export function initEspecialidades() {
  const spec = document.getElementById('spec');
  if (!spec) return;

  const stage = document.getElementById('spec-stage');
  const dotsEl = document.getElementById('spec-dots');
  const nameEl = document.getElementById('spec-name');
  const descEl = document.getElementById('spec-desc');
  const chipsEl = document.getElementById('spec-chips');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const n = DISHES.length;
  let cur = 0, turn = 0, timer = null, visible = false, hover = false;

  stage.innerHTML = DISHES.map((d, i) =>
    `<div class="spec__plate"><img src="img/platos/${d.img}.webp" alt="" width="1000" height="1000"${i === 0 ? '' : ' loading="lazy"'}></div>`).join('');
  dotsEl.innerHTML = DISHES.map((d, i) =>
    `<button type="button" aria-label="${i + 1} / ${n}"></button>`).join('');
  const plates = [...stage.children];
  const dots = [...dotsEl.children];

  /* Si el nombre no cabe en una línea, reduce la letra hasta el 92% del ancho */
  function ajustarNombre() {
    nameEl.style.fontSize = '';
    const max = nameEl.clientWidth * .92, real = nameEl.scrollWidth;
    if (real > max) nameEl.style.fontSize = `${parseFloat(getComputedStyle(nameEl).fontSize) * max / real}px`;
  }

  function textos() {
    const d = DISHES[cur], L = getLang();
    nameEl.textContent = d[L][0];
    ajustarNombre();
    descEl.textContent = d[L][1];
    chipsEl.innerHTML = (L === 'en' ? d.chipsEn : d.chipsEs).map((t) => `<span>${t}</span>`).join('');
  }

  function show(i, dir = 0) {
    cur = (i + n) % n;
    turn += dir;
    plates.forEach((el, k) => {
      let p = (k - cur + n) % n;
      if (p > n / 2) p -= n;
      el.style.setProperty('--p', p);
      el.style.setProperty('--s', p === 0 ? 1 : .6);
      el.style.setProperty('--o', Math.abs(p) <= 1 ? 1 : 0);
      el.style.setProperty('--r', `${-turn * 72 + k * 40}deg`);
      el.style.zIndex = p === 0 ? 3 : 1;
    });
    spec.style.setProperty('--hb', DISHES[cur].bg);
    spec.style.setProperty('--hi', DISHES[cur].ink);
    textos();
    dots.forEach((b, k) => b.setAttribute('aria-current', String(k === cur)));
  }

  const next = () => show(cur + 1, 1);
  const prev = () => show(cur - 1, -1);

  function parar() { clearInterval(timer); timer = null; }
  function reproducir() {
    parar();
    if (!quieto.matches && visible && !hover) timer = setInterval(next, AUTOPLAY_MS);
  }

  document.getElementById('spec-next').addEventListener('click', () => { next(); reproducir(); });
  document.getElementById('spec-prev').addEventListener('click', () => { prev(); reproducir(); });
  dots.forEach((b, k) => b.addEventListener('click', () => { show(k, k > cur ? 1 : -1); reproducir(); }));
  spec.addEventListener('mouseenter', () => { hover = true; parar(); });
  spec.addEventListener('mouseleave', () => { hover = false; reproducir(); });

  /* Swipe táctil */
  let x0 = null;
  stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > SWIPE_PX) { dx < 0 ? next() : prev(); reproducir(); }
    x0 = null;
  });

  new ResizeObserver(ajustarNombre).observe(spec);
  new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; reproducir(); }), { threshold: .3 }).observe(spec);
  quieto.addEventListener?.('change', reproducir);

  show(0);
  onLangChange(textos);
}
