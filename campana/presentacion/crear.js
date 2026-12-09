// Requiere: PPTX_SKILL (ruta de la skill pptx), IMG_DIR (imágenes con esquinas redondeadas) y NODE_PATH con pptxgenjs.
// Genera la presentación en PowerPoint: node campana/presentacion/crear.js
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");
const IMG = process.env.IMG_DIR;
const OUT = path.join(__dirname, "Acierta-a-la-primera.pptx");
const im = f => path.join(IMG, f);

const THEME = { name: "Acierta a la primera", headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: "060607", lt1: "F3F1EC", dk2: "141416", lt2: "A5A29C", accent1: "E1A14A", accent2: "2A2A2E",
    accent3: "6F6C67", accent4: "F3F1EC", accent5: "C98A35", accent6: "1E1E21", hlink: "E1A14A", folHlink: "C98A35" } };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.author = "Jano Arribas Díaz";
pres.title = "Acierta a la primera · Proyecto 1X02";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const BG = C.text1, FG = C.background1, MUTED = C.background2, AMBER = C.accent1, PANEL = C.text2, LINE = C.accent2;

pres.defineSlideMaster({ title: "PORTADA", background: { color: BG },
  objects: [
    { placeholder: { options: { name: "eyebrow", type: "body", x: 0.7, y: 1.0, w: 7.6, h: 0.4, fontSize: 13, color: AMBER, charSpacing: 3, bold: true, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.7, y: 1.6, w: 7.8, h: 3.2, fontSize: 60, color: FG, valign: "top", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.7, y: 5.0, w: 7.4, h: 1.6, fontSize: 18, color: MUTED, valign: "top", margin: 0 }, text: "" } },
  ] });
pres.defineSlideMaster({ title: "CONTENIDO", background: { color: BG },
  objects: [
    { placeholder: { options: { name: "eyebrow", type: "body", x: 0.6, y: 0.45, w: 8, h: 0.35, fontSize: 12, color: AMBER, charSpacing: 3, bold: true, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.82, w: 12.1, h: 0.85, fontSize: 38, color: FG, valign: "top", align: "left", margin: 0 }, text: "" } },
    { text: { text: "jjn.dzz · Acierta a la primera", options: { x: 0.6, y: 7.0, w: 5, h: 0.3, fontSize: 10, color: MUTED, margin: 0 } } },
  ],
  slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: MUTED, align: "right" } });

const ttl = (a, b) => [{ text: a }, { text: b, options: { italic: true, color: AMBER } }];
const card = (s, x, y, w, h, name) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: PANEL }, line: { color: LINE, width: 1 }, objectName: name });
const txt = (s, t, o) => s.addText(t, { isTextBox: true, margin: 0, color: FG, fontSize: 15, valign: "top", ...o });
const label = (s, t, o) => txt(s, t, { fontSize: 11, bold: true, charSpacing: 2, color: AMBER, ...o });
const PH = 1732 / 824; // proporción de los móviles (alto / ancho)

// 1 · Portada
pres.addSection({ title: "Presentación" });
let s = pres.addSlide({ masterName: "PORTADA", sectionTitle: "Presentación" });
s.addText("PROYECTO 1X02 · UNA CAMPAÑA, TRES PIEZAS", { placeholder: "eyebrow" });
s.addText([{ text: "Deja de devolver ropa.", options: { breakLine: true } }, { text: "Acierta a la primera.", options: { italic: true, color: AMBER } }], { placeholder: "title" });
s.addText([{ text: "Campaña integrada para Mejórate, mi asesoría de imagen · @jjn.dzz", options: { breakLine: true } },
  { text: "Jano Arribas Díaz · Marketing Digital · IES Las Salinas", options: { color: FG, bold: true } }], { placeholder: "body" });
s.addImage({ path: im("jano-1676.png"), x: 9.0, y: 0.5, w: 6.5 * 0.55, h: 6.5, altText: "Jano con camisa de cuero negro frente a una pared naranja", objectName: "Foto de producto" });
s.addNotes("Hola, soy Jano Arribas. Mi campaña es para Mejórate, mi asesoría de imagen, que en redes es @jjn.dzz. Se llama «Acierta a la primera».");

