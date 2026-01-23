# 🛣️ Guía de Rutas - Afrocaucana de Aguas

## Estructura de Navegación

```
┌─────────────────────────────────┐
│    APLICACIÓN WEB PRINCIPAL     │
├─────────────────────────────────┤
│         (localhost:5173)        │
│ ┌─────────────────────────────┐ │
│ │  Navbar (Siempre visible)   │ │
│ │  - Logo                     │ │
│ │  - Links de navegación      │ │
│ │  - Menú responsive          │ │
│ └─────────────────────────────┘ │
├─────────────────────────────────┤
│  Contenido dinámico por ruta    │
├─────────────────────────────────┤
│  ┌─────────────────────────────┐ │
│  │ Footer (Siempre visible)    │ │
│  │ - Contacto                  │ │
│  │ - Ubicación                 │ │
│  │ - Derechos de autor         │ │
│  └─────────────────────────────┘ │
└─────────────────────────────────┘
```

---

## Rutas Disponibles

### 1. Ruta de Inicio
**URL:** `/`
**Componente:** `Home.jsx`
**Acceso:** 
- Click en logo (Navbar)
- Link "Inicio" (Navbar)

**Contenido:**
- Hero Section con presentación
- Sección de Servicios (3 tarjetas)
- Estadísticas destacadas
- CTA (Llamada a la acción)

**Componentes utilizados:**
- Navbar
- Footer
- Iconos: Droplet, ArrowRight, Phone

---

### 2. Quiénes Somos
**URL:** `/quienes-somos`
**Componente:** `QuienesSomos.jsx`
**Acceso:**
- Link "Quiénes Somos" (Navbar)
- Botón "Conoce más" (Home)

**Contenido:**
- Hero Section específico
- Información de la empresa
- Misión, Visión, Compromiso y Valores (4 tarjetas)
- Estadísticas de excelencia

**Componentes utilizados:**
- Navbar
- Footer
- Iconos: Building2, Award, Target, Heart

---

### 3. Servicios
**URL:** `/servicios`
**Componente:** `Servicios.jsx`
**Acceso:**
- Link "Servicios" (Navbar)
- Botón "Ver todos los servicios" (Home)

**Contenido:**
- Hero Section específico
- Servicios principales (Acueducto, Alcantarillado, Aseo)
  - Descripción
  - 4 detalles por servicio
- Trámites y Procedimientos (3 procesos)
  - Toma de Lectura
  - Facturación
  - Suspensión de Servicio
- Compromisos de Calidad (4 estadísticas)

**Componentes utilizados:**
- Navbar
- Footer
- Iconos: Droplet, Gauge, Trash2, CheckCircle

---

### 4. Contacto
**URL:** `/contacto`
**Componente:** `Contacto.jsx`
**Acceso:**
- Link "Contacto" (Navbar)
- Botón "Contáctanos" (Home)
- Botón "Comunícate con nosotros" (Home, sección CTA)
- Enlaces telefónicos en Footer

**Contenido Izquierda:**
- Información de Teléfono (2 números)
- Información de Email
- Información de Ubicación
- Horarios de Atención

**Contenido Derecha:**
- Formulario con campos:
  - Nombre Completo (required)
  - Email (required)
  - Teléfono (optional)
  - Asunto (select, required)
  - Mensaje (textarea, required)
  - Botón Enviar
  - Mensaje de confirmación

**Sección adicional:**
- Mapa placeholder (para integración futura)

**Componentes utilizados:**
- Navbar
- Footer
- Iconos: MapPin, Phone, Mail, Clock, Send

---

## Flujo de Navegación Recomendado

```
Visitante Nuevo
    ↓
Página de Inicio (/)
    ├→ Conoce más → Quiénes Somos
    ├→ Ver Servicios → Servicios
    ├→ Contáctanos → Contacto
    └→ Navbar Links

Usuario interesado en empresa
    ↓
Quiénes Somos (/quienes-somos)
    ├→ Volver al inicio
    ├→ Explorar servicios
    └→ Contacto

Usuario buscando servicios
    ↓
Servicios (/servicios)
    ├→ Información detallada
    ├→ Trámites disponibles
    └→ Contacto para consultas

Usuario con consulta
    ↓
Contacto (/contacto)
    ├→ Información directa
    ├→ Formulario de mensaje
    └→ Teléfono/Email directos
```

---

## Rutas Dinámicas (Futuro)

```javascript
// Ejemplos de rutas que podrían agregarse:
<Route path="/usuario/:id" element={<PerfilUsuario />} />
<Route path="/pagar-factura/:facturaId" element={<PagoEnLinea />} />
<Route path="/blog/:slug" element={<ArticuloBlog />} />
<Route path="/admin/*" element={<AdminPanel />} />
```

---

## Código de Rutas (App.jsx)

```javascript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

<Router>
  <div className="flex flex-col min-h-screen bg-white">
    <Navbar />
    <main className="flex-grow">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quienes-somos" element={<QuienesSomos />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </main>
    <Footer />
  </div>
</Router>
```

---

## Parámetros de Navegación

### Link
```javascript
import { Link } from 'react-router-dom'

<Link to="/">Inicio</Link>
<Link to="/quienes-somos">Quiénes Somos</Link>
<Link to="/servicios">Servicios</Link>
<Link to="/contacto">Contacto</Link>
```

### useNavigate (Programático)
```javascript
import { useNavigate } from 'react-router-dom'

const navigate = useNavigate()
navigate('/')
navigate('/servicios')
```

---

## Validación de Rutas

Todas las rutas son:
- ✓ Válidas en React Router v6+
- ✓ SEO friendly (URLs simples)
- ✓ Accesibles desde Navbar
- ✓ Consistentes en naming

---

## Métodos de Acceso a Cada Ruta

### Inicio (/)
1. Click en logo
2. Link "Inicio" en navbar
3. Acceso directo URL

### Quiénes Somos (/quienes-somos)
1. Link en navbar
2. Botón "Conoce más" en Home
3. Acceso directo URL

### Servicios (/servicios)
1. Link en navbar
2. Botón "Ver todos los servicios" en Home
3. Acceso directo URL

### Contacto (/contacto)
1. Link en navbar
2. Botón "Contáctanos" en Home
3. Botón "Comunícate con nosotros" en CTA
4. Enlaces en Footer
5. Acceso directo URL

---

## Consideraciones de Diseño Responsive

**Desktop (md y superior)**
- Menu horizontal en navbar
- Grid layouts completo
- 2-3 columnas

**Tablet (sm - md)**
- Menu horizontal (comienza a colapsar)
- Grid 2 columnas
- Botones full-width

**Mobile (menor a sm)**
- Menu hamburguesa
- Grid 1 columna
- Spacing reducido
- Texto responsive

---

## Mantenimiento y Futuras Rutas

### Para agregar nuevas rutas:

1. Crear componente en `src/pages/NuevoComponente.jsx`
2. Importar en `App.jsx`
3. Agregar en `<Routes>`
4. Agregar link en `Navbar.jsx`
5. Actualizar este documento

### Estructura recomendada:
```
/nueva-ruta → src/pages/NuevaRuta.jsx
/productos → src/pages/Productos.jsx
/blog → src/pages/Blog.jsx
/admin → src/pages/Admin.jsx
```

---

**Última actualización**: 28 de noviembre de 2024
**Versión**: 1.0.0
**Estado**: Activo y funcional
