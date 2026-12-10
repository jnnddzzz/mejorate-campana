# Proyecto «mejorate»: briefing

Contexto del proyecto para retomarlo en cualquier sesión. Mantener actualizado cuando cambien decisiones.

## Quién
- **Jano Arribas Díaz**, conocido en redes como **jjn.dzz** (TikTok e Instagram, ya con cierta fama).
- Experto en estética masculina: corte de pelo, barba, ropa, colores y estilo. Sabe adaptarse a cualquier altura, peso, estilo y tono de piel.

## Qué
Web de **asesoría de imagen** donde los clientes se informan, confían en Jano y contratan.
- Objetivo a futuro: también un vídeo promocional y, quizá, un curso.

## Público
Hombres de **16 a 40 años**, usuarios de redes sociales, que no saben vestirse o sacarse partido.

## Servicio (lo que vende Jano: su tiempo)
- Especialidad principal: **vestimenta**. También: colorimetría y barbería (corte, barba y cejas). Jano quitó «facciones».
- Enfoque: sacar el máximo partido a la forma de cuerpo y la cara de cada cliente. «La moda no tiene reglas». Jano rechazó la frase «vestir como el hombre que quieres ser» por sonar sexista: evitar mensajes de ese tipo.
- **Primera consulta gratis** (20 min). Es el CTA principal.
- Modalidades: **online** (videollamada + WhatsApp) y **en persona solo en Cádiz** (ir de compras juntos, revisar armario).
- Objetivo de la web: **portal para reservar cita o llamar**, sencillo, claro y sin distracciones. Él hace el trabajo después.
- Sin precios públicos por ahora.

