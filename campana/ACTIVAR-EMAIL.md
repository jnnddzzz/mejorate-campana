# Activar el envío automático de la guía (5 minutos)

Ahora mismo la web **ya recoge los datos**: cada alta te llega a tu correo por Formspree con el asunto «Nuevo suscriptor (guía)».
Con estos pasos, además, **a cada persona que se apunte le llegará al momento el email con la guía de los 7 trucos**, enviado desde tu Gmail, y quedará apuntada en una hoja de Google.

## Pasos
1. Abre en tu Drive la hoja **«Acierta a la primera · Suscriptores»** (ya está creada, con las columnas puestas):
   https://docs.google.com/spreadsheets/d/16Odw9ueydNRHjM-4Cg3YB9aHA71YUjdPP14pl7sI3zY/edit
2. Menú **Extensiones → Apps Script**.
3. Borra lo que haya en `Código.gs` y pega **todo** el contenido de `apps-script/Suscriptores.gs` (está en GitHub: https://github.com/jnnddzzz/mejorate-campana/blob/main/apps-script/Suscriptores.gs → botón «Copy raw file»). Pulsa 💾 Guardar.
4. Arriba, en el desplegable de funciones, elige **`probar`** y pulsa **▶ Ejecutar**.
   - Te pedirá permisos: «Revisar permisos» → elige tu cuenta → «Configuración avanzada» → «Ir a … (no seguro)» → «Permitir». (Sale así porque el script es tuyo y no está verificado por Google; es normal).
   - Te llegará a tu Gmail el email de bienvenida de prueba. Si te llega, todo funciona.
5. Botón azul **Implementar → Nueva implementación** → ⚙️ tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
   - Pulsa **Implementar** y copia la **URL de la aplicación web** (acaba en `/exec`).
6. **Pásame esa URL** y la pongo en la web (o pégala tú en `campana/index.html`, en `altas: ""`).

## Qué hace después, solo
- Cada alta → fila nueva en la hoja (fecha, nombre, correo, qué quiere mejorar, consentimiento, estado y de dónde viene: Instagram, bio, story…).
- Envía el email con su nombre en el asunto y el enlace a la guía y a la videollamada. Columna **Estado** = «Guía enviada».
- El enlace «Darme de baja» del email funciona: pone «Baja» en la hoja.
- Protecciones: no reenvía al mismo correo en 24 h, máximo 80 emails al día (Gmail gratis permite unos 100) y un campo oculto que frena a los robots.
- Si un día se pasa del límite, quedan como «Pendiente»: al día siguiente ejecuta `enviarPendientes`.
