# Guía: Envío de Emails con Gmail en Node.js

## 📋 Paso 1: Preparar Gmail

### 1.1 Habilitar Verificación en 2 Pasos
1. Ve a [myaccount.google.com](https://myaccount.google.com)
2. En el menú izquierdo, haz clic en **Seguridad**
3. Busca "Verificación en 2 pasos" y completa la configuración

### 1.2 Crear Contraseña de Aplicación
1. Ve a [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Selecciona:
   - **App**: Correo
   - **Dispositivo**: Windows (o tu dispositivo)
3. Google te dará una contraseña de 16 caracteres
4. Copia esta contraseña (sin espacios)

---

## 🚀 Paso 2: Instalar Dependencias

### En la carpeta `server/`:
```bash
cd server
npm install
```

Esto instalará:
- **express**: Framework web
- **nodemailer**: Librería para enviar emails
- **cors**: Para permitir solicitudes desde el frontend
- **dotenv**: Para variables de entorno

---

## 🔐 Paso 3: Configurar Variables de Entorno

### Crear archivo `.env` en la carpeta `server/`:
```
GMAIL_USER=tu_email@gmail.com
GMAIL_PASS=xxxx xxxx xxxx xxxx
PORT=5000
CLIENT_URL=http://localhost:5173
```

**Importante**: Reemplaza:
- `tu_email@gmail.com` con tu email de Gmail
- `xxxx xxxx xxxx xxxx` con la contraseña de aplicación que generaste

---

## ▶️ Paso 4: Ejecutar el Servidor

### Opción A: Modo producción (una sola ejecución)
```bash
npm start
```

### Opción B: Modo desarrollo (con recarga automática)
```bash
npm run dev
```

Deberías ver:
```
Servidor ejecutándose en http://localhost:5000
```

---

## 🧪 Paso 5: Verificar que Funciona

### En otra terminal (en la raíz del proyecto):
```bash
npm run dev
```

Esto inicia el frontend en `http://localhost:5173`

Luego:
1. Abre [http://localhost:5173/contacto](http://localhost:5173/contacto)
2. Completa el formulario
3. Haz clic en "Enviar Mensaje"
4. Deberías recibir 2 emails:
   - Uno de confirmación en el email del usuario
   - Otro en tu email de Gmail (administrador)

---

## 📧 Estructura de Emails Enviados

### Email al Usuario (Confirmación)
- Asunto: "Hemos recibido tu mensaje"
- Resumen de los datos enviados
- Mensaje de que se contactarán pronto

### Email al Administrador
- Asunto: "Nuevo mensaje de contacto: [ASUNTO]"
- Todos los datos del contacto
- Mensaje completo

---

## 🐛 Solución de Problemas

### Error: "Cannot find module 'express'"
```bash
npm install
```

### Error: "GMAIL_USER is not defined"
- Verifica que creaste el archivo `.env` en la carpeta `server/`
- Asegúrate de haber guardado el archivo

### Error de conexión (CORS)
- Verifica que el servidor está corriendo en puerto 5000
- El `CLIENT_URL` debe coincidir con el puerto de tu frontend

### Error: "Invalid login credentials"
1. Verifica que copiaste correctamente la contraseña de aplicación
2. Asegúrate de haber habilitado verificación en 2 pasos
3. Intenta generar una nueva contraseña de aplicación

### Error: "Less secure app access"
- Google automáticamente te da acceso si usas contraseña de aplicación
- No necesitas habilitar "Less secure app access"

---

## 📁 Estructura de Archivos

```
Nueva carpeta/
├── src/
│   ├── pages/
│   │   └── Contacto.jsx        ✅ Actualizado con fetch
│   └── ...
├── server/
│   ├── server.js               ✅ Servidor principal
│   ├── package.json            ✅ Dependencias
│   └── .env                    ⚠️ CREAR CON TUS DATOS
├── package.json
└── ...
```

---

## 💡 Notas Importantes

1. **La contraseña de aplicación NO es tu contraseña de Gmail**
   - Siempre usa la contraseña de aplicación en `.env`

2. **El archivo `.env` es confidencial**
   - Nunca lo subas a Git/GitHub
   - Ya está en `.gitignore`

3. **El servidor y frontend deben correr simultáneamente**
   - Terminal 1: `cd server && npm run dev` (en puerto 5000)
   - Terminal 2: `npm run dev` (en puerto 5173)

4. **Puedes cambiar los estilos de los emails**
   - Edita el `server.js` en las secciones de `mailOptions`

---

## 🔗 Links Útiles

- [Contraseñas de Aplicación Google](https://myaccount.google.com/apppasswords)
- [Documentación Nodemailer](https://nodemailer.com/)
- [Documentación Express](https://expressjs.com/)

¡Listo! 🎉
