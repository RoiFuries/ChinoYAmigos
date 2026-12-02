/* Carril de servicios: flechas, teclado y barra de progreso. */
export function initServicios() {
  const rail = document.getElementById('rail');
  if (!rail) return;
  const bar = document.getElementById('rail-bar-i');
  const prefiereQuieto = matchMedia('(prefers-reduced-motion: reduce)');
  const behavior = () => (prefiereQuieto.matches ? 'auto' : 'smooth');
  const GAP = 18;

  const paso = () => {
    const c = rail.querySelector('.svc');
    return c ? c.offsetWidth + GAP : 300;
  };
  const mover = (dir) => rail.scrollBy({ left: dir * paso(), behavior: behavior() });

  document.getElementById('rail-next').addEventListener('click', () => mover(1));
  document.getElementById('rail-prev').addEventListener('click', () => mover(-1));
  rail.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); mover(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1); }
  });

  function actualizarBarra() {
    const max = rail.scrollWidth - rail.clientWidth;
    const visible = rail.clientWidth / rail.scrollWidth;
    bar.style.width = `${visible * 100}%`;
    bar.style.transform = `translateX(${max > 0 ? (rail.scrollLeft / max) * (1 / visible - 1) * 100 : 0}%)`;
  }
  rail.addEventListener('scroll', actualizarBarra, { passive: true });
  new ResizeObserver(actualizarBarra).observe(rail);
  actualizarBarra();
}
