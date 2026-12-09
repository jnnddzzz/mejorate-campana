<p align="center"><img src="campana/img/portada-readme.jpg" alt="Campaña Acierta a la primera: post, story, landing, email y reserva" width="100%"></p>

<h1 align="center">Acierta a la primera</h1>
<p align="center"><b>Proyecto 1X02 · Una campaña, tres piezas</b> · Marketing Digital · IES Las Salinas<br>Jano Arribas Díaz · campaña para <b>Mejórate</b>, la asesoría de imagen de <b>@jjn.dzz</b></p>

<p align="center">
  <a href="https://jnnddzzz.github.io/mejorate-campana/campana/"><b>👉 Ver la web de la campaña</b></a><br>
  <a href="campana/presentacion.pdf">Presentación (PDF)</a> · <a href="https://jnnddzzz.github.io/mejorate/">Web de Mejórate</a>
</p>

---

## La campaña en una frase
Un carrusel de Instagram con la foto de producto lleva a una landing que regala la guía **«7 trucos para acertar con la ropa online»** a cambio del nombre y el correo; el email de bienvenida entrega la guía y lleva a reservar la **videollamada gratis de 20 minutos**.

| | Briefing |
|---|---|
| **Negocio** | Mejórate: asesoría de imagen masculina (ropa, colorimetría y barbería), online y en Cádiz |
| **Público** | Hombres de 16 a 40 años que compran ropa online y la devuelven porque no les queda bien |
| **Objetivo** | 150 suscriptores en 4 semanas y 20 reservas de la videollamada gratis |
| **Mensaje** | «Deja de devolver ropa. Acierta a la primera.» |
| **Identidad** | Negro `#060607`, ámbar `#E1A14A` (sale de la pared de la foto), hueso `#F3F1EC` · Instrument Serif, Inter y JetBrains Mono |

## Recorrido del usuario
```
 Instagram (carrusel + story)  →  Landing (guía gratis)  →  Email de bienvenida  →  Reserva de la videollamada
        ATRAER                         CONVERTIR                  FIDELIZAR                  OBJETIVO
```

## Las tres piezas
Todo está en una sola web real, [`campana/index.html`](campana/index.html): es la landing de la guía y, en la misma página, enseña el correo que llega y las publicaciones de Instagram de las que viene el usuario. Los archivos de cada pieza:

| Pieza | Qué es | Archivo |
|---|---|---|
| 1 · Redes sociales | Simulación en Instagram: carrusel 4:5 (3 imágenes), story 9:16 con sticker de enlace, bio y texto del post | [`campana/redes/`](campana/redes) |
| 2 · Landing page | Pide nombre, correo y qué quiere mejorar (con consentimiento) a cambio de la guía. Pensada para móvil | [`campana/index.html`](campana/index.html) (`landing.html` redirige aquí) |
| 3 · Email marketing | Bienvenida automática: cabecera, cuerpo, botón y pie. Asunto y preheader personalizados | [`campana/email.html`](campana/email.html) · plantilla: [`email-plantilla.html`](campana/email-plantilla.html) |
| El regalo | Guía de 7 trucos (se puede guardar en PDF) | [`campana/guia.html`](campana/guia.html) |

## Cómo se mide
| Indicador | Fórmula | Objetivo |
|---|---|---|
| CTR de redes | clics en el enlace ÷ alcance | ≥ 1,5 % |
| Conversión de la landing | altas ÷ visitas | ≥ 25 % |
| Clic a reservar del email | clics en «Reservar» ÷ emails entregados | ≥ 20 % |

Embudo: 40 000 de alcance × 1,5 % = 600 visitas × 25 % = **150 suscriptores** × 20 % = 30 clics → **20 reservas**. Todos los enlaces llevan UTM (`utm_campaign=acierta`).

## Archivos
| Archivo | Qué es |
|---|---|
| `campana/presentacion.pdf` · `.html` | Presentación de 10 diapositivas (en la web: flechas para pasar, F pantalla completa) |
| `campana/index.html` | **La web de la campaña**: landing con formulario, cómo funciona, correo de bienvenida, Instagram, quién soy, preguntas y privacidad |
| `campana/parte-oral.pdf` · `PREPARACION-ORAL.md` | Parte oral: guion de 4 minutos y respuestas a las 12 preguntas del banco |
| `campana/COMO-ENTREGAR.md` | Paso a paso: qué entregar y dónde está cada cosa |
| `campana/img/` | Simulaciones en el móvil y capturas para la presentación |
| `campana/export.js` · `oral.py` | Regeneran imágenes y PDF: `python3 campana/oral.py` y `node campana/export.js` |

---

<sub>El resto del repositorio es una copia de la web de Mejórate (`index.html`, `css/`, `js/`), en la que termina el recorrido. La web original está en <a href="https://github.com/jnnddzzz/mejorate">jnnddzzz/mejorate</a> y no se ha modificado. Briefing completo del proyecto: <code>CLAUDE.md</code>.</sub>
