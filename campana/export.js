// Genera las imágenes de la campaña con el Chromium de Playwright:
//   node campana/export.js
// - redes/*.png: piezas de Instagram a tamaño real (1080×1350 y 1080×1920)
// - img/*.png: capturas de la landing (móvil) y del email para la presentación
// - presentacion.pdf: la presentación en PDF (16:9)
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");

const dir = __dirname;
const root = path.join(dir, "..");
const url = f => "file://" + path.join(dir, f);
const PAGES = "https://jnnddzzz.github.io/mejorate-campana/";

(async () => {
  const browser = await chromium.launch();
  fs.mkdirSync(path.join(dir, "img"), { recursive: true });

  // 1 · Piezas de Instagram
  const p = await browser.newPage({ viewport: { width: 1200, height: 1000 } });
  await p.goto(url("redes/piezas.html"));
  await p.evaluate(() => document.fonts.ready);
  for (const id of ["post-1", "post-2", "post-3", "story"]) {
    await p.locator("#" + id).screenshot({ path: path.join(dir, "redes", id + ".png") });
  }

  // 1b · Simulación en el móvil (perfil, post, story y bandeja de correo)
  const sim = await browser.newPage({ viewport: { width: 1800, height: 1000 }, deviceScaleFactor: 2 });
  await sim.goto(url("redes/simulacion.html"));
  await sim.evaluate(() => document.fonts.ready);
  await sim.waitForTimeout(300);
  for (const id of ["sim-perfil", "sim-post", "sim-story", "sim-bandeja"]) {
    await sim.locator("#" + id).screenshot({ path: path.join(dir, "img", id + ".png") });
  }

  // 2 · Landing en el móvil (arriba y formulario) y gracias
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(url("landing.html"));
  await m.evaluate(() => document.fonts.ready);
  await m.screenshot({ path: path.join(dir, "img", "landing-movil-1.png") });
  await m.locator("#form-card").scrollIntoViewIfNeeded();
  await m.evaluate(() => document.querySelector("#form-card").scrollIntoView({ block: "start" }));
  await m.waitForTimeout(400);
  await m.screenshot({ path: path.join(dir, "img", "landing-movil-2.png") });

  // 3 · Email (las imágenes apuntan a GitHub Pages: se sirven desde el disco)
  const e = await browser.newPage({ viewport: { width: 680, height: 900 }, deviceScaleFactor: 2 });
  await e.route(PAGES + "**", r => {
    const f = path.join(root, decodeURI(new URL(r.request().url()).pathname.replace("/mejorate-campana/", "")));
    fs.existsSync(f) ? r.fulfill({ path: f }) : r.continue();
  });
  await e.goto(url("email.html"));
  await e.evaluate(() => { document.body.innerHTML = document.body.innerHTML.replaceAll("{$name}", "Álex").replaceAll("{$mejora}", "Ropa"); });
  await e.waitForTimeout(500);
  await e.evaluate(() => document.fonts.ready);
  await e.screenshot({ path: path.join(dir, "img", "email.png"), fullPage: true });

  // 4 · Presentación en PDF
  if (fs.existsSync(path.join(dir, "presentacion.html"))) {
  const s = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await s.goto(url("presentacion.html?print"));
  await s.evaluate(() => document.fonts.ready);
  await s.waitForTimeout(600);
  await s.pdf({ path: path.join(dir, "presentacion.pdf"), width: "1920px", height: "1080px", printBackground: true });
  }

  // 5 · Parte oral en PDF (A4)
  const o = await browser.newPage();
  await o.goto(url("parte-oral.html"));
  await o.evaluate(() => document.fonts.ready);
  await o.waitForTimeout(400);
  await o.pdf({ path: path.join(dir, "parte-oral.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: "<span></span>",
    footerTemplate: '<div style="width:100%;font-size:8px;color:#888;text-align:center;font-family:Inter,sans-serif">Parte oral · Acierta a la primera · <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });

  await browser.close();
  console.log("Listo");
})();
