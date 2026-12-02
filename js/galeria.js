/* Visor de cámara y tira de película.
   Autoplay 3.4 s y timecode a 24 fps, solo con la sección visible y reproduciendo. */
import { SHOTS } from './data.js';
import { getLang, onLangChange } from './i18n.js';

const AUTOPLAY_MS = 3400;
const FRAME_MS = 42;

export function initGaleria() {
  const section = document.getElementById('galeria');
  if (!section) return;

  const visor = document.getElementById('visor');
  const track = document.getElementById('tira-track');
  const title = document.getElementById('visor-title');
  const loc = document.getElementById('visor-loc');
  const count = document.getElementById('tira-count');
  const playBtn = document.getElementById('g-play');
  const pend = document.getElementById('visor-pend');
  const tc = document.getElementById('visor-tc');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const n = SHOTS.length;
  const p2 = (k) => String(k).padStart(2, '0');
  let cur = 0, timer = null, reloj = null, visible = false;
  let playing = !quieto.matches;
  let fr = 7, s = 18, m = 42;

  track.innerHTML = SHOTS.map((f, k) =>
    `<button type="button" class="fth" style="background:${f.c[0]};color:${f.c[1]}" aria-label="${p2(k + 1)}A">${f.img ? `<img src="${f.img}" alt="" loading="lazy">` : ''}<span style="position:relative">${p2(k + 1)}A</span></button>`).join('');
  const thumbs = [...track.children];

  function show(k, scroll = true) {
    cur = (k + n) % n;
    const f = SHOTS[cur], L = getLang();
    visor.style.backgroundColor = f.c[0];
    visor.style.color = f.c[1];
    let im = visor.querySelector(':scope > img');
    if (f.img) {
      if (!im) { im = document.createElement('img'); visor.prepend(im); }
      im.src = f.img; im.alt = f[L]; pend.textContent = '';
    } else {
      im?.remove();
      pend.textContent = L === 'en' ? 'PHOTO PENDING' : 'FOTO PENDIENTE';
    }
    title.textContent = f[L];
    loc.textContent = `${p2(cur + 1)}A · ${f.l}`;
    count.textContent = `${p2(cur + 1)} / ${p2(n)}`;
    thumbs.forEach((b, j) => b.setAttribute('aria-current', String(j === cur)));
    if (scroll) {
      track.scrollTo({
        left: thumbs[cur].offsetLeft - track.clientWidth / 2 + thumbs[cur].offsetWidth / 2,
        behavior: quieto.matches ? 'auto' : 'smooth',
      });
    }
  }

  function tick() {
    fr = (fr + 1) % 24;
    if (!fr) { s = (s + 1) % 60; if (!s) m = (m + 1) % 60; }
    tc.textContent = `05:${p2(m)}:${p2(s)}:${p2(fr)}`;
  }

  /* Los dos temporizadores existen solo si se ve la sección y se reproduce */
  function actualizar() {
    clearInterval(timer); clearInterval(reloj); timer = reloj = null;
    if (playing && visible) {
      reloj = setInterval(tick, FRAME_MS);
      if (!quieto.matches) timer = setInterval(() => show(cur + 1), AUTOPLAY_MS);
    }
  }

  thumbs.forEach((b, j) => b.addEventListener('click', () => { show(j); actualizar(); }));
  document.getElementById('g-next').addEventListener('click', () => { show(cur + 1); actualizar(); });
  document.getElementById('g-prev').addEventListener('click', () => { show(cur - 1); actualizar(); });

  function pintarBoton() {
    playBtn.innerHTML = playing
      ? '<span class="es">Pausa</span><span class="en">Pause</span>'
      : '<span class="es">Reproducir</span><span class="en">Play</span>';
  }
  playBtn.addEventListener('click', () => { playing = !playing; pintarBoton(); actualizar(); });

  new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; actualizar(); }), { threshold: .3 }).observe(section);

  pintarBoton();
  show(0, false);
  onLangChange(() => show(cur, false));
}
