# Proyecto Web - Afrocaucana de Aguas

## 📋 Descripción General

Sitio web institucional moderno para Afrocaucana de Aguas S.A.S. E.S.P., empresa de servicios públicos domiciliarios, desarrollado con React, Vite y Tailwind CSS.

## 🎨 Paleta de Colores Institucionales

### Colores Principales
- **Azul Primario**: `#0ea5e9` - Color corporativo principal (confianza, agua)
  - Variantes: `#0284c7`, `#075985`, `#0c3d66`
- **Rojo/Naranja Secundario**: `#ef4444` - Énfasis y alertas
  - Variantes: `#dc2626`, `#b91c1c`, `#991b1b`
- **Verde Acento**: `#22c55e` - Sustentabilidad ambiental
  - Variantes: `#16a34a`, `#15803d`, `#166534`
- **Neutros**: Grises desde `#f9fafb` a `#111827`

### Uso de Colores
- **Navbar y Hero**: Gradiente azul primario
- **Botones principales**: Azul primario
- **Alertas y énfasis**: Rojo secundario
- **Éxito y ambiental**: Verde acento
- **Fondos**: Neutros blanco y gris claro

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Navbar.jsx         # Barra de navegación responsive
│   └── Footer.jsx          # Pie de página con contacto
├── pages/
│   ├── Home.jsx            # Página de inicio (Hero + Servicios)
│   ├── QuienesSomos.jsx    # Información empresarial
│   ├── Servicios.jsx       # Detalle de servicios y trámites
│   └── Contacto.jsx        # Formulario de contacto
├── App.jsx                 # Router principal
├── App.css                 # Estilos globales
├── main.jsx                # Punto de entrada
└── index.css               # Importación de Tailwind
```

## 🛣️ Rutas Disponibles

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | Home | Página de inicio con presentación |
| `/quienes-somos` | QuienesSomos | Información de la empresa |
| `/servicios` | Servicios | Detalle de servicios y trámites |
| `/contacto` | Contacto | Formulario de contacto |

## 🎯 Secciones por Página

### 1. Página de Inicio (Home)
- **Hero Section**: Presentación con gradiente azul
- **Servicios**: Tarjetas de Acueducto, Alcantarillado y Aseo
- **Stats**: Números destacados (15+ años, 5K+ usuarios, 24/7)
- **CTA**: Llamada a la acción

### 2. Quiénes Somos
- **Información**: Historia y datos institucionales
- **Misión, Visión y Valores**: Tarjetas informativas
- **Compromiso**: Estadísticas de excelencia

### 3. Servicios
- **Servicios Principales**: Detalles de cada servicio
- **Trámites y Procesos**: Procedimientos (Toma de lectura, Facturación, Suspensión)
- **Compromiso de Calidad**: Garantías y certificaciones

### 4. Contacto
- **Información de Contacto**: Teléfono, email, ubicación, horarios
- **Formulario**: Campos para nombre, email, teléfono, asunto y mensaje
- **Mapa**: Placeholder para integración de Google Maps

## 💻 Componentes Reutilizables

### Navbar
- Logo con infobox
- Menú responsive (desktop y mobile)
- Links a todas las rutas

### Footer
- Información de contacto
- Ubicación
- Redes y contacto
- Derechos de autor

## 📱 Características de Responsive Design

- Mobile first approach
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px)
- Navbar con menú hamburgador en móviles
- Grid responsivo en servicios
- Formulario optimizado para todos los tamaños

## 🎨 Configuración de Tailwind

### Extensiones Personalizadas
```javascript
colors: {
  primary: { 50-900 },     // Azul corporativo
  secondary: { 50-900 },   // Rojo/Naranja
  accent: { 50-900 },      // Verde
  neutral: { 50-900 }      // Grises
}
```

### Font Family
```javascript
fontFamily: {
  sans: ['Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif']
}
```

## 📦 Dependencias Principales

- **react**: Framework de interfaz
- **react-router-dom**: Enrutamiento
- **vite**: Empaquetador y servidor de desarrollo
- **tailwindcss**: Framework CSS
- **@tailwindcss/postcss**: PostCSS plugin de Tailwind v4
- **lucide-react**: Librería de iconos

## 🚀 Comandos Disponibles

```bash
npm run dev      # Iniciar servidor de desarrollo
npm run build    # Compilar para producción
npm run preview  # Vista previa de producción
npm run lint     # Verificar calidad de código
```

## 🔧 Configuración de Archivos

### `tailwind.config.js`
Configuración de Tailwind con colores personalizados institucionales.

### `postcss.config.cjs`
Configuración de PostCSS con soporte para Tailwind v4.

### `vite.config.js`
Configuración de Vite con plugin React.

## 📝 Notas de Implementación

### Colores
Todos los colores están configurados en `tailwind.config.js` bajo las clases `primary`, `secondary`, `accent` y `neutral`.

### Iconos
Se utiliza `lucide-react` para todos los iconos del proyecto. Importar según sea necesario: `import { NombreIcono } from 'lucide-react'`

### Formulario de Contacto
Actualmente es un formulario de demostración. Para enviar emails, integrar con un servicio como:
- Formspree
- EmailJS
- Backend personalizado

### Mapa
Reemplazar placeholder con Google Maps Embed o similar.

## 🎓 Próximas Mejoras

- [ ] Integración con backend
- [ ] Sistema de login
- [ ] Panel de usuario
- [ ] Pagos en línea
- [ ] Chatbot de soporte
- [ ] Blog/Noticias
- [ ] Integración de Google Maps
- [ ] Multilanguage support
- [ ] Dark mode
- [ ] PWA (Progressive Web App)

## 👨‍💻 Desarrollo

El proyecto utiliza HMR (Hot Module Replacement) de Vite, por lo que los cambios se reflejan en tiempo real sin necesidad de recargar la página.

Para modificar componentes:
1. Edita los archivos en `src/components/` o `src/pages/`
2. Los cambios aparecerán automáticamente en el navegador
3. Los estilos se aplican inmediatamente sin recargar

## 📧 Contacto

Para consultas sobre desarrollo y mantenimiento del sitio:
- Email: gerencia@afrocaucanadeaguas.com
- Teléfono: +57 (313) 604-6183

---

**Último actualizado**: 28 de noviembre de 2024
**Versión**: 1.0.0
**Desarrollado con**: React + Vite + Tailwind CSS
