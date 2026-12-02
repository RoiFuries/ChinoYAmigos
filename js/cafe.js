/* Café: dibuja los seis vasos desde data.js (textos ES/EN en spans). */
import { CUPS } from './data.js';

const bi = (o) => `<span class="es">${o.es}</span><span class="en">${o.en}</span>`;

export function initCafe() {
  const ul = document.getElementById('cups');
  if (!ul) return;
  ul.innerHTML = CUPS.map((c) => `
    <li class="cup" style="--t:${c.tilt}deg"><span class="cup__lid"></span><span class="cup__body"><b class="cup__dep">${bi(c.dep)}</b><span class="cup__sleeve">Chino y Amigos</span><i class="cup__drink">${bi(c.drink)}</i></span></li>`).join('');
}
