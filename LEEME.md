# BóvedaJA · jafloresmtz (MVP v1.0)

**BóvedaJA** («Bóveda de Enlaces») es tu página personal de enlaces, al estilo de Linktree, hecha con HTML, CSS y un poco de JavaScript. No necesita servidor, Python ni instalar nada.

## Verla en tu PC
Haz doble clic en `index.html` y se abre en tu navegador.

## Cambiar textos y enlaces
Todo se edita en **`js/datos.js`** (ábrelo con el Bloc de notas o con VS Code):

- **Libros:** pega el enlace directo de Amazon en `url`. Mientras esté vacío, el botón abre una búsqueda del libro en Amazon.
- **Ebooks de Hotmart:** pega en `url` el enlace de venta de cada uno (Hotmart → Productos → el ebook → Enlaces). Mientras esté vacío, la tarjeta se ve sin botón de compra. Las portadas salen de `Proyecto Creacion d Ebooks\ebooks\*\venta\portada.jpg`.
- **IA y productividad** (`ebooksIA`): Claude AI desde Cero y Vibe Coding 2026, separados de los de ciberseguridad. Pega su enlace en `url`; si consigues su portada, guárdala en `img/ebooks/` y escribe su ruta en `icono`.
- **Enlace destacado:** cuando tengas tu página de autor de Amazon (Author Central), pégala en `destacado.url`.
- **WhatsApp:** escribe tu número en `numero`, con lada y sin espacios (por ejemplo `5219621234567`). Vacío = no se muestra.
- **¿Qué cocino hoy?:** cuando esté publicada, pega su dirección en `url` y la etiqueta "Próximamente" se cambia sola por un enlace.
- **Apps** (Joseant Scan y Guardián WiFi): mientras no tengan enlace, al tocar la tarjeta se abre una galería con las capturas de `capturas`. Cuando publiques en Google Play, pega el enlace de la Play Store en `url` y la tarjeta llevará directo a la tienda. Iconos y capturas en `img/apps/`.
- **Ocultar algo sin borrarlo:** `visible: false`.
- Después de guardar, recarga el navegador (F5).

## Estructura
```
index.html        la página
css/estilos.css   el diseño (marca jafloresmtz)
js/datos.js       TUS DATOS: lo único que necesitas editar
js/app.js         construye la página a partir de datos.js
js/firma.js       huevo de pascua FirmaDev
img/              foto, portadas y logos
favicon.svg       icono de BóvedaJA (pestaña y logo de arriba a la izquierda)
favicon-32.png    el mismo icono en PNG, para cualquier navegador
apple-touch-icon.png  icono al guardar la página en la pantalla de inicio del celular
icono-512.png     icono en grande, por si lo necesitas para redes o presentaciones
```

## FirmaDev (huevo de pascua)
- Código Konami: ↑ ↑ ↓ ↓ ← → ← → B A
- `Ctrl+Shift+J` (en Chrome, ese atajo también abre la consola de desarrollador; el Konami no tiene ese problema)
- 7 clics seguidos en `BóvedaJA v1.0`, al pie de la página (también con toques en el celular)

## Publicar (cuando lo decidas)
Sube la carpeta completa a Cloudflare Pages o GitHub Pages (los dos son gratis). Al publicar, cambia en `index.html` la línea `og:image` por la dirección completa de tu foto, para que se vea la vista previa en WhatsApp.