// 2 · Briefing
pres.addSection({ title: "Briefing" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Briefing" });
s.addText("01 · BRIEFING", { placeholder: "eyebrow" });
s.addText(ttl("Un problema que mi público ", "ya tiene"), { placeholder: "title" });
[["NEGOCIO", "Mejórate: asesoría de imagen masculina. Ropa, colores, pelo y barba. Online y en persona en Cádiz."],
 ["PÚBLICO", "Hombres de 16 a 40 años que viven en redes y compran ropa online."],
 ["PROBLEMA", "Piden su talla de siempre, no les queda bien y la devuelven."],
 ["LO QUE OFREZCO", "Guía gratis «7 trucos para acertar con la ropa online» + videollamada gratis de 20 min."]]
 .forEach(([h, b], i) => { const x = 0.6 + (i % 2) * 3.95, y = 2.0 + Math.floor(i / 2) * 2.45;
   card(s, x, y, 3.75, 2.2, "Tarjeta " + h); label(s, h, { x: x + 0.3, y: y + 0.3, w: 3.2, h: 0.3 });
   txt(s, b, { x: x + 0.3, y: y + 0.7, w: 3.2, h: 1.35, fontSize: 16 }); });
label(s, "OBJETIVO · 4 SEMANAS", { x: 9.0, y: 2.05, w: 3.7, h: 0.3 });
txt(s, "150", { x: 9.0, y: 2.4, w: 3.7, h: 1.1, fontSize: 72, color: AMBER, fontFace: "Cambria" });
txt(s, "suscriptores a la guía", { x: 9.0, y: 3.5, w: 3.7, h: 0.4, fontSize: 18, color: MUTED });
txt(s, "20", { x: 9.0, y: 4.25, w: 3.7, h: 1.1, fontSize: 72, color: AMBER, fontFace: "Cambria" });
txt(s, "reservas de la videollamada gratis", { x: 9.0, y: 5.35, w: 3.7, h: 0.4, fontSize: 18, color: MUTED });
s.addNotes("Mejórate asesora a hombres en ropa, colores y barbería, online y en Cádiz. Mi público son hombres de 16 a 40 años que compran ropa online y la devuelven porque no les queda bien. El objetivo es conseguir 150 suscriptores en 4 semanas y que unos 20 reserven la videollamada gratis.");

// 3 · Mensaje e identidad
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Briefing" });
s.addText("02 · MENSAJE E IDENTIDAD", { placeholder: "eyebrow" });
s.addText(ttl("Un mensaje, ", "tres piezas"), { placeholder: "title" });
card(s, 0.6, 2.0, 4.7, 1.75, "Mensaje");
label(s, "MENSAJE", { x: 0.9, y: 2.25, w: 4.1, h: 0.3 });
txt(s, [{ text: "«Deja de devolver ropa. " }, { text: "Acierta a la primera.»", options: { italic: true, color: AMBER } }], { x: 0.9, y: 2.65, w: 4.2, h: 1.0, fontSize: 22, fontFace: "Cambria" });
label(s, "COLORES", { x: 0.6, y: 4.05, w: 4.1, h: 0.3 });
[["060607", "Negro", PANEL], ["E1A14A", "Ámbar", AMBER], ["F3F1EC", "Hueso", FG]].forEach(([hex, n, col], i) => {
  s.addShape(pres.shapes.OVAL, { x: 0.6 + i * 1.6, y: 4.45, w: 0.55, h: 0.55, fill: { color: col }, line: { color: LINE, width: 1 }, objectName: "Color " + n });
  txt(s, [{ text: n, options: { breakLine: true } }, { text: "#" + hex, options: { color: MUTED, fontSize: 11 } }], { x: 1.25 + i * 1.6, y: 4.45, w: 0.95, h: 0.6, fontSize: 13 }); });
label(s, "TIPOGRAFÍAS", { x: 0.6, y: 5.3, w: 4.1, h: 0.3 });
txt(s, [{ text: "Instrument Serif · titulares", options: { breakLine: true } }, { text: "Inter · texto", options: { breakLine: true } }, { text: "JetBrains Mono · etiquetas" }], { x: 0.6, y: 5.65, w: 4.6, h: 1.1, fontSize: 14, color: MUTED, paraSpaceAfter: 3 });
txt(s, "El ámbar sale de la pared de la foto de producto.", { x: 0.6, y: 6.55, w: 4.7, h: 0.3, fontSize: 12, italic: true, color: MUTED });
const H3 = 3.0;
[["post-1.png", H3 * 0.8, "REDES"], ["landing-movil-1.png", H3 / PH, "LANDING"], ["email-top.png", H3 * 1360 / 1500, "EMAIL"]]
  .reduce((x, [f, w, n]) => { s.addImage({ path: im(f), x, y: 2.4, w, h: H3, altText: n, objectName: "Pieza " + n });
    label(s, n, { x, y: 2.4 + H3 + 0.2, w, h: 0.3, align: "center" }); return x + w + 0.25; }, 5.65);
s.addNotes("Las tres piezas dicen lo mismo: «Deja de devolver ropa. Acierta a la primera». Mismos colores y tipografías que mi web. El ámbar lo saqué de la pared de la foto, así todo se reconoce como la misma campaña.");

// 4 · Recorrido
pres.addSection({ title: "Recorrido" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Recorrido" });
s.addText("03 · RECORRIDO DEL USUARIO", { placeholder: "eyebrow" });
s.addText(ttl("Del post a la reserva, ", "en 5 pasos"), { placeholder: "title" });
const steps = [["sim-post.png", "ATRAER", "Ve el carrusel", "En Instagram, con la foto de producto."],
  ["sim-perfil.png", "ATRAER", "Toca el enlace", "Bio o sticker de la story."],
  ["landing-movil-1.png", "CONVERTIR", "Deja sus datos", "Nombre, correo y qué quiere mejorar."],
  ["sim-bandeja.png", "FIDELIZAR", "Recibe el email", "Al momento, con la guía."],
  ["web-reserva.png", "OBJETIVO", "Reserva", "Videollamada gratis en la web."]];
const IH = 3.2, IW = IH / PH;
steps.forEach(([f, et, h, b], i) => { const cx = 0.6 + i * 2.5, x = cx + (2.2 - IW) / 2;
  label(s, et, { x: cx, y: 1.85, w: 2.2, h: 0.3, align: "center" });
  s.addImage({ path: im(f), x, y: 2.25, w: IW, h: IH, altText: h, objectName: "Paso " + (i + 1) });
  txt(s, [{ text: (i + 1) + " · " + h, options: { bold: true, breakLine: true } }, { text: b, options: { color: MUTED, fontSize: 13 } }], { x: cx, y: 5.6, w: 2.2, h: 1.1, align: "center", fontSize: 16 });
  if (i < 4) txt(s, "→", { x: cx + 2.2, y: 3.55, w: 0.3, h: 0.5, fontSize: 24, color: AMBER, align: "center" }); });
s.addNotes("El usuario ve el post, toca el enlace de la bio o de la story, deja su correo en la web de la campaña, le llega el email con la guía y desde ahí reserva en mi web. Atraer, convertir y fidelizar. Todos los enlaces llevan UTM para saber de dónde viene cada reserva.");

// 5 · Foto
pres.addSection({ title: "Piezas" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Piezas" });
s.addText("04 · FOTOGRAFÍA DE PRODUCTO", { placeholder: "eyebrow" });
s.addText(ttl("El producto ", "es el look"), { placeholder: "title" });
[["LUZ", "Natural y suave, de día. Sin sombras duras: se ven bien el cuero y el tejido."],
 ["FONDO", "Pared lisa naranja: no distrae y contrasta con la ropa negra."],
 ["ENCUADRE", "Cuerpo entero, sin cortar cabeza ni zapatos: se ven la talla y el corte, que es justo el mensaje."],
 ["COMPOSICIÓN", "Ojos en el tercio superior y mirada hacia el lado donde va el texto del post."]]
 .forEach(([h, b], i) => { const y = 2.0 + i * 1.18; card(s, 0.6, y, 7.6, 1.0, "Decisión " + h);
   label(s, h, { x: 0.9, y: y + 0.18, w: 1.9, h: 0.3 }); txt(s, b, { x: 2.85, y: y + 0.16, w: 5.15, h: 0.75, fontSize: 15 }); });
s.addImage({ path: im("tercios.png"), x: 9.25, y: 0.6, w: 6.1 * 0.55, h: 6.1, altText: "Foto de producto con la cuadrícula de los tercios", objectName: "Foto con tercios" });
txt(s, "Foto propia · regla de los tercios", { x: 9.25, y: 6.75, w: 3.36, h: 0.3, fontSize: 11, color: MUTED, align: "center" });
s.addNotes("El producto de un asesor de imagen es el look. Luz natural suave, fondo liso naranja que contrasta con el negro, plano entero sin cortar nada para que se vean la talla y el corte, y los ojos en el tercio superior mirando hacia el texto.");

// 6 · Redes
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Piezas" });
s.addText("05 · PIEZA 1 · REDES SOCIALES", { placeholder: "eyebrow" });
s.addText(ttl("Instagram: ", "carrusel + story"), { placeholder: "title" });
const RH = 3.1;
[["post-1.png", RH * 0.8, "1 · Atrae"], ["post-2.png", RH * 0.8, "2 · Da valor"], ["post-3.png", RH * 0.8, "3 · Pide la acción"], ["story.png", RH * 1080 / 1920, "Story · sticker de enlace"]]
  .reduce((x, [f, w, n]) => { s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - 0.03, y: 1.87, w: w + 0.06, h: RH + 0.06, rectRadius: 0.12, fill: { color: PANEL }, line: { color: LINE, width: 1 }, objectName: "Marco " + n });
    s.addImage({ path: im(f), x, y: 1.9, w, h: RH, altText: n, objectName: n });
    txt(s, n, { x, y: 1.9 + RH + 0.12, w, h: 0.3, fontSize: 12, color: MUTED, align: "center" }); return x + w + 0.3; }, 0.6);
[["POR QUÉ INSTAGRAM", "Ahí está mi público y ya tengo comunidad. El carrusel 4:5 ocupa más pantalla y se guarda y comparte más."],
 ["CÓMO LLEVA A LA WEB", "«Enlace en mi bio» en la imagen y el texto, enlace en la bio y sticker en la story. Con UTM."],
 ["CUÁNDO", "Martes y jueves de 20:00 a 21:30. Carrusel fijado 4 semanas. Es una simulación: no se publica."]]
 .forEach(([h, b], i) => { const x = 0.6 + i * 4.1; card(s, x, 5.65, 3.9, 1.2, h);
   label(s, h, { x: x + 0.25, y: 5.8, w: 3.4, h: 0.3 }); txt(s, b, { x: x + 0.25, y: 6.12, w: 3.45, h: 0.7, fontSize: 12.5 }); });
s.addImage({ path: im("sim-perfil.png"), x: 11.0, y: 1.9, w: RH / PH, h: RH, altText: "Perfil de Instagram con el enlace en la bio", objectName: "Perfil" });
txt(s, "Bio con el enlace", { x: 10.75, y: 1.9 + RH + 0.12, w: 2.0, h: 0.3, fontSize: 12, color: MUTED, align: "center" });
s.addNotes("Instagram, porque ahí está mi público y donde ya tengo comunidad. Un carrusel de tres: la primera atrae con la foto, la segunda da valor con tres trucos y la tercera pide la acción. Y una story con sticker de enlace. Todo lleva a la web por el enlace de la bio.");

// 7 · Landing
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Piezas" });
s.addText("06 · PIEZA 2 · LANDING PAGE", { placeholder: "eyebrow" });
s.addText(ttl("Una página, ", "una acción"), { placeholder: "title" });
[["ACCIÓN ÚNICA", "Un solo botón: «Quiero mi guía gratis →». El titular es el mismo que el del post."],
 ["DATOS QUE PIDO", "Nombre, correo y qué quiere mejorar (para segmentar) + casilla de consentimiento (RGPD)."],
 ["LO QUE DOY", "La guía de 7 trucos al momento y una videollamada gratis de 20 minutos."],
 ["PENSADA PARA EL MÓVIL", "Formulario arriba, botones grandes en vez de desplegables, botón fijo abajo y aviso si el correo tiene un error."]]
 .forEach(([h, b], i) => { const y = 2.0 + i * 1.18; card(s, 0.6, y, 7.2, 1.0, h);
   label(s, h, { x: 0.9, y: y + 0.18, w: 2.4, h: 0.3 }); txt(s, b, { x: 3.35, y: y + 0.16, w: 4.3, h: 0.75, fontSize: 14 }); });
const LH = 4.6, LW = LH / PH;
s.addImage({ path: im("landing-movil-1.png"), x: 8.2, y: 2.0, w: LW, h: LH, altText: "Web de la campaña en el móvil: titular y foto", objectName: "Landing móvil 1" });
s.addImage({ path: im("landing-movil-2.png"), x: 8.2 + LW + 0.25, y: 2.0, w: LW, h: LH, altText: "Web de la campaña en el móvil: formulario", objectName: "Landing móvil 2" });
s.addNotes("Una sola acción: dejar el correo a cambio de la guía. Pido tres datos y el consentimiento. El tercer dato, qué quiere mejorar, me sirve para segmentar los correos. Botones grandes y pensada para el móvil, que es desde donde llega la gente de Instagram.");

// 8 · Email
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Piezas" });
s.addText("07 · PIEZA 3 · EMAIL MARKETING", { placeholder: "eyebrow" });
s.addText(ttl("Bienvenida que ", "cumple la promesa"), { placeholder: "title" });
const EH = 4.9;
s.addImage({ path: im("sim-bandeja.png"), x: 0.6, y: 1.9, w: EH / PH, h: EH, altText: "Bandeja de entrada con el email de bienvenida", objectName: "Bandeja" });
s.addImage({ path: im("email-top.png"), x: 3.25, y: 1.9, w: EH * 1360 / 1500, h: EH, altText: "Email de bienvenida: Hola, Álex. Acierta a la primera.", objectName: "Email" });
card(s, 8.0, 1.9, 4.75, 1.45, "Asunto");
label(s, "ASUNTO Y PREHEADER", { x: 8.25, y: 2.05, w: 4.3, h: 0.3 });
txt(s, [{ text: "Álex, tu guía para acertar a la primera ya está aquí", options: { bold: true, breakLine: true } }, { text: "7 trucos para dejar de devolver ropa (y un regalo de 20 minutos)", options: { color: MUTED } }], { x: 8.25, y: 2.4, w: 4.3, h: 0.9, fontSize: 13 });
label(s, "ESTRUCTURA", { x: 8.0, y: 3.6, w: 4.6, h: 0.3 });
txt(s, ["Cabecera con la marca", "Saludo con su nombre y la foto", "Botón «Abrir mi guía»", "3 trucos de adelanto", "Regalo: reservar la videollamada", "Pie: redes y darse de baja"]
  .map((t, i, a) => ({ text: t, options: { bullet: { type: "number" }, breakLine: i < a.length - 1 } })), { x: 8.0, y: 3.95, w: 4.7, h: 1.85, fontSize: 14, paraSpaceAfter: 2 });
label(s, "SEGMENTACIÓN", { x: 8.0, y: 5.95, w: 4.6, h: 0.3 });
txt(s, "Sale al apuntarse. Los siguientes (máx. 2 al mes) según lo que eligió mejorar.", { x: 8.0, y: 6.25, w: 4.75, h: 0.6, fontSize: 13, color: MUTED });
s.addNotes("Llega al momento, con su nombre en el asunto. Cabecera, cuerpo, botón y pie. Primero le doy la guía, que es lo que le prometí, y después le invito a reservar la videollamada. Los siguientes correos van según lo que eligió mejorar.");

// 9 · KPIs
pres.addSection({ title: "Medición y cierre" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Medición y cierre" });
s.addText("08 · CÓMO LO MIDO", { placeholder: "eyebrow" });
s.addText(ttl("Un indicador ", "por pieza"), { placeholder: "title" });
[["≥ 1,5 %", "CTR EN REDES", "Clics al enlace / alcance del post y la story"],
 ["≥ 25 %", "CONVERSIÓN DE LA LANDING", "Suscriptores / visitas a la web"],
 ["≥ 20 %", "CLIC A RESERVAR (EMAIL)", "Clics en «Reservar» / correos enviados"]]
 .forEach(([n, h, b], i) => { const x = 0.6 + i * 4.1; card(s, x, 1.9, 3.9, 1.95, h);
   txt(s, n, { x: x + 0.3, y: 2.0, w: 3.3, h: 0.85, fontSize: 44, color: AMBER, fontFace: "Cambria" });
   label(s, h, { x: x + 0.3, y: 2.9, w: 3.3, h: 0.3 }); txt(s, b, { x: x + 0.3, y: 3.22, w: 3.4, h: 0.5, fontSize: 13, color: MUTED }); });
label(s, "EMBUDO PREVISTO", { x: 0.6, y: 4.1, w: 4, h: 0.3 });
[["40.000", "personas alcanzadas"], ["600", "visitas a la web (1,5 %)"], ["150", "suscriptores (25 %)"], ["30", "clics a reservar (20 %)"], ["20", "reservas"]]
 .forEach(([n, t], i) => { const w = 12.1 - i * 1.9, x = 0.6 + (12.1 - w) / 2, y = 4.5 + i * 0.47;
   s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.4, rectRadius: 0.08, fill: { color: AMBER, transparency: i * 11 }, line: { type: "none" }, objectName: "Embudo " + n });
   txt(s, [{ text: n + "  ", options: { bold: true } }, { text: t }], { x, y, w, h: 0.4, fontSize: 14, color: BG, align: "center", valign: "middle" }); });
s.addNotes("Lo mido con un indicador por pieza: el CTR del post, la conversión de la landing y los clics a reservar del email. Si llego a 40.000 personas, con un 1,5 % son 600 visitas; con un 25 %, 150 suscriptores; un 20 % hace clic para reservar, unos 30, y de esos unos 20 completan la reserva.");

// 10 · Cierre
s = pres.addSlide({ masterName: "PORTADA", sectionTitle: "Medición y cierre" });
s.addText("UN MENSAJE · TRES PIEZAS · UN RECORRIDO", { placeholder: "eyebrow" });
s.addText([{ text: "Gracias.", options: { breakLine: true } }, { text: "¿Preguntas?", options: { italic: true, color: AMBER } }], { placeholder: "title" });
s.addText([{ text: "La campaña funcionando:", options: { breakLine: true } },
  { text: "jnnddzzz.github.io/mejorate-campana/campana", options: { color: FG, bold: true, breakLine: true, hyperlink: { url: "https://jnnddzzz.github.io/mejorate-campana/campana/" } } },
  { text: "Jano Arribas Díaz · @jjn.dzz" }], { placeholder: "body" });
s.addImage({ path: im("jano-0412.png"), x: 9.0, y: 0.5, w: 6.5 * 0.55, h: 6.5, altText: "Jano con chaqueta de cuero y gorra estampada", objectName: "Foto de cierre" });
s.addNotes("Un mensaje, tres piezas y un solo recorrido: del post a la reserva. Si hay tiempo, enseño la web de la campaña y pruebo el formulario en directo. Gracias.");

(async () => { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log("ok", OUT); })();
