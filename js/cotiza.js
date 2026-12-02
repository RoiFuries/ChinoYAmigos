/* Cotiza: validación en orden y envío por WhatsApp.
   El número vive en data.js (CONTACT.whatsappNumber): es la única constante. */
import { CONTACT } from './data.js';
import { getLang, onLangChange } from './i18n.js';

const MSG = {
  nom:   { es: 'Pon tu nombre.', en: 'Add your name.' },
  tel:   { es: 'Pon un teléfono válido.', en: 'Add a valid phone number.' },
  mail:  { es: 'Pon un correo válido.', en: 'Add a valid email.' },
  proy:  { es: 'Pon el nombre del proyecto o la casa productora.', en: 'Add the project name or production company.' },
  msg:   { es: 'Escríbenos unas líneas sobre el rodaje.', en: 'Write us a few lines about the shoot.' },
};
const TXT = {
  es: { hola: '¡Hola, Chino y Amigos!', nom: 'Nombre', tel: 'Teléfono', mail: 'Correo', proy: 'Proyecto', prod: 'Casa productora', dias: 'Días de rodaje' },
  en: { hola: 'Hi Chino y Amigos!', nom: 'Name', tel: 'Phone', mail: 'Email', proy: 'Project', prod: 'Production company', dias: 'Shoot days' },
};

export function initCotiza() {
  const form = document.getElementById('cotiza-form');
  if (!form) return;
  const err = document.getElementById('cotiza-err');
  const wa = document.getElementById('cotiza-wa');
  const v = (id) => form.elements[id].value.trim();
  let campoError = null;   // clave del mensaje visible, para traducirlo si cambia el idioma

  function mostrarError(clave, campo) {
    campoError = clave;
    err.textContent = MSG[clave][getLang()];
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    const el = form.elements[campo];
    el.setAttribute('aria-invalid', 'true');
    el.focus();
  }
  function limpiar() {
    campoError = null;
    err.textContent = '';
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  }

  form.addEventListener('input', limpiar);
  onLangChange(() => { if (campoError) err.textContent = MSG[campoError][getLang()]; });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!v('nom')) return mostrarError('nom', 'nom');
    if (v('tel').replace(/\D/g, '').length < 8) return mostrarError('tel', 'tel');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('mail'))) return mostrarError('mail', 'mail');
    if (!v('proy') && !v('prod')) return mostrarError('proy', 'proy');
    if (!v('msg')) return mostrarError('msg', 'msg');

    limpiar();
    const t = TXT[getLang()];
    const texto = [
      t.hola,
      `${t.nom}: ${v('nom')}`,
      `${t.tel}: ${v('tel')}`,
      `${t.mail}: ${v('mail')}`,
      `${t.proy}: ${v('proy') || '-'}`,
      `${t.prod}: ${v('prod') || '-'}`,
      `${t.dias}: ${v('dias') || '-'}`,
      '',
      v('msg'),
    ].join('\n');

    const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(texto)}`;
    wa.href = url;
    /* Sin la opción 'noopener' (devolvería siempre null): así sabemos si el navegador bloqueó la ventana */
    const w = window.open(url, '_blank');
    if (w) { w.opener = null; wa.hidden = true; }
    else { wa.hidden = false; wa.focus(); }
  });
}
