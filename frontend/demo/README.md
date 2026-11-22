# Volt — Demo pública de entrenamiento

**Demo pública:** [Probar Volt](https://volt-demo-santiago.pages.dev/)

Esta demo vive en `frontend/demo` dentro del [repositorio oficial de Volt](https://github.com/santiruiziriba-sketch/volt). La aplicación completa está en `frontend/` y el servidor en `backend/`.

Volt es una aplicación desarrollada con React que permite generar rutinas según el objetivo, nivel, cantidad de días de entrenamiento y equipamiento disponible.

Esta versión pública es una demo sin inicio de sesión. Usa un catálogo local de ejercicios de muestra para poder probar el generador sin claves, servicios externos ni un servidor backend.

## Funcionalidades

- Generación de rutinas según las preferencias elegidas.
- Filtros por objetivo, nivel de experiencia y equipamiento.
- Almacenamiento de la rutina generada en el navegador.
- Preloader y manejo de estados vacíos.
- Navegación mediante React Router y componente modal reutilizable.
- Diseño responsive.

## Tecnologías

- React y Vite
- JavaScript
- React Router
- CSS

## Ejecución local

```bash
npm install
npm run dev
```

Para generar el sitio estático de producción:

```bash
npm run build
```

La carpeta `dist` contiene los archivos listos para alojar como sitio estático.
