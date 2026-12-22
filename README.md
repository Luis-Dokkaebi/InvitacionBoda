# InvitacionBoda

Invitación de boda interactiva (React + Tailwind CSS + Lucide) con confirmación de asistencia guardada en Google Sheets.

## Flujo

1. **Libro de cuentos animado** (`src/story/`): 9 páginas con paso de página 3D, ilustraciones que se dibujan solas (GSAP + DrawSVG) y corazones flotando. Se avanza con swipe, flechas o teclado; "Saltar historia" va directo a la confirmación. La página 7 ("Toma nota") recuerda traer chelas y que no hay acompañantes extra. La página 8 ("Confirma tu Asistencia") y el botón "Confirmar" de la última página abren el formulario.
2. Formulario: nombre, ¿asistirá? y mensaje opcional (invitación personal, sin acompañantes).
3. Respuesta final (confirmada / no asistirá).

Cada confirmación llega a `api/rsvp.js` (función serverless de Vercel), que la valida y la reenvía a un Web App de Google Apps Script (`apps-script/Code.gs`), el cual agrega una fila a la hoja **Confirmaciones**.

## Configuración de Google Sheets

1. Crea una hoja nueva en Google Sheets (por ejemplo, "Invitados boda").
2. Menú **Extensiones > Apps Script**. Borra el contenido y pega `apps-script/Code.gs`.
3. Cambia `SECRET` por una frase larga y aleatoria. Guarda.
4. **Implementar > Nueva implementación > Tipo: Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
5. Autoriza los permisos y copia la URL que termina en `/exec`.

Si después cambias el script, usa **Implementar > Gestionar implementaciones > Editar > Versión: nueva** para conservar la misma URL.

## Despliegue en Vercel

1. En vercel.com: **Add New > Project** e importa este repositorio de GitHub.
2. Vercel detecta Vite automáticamente (build `npm run build`, salida `dist`).
3. En **Environment Variables** agrega:
   - `RSVP_SCRIPT_URL` = la URL `/exec` de Apps Script
   - `RSVP_SECRET` = la misma frase que pusiste en `SECRET`
4. **Deploy**. Si agregas las variables después del primer despliegue, haz **Redeploy**.

## Desarrollo local

```bash
npm install
npm run dev      # solo interfaz; /api/rsvp no existe con Vite
```

Para probar también la función:

```bash
npx vercel dev
```

### Personalizar el cuento

- Textos (fecha, salón, hora, obsequios, etc.): `src/story/content.js`.
- Ubicación del salón: `venue.map` en `src/story/content.js`. El botón "Cómo llegar" (página 5 y pantalla de gracias) abre Google Maps; también ofrece Waze y Apple Maps, que buscan `address` (o el punto exacto si llenas `lat` y `lng`).
- Música de fondo: `public/musica.m4a`. Empieza al tocar "Abrir invitación" (los navegadores no permiten sonido sin un toque), sigue durante la confirmación y se puede silenciar con el botón de bocina.
- Foto de la contraportada: copia la imagen a `public/foto.jpg`. Si no existe, aparece una ilustración en su lugar.
- Ilustraciones: `src/story/illustrations.jsx`. Para usar tus propios SVG conserva la clase `draw-svg` y usa trazos sin relleno; los rellenos que aparecen al final llevan `fill-reveal`.
- Tiempos de animación de cada página: funciones `build*` en `src/story/pages.jsx`.
