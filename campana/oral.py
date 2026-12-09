# Genera parte-oral.html desde PREPARACION-ORAL.md (después: node campana/export.js crea parte-oral.pdf).
import sys; # Requiere: pip install markdown
import markdown
src = open(__import__("os").path.join(__import__("os").path.dirname(__file__), "PREPARACION-ORAL.md"), encoding="utf-8").read()
import re
lines = src.split("\n"); out = []
for k, l in enumerate(lines):
    is_list = re.match(r"^(\s*[-*] |\d+\. )", l)
    prev = out[-1] if out else ""
    if is_list and prev.strip() and not re.match(r"^(\s*[-*] |\d+\. )", prev) and not prev.startswith("|"):
        out.append("")
    out.append(l)
src = "\n".join(out)
body = markdown.markdown(src, extensions=["tables"])
body = re.sub(r"<p><strong>(\d+\. ¿[^<]*)</strong>", r'<p class="q"><strong>\1</strong></p><p>', body)
html = """<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Parte oral · Acierta a la primera · Jano Arribas Díaz</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  /* Generado desde PREPARACION-ORAL.md. Pensado para leer en pantalla e imprimir (A4). */
  @page { size: A4; margin: 16mm 15mm 18mm; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #faf8f4; color: #1b1814; font-family: Inter, system-ui, sans-serif; font-size: 10.5pt; line-height: 1.55; -webkit-font-smoothing: antialiased; }
  main { max-width: 820px; margin: 0 auto; padding: 36px 22px 60px; }
  .cover { background: #dea049; color: #140d04; border-radius: 18px; padding: 28px 30px; margin-bottom: 26px; }
  .cover small { font-family: "JetBrains Mono", monospace; font-size: 8.5pt; letter-spacing: .14em; text-transform: uppercase; }
  h1 { font-family: "Instrument Serif", Georgia, serif; font-weight: 400; font-size: 34pt; line-height: 1; margin: 8px 0 12px; letter-spacing: -.01em; }
  .cover p { margin: 4px 0; }
  h2 { font-family: "Instrument Serif", Georgia, serif; font-weight: 400; font-size: 22pt; line-height: 1.05; margin: 30px 0 10px; padding-top: 12px; border-top: 2px solid #1b1814; break-after: avoid; }
  h3 { font-family: "JetBrains Mono", monospace; font-weight: 500; font-size: 10pt; letter-spacing: .14em; text-transform: uppercase; color: #a8661a; margin: 22px 0 8px; break-after: avoid; }
  p { margin: 6px 0; }
  p.q { margin-top: 16px; padding: 9px 12px; background: #1b1814; color: #fff; border-radius: 10px; break-after: avoid; } p.q strong { font-weight: 600; } p:empty { display: none; }
  ul, ol { margin: 6px 0 8px; padding-left: 20px; }
  li { margin: 3px 0; }
  li::marker { color: #c0802c; }
  blockquote { margin: 10px 0; padding: 12px 16px; border-left: 3px solid #dea049; background: #f1e6d4; border-radius: 0 12px 12px 0; font-size: 11pt; }
  blockquote p { margin: 0; }
  table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 9.5pt; break-inside: avoid; }
  th { text-align: left; background: #1b1814; color: #fff; font-weight: 600; padding: 7px 9px; }
  td { padding: 7px 9px; border-bottom: 1px solid #e2dbcf; vertical-align: top; }
  tr:nth-child(even) td { background: #f3eee5; }
  code { font-family: "JetBrains Mono", monospace; font-size: 9pt; background: #efe6d6; padding: 1px 5px; border-radius: 4px; }
  em { font-style: italic; }
  .foot { margin-top: 34px; font-size: 9pt; color: #7a7268; text-align: center; }
  @media print { body { background: #fff; } main { padding: 0; } .cover { -webkit-print-color-adjust: exact; print-color-adjust: exact; } th, tr:nth-child(even) td, blockquote, p.q { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style></head><body><main>
""" + body.replace("<h1>", '<header class="cover"><small>Marketing Digital · Proyecto 1X02</small><h1>', 1).replace("</h1>", "</h1>", 1) + """
</main></body></html>"""
# close the cover after the intro paragraphs (before first h2)
i = html.index("<h2>")
html = html[:i] + "</header>\n" + html[i:]
open(__import__("os").path.join(__import__("os").path.dirname(__file__), "parte-oral.html"), "w", encoding="utf-8").write(html)
print("ok")
