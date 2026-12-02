/* ==========================================================
   DATOS · todo lo marcado EJEMPLO es inventado (BRIEF §14).
   Cambiar aquí es suficiente; el HTML lee estos valores
   mediante los atributos data-contact (ver main.js).
   Cada etapa añade aquí sus propios arreglos.
   ========================================================== */

/* EJEMPLO: pendiente del Chino */
export const CONTACT = {
  whatsappNumber: '5215500000000',     // sin "+", formato wa.me
  whatsappDisplay: '+52 55 0000 0000',
  email: 'hola@chinoyamigos.mx',
  instagram: 'https://www.instagram.com/chino_y_amigos_21/',
};

/* Textos del <head> que cambian con el idioma */
export const META = {
  es: {
    title: 'Chino y Amigos · Catering para cine, series, televisión y publicidad',
    description: 'Catering para cine, series, televisión y publicidad en todo México. Café listo antes del llamado, food trucks propios y cocina en locación.',
  },
  en: {
    title: 'Chino y Amigos · Catering for film, series, TV and commercials',
    description: 'Catering for film, series, TV and commercials all across Mexico. Coffee ready before call time, our own food trucks and on-location kitchens.',
  },
};

/* EJEMPLO: bebidas por departamento (falta confirmar con el Chino) */
export const CUPS = [
  { tilt: -4, dep: { es: 'Dirección',  en: 'Director' },          drink: { es: 'Matcha latte',    en: 'Matcha latte' } },
  { tilt:  3, dep: { es: 'Fotografía', en: 'Camera' },            drink: { es: 'Latte de avena',  en: 'Oat latte' } },
  { tilt: -2, dep: { es: 'Arte',       en: 'Art dept' },          drink: { es: 'Chai latte',      en: 'Chai latte' } },
  { tilt:  4, dep: { es: 'Eléctricos', en: 'Grip &amp; electric' }, drink: { es: 'Americano doble', en: 'Double americano' } },
  { tilt: -3, dep: { es: 'Makeup',     en: 'Makeup' },            drink: { es: 'Capuchino',       en: 'Cappuccino' } },
  { tilt:  2, dep: { es: 'Producción', en: 'Production' },        drink: { es: 'El que haya, rápido', en: 'Whatever’s ready, fast' } },
];

/* EJEMPLO: 11 locaciones (falta confirmar dónde ha rodado de verdad).
   x, y: posición del pin en el viewBox del mapa. lbl: posición de la etiqueta. */
export const STOPS = [
  { es: 'Tijuana',             en: 'Tijuana',      x: 46,  y: 10,  lbl: [58, 42, 'start'],
    noteEs: 'Frontera · producciones de EE. UU.',      noteEn: 'Border · U.S. productions' },
  { es: 'Sonora',              en: 'Sonora',       x: 184, y: 81,  lbl: [200, 71, 'start'],
    noteEs: 'Desierto · calor de 45 °C',                noteEn: 'Desert · 113 °F heat' },
  { es: 'Baja California Sur', en: 'Baja California Sur', x: 256, y: 310, lbl: [270, 340, 'start'],
    noteEs: 'Playa · servicio nocturno',                noteEn: 'Beach · night service' },
  { es: 'Durango',             en: 'Durango',      x: 432, y: 312, lbl: [448, 300, 'start'],
    noteEs: 'Sierra · sin luz ni señal',                noteEn: 'Mountains · no power, no signal' },
  { es: 'Guadalajara',         en: 'Guadalajara',  x: 473, y: 426, lbl: [457, 432, 'end'],
    noteEs: 'Ciudad · rodajes de publicidad',           noteEn: 'City · commercial shoots' },
  { es: 'Ciudad de México',    en: 'Mexico City',  x: 605, y: 467, lbl: [591, 495, 'end'],
    noteEs: 'Foro · llamados de madrugada',             noteEn: 'Stage · pre-dawn calls' },
  { es: 'Hidalgo',             en: 'Hidalgo',      x: 618, y: 444, lbl: [634, 432, 'start'],
    noteEs: 'Pueblos mágicos · frío de madrugada',      noteEn: 'Magic towns · cold pre-dawn calls' },
  { es: 'Acapulco',            en: 'Acapulco',     x: 582, y: 552, lbl: [566, 574, 'end'],
    noteEs: 'Playa · calor y jornadas largas',          noteEn: 'Beach · heat and long days' },
  { es: 'Oaxaca',              en: 'Oaxaca',       x: 681, y: 545, lbl: [687, 577, 'start'],
    noteEs: 'Sierra · caminos de terracería',           noteEn: 'Mountains · dirt roads' },
  { es: 'Chiapas',             en: 'Chiapas',      x: 808, y: 555, lbl: [824, 565, 'start'],
    noteEs: 'Selva · lluvia y lodo',                    noteEn: 'Jungle · rain and mud' },
  { es: 'Quintana Roo',        en: 'Quintana Roo', x: 930, y: 445, lbl: [940, 477, 'end'],
    noteEs: 'Caribe · playa y humedad',                 noteEn: 'Caribbean · beach and humidity' },
];

