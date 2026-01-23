# Proyecto React con Tailwind CSS

Este es un proyecto React moderno configurado con Vite y Tailwind CSS.

## Características

- ⚡ **Vite** - Herramienta de construcción rápida y moderna
- ⚛️ **React 19** - Última versión de React
- 🎨 **Tailwind CSS** - Framework de CSS utility-first
- 🔥 **HMR** - Hot Module Replacement para desarrollo rápido

## Instalación

```bash
npm install
```

## Desarrollo

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173/`

## Construcción

Para construir la aplicación para producción:

```bash
npm run build
```

## Vista previa

Para ver la construcción de producción localmente:

```bash
npm run preview
```

## Linting

Para verificar la calidad del código:

```bash
npm run lint
```

## Estructura del Proyecto

```
src/
├── App.jsx          # Componente principal
├── App.css          # Estilos de la aplicación
├── index.css        # Estilos globales (con directivas de Tailwind)
├── main.jsx         # Punto de entrada
└── assets/          # Recursos estáticos
```

## Configuración

### Tailwind CSS

El archivo `tailwind.config.js` contiene la configuración de Tailwind CSS. Puedes personalizar temas, colores y extensiones aquí.

### PostCSS

El archivo `postcss.config.js` incluye Tailwind CSS y Autoprefixer para procesar los estilos CSS.

## Próximos pasos

1. Personaliza los colores y temas en `tailwind.config.js`
2. Crea nuevos componentes en la carpeta `src/components`
3. Añade más funcionalidad a tu aplicación
4. Explora la [documentación de Tailwind CSS](https://tailwindcss.com/docs)

## Licencia

MIT
