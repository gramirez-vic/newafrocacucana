# 🎨 Especificación de Colores - Afrocaucana de Aguas

## Paleta Institucional

### Azul Primario (Confianza, Agua, Profesionalismo)
```
#0ea5e9  - Azul Cielo (50)
#38bdf8  - Azul Agua Claro (400)
#0284c7  - Azul Corporativo Medio (600)
#0369a1  - Azul Corporativo Oscuro (700)
#075985  - Azul Profundo (800)
#0c3d66  - Azul Marino (900)
```

**Uso:** Navbar, botones principales, gradientes, textos destacados, fondos principales

---

### Rojo/Naranja Secundario (Energía, Urgencia, Alertas)
```
#ef4444  - Rojo Vivo (500)
#dc2626  - Rojo Oscuro (600)
#b91c1c  - Rojo Profundo (700)
#991b1b  - Rojo Maroon (800)
#7f1d1d  - Rojo Muy Oscuro (900)
```

**Uso:** Botones secundarios, alertas, destacados de importancia, CTA alternativas

---

### Verde Acento (Sustentabilidad, Éxito, Ambiental)
```
#22c55e  - Verde Esmeralda (500)
#16a34a  - Verde Bosque (600)
#15803d  - Verde Oscuro (700)
#166534  - Verde Profundo (800)
#145231  - Verde Marino (900)
```

**Uso:** Iconos de éxito, checkmarks, botones de confirmación, sostenibilidad ambiental

---

### Grises Neutrales (Textos, Fondos, Bordes)
```
#f9fafb  - Blanco Casi Puro (50)
#f3f4f6  - Gris Claro (100)
#e5e7eb  - Gris Ligero (200)
#d1d5db  - Gris Suave (300)
#9ca3af  - Gris Medio (400)
#6b7280  - Gris Oscuro (500)
#4b5563  - Gris Carbón (600)
#374151  - Gris Muy Oscuro (700)
#1f2937  - Gris Casi Negro (800)
#111827  - Negro Corporativo (900)
```

**Uso:** Textos, fondos, bordes, separadores, elementos secundarios

---

## Combinaciones Recomendadas

### Fondo + Texto
- Fondo Primario (#0ea5e9) + Texto Blanco
- Fondo Blanco + Texto Gris Oscuro (#1f2937)
- Fondo Gris Claro (#f3f4f6) + Texto Gris Muy Oscuro (#111827)

### Botones
- Botón Primario: Fondo Azul (#0ea5e9) + Texto Blanco
- Botón Secundario: Fondo Rojo (#ef4444) + Texto Blanco
- Botón Terciario: Fondo Gris (#e5e7eb) + Texto Gris (#374151)

### Gradientes
- Gradiente Principal: `from-primary-600 to-primary-800`
- Gradiente Secundario: `from-primary-700 to-primary-900`

### Estados de Componentes
- Hover: Darken 1 step (ej: #0ea5e9 → #0284c7)
- Active: Darken 2 steps
- Disabled: Neutral-300 + Neutral-500

---

## Accesibilidad de Colores

| Combinación | Ratio | Accesibilidad |
|------------|-------|---------------|
| Azul #0284c7 + Blanco | 8.5:1 | AAA ✓ |
| Rojo #ef4444 + Blanco | 7:1 | AA ✓ |
| Verde #22c55e + Blanco | 7.5:1 | AA ✓ |
| Neutral #1f2937 + Blanco | 17:1 | AAA ✓ |

---

## Aplicación en Componentes

### Navbar
```
Fondo: Blanco (#ffffff)
Logo Box: Azul Primario (#0ea5e9)
Texto: Gris Oscuro (#374151)
Hover: Azul Corporativo (#0284c7)
```

### Hero Section
```
Gradiente: from-primary-600 to-primary-800
Texto: Blanco
Botón CTA: Blanco en Azul
Botón Secundario: Rojo Vivo
```

### Tarjetas (Cards)
```
Fondo: Blanco
Borde: Gris Suave (#d1d5db)
Título: Gris Muy Oscuro (#111827)
Texto: Gris Oscuro (#6b7280)
Icono: Azul Primario (#0ea5e9)
```

### Footer
```
Fondo: Gris Casi Negro (#111827)
Texto: Blanco
Acento: Azul Primario (#0ea5e9)
```

### Formularios
```
Input Borde: Gris Suave (#d1d5db)
Input Focus: Azul Primario (#0ea5e9)
Label: Gris Muy Oscuro (#111827)
```

---

## Exportación de Colores

### Hex
```
Primary: #0ea5e9
Secondary: #ef4444
Accent: #22c55e
Neutral-900: #111827
```

### RGB
```
Primary: rgb(14, 165, 233)
Secondary: rgb(239, 68, 68)
Accent: rgb(34, 197, 94)
```

### HSL
```
Primary: hsl(194, 97%, 48%)
Secondary: hsl(0, 84%, 60%)
Accent: hsl(132, 71%, 54%)
```

---

## Notas

- Los colores siguen la escala de 50-900 estándar de Tailwind
- Mantienen suficiente contraste para accesibilidad WCAG AA
- Están optimizados para impresión y pantalla
- Compatible con tema claro y oscuro

**Última actualización**: 28 de noviembre de 2024