/* EJEMPLO: platillos del carrusel (falta: sus 6 más pedidos y fotos reales).
   bg/ink: fondo y tinta de cada platillo. */
export const DISHES = [
  { img: 'f', bg: '#c9452e', ink: '#f6e9d6',
    es: ['Mole poblano', 'Con arroz rojo, frijoles y tortillas hechas a mano.'],
    en: ['Mole poblano', 'With red rice, beans and handmade tortillas.'],
    chipsEs: ['Pollo', 'Puebla'], chipsEn: ['Chicken', 'Puebla'] },
  { img: 'e', bg: '#edb23b', ink: '#2b160e',
    es: ['Cochinita pibil', 'Cerdo en achiote con cebolla morada y frijol negro.'],
    en: ['Cochinita pibil', 'Achiote pork with pickled onion and black beans.'],
    chipsEs: ['Cerdo', 'Yucatán'], chipsEn: ['Pork', 'Yucatán'] },
  { img: 'd', bg: '#8daa5b', ink: '#1f2a12',
    es: ['Carnitas', 'Con frijoles charros, guacamole y salsa verde.'],
    en: ['Carnitas', 'With charro beans, guacamole and green salsa.'],
    chipsEs: ['Cerdo', 'Michoacán'], chipsEn: ['Pork', 'Michoacán'] },
  { img: 'a', bg: '#e9a89c', ink: '#3a1410',
    es: ['Tacos dorados', 'Crujientes, con ensalada de col y salsa.'],
    en: ['Crispy tacos', 'Crunchy, with cabbage slaw and salsa.'],
    chipsEs: ['Res', 'Al momento'], chipsEn: ['Beef', 'Made to order'] },
  { img: 'c', bg: '#2f4b33', ink: '#f3e7c9',
    es: ['Crema de calabaza', 'Con pepitas tostadas y queso fresco.'],
    en: ['Squash soup', 'With toasted pepitas and queso fresco.'],
    chipsEs: ['Vegetariano', 'Ligero'], chipsEn: ['Vegetarian', 'Light'] },
  { img: 'g', bg: '#e9dcc3', ink: '#2b160e',
    es: ['Ensalada de pollo asado', 'Con elote, huevo, jitomate y aguacate.'],
    en: ['Grilled chicken salad', 'With corn, egg, tomato and avocado.'],
    chipsEs: ['Pollo', 'Ligero'], chipsEn: ['Chicken', 'Light'] },
];

/* EJEMPLO: cifra de donaciones (INVENTADA: confirmar con el Chino o quitar) */
export const DONADAS = 2000;

/* EJEMPLO: escenas de días especiales (confirmar cuáles ofrece y cómo se cotizan).
   es/en: [encabezado, acción, personaje, acotación, diálogo] */
