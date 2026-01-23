// Script de prueba para enviar email
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

console.log('\n' + '='.repeat(70))
console.log('🧪 PRUEBA DE ENVÍO DE CORREO - AFROCAUCANA DE AGUAS')
console.log('='.repeat(70) + '\n')

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // TLS
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS
  }
})

console.log('📋 Configuración:')
console.log('  📧 Email de envío:', process.env.GMAIL_USER)
console.log('  👤 Email admin:', process.env.ADMIN_EMAIL)
console.log('')

// Verificar conexión
console.log('🔐 Verificando credenciales...')
transporter.verify(function(error, success) {
  if (error) {
    console.log('\n❌ ERROR DE CONEXIÓN:')
    console.log('  Código:', error.code)
    console.log('  Mensaje:', error.message)
    console.log('\n⚠️ POSIBLES SOLUCIONES:')
    console.log('  1. Verifica que habilitaste Verificación en 2 Pasos en Google')
    console.log('  2. Genera una nueva Contraseña de Aplicación')
    console.log('  3. Asegúrate de copiar correctamente sin espacios')
    console.log('  4. Espera 5 minutos después de generar la contraseña\n')
    process.exit(1)
  } else {
    console.log('✅ Conexión exitosa!\n')
    enviarEmailPrueba()
  }
})

function enviarEmailPrueba() {
  const emailPrueba = {
    from: process.env.GMAIL_USER,
    to: process.env.ADMIN_EMAIL,
    subject: '✅ Prueba de Envío - Afrocaucana de Aguas',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5; }
          .container { max-width: 600px; margin: 0 auto; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #005F89 0%, #0076B0 100%); color: white; padding: 40px 20px; text-align: center; }
          .header h1 { margin: 0; font-size: 28px; font-weight: 600; }
          .content { padding: 40px 30px; }
          .success-box { background-color: #d4edda; border: 2px solid #28a745; padding: 20px; border-radius: 4px; margin: 20px 0; }
          .success-box h2 { color: #155724; margin-top: 0; }
          .info-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .info-table td { padding: 10px; border-bottom: 1px solid #e0e0e0; }
          .info-table .label { font-weight: 600; color: #005F89; width: 150px; }
          .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; }
          .no-reply-banner { background-color: #1a1a1a; color: white; padding: 15px; text-align: center; font-weight: 600; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Correo de Prueba Exitoso</h1>
          </div>
          <div class="content">
            <div class="success-box">
              <h2>✅ El sistema de envío de correos está funcionando correctamente</h2>
              <p>Este es un email de prueba para verificar que la configuración de Gmail está funcionando adecuadamente.</p>
            </div>

            <h3>📊 Información de la Prueba</h3>
            <table class="info-table">
              <tr>
                <td class="label">Email origen:</td>
                <td>${process.env.GMAIL_USER}</td>
              </tr>
              <tr>
                <td class="label">Email destino:</td>
                <td>${process.env.ADMIN_EMAIL}</td>
              </tr>
              <tr>
                <td class="label">Hora de prueba:</td>
                <td>${new Date().toLocaleString('es-ES')}</td>
              </tr>
              <tr>
                <td class="label">Estado:</td>
                <td><strong style="color: #28a745;">✅ Operacional</strong></td>
              </tr>
            </table>

            <h3>🚀 Próximos Pasos</h3>
            <ol style="color: #555; line-height: 1.8;">
              <li>El formulario de contacto está listo para usar</li>
              <li>Los usuarios pueden enviar mensajes desde el sitio web</li>
              <li>Los correos se enviarán automáticamente a ${process.env.ADMIN_EMAIL}</li>
              <li>Se mantendrá un registro de todos los contactos</li>
            </ol>

            <div class="footer">
              <p>Este es un correo automático generado por el sistema de prueba de Afrocaucana de Aguas.</p>
            </div>
          </div>
          <div class="no-reply-banner">
            ⚠️ NO RESPONDER ESTE EMAIL ⚠️
          </div>
        </div>
      </body>
      </html>
    `
  }

  console.log('📤 Enviando correo de prueba a:', process.env.ADMIN_EMAIL)
  console.log('   Esperando respuesta del servidor de Gmail...\n')

  transporter.sendMail(emailPrueba, (error, info) => {
    if (error) {
      console.log('\n❌ ERROR AL ENVIAR EL CORREO:')
      console.log('  Código:', error.code)
      console.log('  Mensaje:', error.message)
      process.exit(1)
    } else {
      console.log('✅ CORREO ENVIADO EXITOSAMENTE!\n')
      console.log('📧 Detalles:')
      console.log('  Response:', info.response)
      console.log('  Message ID:', info.messageId)
      console.log('\n📬 Revisa tu bandeja de entrada en:', process.env.ADMIN_EMAIL)
      console.log('\n' + '='.repeat(70))
      console.log('✨ El sistema de correos está funcionando correctamente')
      console.log('='.repeat(70) + '\n')
      process.exit(0)
    }
  })
}

