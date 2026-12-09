# Mejórate · Campaña «Acierta a la primera» (Proyecto 1X02)

Copia de la web [Mejórate](https://github.com/jnnddzzz/mejorate) de **jjn.dzz** (Jano Arribas Díaz) con la campaña del
**Proyecto 1X02 · Una campaña, tres piezas** (Marketing Digital). La web original no se toca: esta es una copia aparte.

## La campaña: carpeta `campana/`

Instagram → landing (guía gratis a cambio del correo) → email de bienvenida → reserva de la videollamada gratis.

| Archivo | Qué es |
|---|---|
| `campana/index.html` | Índice con todas las piezas |
| `campana/redes.html` y `campana/redes/*.png` | **Pieza 1:** carrusel de Instagram (3 × 1080×1350) y story (1080×1920), con texto, bio y enlaces |
| `campana/landing.html` | **Pieza 2:** landing que recoge nombre, correo y qué quiere mejorar a cambio de la guía |
| `campana/email.html` | **Pieza 3:** email de bienvenida (HTML para MailerLite / Mailchimp; asunto y preheader en el comentario de arriba) |
| `campana/guia.html` | El regalo: guía «7 trucos para acertar con la ropa online» (se puede guardar en PDF) |
| `campana/presentacion.html` y `.pdf` | Presentación de 10 diapositivas (flechas para pasar, F pantalla completa) |
| `campana/PREPARACION-ORAL.md` | Guion de 4 minutos y respuestas a las 12 preguntas del banco |
| `campana/COMO-ENTREGAR.md` | Paso a paso: activar Pages, qué entregar y dónde está cada cosa |
| `campana/export.js` | Regenera las imágenes y el PDF: `node campana/export.js` (usa Playwright) |

Con GitHub Pages activo: `https://jnnddzzz.github.io/mejorate-campana/campana/`

## La web (igual que la original)
- Abre `index.html` en el navegador para verla.
- Configuración (teléfono, horario, reservas): bloque `CONFIG` al principio de `js/main.js`. Reservas: `RESERVAS.md`.
- El briefing completo está en `CLAUDE.md`.