export const SCENES = [
  { t: ['SAPO: asado al carbón', 'SAPO: charcoal cookout'],
    es: ['EXT. LOCACIÓN — DÍA 6 (SÁBADO)', 'Mediodía. El olor a carbón llega antes que el llamado a comer. En la parrilla, cortes y chorizo para todo el crew.', 'PRODUCTORA', '(sonriendo)', 'Ya llegó el SAPO.'],
    en: ['EXT. LOCATION — DAY 6 (SATURDAY)', 'Noon. The smell of charcoal arrives before the lunch call. On the grill, steaks and chorizo for the whole crew.', 'PRODUCER', '(smiling)', 'The SAPO is here.'] },
  { t: ['Wrap: trompo de sirloin', 'Wrap: sirloin trompo'],
    es: ['EXT. SET — DÍA 12 (ÚLTIMO DÍA)', 'Se cierra la última toma. Junto al set gira un trompo al pastor de sirloin. Nadie se quiere ir.', 'DIRECTORA', '(al megáfono)', 'Corte. Es wrap. Ahora sí, a comer.'],
    en: ['EXT. SET — DAY 12 (LAST DAY)', 'The last take wraps. Next to the set, a sirloin al pastor trompo is turning. Nobody wants to leave.', 'DIRECTOR', '(on the megaphone)', 'Cut. That’s a wrap. Now we eat.'] },
  { t: ['Noche larga: crepas', 'Long night: crêpes'],
    es: ['INT. FORO — NOCHE', 'Hora catorce de rodaje. Al fondo del foro se enciende un carrito de crepas.', 'GAFFER', '(sin creerlo)', 'Esto no venía en el plan de rodaje.'],
    en: ['INT. STAGE — NIGHT', 'Hour fourteen of the shoot. At the back of the stage, a crêpe cart lights up.', 'GAFFER', '(in disbelief)', 'This wasn’t on the schedule.'] },
  { t: ['Media tarde: snacks', 'Afternoon: snack cart'],
    es: ['EXT. LOCACIÓN — TARDE', 'Bajón de las cuatro. Llega el carrito de snacks: gomitas, papitas y dulces.', 'ASISTENTE DE PRODUCCIÓN', '(con la boca llena)', 'Salvaron la tarde.'],
    en: ['EXT. LOCATION — AFTERNOON', 'The 4 p.m. slump. The snack cart rolls in: gummies, chips and candy.', 'PRODUCTION ASSISTANT', '(mouth full)', 'You just saved the afternoon.'] },
  { t: ['Clientes: canapés', 'Clients: canapés'],
    es: ['INT. VIDEO VILLAGE — DÍA 8', 'Llega la agencia. En su mesa esperan canapés y panadería especial.', 'CLIENTE', '(en voz baja)', '¿Quién organizó esto?'],
    en: ['INT. VIDEO VILLAGE — DAY 8', 'The agency arrives. Canapés and special pastries are waiting at their table.', 'CLIENT', '(quietly)', 'Who set this up?'] },
];

/* PENDIENTE: fotos reales. Para meterlas, poner la ruta en img (ej. 'img/galeria/01.webp').
   c: [color de fondo, tinta] mientras no hay foto. */
export const SHOTS = [
  { c: ['#c9a77a', '#22130c'], es: 'Food truck en el desierto', en: 'Food truck in the desert', l: 'SONORA', img: '' },
  { c: ['#5f8a3c', '#f3efe2'], es: 'Crew en la fila del buffet', en: 'Crew in the buffet line', l: 'OAXACA', img: '' },
  { c: ['#e2531f', '#fbf3e4'], es: 'Parrilla del SAPO', en: 'SAPO grill', l: 'CDMX', img: '' },
  { c: ['#22130c', '#f6ecdc'], es: 'Montaje nocturno', en: 'Night setup', l: 'HIDALGO', img: '' },
  { c: ['#7fa7b8', '#0f2430'], es: 'Comedor frente al mar', en: 'Dining by the sea', l: 'ACAPULCO', img: '' },
  { c: ['#edb23b', '#22130c'], es: 'Barra de café con los vasos', en: 'Coffee bar and cups', l: 'GUADALAJARA', img: '' },
  { c: ['#8a8178', '#fbf3e4'], es: 'El equipo del Chino', en: 'Chino’s team', l: 'TIJUANA', img: '' },
  { c: ['#e9a89c', '#3a1410'], es: 'Trompo en el wrap', en: 'Trompo at the wrap', l: 'QUINTANA ROO', img: '' },
];
