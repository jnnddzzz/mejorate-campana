# Proyecto 1X02 · «Una campaña, tres piezas» — Todo el proyecto explicado

> **Para Claude:** soy Jano Arribas Díaz, estudiante de Marketing Digital en el IES Las Salinas. Este documento resume mi proyecto de clase. Explícamelo de forma sencilla, como si me preparases para exponerlo y para responder preguntas del profesor: qué hice, por qué lo hice así y cómo se relaciona cada parte con lo que pide el enunciado. En el ZIP también van el enunciado (PDF), la presentación, el guion oral con las respuestas al banco de preguntas, el código de la web y las imágenes.

---

## 1. Qué pide el enunciado
Crear una **campaña integrada** para un negocio con **tres piezas** que sigan el mismo objetivo, mensaje e identidad visual:
1. **Una publicación en redes sociales** con una **fotografía de producto propia**.
2. **Una landing page** que **recoja datos** del usuario **a cambio de algo**.
3. **Un email** que continúe el recorrido del usuario.

Además: una **presentación de 8-10 diapositivas** (briefing, esquema del recorrido, las tres piezas y 2-3 indicadores) y una **parte oral**: 4 minutos exponiendo + 6 minutos de preguntas sacadas de un banco de 12 (3 de email, 3 de landing, 3 de redes y 3 de fotografía). El enunciado dice «por parejas», pero lo hago yo solo.

## 2. El negocio: Mejórate (mi asesoría de imagen)
- Soy **Jano Arribas Díaz**, en redes **@jjn.dzz** (Instagram y TikTok, con comunidad).
- **Mejórate** es mi asesoría de imagen masculina: ropa (lo principal), colores (colorimetría) y barbería (pelo, barba y cejas).
- Online por videollamada y WhatsApp, y en persona solo en Cádiz (ir de compras juntos, revisar armario).
- La **primera consulta es gratis**: videollamada de 20 minutos para escuchar el problema y proponer solución.
- Ya tenía una web real con calendario de reservas: https://jnnddzzz.github.io/mejorate/ (sección «Reservar»). La campaña **termina ahí**.
- Idea de marca: «la moda no tiene reglas», me adapto a cualquier altura, peso, tono de piel y estilo. Nada de mensajes sexistas.

## 3. La campaña «Acierta a la primera»
| | |
|---|---|
| **Público** | Hombres de 16 a 40 años, que viven en redes y compran ropa online |
| **Problema** | Piden su talla de siempre, no les queda bien y devuelven la ropa |
| **Mensaje** | «Deja de devolver ropa. Acierta a la primera.» |
| **Lo que doy a cambio de los datos** | Guía gratis «7 trucos para acertar con la ropa online» + videollamada gratis de 20 min |
| **Objetivo** | 150 suscriptores en 4 semanas y unas 20 reservas de la videollamada |
| **Web de la campaña** | https://jnnddzzz.github.io/mejorate-campana/campana/ |

## 4. El recorrido del usuario
1. **Atraer:** ve el carrusel o la story en Instagram.
2. Toca el **enlace de la bio** o el **sticker de enlace** de la story.
3. **Convertir:** llega a la web de la campaña y deja nombre, correo y qué quiere mejorar (ropa, colores, pelo y barba o todo) + casilla de consentimiento.
4. **Fidelizar:** le llega al momento el **email de bienvenida** con la guía.
5. **Objetivo:** desde el email reserva la **videollamada gratis** en la web de Mejórate.

Todos los enlaces llevan **parámetros UTM** (`utm_source`, `utm_medium`, `utm_campaign=acierta`, `utm_content`) para saber de dónde viene cada visita, alta y reserva. El formulario guarda esos UTM junto con los datos.

## 5. Identidad visual (la misma en las tres piezas)
- **Colores:** negro `#060607` (fondo, igual que mi web), **ámbar `#E1A14A`** (acento: sacado de la pared naranja de la foto de producto) y hueso `#F3F1EC` (texto).
- **Tipografías:** Instrument Serif para titulares (con una parte en cursiva), Inter para el texto y JetBrains Mono para etiquetas pequeñas. Son las mismas que la web de Mejórate.
- **Foto:** la misma foto de producto en el post, la story, la web y el email.
- **Tono:** cercano, de tú («Hola, soy Jano»).

## 6. La fotografía de producto
- Foto propia (de mi Google Drive, IMG_1676): yo con **camisa de cuero negro, camiseta blanca y vaquero negro recto** frente a una **pared naranja**.
- En una asesoría de imagen **el producto es el look**.
- **Luz:** natural y suave, de día, sin sombras duras (se ve bien la textura del cuero).
- **Fondo:** pared lisa naranja: no distrae y contrasta con la ropa negra. De ahí sale el color ámbar de toda la campaña.
- **Encuadre:** cuerpo entero, **sin cortar cabeza ni zapatos**: se ven la talla, el largo y el corte, que es justo el mensaje de la campaña.
- **Composición:** regla de los tercios; los ojos en el tercio superior y la mirada hacia el lado donde va el texto del post (dirige la vista al titular).

## 7. Pieza 1 · Redes sociales (simulación, no se publica)
- **Red:** Instagram, porque es donde está mi público y donde ya tengo comunidad.
- **Carrusel de 3 imágenes 4:5 (1080×1350)**, el formato que más pantalla ocupa en el feed y que más se guarda y comparte:
  1. Foto de producto + titular «Deja de devolver ropa. Acierta a la primera.» + «Desliza» (atrae).
  2. «3 de mis 7 trucos para acertar con la talla» (da valor).
  3. «Llévate la guía completa» + «Enlace en mi bio» (pide la acción).
