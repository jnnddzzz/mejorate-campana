# Cómo entregar el Proyecto 1X02, paso a paso

## Paso 1 · Activar GitHub Pages (solo una vez, 2 minutos, desde el ordenador)
1. Entra en https://github.com/jnnddzzz/mejorate-campana
2. Arriba, pestaña **Settings** (la del engranaje ⚙️).
3. En el menú de la izquierda, **Pages** (dentro de «Code and automation»).
4. En **Build and deployment → Source**, elige **Deploy from a branch**.
5. En **Branch**, elige **main** y al lado **/ (root)**. Pulsa **Save**.
6. Espera 1-2 minutos y recarga la página: arriba saldrá «Your site is live at https://jnnddzzz.github.io/mejorate-campana/».
7. Comprueba que abre: https://jnnddzzz.github.io/mejorate-campana/campana/

## Paso 2 · Qué es cada cosa y dónde está

| Lo que pide el trabajo | Qué es | Dónde está |
|---|---|---|
| Redes sociales (foto de producto) | Carrusel de 3 imágenes + story | https://jnnddzzz.github.io/mejorate-campana/campana/redes.html (las imágenes, en la carpeta `campana/redes/`) |
| Landing page | Página que pide nombre y correo a cambio de la guía | https://jnnddzzz.github.io/mejorate-campana/campana/landing.html |
| Email marketing | Email de bienvenida | https://jnnddzzz.github.io/mejorate-campana/campana/email.html |
| (El regalo) | Guía de 7 trucos | https://jnnddzzz.github.io/mejorate-campana/campana/guia.html |
| Presentación de 8-10 diapositivas | 10 diapositivas | PDF: `campana/presentacion.pdf` · web: https://jnnddzzz.github.io/mejorate-campana/campana/presentacion.html |
| Preparar la parte oral | Guion y respuestas | `campana/PREPARACION-ORAL.md` (solo para ti, no se entrega) |
| Todo junto | Índice con todos los enlaces | https://jnnddzzz.github.io/mejorate-campana/campana/ |

## Paso 3 · Qué entregar al profesor
Si no os ha dicho otra cosa (plataforma, Moodle, Classroom…), entrega:
1. **El PDF de la presentación** (`presentacion.pdf`). Es lo principal.
2. **Un enlace al índice de la campaña**: https://jnnddzzz.github.io/mejorate-campana/campana/ (desde ahí se ven las tres piezas funcionando).
3. Si te lo piden por separado: las imágenes del post (`post-1.png`, `post-2.png`, `post-3.png`, `story.png`) y el enlace de la landing y del email.

Texto que puedes poner al entregar:
> Proyecto 1X02 · Jano Arribas Díaz. Campaña «Acierta a la primera» para Mejórate (asesoría de imagen @jjn.dzz). Presentación en PDF adjunta. Las tres piezas funcionando: https://jnnddzzz.github.io/mejorate-campana/campana/

## Paso 4 · Publicar el post en Instagram (recomendado: así es una publicación real)
1. Descarga las 4 imágenes desde la página de redes (botón «Descargar» debajo de cada una) o desde GitHub, carpeta `campana/redes/`.
2. En Instagram, nueva publicación → selecciona **post-1, post-2 y post-3 en ese orden** (carrusel).
3. Copia el texto con el botón «Copiar texto» de la página de redes y pégalo.
4. Cambia la bio y pon el enlace de la landing (está en la página de redes, «Copiar bio»).
5. Sube `story.png` como story y añade el **sticker de enlace** con la URL de la story (también en la página de redes). Escribe en el sticker «GUÍA GRATIS» y colócalo encima del sticker dibujado.
6. Haz captura del post publicado: te sirve para enseñarlo y para medir (Instagram → Estadísticas).

## Paso 5 · El email (para enseñarlo funcionando, opcional)
En clase basta con abrir el enlace del email. Si quieres que se envíe de verdad a quien se apunta:
1. Crea cuenta gratis en https://www.mailerlite.com
2. **Automatizaciones → Nueva → Cuando un suscriptor se une a un grupo** (grupo «Guía Acierta»).
3. Añade un email: **Editor HTML personalizado** y pega el contenido de `campana/email.html`.
4. Asunto: «{$name}, tu guía para acertar a la primera ya está aquí». Preheader: «7 trucos para dejar de devolver ropa (y un regalo de 20 minutos)».
5. Crea un campo personalizado `mejora` para que funcione la etiqueta {$mejora}.
6. Envíate una prueba a tu correo. (Ahora mismo las altas de la landing te llegan por Formspree; para que entren solas en MailerLite habría que conectar la landing a MailerLite. Si quieres, lo hago.)

## Paso 6 · El día de la exposición
- Lleva el **PDF en un USB** y el enlace de la presentación web por si acaso (en la web, flechas para pasar y tecla F para pantalla completa).
- Ten abierta en el móvil la landing para enseñar cómo se ve.
- 4 minutos: sigue el guion de `PREPARACION-ORAL.md` (unos 25 segundos por diapositiva).
- 6 minutos de preguntas: el profesor elige una de cada bloque (email, landing, redes, foto). Las 12 respuestas y las cifras están en `PREPARACION-ORAL.md`.

## Ojo
- **La foto:** el trabajo dice que la foto de producto tiene que ser tuya. La de la campaña (cuero negro, pared naranja) es tuya. Si el profesor esperaba una foto hecha expresamente para este trabajo, haz otra igual (luz de día, pared lisa, cuerpo entero) y te la cambio en todas las piezas.
- **Por parejas:** el enunciado dice por parejas. Si lo haces solo, confírmalo con el profesor.
- **Las altas de la landing** llegan al mismo Formspree de las reservas (asunto «Nuevo suscriptor (guía)»). Si te escribe el profesor para probarla, te llegará a ti.