## Reservas
- Calendario propio en la web (sección `#reservar`): día → hora → datos → confirmación por WhatsApp. La sección de reservar va justo después de «Cómo funciona» (alta jerarquía, a petición de Jano). Guía de 3 pasos bajo el botón de portada (`.how-mini`), pestañas numeradas 1-2-3 en el reservador, pistas «Toca un día con punto» / «Toca una hora y sigues» (`.step-hint`) y botón de reservar al final de «Sobre mí».
- La primera cita es una **videollamada** de 20 min (gratis).
- Datos que se piden (formulario corto, a petición de Jano): nombre, edad, sexo, teléfono (con selector de prefijo de país, por defecto 🇪🇸 +34; en la hoja se guarda como «(+34) 647 631 013» para que Sheets no lo tome por fórmula; en WhatsApp y el mensaje final va como «+34 …»), **correo electrónico** (columna «Email» en la hoja), con qué te ayudo, **qué estilo quiere transmitir**, **presupuesto** (de 100–200 € a «10 000 € o más»; sin «no lo sé», a petición de Jano) y cómo prefiere la asesoría después (online o en persona en Cádiz). **No** se pide el problema (lo cuentan en la cita). Formulario sin desplegables: todo se elige tocando botones (`.chips`), cada dato marca un ✓ al completarse y el botón fijo abajo dice «Te faltan N datos» hasta que está todo. Sin casilla de consentimiento: nota «Al reservar aceptas…». Jano rechazó el formulario de una pregunta por pantalla.
- Validación en vivo (`PAISES`, `phoneInfo`, `emailInfo` en `js/main.js`): el país es obligatorio (selector, por defecto España; «Otro país» exige número con +), se comprueba que sea un móvil válido de ese país (en España, 6/7 y 9 cifras; avisa si es un fijo) y el correo con detección de errores típicos («gmial.com», «gmail.es»… con botón «Sí, corregir»); no se puede reservar hasta que ambos son válidos. Apps Script (`revisarDatos_`) deja el teléfono como «+34 …» y marca Estado «Revisar teléfono/correo» si algo no cuadra.
- **Solo se puede contactar reservando** (a petición de Jano): no hay botones de llamar ni de WhatsApp directo; la barra flotante `.quick` solo tiene «Reservar cita». El único WhatsApp es el de confirmación al terminar la reserva.
- Horario real: **lunes a jueves de 15:30 a 19:30, huecos cada 30 min, última cita a las 19:00** (antes hasta las 20:00; cambiado a petición de Jano) (la videollamada dura 20 min) (`CONFIG.horario` en `js/main.js`). Calendario de mes completo, grande, con las horas al lado. Para cerrar días o bloquear horas a mano: `CONFIG.diasCerrados` ("AAAA-MM-DD") y `CONFIG.horasBloqueadas` ("AAAA-MM-DD HH:MM"). Lunes 23/11/2026 cerrado; Dani y Montserrat movidos en la hoja al martes 24 a las 16:30 y 17:00 , Enrique al miércoles 25 a las 16:30 y Luis Sánchez Ortega al miércoles 25 a las 19:00 (también en `horasBloqueadas`). La hoja (pestaña «Untitled», zona horaria de la hoja America/Los_Angeles) se puede editar con el conector Google Sheets; tras editar Día/Hora, actualizar la columna «Cita» y reordenar.
- Los datos van a la hoja de Google Sheets **«Mejórate · Reservas»** en el Drive de Jano (id `1kKABuW8hjRFgCoUOWmjXPUu_2R7xNDAmTNMcLpCB0Oc`) vía Apps Script (`CONFIG.sheetsEndpoint`, pasos en `RESERVAS.md`), con columna Estado. El código de Apps Script está en `apps-script/Codigo.gs`: añade la fila, ordena la hoja por la columna «Cita» (día + hora, la más próxima arriba) y crea un evento en el Google Calendar de Jano con avisos 1 h y 10 min antes. Además `doGet` devuelve (JSONP, `?accion=ocupadas&callback=`) las horas futuras ya reservadas (sin «Cancelada»), y la web las oculta (`busy`, `loadBusy` en `js/main.js`); antes de enviar vuelve a comprobar la hora. Lee Día y Hora con `getDisplayValues` (la hoja guardaba fechas en otra zona horaria y salían desplazadas) y la columna «Cita» es texto «2026-11-23 16:00 · lun». Implementación actual (20/11/2026): `https://script.google.com/macros/s/AKfycbxP-aPJ9tWCnK26-9sGZwF6e7TLsZ-HE3KDMSXBUYFHvk0GDauEturazmL2S2mpQqqo0g/exec` (la antigua AKfycbyNL… ya no se usa: no tenía doGet). Bloqueo comprobado por Jano en la web. Para actualizar el código: pegar, ejecutar `prepararHoja` y `rehacerCalendario` y «Gestionar implementaciones → ✏️ → Nueva versión» (misma URL /exec); comprobar con `/exec?accion=ocupadas`. Además van a **Formspree** (`CONFIG.formEndpoint` = `https://formspree.io/f/mjyyzqkr`): cada reserva llega por email y queda en el panel. Plan gratis: 50 envíos/mes. Ver `RESERVAS.md`.
- Botones de WhatsApp con `wa.me` y mensaje prellenado.

