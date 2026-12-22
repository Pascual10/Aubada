# Aubada — proyecto base

Web ficticia de restaurante para proyecto académico. React + Vite, responsive y sin backend.

## Incluye
- Inicio / landing
- Sobre nosotros
- Carta con platos y precios ficticios
- Reservas demo: selección de fecha, personas y horarios; lunes cerrado y algunos horarios de ejemplo completos
- Confirmación visual sin guardar ni enviar datos

## Ejecutar en local
Necesitas Node.js instalado.

```bash
npm install
npm run dev
```

Vite mostrará la dirección local en consola.

## Generar versión de producción
```bash
npm run build
npm run preview
```

## Publicar en GitHub Pages
1. Sube el contenido de esta carpeta a un repositorio GitHub.
2. En `vite.config.js`, cambia `base: '/'` por `base: '/NOMBRE-DEL-REPOSITORIO/'`.
3. En GitHub, entra en **Settings → Pages** y elige **GitHub Actions** como método de despliegue.
4. Añade un workflow de Vite/Static Site o usa el asistente de Pages para configurar build con `npm ci`, `npm run build` y publicar la carpeta `dist`.
5. Al publicar, comparte la URL de Pages o genera un QR con ella.

## Personalización
- Datos del restaurante, carta, horarios y capacidad demo: `src/data.js`
- Páginas y comportamiento: `src/App.jsx`
- Diseño responsive: `src/styles.css`

## Limitaciones deliberadas
Las reservas son una simulación del lado del navegador. No se almacenan, no bloquean plazas entre visitantes y no se envían al restaurante. Las imágenes actuales son recursos remotos de Unsplash; se pueden cambiar por fotos locales.
