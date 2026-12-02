/* Cifra que cuenta: 0 → DONADAS en 1.8 s (easeOutCubic), una sola vez al verse. */
import { DONADAS } from './data.js';

const DURACION_MS = 1800;
const fmt = (v) => `+${Math.round(v).toLocaleString('en-US')}`;

export function initContador() {
  const el = document.getElementById('contador');
  if (!el) return;
  el.textContent = fmt(DONADAS);                       // valor final (sin JS o reduced motion)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let hecho = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting || hecho) return;
      hecho = true;
      io.disconnect();
      const t0 = performance.now();
      const paso = (t) => {
        const u = Math.min(1, (t - t0) / DURACION_MS);
        el.textContent = fmt(DONADAS * (1 - Math.pow(1 - u, 3)));
        if (u < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
  }, { threshold: .4 });
  el.textContent = fmt(0);
  io.observe(el);
}