## Diseño
- Experiencia **inusual, inmersiva y «dopamínica» pero intuitiva**, minimalista, sin saturar. Nivel de estudio de animación.
- Jano rechazó: fondo de fotos que cambiaban, anillo 3D, burbujas, carrusel de fotos repetidas.
- Entrada breve con la marca (1,6 s, solo la primera vez por sesión) y titular que entra palabra a palabra.
- **Pensada primero para móvil** (la mayoría entra desde el móvil). Sin huecos grandes entre secciones.
- Portada **sin fotos** (decisión final de Jano tras probar varias versiones): titular, frase de dolor rotatoria («¿Te suena?» + `DOLORES`), gancho y botones. En ordenador, a la derecha, tarjeta «Tu consulta gratis» (`#consult`) con las 3 próximas horas libres. Los looks arreglados (`FORMALES`) abren la rotación de «Sobre mí».
- Estilos: 4 tarjetas (una por estilo, 2×2 en móvil) con fotos que rotan; al tocar se abre ese estilo a pantalla completa (deslizar con el dedo) con botón «Quiero un look así · Reservar». Jano rechazó la galería horizontal que solo mostraba un estilo.
- Frases de dolor: muy grandes, encajadas en zigzag sin huecos, con el final en cursiva cromada; cada una entra desde un lado (alternando) con un ligero zoom al hacer scroll, estilo Apple.
- CTA de portada muy visible: botón grande «Reserva tu cita gratis» con brillo y pulso, y atajo «Próximo hueco libre» que abre el formulario con esa hora. Debajo del gancho: «Y además te enseño dónde comprar la ropa y trucos para que todo te quede bien cuando pidas online». Gancho: «¿Sabes que puedes verte mejor pero no sabes por dónde empezar? Te regalo 20 minutos: me cuentas tu problema y te propongo cómo solucionarlo.» La consulta gratis es para escuchar el problema y proponer solución, **no** para dar la asesoría entera (que no se aprovechen solo de esa cita).
- Retrato: recortes propios en `img/fotos/retrato/` (proporción 0,55, Jano centrado y grande, pies siempre dentro), generados desde la caja YOLO.
- Frases de puntos de dolor **nunca sexistas**: «la moda no tiene reglas», cualquier altura, cuerpo, piel o estilo.
- **Ninguna foto parada ni repetida** en la página: cada foto aparece una vez (portada, tarjetas de estilo, «Sobre mí»); el visor a pantalla completa de cada estilo muestra todas las de ese estilo.
- Cursor propio con etiqueta («Ver looks», «Ampliar») y botones magnéticos en ordenador.
- Oscuro, paneles de cristal ahumado, acento degradado cromado en los titulares en cursiva.
- Tipografías: Instrument Serif (titulares) + Inter (texto) + JetBrains Mono (etiquetas).
- Tono cercano (tuteo, «Hola, soy Jano»). Textos claros sobre qué hace, sin información que despiste.
- Marca: se reconoce por **jjn.dzz** y aparece el nombre **Jano Arribas Díaz**.

## Técnica
- HTML/CSS/JS estático sin dependencias: `index.html`, `css/styles.css`, `js/main.js`. Apto para GitHub Pages.
- Repositorio: `jnnddzzz/mejorate-campana`, **copia** de `jnnddzzz/mejorate` para el Proyecto 1X02 de clase. La web original (`jnnddzzz/mejorate`) **no se toca** desde aquí.
- Configuración editable al principio de `js/main.js` (`CONFIG`): teléfono (WhatsApp de confirmación), `formEndpoint`, horario y días de antelación.
- Fotos en `img/fotos/jano-XXXX.jpg` (1400 px) y `img/fotos/thumb/` (420 px). Salen de Google Drive, carpeta «mis fotos» y su subcarpeta «chandalesç».
- Reglas de fotos (pedidas por Jano): Jano centrado, **nunca cortar cabeza ni zapatos**, y **solo una foto por outfit**. El centrado se hace con detección de persona (YOLO): los recortes solo quitan laterales, centrados en la caja de la persona (máx. 3:5). Nunca usar `object-fit: cover` con fotos de Jano en marcos de otra proporción.
- Fotos repartidas sin repetir en `js/main.js`: `FORMALES` (abren «Sobre mí»), `PORTADA` (fotos de cada tarjeta, todas de 840 px de ancho para que encajen en 3:5 sin recorte), `GALERIA` y `SOBRE_MI` (rotan en «Sobre mí»). Categorías: streetwear, verano, chandal, arreglado. Al añadir fotos clásicas, crear «clásico» en `CATS` y `PORTADA`.
- Descartadas por outfit repetido: 0629, 5327, 9421, 9738, 8057, 2241. Por calidad: 9065. No descargada (8 MB, demasiado grande para el conector): IMG_0870.JPG.
- Efectos: frase de dolor rotatoria en portada (`#pr-text`), tarjeta de próximas horas (`#consult`), frases que entran por los lados (`.lit`), tarjetas de estilo + lightbox (`#style-grid`), fotos de «Sobre mí» con barrido (`#about-frame`), calendario de mes (`#days`, `#slots`), lightbox, títulos palabra a palabra (`.split`) y scroll spy.
- Vista previa privada: https://claude.ai/artifact/2FYycAd2ZJYSmznCAxgCzx

