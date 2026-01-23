# 🚀 Guía de Despliegue - Afrocaucana de Aguas

## Opciones de Despliegue

### 1. Vercel (Recomendado para React)

#### Ventajas
- Despliegue automático desde Git
- Domain personalizado incluido
- SSL gratis
- Excelente performance

#### Pasos
```bash
# 1. Instalar Vercel CLI (opcional)
npm install -g vercel

# 2. Hacer push a GitHub
git push origin main

# 3. Ir a https://vercel.com/import
# Seleccionar el repositorio
# Configurar build

# O usar CLI:
vercel
```

#### Configuración (vercel.json)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "react"
}
```

---

### 2. Netlify

#### Ventajas
- Muy fácil de usar
- Builds automáticos
- Forms integrado
- CDN global

#### Pasos
```bash
# 1. Conectar repositorio en https://netlify.com
# 2. Configurar build

Build command: npm run build
Publish directory: dist

# 3. O usar CLI:
npm install -g netlify-cli
netlify init
netlify deploy
```

---

### 3. GitHub Pages

#### Ventajas
- Gratis
- Integrado con GitHub
- CI/CD con Actions

#### Pasos
```bash
# 1. Instalar gh-pages
npm install --save-dev gh-pages

# 2. Agregar a package.json
"homepage": "https://usuario.github.io/afrocaucana",
"deploy": "npm run build && gh-pages -d dist"

# 3. Ejecutar deploy
npm run deploy
```

#### GitHub Actions Workflow (.github/workflows/deploy.yml)
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

### 4. Servidor Propio (Linux/Ubuntu)

#### Requisitos
- Node.js 18+
- npm o yarn
- Nginx (como reverse proxy)
- SSL (Let's Encrypt)

#### Pasos

**1. Conectar por SSH**
```bash
ssh usuario@servidor.com
```

**2. Clonar repositorio**
```bash
cd /var/www
git clone https://github.com/usuario/afrocaucana.git
cd afrocaucana
```

**3. Instalar dependencias**
```bash
npm install
```

**4. Compilar para producción**
```bash
npm run build
```

**5. Configurar Nginx**
```nginx
# /etc/nginx/sites-available/afrocaucana
server {
    listen 80;
    listen [::]:80;
    server_name www.afrocaucanadeaguas.com afrocaucanadeaguas.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Redirigir http a https
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.afrocaucanadeaguas.com afrocaucanadeaguas.com;

    ssl_certificate /etc/letsencrypt/live/afrocaucanadeaguas.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/afrocaucanadeaguas.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**6. Habilitar sitio**
```bash
sudo ln -s /etc/nginx/sites-available/afrocaucana \
           /etc/nginx/sites-enabled/afrocaucana
sudo nginx -t
sudo systemctl restart nginx
```

**7. SSL con Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d afrocaucanadeaguas.com \
  -d www.afrocaucanadeaguas.com
```

**8. Usar PM2 para mantener el servidor corriendo**
```bash
npm install -g pm2
pm2 start "npm run dev" --name "afrocaucana"
pm2 startup
pm2 save
```

---

### 5. Docker

#### Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

#### docker-compose.yml
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: always
```

#### Ejecutar
```bash
docker-compose up -d
```

---

## Configuración de Dominio

### 1. Comprar dominio
- GoDaddy
- Namecheap
- Google Domains
- Local Colombia

### 2. Apuntar DNS

**Para Vercel:**
```
CNAME: www → cname.vercel-dns.com
A: @ → 76.76.19.89
```

**Para GitHub Pages:**
```
CNAME: www → usuario.github.io
```

**Para servidor propio:**
```
A: @ → IP_DEL_SERVIDOR
CNAME: www → dominio.com
```

---

## Optimización para Producción

### 1. Variables de Entorno
```bash
# .env.production
VITE_API_URL=https://api.afrocaucanadeaguas.com
VITE_ENVIRONMENT=production
```

### 2. Build Optimizado
```bash
npm run build
# Genera carpeta 'dist' optimizada

# Verificar tamaño
du -sh dist/
```

### 3. Performance
```javascript
// Lazy loading de componentes
const Home = lazy(() => import('./pages/Home'))
const Contacto = lazy(() => import('./pages/Contacto'))

// Suspense para Loading
<Suspense fallback={<Loading />}>
  <Routes>
    <Route path="/" element={<Home />} />
  </Routes>
</Suspense>
```

---

## Monitoreo y Mantenimiento

### 1. Analytics
- Google Analytics
- Vercel Analytics (si usas Vercel)
- Netlify Analytics (si usas Netlify)

### 2. Logs
```bash
# PM2 logs
pm2 logs afrocaucana

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### 3. Backups
```bash
# Backup de base de datos
pg_dump -U usuario basedatos > backup.sql

# Backup de archivos
tar -czf backup-$(date +%Y%m%d).tar.gz /var/www/afrocaucana
```

### 4. SSL Auto-Renewal
```bash
# Certbot auto-renewal (cada mes)
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

---

## CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Build and Deploy

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Lint
        run: npm run lint
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        if: github.ref == 'refs/heads/main'
        run: |
          echo "Deployando a producción..."
          # Agregar comandos de deploy
```

---

## Checklist Pre-Despliegue

- [ ] Configurar variables de entorno
- [ ] Ejecutar build: `npm run build`
- [ ] Probar en: `npm run preview`
- [ ] No hay errores en consola
- [ ] Responsive design verificado
- [ ] Formularios funcionan
- [ ] Links internos funcionan
- [ ] Favicon actualizado
- [ ] Meta tags correctos
- [ ] Robots.txt configurado
- [ ] Sitemap.xml creado
- [ ] SSL válido
- [ ] CDN configurado (opcional)
- [ ] Backups listos

---

## Dominios Recomendados

Para Afrocaucana:
```
afrocaucanadeaguas.com      ✓ Ideal
www.afrocaucanadeaguas.com  ✓ Recomendado
afrocaucana.co              ✓ Alternativo
```

---

## Soporte Post-Despliegue

### Problemas Comunes

**404 Not Found en rutas**
```bash
# Configurar fallback a index.html
# Vercel/Netlify: automático
# Nginx: agregar error_page 404 =200 /index.html;
```

**Estilos no cargan**
```bash
# Verificar paths relativos
# Asegurarse que Tailwind está compilado
npm run build
```

**Formularios no funcionan**
```bash
# Integrar con servicio de emails
# Formspree, EmailJS, backend personalizado
```

---

## Monitoreo Continuo

### Uptime Monitoring
- UptimeRobot (gratis)
- Pingdom
- New Relic

### Performance Monitoring
- Google PageSpeed Insights
- GTmetrix
- WebPageTest

### SEO Monitoring
- Google Search Console
- Bing Webmaster Tools

---

**Última actualización**: 28 de noviembre de 2024
**Recomendación**: Usar Vercel o Netlify para máxima facilidad
