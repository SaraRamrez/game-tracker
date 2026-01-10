# Game Tracker — Frontend
Frontend React + Vite para Game Tracker.

## Requisitos
- Node.js 18+

## Instalación
Desde la carpeta `frontend/`:

```bash
npm install
```

## Desarrollo
Arranca el servidor de desarrollo:

```bash
npm run dev
```

Por defecto Vite abre en `http://localhost:5173`.

## Conexión con el backend
- El frontend llama al backend usando la URL configurada en [frontend/src/api.js](frontend/src/api.js). Actualmente:

```js
const API_URL = "http://localhost:5000/api";
```

- Asegúrate de tener el backend corriendo en `http://localhost:5000` (ver [backend/README.md](../backend/README.md)).

### Opción (recomendada) con proxy de Vite
Puedes evitar URLs absolutas y CORS configurando un proxy en [frontend/vite.config.js](frontend/vite.config.js). Ejemplo:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
	plugins: [react()],
	server: {
		proxy: {
			'/api': {
				target: 'http://localhost:5000',
				changeOrigin: true,
			},
		},
	},
})
```

Luego, en [frontend/src/api.js](frontend/src/api.js), usa una ruta relativa:

```js
const API_URL = "/api";
```

Si quieres, puedo aplicar esta configuración automáticamente.

## Build y preview

```bash
# Compilar
npm run build

# Servir el build para comprobar
npm run preview
```

## Problemas comunes
- **CORS o 404 al llamar API:** revisa que el backend esté activo en `http://localhost:5000` o configura el proxy de Vite como arriba.
- **Puerto ocupado:** cambia el puerto de Vite con `--port` o en la config (`server.port`).
- **Variables de entorno:** si prefieres usar `VITE_API_URL`, puedo adaptar el código a `import.meta.env.VITE_API_URL`.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