## Campaña «Acierta a la primera» (Proyecto 1X02, Marketing Digital)
- Encargo (Jano lo hace **solo**, aunque el enunciado dice por parejas): campaña integrada con 3 piezas (redes con foto de producto propia, landing que recoge datos a cambio de algo, email que sigue el recorrido), mismo objetivo, mensaje e identidad; presentación de 8-10 diapositivas con briefing, recorrido, piezas y 2-3 indicadores; exposición de 4 min + 6 de preguntas.
- **Una sola web real** `campana/index.html` (Jano pidió que pareciera un sitio que pudiera existir de verdad, sin etiquetas de «requisito» ni briefing: con lo que contiene él responde las preguntas en clase y la presentación la hace aparte). Es la landing de la guía (hero + formulario) y en la misma página: qué hay en la guía, cómo funciona (3 pasos), el correo de bienvenida (asunto, preheader y `img/email.png` desplegable), Instagram (post incrustado con carrusel deslizable + story), quién soy, preguntas frecuentes, CTA final y privacidad (RGPD). `landing.html` redirige a `./` manteniendo los UTM. Redes = simulación (no se publica). Recorrido: carrusel + story de Instagram → web de la campaña (nombre, correo, qué quiere mejorar + consentimiento) → `email.html` de bienvenida → reserva en la web real (`https://jnnddzzz.github.io/mejorate/#reservar`, con UTM `utm_campaign=acierta`).
- Regalo: guía «7 trucos para acertar con la ropa online» (`guia.html`). Mensaje: «Deja de devolver ropa. Acierta a la primera.»
- Foto de producto: `jano-1676` (cuero negro, pared naranja). Acento ámbar `#E1A14A` sacado de la pared. Ojos en el tercio superior, mira a la izquierda (hacia el texto del post).
- Objetivo: 150 suscriptores en 4 semanas, 20 reservas (embudo: 40 000 alcance × 1,5 % = 600 visitas × 25 % = 150 × 20 % = 30 clics → 20 reservas). KPIs: CTR redes ≥ 1,5 %, conversión landing ≥ 25 %, clic a reservar del email ≥ 20 %.
- Las altas de la landing van al mismo Formspree (`mjyyzqkr`) con asunto «Nuevo suscriptor (guía)». Si se crea un formulario aparte, cambiar `LANDING.endpoint` en `campana/index.html`.
- Envío real de la guía: hoja **«Acierta a la primera · Suscriptores»** (id `16Odw9ueydNRHjM-4Cg3YB9aHA71YUjdPP14pl7sI3zY`) con el Apps Script `apps-script/Suscriptores.gs` (guarda el alta y envía la plantilla `email-plantilla.html` desde el Gmail de Jano, baja con enlace firmado, máx. 80/día, no repite en 24 h, campo trampa `web`). La web lo llama si `LANDING.altas` tiene la URL /exec (pasos en `campana/ACTIVAR-EMAIL.md`); si está vacío, el mensaje final no dice que se ha enviado. **Jano no quiere usar la hoja**: en su lugar hay un panel en Claude (artefacto «Suscriptores · Acierta a la primera», https://claude.ai/artifact/HZDLWUNhkaVTZD7uh9f3FA) que lee de su Gmail los avisos de Formspree «Nuevo suscriptor» y la carpeta Enviados, y tiene botones para enviar la guía desde su Gmail (no es automático: se pulsa el botón). `LANDING.altas` sigue vacío.
- El email usa imágenes con la URL de GitHub Pages de `mejorate-campana` (activar Pages para que se vean).
- Imágenes y PDF se regeneran con `node campana/export.js`. Respuestas del banco de preguntas: `campana/PREPARACION-ORAL.md`.

## Pendiente
- [x] Fotos de Jano de Drive (34 looks).
- [ ] Fotos de estilo clásico (Jano las subirá).
- [x] Número de WhatsApp real (+34 659 50 69 79).
- [x] Hoja de Google Sheets conectada (`sheetsEndpoint` con la URL /exec de Apps Script). Pendiente que Jano confirme con una reserva de prueba que entra la fila.
- [x] Guardado de reservas activo con Formspree (`https://formspree.io/f/mjyyzqkr`). Llega al email de Jano y queda en su panel de Formspree.
- [x] Horario real: L–J 15:30–19:30 (última cita 19:00), huecos cada 30 min.
- [x] Zona para el servicio en persona: Cádiz.
- [x] GitHub Pages activo: https://jnnddzzz.github.io/mejorate/
- [ ] Testimonios reales de clientes (no inventarlos).
- [ ] Dominio propio (opcional).
- [ ] Guion del vídeo promocional.
