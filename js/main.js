/* Arranque: idioma, datos de contacto y pausa de animaciones fuera de pantalla.
   Cada módulo de sección se importa aquí y se inicializa solo si su sección existe. */
import { CONTACT } from './data.js';
import { initI18n } from './i18n.js';
import { initServicios } from './servicios.js';
import { initCafe } from './cafe.js';
import { initMapa } from './mapa.js';
import { initEspecialidades } from './especialidades.js';
import { initContador } from './contador.js';
import { initGuion } from './guion.js';
import { initGaleria } from './galeria.js';
import { initCotiza } from './cotiza.js';

/* Rellena links y textos de contacto desde data.js */
function initContact() {
  const wa = `https://wa.me/${CONTACT.whatsappNumber}`;
  document.querySelectorAll('[data-contact="whatsapp"]').forEach((a) => { a.href = wa; });
  document.querySelectorAll('[data-contact="whatsapp-text"]').forEach((el) => { el.textContent = CONTACT.whatsappDisplay; });
  document.querySelectorAll('[data-contact="email"]').forEach((a) => { a.href = `mailto:${CONTACT.email}`; });
  document.querySelectorAll('[data-contact="email-text"]').forEach((el) => { el.textContent = CONTACT.email; });
  document.querySelectorAll('[data-contact="instagram"]').forEach((a) => { a.href = CONTACT.instagram; });
}

/* Regla de oro: ninguna animación corre si su sección no se ve.
   Las secciones con [data-anim] reciben .is-paused al salir de pantalla
   (el CSS pausa todas las animaciones dentro). */
function initOffscreenPause() {
  const secciones = document.querySelectorAll('[data-anim]');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('is-paused', !e.isIntersecting));
  }, { threshold: 0 });
  secciones.forEach((s) => io.observe(s));
}

/* Diagnóstico: abrir la página con ?debug muestra un panel con anchos y elementos que se salen */
if (new URLSearchParams(location.search).has('debug')) import('./debug.js');

initContact();
initServicios();
initCafe();
initMapa();
initEspecialidades();
initContador();
initGuion();
initGaleria();
initCotiza();
initOffscreenPause();
initI18n();