- **Story 9:16** con **sticker de enlace «Guía gratis»**.
- **Bio:** «📦 Guía gratis: deja de devolver ropa ↓» + enlace a la web con UTM.
- **Texto del post:** pregunta de gancho («¿Cuántas veces has devuelto ropa este año? 📦»), el problema, los 3 trucos, la guía y el regalo, y «🔗 Enlace en mi bio». Hashtags: #asesoriadeimagen #modahombre #estilomasculino #outfithombre #comprarropaonline #cadiz.
- **Cuándo:** martes y jueves de 20:00 a 21:30; carrusel fijado 4 semanas.

## 8. Pieza 2 · La landing (la web de la campaña)
Es una web real de una sola página: https://jnnddzzz.github.io/mejorate-campana/campana/
- **Arriba del todo:** mismo titular que el post (el usuario sabe que ha llegado al sitio correcto), foto y el **formulario**.
- **Una sola acción:** el botón «Quiero mi guía gratis →». Sin menús que distraigan.
- **Datos que pide (solo 3):** nombre (para personalizar el email), correo (para enviar la guía) y qué quiere mejorar (para **segmentar** los siguientes correos) + **casilla de consentimiento** (RGPD) con enlace a la política de privacidad.
- **Pensada para el móvil:** formulario cerca del principio, campos grandes, botones para elegir en vez de desplegables, botón fijo abajo que desaparece cuando el formulario está a la vista, y aviso si el correo tiene un error típico («gmial.com» → «¿Quisiste decir gmail.com?»).
- **Más abajo, para dar confianza:** los 7 trucos (3 visibles y 4 borrosos hasta que te apuntas), «Tres pasos» (cómo funciona), **el correo que te llega**, el post de Instagram con el carrusel deslizable y la story, «Hola, soy Jano», preguntas frecuentes, botón final y política de privacidad (responsable, para qué, base legal, cuánto tiempo, derechos).
- **Funciona de verdad:** los datos se envían a **Formspree** (me llega un aviso al correo con el asunto «Nuevo suscriptor (guía)»). Tras apuntarse, sale «¡Hecho, [nombre]!» con botones para abrir la guía y reservar la videollamada.

## 9. Pieza 3 · El email de bienvenida
- **Cuándo:** automático, en cuanto se apunta.
- **Remitente:** «Jano de jjn.dzz».
- **Asunto:** «Álex, tu guía para acertar a la primera ya está aquí» (con su nombre).
- **Preheader:** «7 trucos para dejar de devolver ropa (y un regalo de 20 minutos)».
- **Estructura:** cabecera con la marca → saludo con su nombre («Hola, Álex. Acierta a la primera.») y la foto → botón **«Abrir mi guía →»** → adelanto de 3 trucos → bloque de regalo con el botón **«Reservar mi videollamada gratis»** → pie con redes, motivo por el que lo recibe y **darse de baja**.
- **Orden:** primero cumplo la promesa (la guía) y después hago la invitación (reservar).
- **Segmentación:** según lo que eligió en «¿Qué te gustaría mejorar?», los siguientes correos (máximo 2 al mes) hablan de eso.
- **Técnica:** HTML de 600 px con tablas y estilos en línea (como se hacen los emails para que se vean bien en Gmail, Outlook, etc.), con etiquetas de MailerLite para el nombre ({$name}) y la baja ({$unsubscribe}).

## 10. Indicadores (KPIs) y de dónde salen las cifras
| Indicador | Meta | Cómo se calcula |
|---|---|---|
| CTR en redes | ≥ 1,5 % | clics al enlace / alcance del post y la story |
| Conversión de la landing | ≥ 25 % | suscriptores / visitas a la web |
| Clic a reservar desde el email | ≥ 20 % | clics en «Reservar» / correos enviados |

**Embudo:** 40.000 personas alcanzadas × 1,5 % = **600 visitas** × 25 % = **150 suscriptores** × 20 % = **30 clics a reservar** → unas **20 reservas** (2 de cada 3 terminan la reserva). La conversión de una landing con regalo gratis y pocos campos suele estar entre el 20 y el 40 %, y los emails de bienvenida son los que más se abren y más clics tienen.

## 11. La presentación (10 diapositivas)
1. Portada · 2. Briefing · 3. Mensaje e identidad · 4. Recorrido del usuario · 5. Foto de producto · 6. Redes · 7. Landing · 8. Email · 9. Indicadores y embudo · 10. Gracias / ¿Preguntas? Cada diapositiva tiene en las notas lo que digo (unos 4 minutos en total).

## 12. Cómo está hecho (por si preguntan)
- La web está hecha en **HTML, CSS y JavaScript**, sin plantillas, y publicada gratis con **GitHub Pages** en el repositorio `jnnddzzz/mejorate-campana` (una copia de mi web de Mejórate; la original no se ha tocado).
- Formulario → **Formspree**. Email → plantilla HTML preparada para **MailerLite**. Medición → **UTM** en todos los enlaces.
- Las imágenes del post y la story están diseñadas a tamaño real de Instagram (1080×1350 y 1080×1920).

## 13. Qué hay en el ZIP
- `TODO-EL-PROYECTO.md` — este documento.
- `enunciado/` — el PDF del enunciado del profesor.
- `presentacion/` — la presentación en PowerPoint y PDF.
- `parte-oral/` — guion de 4 minutos y respuestas a las 12 preguntas del banco (`PREPARACION-ORAL.md` y PDF).
- `imagenes/` — foto de producto, carrusel, story, email y capturas de la web en el móvil.
- `web/` — el código: `index.html` (la web de la campaña), `email.html`, `guia.html` y `campana.css`.
- `COMO-ENTREGAR.md` — qué entregar y qué parte de la web es cada pieza.
