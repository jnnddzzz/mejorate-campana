/**
 * Acierta a la primera · Suscriptores
 * Pega todo este archivo en la hoja «Acierta a la primera · Suscriptores»
 * → Extensiones → Apps Script (Código.gs). Pasos completos en campana/ACTIVAR-EMAIL.md.
 *
 * Cada vez que alguien se apunta en la web de la campaña:
 *  1. Guarda en la hoja: fecha, nombre, correo, qué quiere mejorar, consentimiento y de dónde viene (UTM).
 *  2. Le envía AL MOMENTO, desde tu Gmail, el email de bienvenida con la guía de los 7 trucos
 *     (la plantilla se lee de la web: campana/email-plantilla.html).
 *  3. El enlace «Darme de baja» del email funciona: marca «Baja» en la hoja y no se le vuelve a escribir.
 *
 * Protecciones: no envía dos veces al mismo correo en 24 h, como mucho MAX_DIA emails al día
 * (Gmail gratis permite unos 100) e ignora a los robots que rellenan el campo oculto.
 */

// ----- Ajustes -----
const PLANTILLA = "https://jnnddzzz.github.io/mejorate-campana/campana/email-plantilla.html";
const REMITENTE = "Jano de jjn.dzz";
const MAX_DIA = 80;
const MEJORAS = ["Ropa", "Colores", "Pelo y barba", "Todo"];
const COLS = ["Fecha", "Nombre", "Email", "Mejora", "Consentimiento", "Estado",
  "Origen (utm_source)", "Medio (utm_medium)", "Campaña (utm_campaign)", "Contenido (utm_content)"];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.web) return json_({ ok: true }); // campo trampa: solo lo rellenan los robots
  const nombre = String(p.nombre || "").trim().slice(0, 60);
  const email = String(p.email || "").trim().toLowerCase().slice(0, 120);
  const mejora = MEJORAS.includes(p.mejora) ? p.mejora : "Todo";
  if (!nombre || !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email) || p.consentimiento !== "Sí") {
    return json_({ ok: false, error: "datos" });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = hoja_();
    const filas = sheet.getDataRange().getValues();
    const ahora = new Date();
    const previa = filas.slice(1).reverse().find(f => String(f[2]).toLowerCase() === email);
    const reciente = previa && previa[0] instanceof Date && (ahora - previa[0]) < 24 * 3600 * 1000;

    let estado;
    if (reciente) estado = "Repetido (no se reenvía en 24 h)";
    else if (!cupo_()) estado = "Pendiente (límite diario)";
    else {
      try { enviar_(nombre, email, mejora); estado = "Guía enviada"; }
      catch (err) { estado = "Error al enviar: " + err.message; }
    }
    sheet.appendRow([ahora, nombre, email, mejora, "Sí", estado,
      p.utm_source || "", p.utm_medium || "", p.utm_campaign || "", p.utm_content || ""]);
    return json_({ ok: true, estado });
  } finally {
    lock.releaseLock();
  }
}

/** Enlace «Darme de baja» del email. */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.accion === "baja" && p.email && p.t === firma_(p.email)) {
    const sheet = hoja_();
    const datos = sheet.getDataRange().getValues();
    datos.forEach((f, i) => { if (i && String(f[2]).toLowerCase() === p.email.toLowerCase()) sheet.getRange(i + 1, 6).setValue("Baja"); });
    return pagina_("Te has dado de baja", "No te volveré a escribir. Si cambias de idea, puedes apuntarte otra vez en la web.");
  }
  return pagina_("jjn.dzz", "Todo en orden.");
}

/** ▶ Ejecútala una vez a mano: pide los permisos y te manda el email de prueba a ti. */
function probar() {
  hoja_();
  const yo = Session.getEffectiveUser().getEmail();
  enviar_("Jano", yo, "Ropa");
  Logger.log("Email de prueba enviado a " + yo);
}

/** Si alguno quedó «Pendiente (límite diario)», ejecútala al día siguiente para enviarle la guía. */
function enviarPendientes() {
  const sheet = hoja_();
  sheet.getDataRange().getValues().forEach((f, i) => {
    if (i && String(f[5]).indexOf("Pendiente") === 0 && cupo_()) {
      enviar_(f[1], f[2], f[3]);
      sheet.getRange(i + 1, 6).setValue("Guía enviada");
    }
  });
}

// ----- Internas -----
function enviar_(nombre, email, mejora) {
  const html = UrlFetchApp.fetch(PLANTILLA).getContentText()
    .replace(/<!--[\s\S]*?-->/g, "")
    .split("{$name}").join(esc_(nombre))
    .split("{$mejora}").join(esc_(mejora))
    .split("{$unsubscribe}").join(ScriptApp.getService().getUrl() + "?accion=baja&email=" + encodeURIComponent(email) + "&t=" + firma_(email));
  const texto = "Hola, " + nombre + ". Gracias por apuntarte.\n\n" +
    "Aquí tienes tu guía con los 7 trucos para dejar de devolver ropa:\n" +
    "https://jnnddzzz.github.io/mejorate-campana/campana/guia.html?utm_source=email&utm_medium=email&utm_campaign=acierta&utm_content=bienvenida_guia\n\n" +
    "Y de regalo, una videollamada gratis de 20 minutos:\n" +
    "https://jnnddzzz.github.io/mejorate/?utm_source=email&utm_medium=email&utm_campaign=acierta&utm_content=bienvenida_reserva#reservar\n\n" +
    "Jano · jjn.dzz";
  GmailApp.sendEmail(email, nombre + ", tu guía para acertar a la primera ya está aquí", texto, { htmlBody: html, name: REMITENTE });
}

function hoja_() {
  const sheet = SpreadsheetApp.getActive().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(COLS);
  return sheet;
}

function cupo_() {
  const props = PropertiesService.getScriptProperties();
  const hoy = Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd");
  const n = props.getProperty("dia") === hoy ? Number(props.getProperty("n") || 0) : 0;
  if (n >= MAX_DIA) return false;
  props.setProperties({ dia: hoy, n: String(n + 1) });
  return true;
}

function firma_(email) {
  const props = PropertiesService.getScriptProperties();
  let clave = props.getProperty("clave");
  if (!clave) { clave = Utilities.getUuid(); props.setProperty("clave", clave); }
  const b = Utilities.computeHmacSha256Signature(String(email).toLowerCase(), clave);
  return Utilities.base64EncodeWebSafe(b).slice(0, 16);
}

function esc_(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function pagina_(titulo, texto) {
  return HtmlService.createHtmlOutput(
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<div style="font-family:Arial,sans-serif;max-width:480px;margin:60px auto;padding:0 20px;text-align:center">' +
    '<h1 style="font-family:Georgia,serif;font-weight:400">' + esc_(titulo) + '</h1><p>' + esc_(texto) + '</p>' +
    '<p><a href="https://jnnddzzz.github.io/mejorate-campana/campana/" style="color:#b9771f">Volver a la web</a></p></div>'
  ).setTitle(titulo);
}
