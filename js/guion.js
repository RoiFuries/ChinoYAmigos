/* Hoja de guion que se escribe sola.
   Encabezado completo; las otras 4 líneas se teclean (22 ms por letra);
   al terminar espera 3.2 s y pasa a la siguiente escena. Solo corre con la sección visible. */
import { SCENES } from './data.js';
import { getLang, onLangChange } from './i18n.js';

const MS_LETRA = 22;
const ESPERA_MS = 3200;

export function initGuion() {
  const section = document.getElementById('especiales');
  if (!section) return;

  const list = document.getElementById('scenes');
  const lines = [...section.querySelectorAll('.page [data-line]')];
  const pageNum = document.getElementById('page-num');
  const sr = document.getElementById('page-sr');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  let idx = 0, token = 0, visible = false, espera = null, tecleo = null;

  const textoEscena = () => SCENES[idx][getLang()];

  function pintarLista() {
    const L = getLang() === 'en' ? 1 : 0;
    list.innerHTML = SCENES.map((s, k) =>
      `<li><button type="button" aria-pressed="${k === idx}"><span>${s.t[L]}</span><span>${k + 1}.</span></button></li>`).join('');
    [...list.querySelectorAll('button')].forEach((b, k) =>
      b.addEventListener('click', () => { idx = k; escena(); }));
  }
  function marcarActiva() {
    [...list.querySelectorAll('button')].forEach((b, k) => b.setAttribute('aria-pressed', String(k === idx)));
    pageNum.textContent = `${idx + 1}.`;
  }

  /* Muestra la escena completa, sin animación */
  function completa() {
    clearTimeout(espera); clearTimeout(tecleo); token++;
    espera = null;
    textoEscena().forEach((t, k) => { lines[k].textContent = t; });
    marcarActiva();
    sr.textContent = textoEscena().join(' ');
  }

  function teclear(el, texto, tk) {
    return new Promise((resolve) => {
      let k = 0;
      const paso = () => {
        if (tk !== token) return;
        k++;
        el.textContent = texto.slice(0, k);
        if (k < texto.length) {
          const cur = document.createElement('span');
          cur.className = 'cur';
          cur.innerHTML = '&nbsp;';
          el.append(cur);
          tecleo = setTimeout(paso, MS_LETRA);
        } else resolve();
      };
      paso();
    });
  }

  async function escena() {
    if (quieto.matches || !visible) { completa(); return; }
    clearTimeout(espera); clearTimeout(tecleo);
    const tk = ++token;
    const t = textoEscena();
    marcarActiva();
    lines.forEach((l) => { l.textContent = ''; });
    lines[0].textContent = t[0];
    for (let k = 1; k < 5; k++) {
      await teclear(lines[k], t[k], tk);
      if (tk !== token) return;
    }
    sr.textContent = t.join(' ');
    espera = setTimeout(() => {
      espera = null;
      if (visible && tk === token) { idx = (idx + 1) % SCENES.length; escena(); }
    }, ESPERA_MS);
  }

  pintarLista();
  completa();

  new IntersectionObserver((es) => es.forEach((e) => {
    visible = e.isIntersecting;
    if (visible) escena(); else completa();   // fuera de pantalla no corre ningún temporizador
  }), { threshold: .3 }).observe(section);

  onLangChange(() => { pintarLista(); escena(); });
}
