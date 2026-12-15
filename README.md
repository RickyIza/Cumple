# Feliz cumpleaños, mi amor ❤️

Una experiencia de cumpleaños interactiva, responsive y estática construida con React, TypeScript, Vite, Tailwind CSS, Motion y Lucide. Identidad dark romantic, panda ilustrado en SVG local, detalles dorados y contenido personalizable.

## Requisitos

- Node.js 20 o superior
- npm

## Instalar y ejecutar

```bash
npm install
npm run dev
```

Validar y generar la versión de producción:

```bash
npm run lint
npm run build
npm run preview
```

Pruebas de recorrido y responsive con Playwright/Chromium:

```bash
npx playwright install chromium
npm run test:e2e
```

Las capturas de las secciones para cada viewport se guardan bajo `test-results/audit/` (carpeta ignorada por Git).

## Personalización

Edita `src/config/birthday.ts` para cambiar nombre, apodo, edad, fecha, remitente, textos, carta y deseos del jardín. La música está desactivada por defecto: coloca un MP3 en `public/audio/` y cambia `music.enabled` a `true` (con `src` apuntando al archivo). El control aparece solo cuando se habilita y nunca reproduce automáticamente.

Las rutas de imágenes opcionales pueden agregarse en `photos` y guardar los archivos dentro de `public/images/`. El panda, el favicon (`public/images/panda.svg`) y la imagen de vista previa (`public/images/og-birthday.svg`) son recursos locales originales. La experiencia funciona completamente sin imágenes ni audio.

## Publicar

En Vercel o Netlify, importa el repositorio y usa:

- Build command: `npm run build`
- Output directory: `dist`

No requiere backend, variables de entorno ni servicios de pago. Incluye metadatos Open Graph básicos para compartir por WhatsApp.

## GitHub Pages

El workflow `.github/workflows/deploy.yml` compila y publica el sitio automáticamente al hacer push a `main`. Sube el proyecto a un repositorio GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente. La configuración de Vite ajusta automáticamente la ruta base para repositorios de proyecto y repositorios `usuario.github.io`.

Al completar la acción aparecerá el enlace en la pestaña **Actions** y en **Settings → Pages**. GitHub Pages puede tardar unos minutos en activarlo.

## Código QR

Después de publicar, copia la URL final y pégala en un generador de QR gratuito. Prueba el QR con la cámara del teléfono antes de compartirlo. No hay ningún enlace publicado desde este proyecto.
