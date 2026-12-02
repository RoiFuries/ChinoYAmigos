/* Panel de diagnóstico (solo con ?debug en la URL). Mide anchos y lista los elementos
   que se salen del ancho de pantalla, para encontrar el origen de un scroll lateral. */
const panel = document.createElement('pre');
panel.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;margin:0;padding:8px 10px;background:rgba(0,0,0,.88);color:#9f9;font:10px/1.35 ui-monospace,Menlo,monospace;max-height:55vh;overflow:auto;white-space:pre-wrap;word-break:break-all;touch-action:pan-y';
document.body.append(panel);

function medir() {
  const de = document.documentElement, W = innerWidth;
  const lineas = [
    `innerWidth=${W}  clientWidth=${de.clientWidth}  visualViewport=${visualViewport ? visualViewport.width.toFixed(1) : '?'} (escala ${visualViewport ? visualViewport.scale.toFixed(2) : '?'})`,
    `html.scrollWidth=${de.scrollWidth}  body.scrollWidth=${document.body.scrollWidth}  scrollX=${Math.round(scrollX)}`,
    `UA: ${navigator.userAgent.slice(0, 90)}`,
  ];
  const fuera = [];
  let recortados = 0;
  const recortaX = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      if (/(hidden|clip|auto|scroll)/.test(getComputedStyle(p).overflowX)) return p;
    }
    return null;
  };
  document.querySelectorAll('body *').forEach((el) => {
    if (el.closest('pre')) return;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.right > W + 1 || r.left < -1)) {
      const rec = recortaX(el);
      /* El recorte de <html>/<body>/.frame no cuenta: lo que importa es lo que se sale SIN recorte propio */
      if (rec && rec !== de && rec !== document.body && !rec.classList.contains('frame')) { recortados++; return; }
      const nombre = `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : ''}`;
      fuera.push(`${nombre} [${Math.round(r.left)}→${Math.round(r.right)}]`);
    }
  });
  lineas.push(`Recortados a propósito (ok): ${recortados}`);
  lineas.push(`SE SALEN de la pantalla (${fuera.length}):`);
  lineas.push(...fuera.slice(0, 18));
  panel.textContent = lineas.join('\n');
}
medir();
addEventListener('scroll', medir, { passive: true });
addEventListener('resize', medir);
setInterval(medir, 2000);
