import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Validar variables de entorno
if (!process.env.EMAIL_USER || !process.env.CLAVE_EMAIL || !process.env.ADMIN_EMAIL) {
  console.error('❌ Error: Falta configurar variables de entorno')
  console.error('Asegúrate de que .env tenga: EMAIL_USER, CLAVE_EMAIL, ADMIN_EMAIL')
  process.exit(1)
}

// Middleware - Configurar CORS para producción y desarrollo
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      process.env.CLIENT_URL || 'http://localhost:5173',
      'https://www.afrocaucanadeaguas.com',
      'https://afrocaucanadeaguas.com',
      'http://localhost:5173',
      'http://localhost:3000'
    ]
    
    // Permitir requests sin origin (como Postman, mobile apps, etc)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error('CORS no permitido para este origen: ' + origin))
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
}

app.use(cors(corsOptions))
app.use(express.json())

// Configurar transporte de Email (usando servidor del hosting)
let transporter
try {
  const smtpHost = process.env.SMTP_HOST || 'mail.afrocaucanadeaguas.com'
  const smtpPort = parseInt(process.env.SMTP_PORT || '587')
  const smtpSecure = process.env.SMTP_SECURE === 'true' ? true : false
  
  transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure, // true para 465, false para 587
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.CLAVE_EMAIL
    },
    tls: {
      rejectUnauthorized: false // Necesario en algunos servidores con proxy
    }
  })
  console.log('✅ Transporte de email configurado correctamente')
  console.log('   Host:', smtpHost)
  console.log('   Puerto:', smtpPort)
  console.log('   Email:', process.env.EMAIL_USER)
} catch (error) {
  console.error('❌ Error al configurar el transporte de email:', error.message)
}

