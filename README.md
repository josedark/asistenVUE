# asistenVUE

Aplicación Vue 3 sencilla con:

- Login sin backend
- Dashboard de asistencias
- Lista de asistencia editable

## Instalación

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

## Construir para producción

```bash
npm run build
```

## Estructura principal

- `src/App.vue` - diseño principal y navegación
- `src/router/index.js` - rutas y guardias de autenticación
- `src/store.js` - estado compartido de usuario y asistencias
- `src/views/LoginView.vue` - formulario de acceso
- `src/views/DashboardView.vue` - panel de resúmenes
- `src/views/AttendanceListView.vue` - lista y añadido de registros
