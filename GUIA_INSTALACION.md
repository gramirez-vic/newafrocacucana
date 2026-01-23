# 📖 Guía de Instalación y Configuración

## Inicio Rápido

### Requisitos Previos
- Node.js 18+ ([Descargar](https://nodejs.org/))
- npm 9+ (incluido con Node.js)
- Git ([Descargar](https://git-scm.com/))
- Editor de código (VS Code recomendado)

### Instalación (5 minutos)

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/afrocaucana.git
cd afrocaucana

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir en navegador
# http://localhost:5173/
```

---

## Estructura de Carpetas

```
afrocaucana/
│
├── src/                          # Código fuente
│   ├── components/               # Componentes reutilizables
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   │
│   ├── pages/                    # Páginas/Rutas
│   │   ├── Home.jsx
│   │   ├── QuienesSomos.jsx
│   │   ├── Servicios.jsx
│   │   └── Contacto.jsx
│   │
│   ├── App.jsx                   # Componente principal
│   ├── App.css                   # Estilos de App
│   ├── index.css                 # Estilos globales
│   └── main.jsx                  # Punto de entrada
│
├── public/                       # Archivos estáticos
├── node_modules/                 # Dependencias instaladas
│
├── .gitignore                    # Archivos ignorados por Git
├── package.json                  # Dependencias del proyecto
├── package-lock.json             # Lock file de dependencias
│
├── tailwind.config.js            # Config de Tailwind CSS
├── postcss.config.cjs            # Config de PostCSS
├── vite.config.js                # Config de Vite
├── eslint.config.js              # Config de ESLint
│
├── index.html                    # HTML principal
├── README.md                     # Introducción
│
├── PROYECTO_DOCUMENTACION.md     # Documentación completa
├── PALETA_COLORES.md             # Especificación de colores
├── GUIA_RUTAS.md                 # Guía de rutas
├── GUIA_DESPLIEGUE.md            # Instrucciones de despliegue
└── RESUMEN_EJECUTIVO.md          # Resumen del proyecto
```

---

## Configuración Inicial

### 1. Verificar Versiones

```bash
node --version      # Debe ser v18+
npm --version       # Debe ser 9+
```

### 2. Instalar Dependencias

```bash
npm install
# O si prefieres yarn:
yarn install
```

### 3. Variables de Entorno

Crear archivo `.env.local` (opcional):
```
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=Afrocaucana de Aguas
```

### 4. Verificar Instalación

```bash
npm run dev
# Debería mostrar: ➜ Local: http://localhost:5173/
```

---

## Desarrollo

### Servidor de Desarrollo

```bash
npm run dev
```

Características:
- ✓ HMR (Hot Module Replacement)
- ✓ Cambios en tiempo real
- ✓ Errores en overlay
- ✓ Acceso en http://localhost:5173/

### Linting (Verificar código)

```bash
npm run lint
```

Verifica:
- Errores de sintaxis
- Código no utilizado
- Inconsistencias de estilo

### Compilar para Producción

```bash
npm run build
```

Genera:
- Carpeta `dist/` optimizada
- Archivos minificados
- Mejor performance

### Preview de Producción

```bash
npm run preview
```

Simula el build en producción localmente.

---

## Estructura de un Componente

### Componente Funcional (Ejemplo: Navbar)

```jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="bg-white shadow-lg">
      {/* JSX aquí */}
    </nav>
  )
}
```

### Componente con Router

```jsx
import { Link } from 'react-router-dom'

// Links internos
<Link to="/">Inicio</Link>
<Link to="/quienes-somos">Quiénes Somos</Link>
```

---

## Uso de Tailwind CSS

### Clases Disponibles

```jsx
// Colores (personalizados)
className="bg-primary-600 text-primary-700"
className="bg-secondary-500 text-secondary-600"
className="bg-accent-400 text-accent-500"
className="bg-neutral-900 text-neutral-100"

// Tamaños de pantalla (responsive)
className="md:flex-col lg:grid-cols-3"

// Espaciado
className="p-4 m-2 gap-8"

// Tipografía
className="text-xl font-bold leading-relaxed"

// Efectos
className="shadow-lg hover:shadow-2xl transition"
className="rounded-lg border border-neutral-200"
```

### Gradientes

```jsx
className="bg-gradient-to-br from-primary-600 to-primary-800"
```

### Estados

```jsx
className="hover:bg-primary-700 focus:ring-2 focus:ring-primary-600"
className="active:scale-95 disabled:opacity-50"
```

---

## Agregar Nueva Página

### Paso 1: Crear componente

Archivo: `src/pages/NuevaPagina.jsx`

```jsx
export default function NuevaPagina() {
  return (
    <div>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Nueva Página</h1>
        </div>
      </section>
    </div>
  )
}
```

### Paso 2: Agregar ruta

Editar: `src/App.jsx`

```jsx
import NuevaPagina from './pages/NuevaPagina'

<Routes>
  {/* ... rutas existentes ... */}
  <Route path="/nueva-pagina" element={<NuevaPagina />} />
</Routes>
```

### Paso 3: Agregar link en Navbar

Editar: `src/components/Navbar.jsx`

```jsx
<Link to="/nueva-pagina" className="...">
  Nueva Página
</Link>
```

---

## Agregar Nuevo Componente

### Paso 1: Crear archivo

Archivo: `src/components/MiComponente.jsx`

```jsx
export default function MiComponente({ titulo, contenido }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold">{titulo}</h2>
      <p className="text-neutral-600">{contenido}</p>
    </div>
  )
}
```

### Paso 2: Importar y usar

```jsx
import MiComponente from './components/MiComponente'

<MiComponente 
  titulo="Mi Componente" 
  contenido="Contenido aquí"
/>
```

---

## Usar Iconos

### De Lucide React

```jsx
import { 
  Droplet, 
  Menu, 
  Phone, 
  Mail,
  MapPin,
  CheckCircle,
  ArrowRight 
} from 'lucide-react'

// Usar
<Droplet size={40} className="text-primary-600" />
```

### Tamaños disponibles

```jsx
<Icon size={16} />  // Pequeño
<Icon size={24} />  // Medio
<Icon size={40} />  // Grande
<Icon size={64} />  // Muy grande
```

---

## Debugging

### Console.log

```jsx
import { useEffect } from 'react'

export default function MiComponente() {
  useEffect(() => {
    console.log('Componente montado')
    return () => console.log('Componente desmontado')
  }, [])

  return <div>Contenido</div>
}
```

### React DevTools

1. Instalar extensión de Chrome: "React Developer Tools"
2. Abre DevTools (F12)
3. Inspecciona componentes React

### Error Boundary

```jsx
class ErrorBoundary extends React.Component {
  render() {
    if (this.state.hasError) {
      return <h1>Algo salió mal</h1>
    }
    return this.props.children
  }
}
```

---

## Resolución de Problemas

### "npm: command not found"
```bash
# Reinstalar Node.js desde https://nodejs.org/
# Reiniciar terminal después de instalación
```

### "Port 5173 already in use"
```bash
# Cambiar puerto en vite.config.js
export default {
  server: {
    port: 5174
  }
}
```

### "Tailwind classes not applying"
```bash
# Asegurarse que los archivos están en content
// tailwind.config.js
content: [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}",
],
```

### "Build fails"
```bash
# Limpiar cache y reinstalar
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## Git Workflow