// Ruta para enviar email
app.post('/api/enviar-contacto', async (req, res) => {
  try {
    const { nombre, email, telefono, asunto, mensaje } = req.body

    // Validar datos
    if (!nombre || !email || !asunto || !mensaje) {
      console.log('❌ Faltan datos requeridos:', { nombre: !!nombre, email: !!email, asunto: !!asunto, mensaje: !!mensaje })
      return res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos: nombre, email, asunto y mensaje son obligatorios'
      })
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      console.log('❌ Email inválido:', email)
      return res.status(400).json({
        success: false,
        message: 'El email no es válido'
      })
    }

    console.log('📧 Procesando nuevo contacto:', { nombre, email, asunto })

    // Email al cliente
    const mailOptionsCliente = {
      from: process.env.EMAIL_USER,
      to: email,
      bcc: process.env.ADMIN_EMAIL,
      subject: 'Hemos recibido tu mensaje - Afrocaucana de Aguas',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5; }
            .container { max-width: 600px; margin: 0 auto; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #005F89 0%, #0076B0 100%); color: white; padding: 40px 20px; text-align: center; }
            .header h1 { margin: 0; font-size: 28px; font-weight: 600; }
            .header p { margin: 10px 0 0 0; font-size: 14px; opacity: 0.9; }
            .content { padding: 40px 30px; }
            .greeting { font-size: 16px; color: #333; margin-bottom: 20px; }
            .greeting strong { color: #005F89; }
            .message-box { background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%); border-left: 5px solid #FFA574; padding: 20px; margin: 30px 0; border-radius: 4px; }
            .message-box h3 { margin: 0 0 15px 0; color: #005F89; font-size: 14px; font-weight: 600; text-transform: uppercase; }
            .detail-row { margin-bottom: 12px; }
            .detail-label { font-weight: 600; color: #333; display: inline-block; width: 90px; }
            .detail-value { color: #555; }
            .message-content { background-color: white; padding: 15px; border-radius: 4px; margin-top: 10px; border: 1px solid #e0e0e0; line-height: 1.6; color: #333; }
            .footer-content { margin: 30px 0; font-size: 14px; color: #666; line-height: 1.6; }
            .logo-section { text-align: center; padding: 20px 0; border-top: 1px solid #e0e0e0; }
            .logo-section p { margin: 0; color: #005F89; font-weight: 600; font-size: 16px; }
            .divider { height: 1px; background-color: #e0e0e0; margin: 20px 0; }
            .no-reply-banner { background-color: #1a1a1a; color: white; padding: 20px; text-align: center; font-weight: 600; font-size: 16px; letter-spacing: 1px; margin-top: 0; }
            .social-links { text-align: center; padding: 15px 0; }
            .social-links a { color: #005F89; text-decoration: none; font-size: 12px; margin: 0 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <!-- Header -->
            <div class="header">
              <h1>🎉 ¡Gracias por contactarnos!</h1>
              <p>Hemos recibido tu mensaje correctamente</p>
            </div>

            <!-- Contenido -->
            <div class="content">
              <div class="greeting">
                Hola <strong>${nombre}</strong>,
              </div>

              <p style="color: #555; font-size: 15px; line-height: 1.6;">
                Agradecemos sinceramente tu mensaje. En <strong>Afrocaucana de Aguas</strong> estamos comprometidos con ofrecerte la mejor atención. 
              </p>

              <p style="color: #555; font-size: 15px; line-height: 1.6;">
                Tu solicitud ha sido registrada y será atendida por nuestro equipo en el menor tiempo posible. Nos pondremos en contacto contigo a través del correo electrónico o teléfono que nos proporcionaste.
              </p>

              <!-- Detalles del mensaje -->
              <div class="message-box">
                <h3>📋 Resumen de tu solicitud</h3>
                <div class="detail-row">
                  <span class="detail-label">Asunto:</span>
                  <span class="detail-value">${asunto}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Teléfono:</span>
                  <span class="detail-value">${telefono || 'No proporcionado'}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Email:</span>
                  <span class="detail-value">${email}</span>
                </div>
                <div style="margin-top: 15px;">
                  <strong style="color: #005F89; display: block; margin-bottom: 8px;">Tu mensaje:</strong>
                  <div class="message-content">${mensaje.replace(/\n/g, '<br>')}</div>
                </div>
              </div>

              <!-- Footer Content -->
              <div class="footer-content">
                <p style="margin-top: 0;">
                  Si tienes más preguntas o necesitas información adicional, no dudes en contactarnos a través de:
                </p>
                <ul style="margin: 10px 0; padding-left: 20px; color: #555;">
                  <li>📞 Teléfono: +57 313 604 61 83</li>
                  <li>📧 Email: pqrafrocaucana@gmail.com</li>
                  <li>📍 Carrera 19 No. 13-57, Puerto Tejada, Cauca</li>
                </ul>
              </div>

              <div class="divider"></div>

              <!-- Firma -->
              <div class="logo-section">
                <p>Afrocaucana de Aguas S.A.S. E.S.P.</p>
                <p style="font-size: 12px; margin-top: 5px; color: #999;">Comprometidos con tu servicio</p>
              </div>
            </div>

            <!-- Banner No Responder -->
            <div class="no-reply-banner">
              ⚠️ NO RESPONDER ESTE EMAIL ⚠️
            </div>
          </div>
        </body>
        </html>
      `
    }

    // Email al administrador
    const mailOptionsAdmin = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      cc: process.env.EMAIL_USER,
      subject: `📬 Nuevo mensaje de contacto: ${asunto}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5; }
            .container { max-width: 700px; margin: 0 auto; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #005F89 0%, #0076B0 100%); color: white; padding: 40px 20px; text-align: center; }
            .header h1 { margin: 0; font-size: 28px; font-weight: 600; }
            .content { padding: 40px 30px; }
            .alert-box { background-color: #fff3cd; border-left: 5px solid #FFC107; padding: 15px; margin-bottom: 25px; border-radius: 4px; }
            .alert-box p { margin: 0; color: #856404; font-weight: 600; }
            .info-section { margin-bottom: 25px; }
            .info-section h3 { margin: 0 0 15px 0; color: #005F89; font-size: 13px; font-weight: 700; text-transform: uppercase; border-bottom: 2px solid #FFA574; padding-bottom: 10px; }
            .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
            .info-item { }
            .info-label { font-weight: 600; color: #555; font-size: 12px; text-transform: uppercase; color: #666; }
            .info-value { color: #333; margin-top: 5px; font-size: 14px; word-break: break-word; }
            .info-value a { color: #005F89; text-decoration: none; }
            .message-box { background-color: #f8f9fa; padding: 20px; border-radius: 4px; margin-top: 15px; }
            .message-box p { margin: 0; line-height: 1.6; color: #333; }
            .divider { height: 2px; background-color: #FFA574; margin: 25px 0; }
            .footer { background-color: #f5f5f5; padding: 20px 30px; text-align: center; font-size: 12px; color: #999; }
            .no-reply-banner { background-color: #1a1a1a; color: white; padding: 20px; text-align: center; font-weight: 600; font-size: 16px; letter-spacing: 1px; margin-top: 0; }
            .badge { display: inline-block; background-color: #005F89; color: white; padding: 5px 12px; border-radius: 20px; font-size: 12px; margin-right: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <!-- Header -->
            <div class="header">
              <h1>📧 Nuevo Mensaje de Contacto</h1>
            </div>

            <!-- Contenido -->
            <div class="content">
              <div class="alert-box">
                <p>⏰ Se ha recibido un nuevo mensaje del formulario de contacto. Requiere tu atención.</p>
              </div>

              <!-- Información del Contacto -->
              <div class="info-section">
                <h3>📋 Información del Contactante</h3>
                <div class="info-grid">
                  <div class="info-item">
                    <div class="info-label">Nombre Completo</div>
                    <div class="info-value"><strong>${nombre}</strong></div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Email</div>
                    <div class="info-value"><a href="mailto:${email}">${email}</a></div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Teléfono</div>
                    <div class="info-value">${telefono || '<em>No proporcionado</em>'}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Asunto</div>
                    <div class="info-value"><span class="badge">${asunto}</span></div>
                  </div>
                </div>
              </div>

              <div class="divider"></div>

              <!-- Mensaje -->
              <div class="info-section">
                <h3>💬 Mensaje Completo</h3>
                <div class="message-box">
                  <p>${mensaje.replace(/\n/g, '<br>')}</p>
                </div>
              </div>

              <div class="divider"></div>

              <!-- Acciones Recomendadas -->
              <div class="info-section">
                <h3>✅ Acciones Recomendadas</h3>
                <ul style="margin: 0; padding-left: 20px; color: #555; font-size: 14px;">
                  <li style="margin-bottom: 8px;">Revisa el contenido del mensaje</li>
                  <li style="margin-bottom: 8px;">Contacta al usuario en el email: <strong>${email}</strong></li>
                  <li>Si es un PQR, asegúrate de documentar la respuesta</li>
                </ul>
              </div>
            </div>

            <!-- Footer -->
            <div class="footer">
              <p style="margin: 0;">Este es un email automático generado por el sistema de contacto de Afrocaucana de Aguas</p>
            </div>

            <!-- Banner No Responder -->
            <div class="no-reply-banner">
              ⚠️ NO RESPONDER ESTE EMAIL ⚠️
            </div>
          </div>
        </body>
        </html>
      `
    }

    // Enviar emails
    try {
      console.log('📤 Enviando email al cliente:', email)
      await transporter.sendMail(mailOptionsCliente)
      console.log('✅ Email al cliente enviado correctamente')
    } catch (clientError) {
      console.error('❌ Error al enviar email al cliente:', clientError.message)
      throw new Error(`Error enviando email al cliente: ${clientError.message}`)
    }

    try {
      console.log('📤 Enviando email al administrador:', process.env.ADMIN_EMAIL)
      await transporter.sendMail(mailOptionsAdmin)
      console.log('✅ Email al administrador enviado correctamente')
    } catch (adminError) {
      console.error('❌ Error al enviar email al administrador:', adminError.message)
      throw new Error(`Error enviando email al administrador: ${adminError.message}`)
    }

    console.log('✅ Contacto procesado exitosamente')
    res.json({
      success: true,
      message: 'Email enviado correctamente'
    })

  } catch (error) {
    console.error('❌ Error en /api/enviar-contacto:', error)
    console.error('Detalles del error:', {
      message: error.message,
      code: error.code,
      response: error.response
    })
    
    res.status(500).json({
      success: false,
      message: 'Error al enviar el email. Por favor intenta más tarde.',
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    })
  }
})

// Verificar conexión del servidor
app.get('/api/health', (req, res) => {
  console.log('✅ Health check recibido')
  res.json({ 
    status: 'OK',
    gmailConfigured: !!process.env.GMAIL_USER,
    adminEmail: process.env.ADMIN_EMAIL,
    timestamp: new Date().toISOString()
  })
})

app.listen(PORT, () => {
  console.log('\n' + '='.repeat(60))
  console.log('🚀 Servidor ejecutándose en http://localhost:' + PORT)
  console.log('='.repeat(60))
  console.log('📧 Email de envío:', process.env.EMAIL_USER)
  console.log('👤 Email de admin:', process.env.ADMIN_EMAIL)
  console.log('🔗 CORS permitido desde:', process.env.CLIENT_URL)
  console.log('='.repeat(60) + '\n')
})
