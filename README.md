<div align="center">

<img src="favicon.svg" width="84" alt="Logo provisional de Chino y Amigos">

# Chino y Amigos

**Catering para cine, series, televisión y publicidad · Todo México**

*Un departamento más de tu producción.*

![HTML5](https://img.shields.io/badge/HTML5-e2531f?style=for-the-badge&logo=html5&logoColor=f6ecdc)
![CSS3](https://img.shields.io/badge/CSS3-22130c?style=for-the-badge&logo=css3&logoColor=f6ecdc)
![JavaScript](https://img.shields.io/badge/JavaScript_ES2020-edb23b?style=for-the-badge&logo=javascript&logoColor=22130c)
![Sin build](https://img.shields.io/badge/sin_framework_ni_build-2f4b33?style=for-the-badge)
![ES / EN](https://img.shields.io/badge/ES_%7C_EN-5f8a3c?style=for-the-badge)

</div>

---

## 🍽️ El proyecto

Sitio web de una sola página para **Chino y Amigos**, el catering de Jesús "el Chino" y su equipo: más de 10 años dando de comer a crews en sets de cine, series, televisión y publicidad, en cualquier locación de México.

| | |
|---|---|
| **Para quién** | Productores, coordinadores y casas productoras, nacionales y extranjeras. Lo revisan **desde el celular, en el set**. |
| **Objetivo** | Que el productor **cotice**. Todo lleva al formulario, que abre WhatsApp con el mensaje ya escrito. |
| **Dos ideas** | *"Donde se pueda filmar, se puede comer bien."* · *"Cada quien su café. Nos sabemos todos."* |
| **Diseño aprobado** | Versión v5B "guion" |

## 🧱 Stack

- **HTML5, CSS3 y JavaScript (módulos ES)** puros.
- Sin React, Tailwind, jQuery, bundler ni npm.
- Única dependencia externa: **Google Fonts** (Anton, Archivo, Permanent Marker y Courier Prime).
- Hosting estático: se sube el contenido de esta carpeta tal cual.

## ▶️ Cómo verlo

Los módulos ES no cargan desde `file://`, así que usa un servidor local simple desde esta carpeta:

```bash
python3 -m http.server 8000
# o:  npx serve
# o:  Live Server de VS Code
```

Luego abre <http://localhost:8000>.

## 🗂️ Estructura

```
Chino_y_amigos_Web/
├── index.html            ← la página completa (una sola, con anclas)
├── favicon.svg           ← provisional, hasta tener logo
├── css/
│   ├── tokens.css        ← colores, tipografías, espaciado, radios, sombras
│   ├── base.css          ← reset, idioma, foco, movimiento reducido
│   ├── components.css    ← botón, flecha, chip, kicker, nota, cielo…
│   └── sections.css      ← nav, portada y cada sección, en orden de página
├── js/
│   ├── main.js           ← arranque: idioma, contacto, pausa fuera de pantalla
│   ├── i18n.js           ← cambio ES/EN y persistencia
│   ├── data.js           ← datos de ejemplo centralizados (contacto, mapa, vasos…)
│   ├── servicios.js      ← carril de servicios
│   ├── cafe.js           ← vasos de café
│   ├── mapa.js           ← mapa, food truck y avión
│   ├── especialidades.js ← carrusel de platillos
│   ├── contador.js       ← cifra que cuenta
│   ├── guion.js          ← hoja de guion que se escribe sola
│   ├── galeria.js        ← visor de cámara y tira de película
│   └── cotiza.js         ← validación y WhatsApp
└── img/
    ├── platos/           ← fotos cenitales recortadas (webp)
    ├── galeria/          ← fotos de rodajes (pendientes)
    └── og.jpg            ← imagen para compartir (1200×630)
```

Las carpetas `BRIEF.md` y `referencia/` (el prototipo aprobado) viven fuera de este repositorio y no se publican.

## 🎨 Sistema visual

Toda la página vive dentro de un **marco chile** con paneles de esquinas redondeadas que alternan fondos claros y oscuros.

| Token | Valor | Uso |
|---|---|---|
| `--chile` | `#e2531f` | La firma: marco, nav, énfasis |
| `--cacao` | `#22130c` | Texto principal y secciones "de noche" |
| `--masa` | `#f6ecdc` | Paneles claros |
| `--arena` | `#f1d9b2` | Botones claros, cotización |
| `--nopal` | `#2f4b33` | Mapa |
| `--verde-dona` | `#5f8a3c` | "Lo que sobra" |

Tipografías: **Anton** para títulos, **Archivo** para texto, **Permanent Marker** solo en los vasos y **Courier Prime** solo en la hoja de guion.

## 🌐 Bilingüe

Español por defecto, inglés con el selector **ES | EN**. Cada texto lleva sus dos versiones en el HTML:

```html
<span class="es">Cotiza tu producción</span><span class="en">Quote your production</span>
```

El idioma se guarda en `localStorage` (`cya-lang`) y también cambian el `<title>` y la meta description. Los textos que genera JavaScript viven en `js/data.js` con claves `es` / `en`.

## ♿ Accesibilidad y movimiento

- Foco visible, botones reales para controles, `aria-label` en flechas y pines del mapa.
- **`prefers-reduced-motion` respetado**: sin bob, sin vapor, sin autoplay ni recorrido del truck.
- **Las animaciones se pausan** cuando su sección sale de pantalla (`IntersectionObserver`).

## 🚧 Avance

| Etapa | Contenido | Estado |
|---|---|---|
| 1 | Estructura, tokens, base, nav, portada y pie | ✅ |
| 2 | Servicios, Café y Nosotros | ✅ |
| 3 | Mapa con food truck y avión | ✅ |
| 4 | Especialidades (carrusel) y Así trabajamos | ✅ |
| 5 | Lo que sobra (contador), Especiales (guion) y Galería (visor) | ✅ |
| 6 | Cotiza (validación y WhatsApp), SEO, accesibilidad y revisión final | ✅ (falta Lighthouse en móvil) |

## 📝 Datos de ejemplo

Todo lo que aparece con una nota de "ejemplo" en la página es **inventado** y hay que reemplazarlo por datos reales del Chino. Está concentrado en [`js/data.js`](js/data.js):

- Teléfono de WhatsApp (`+52 55 0000 0000`), correo (`hola@chinoyamigos.mx`) e Instagram.
- Las 11 locaciones del mapa y sus notas.
- Bebidas por departamento.
- Fotos de platos y de la galería, historia del Chino y logo (pendientes).

> Regla del sitio: solo cifras confirmadas y solo fotos reales del Chino y su equipo en la versión publicada.

## 🔗 Enlaces

- Instagram: [@chino_y_amigos_21](https://www.instagram.com/chino_y_amigos_21/)
- Repositorio: <https://github.com/RoiFuries/ChinoYAmigos>

---

<div align="center">
<sub>Preparado por RMQZ · 2026 · Hecho con HTML, CSS y JavaScript, sin más.</sub>
</div>