### Clonar

```bash
git clone https://github.com/usuario/afrocaucana.git
cd afrocaucana
```

### Crear rama

```bash
git checkout -b feature/nueva-funcionalidad
```

### Hacer cambios y commit

```bash
git add .
git commit -m "Descripción del cambio"
```

### Push y Pull Request

```bash
git push origin feature/nueva-funcionalidad
# Luego crear PR en GitHub
```

---

## Dependencias Principales

| Paquete | Versión | Uso |
|---------|---------|-----|
| react | 19.2.0 | Framework |
| react-dom | 19.2.0 | DOM |
| react-router-dom | ^6 | Routing |
| vite | 7.2.4 | Build tool |
| tailwindcss | 4.1.17 | CSS |
| lucide-react | latest | Iconos |

### Instalar nuevas dependencias

```bash
# Dependencia de desarrollo
npm install --save-dev nombre-paquete

# Dependencia de producción
npm install nombre-paquete
```

---

## Comandos Útiles

```bash
# Ver versión del proyecto
npm --version

# Limpiar cache
npm cache clean --force

# Ver dependencias instaladas
npm list

# Actualizar dependencias
npm update

# Auditar seguridad
npm audit

# Verificar tamaño de bundle
npm run build
# Revisar carpeta dist/
```

---

## Recursos Útiles

- **Documentación React**: https://react.dev/
- **Documentación Tailwind**: https://tailwindcss.com/
- **Documentación Vite**: https://vitejs.dev/
- **React Router**: https://reactrouter.com/
- **Lucide Icons**: https://lucide.dev/

---

## Contacto Soporte

Para preguntas sobre desarrollo:
- 📧 Email: gerencia@afrocaucanadeaguas.com
- 📞 Teléfono: +57 (313) 604-6183

---

**Última actualización**: 28 de noviembre de 2024
**¡Bienvenido al proyecto!** 🚀
