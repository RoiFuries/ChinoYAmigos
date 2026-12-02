/* Cambio ES/EN y persistencia.
   Los módulos con textos generados por JS escuchan el evento
   "langchange" (onLangChange) y se redibujan. */
import { META } from './data.js';

const KEY = 'cya-lang';
const root = document.documentElement;
const listeners = new Set();

export const getLang = () => (root.lang === 'en' ? 'en' : 'es');

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setLang(lang) {
  lang = lang === 'en' ? 'en' : 'es';
  root.lang = lang;

  document.querySelectorAll('.lang button').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.set === lang)));

  document.title = META[lang].title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', META[lang].description);

  try { localStorage.setItem(KEY, lang); } catch (e) { /* modo privado */ }
  listeners.forEach((fn) => fn(lang));
}

export function initI18n() {
  document.querySelectorAll('.lang button').forEach((b) =>
    b.addEventListener('click', () => setLang(b.dataset.set)));

  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* sin acceso */ }
  const inicial = saved || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en');
  setLang(inicial);
}
