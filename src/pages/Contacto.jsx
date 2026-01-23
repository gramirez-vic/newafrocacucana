import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, AlertCircle, Loader } from 'lucide-react'

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: ''
  })

  const [enviado, setEnviado] = useState(false)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setCargando(true)
    setError('')

    try {
      const response = await fetch('http://localhost:5000/api/enviar-contacto', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (data.success) {
        setEnviado(true)
        setFormData({
          nombre: '',
          email: '',
          telefono: '',
          asunto: '',
          mensaje: ''
        })
        setTimeout(() => {
          setEnviado(false)
        }, 5000)
      } else {
        setError(data.message || 'Error al enviar el mensaje')
      }
    } catch (err) {
      console.error('Error:', err)
      setError('No se pudo conectar con el servidor. Asegúrate de que está ejecutándose en http://localhost:5000')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#005F89] from-30% via-[#FFA574] via-55% to-white text-white py-24 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Contacto</h1>
          <p className="text-xl md:text-2xl text-white/90">
            Estamos aquí para ayudarte. Comunícate con nosotros
          </p>
        </div>
      </section>
      {/* Información de Contacto */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Información */}
            <div>
              {/* <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
                Información
              </div> */}
              <h2 className="text-3xl font-bold text-neutral-900 mb-8">Información de Contacto</h2>

              <div className="space-y-8">
                {/* Teléfono */}
                <div className="group flex items-start gap-4 p-4 rounded-lg hover:bg-primary-50 transition">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-primary-200 group-hover:to-primary-300 transition">
                    <Phone size={24} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-2">Teléfono</h3>
                    <p className="text-neutral-700">
                      <a href="tel:3136046183" className="hover:text-primary-600 transition font-medium">
                        Whatsapp +57 313 604 61 83
                      </a>
                    </p>
                    <p className="text-neutral-700">
                      <a href="tel:3136046183" className="hover:text-primary-600 transition font-medium">
                        Atención al Usuario: +57 313 604 61 83
                      </a>
                    </p>
                    <p className="text-neutral-700">
                      <a href="tel:3212493179" className="hover:text-primary-600 transition font-medium">
                        Emergencias: +57 321 249 31 79
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="group flex items-start gap-4 p-4 rounded-lg hover:bg-accent-50 transition">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent-100 to-accent-200 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-accent-200 group-hover:to-accent-300 transition">
                    <Mail size={24} className="text-accent-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-2">Correo Electrónico</h3>
                    <p className="text-neutral-700">
                      <a href="mailto:pqrafrocaucana@gmail.com" className="hover:text-primary-400 transition duration-200 break-all">
                        pqrafrocaucana@gmail.com
                      </a> <br />
                      <a href="mailto:afrocaucanadeaguas@hotmail.com" className="hover:text-primary-400 transition duration-200 break-all">
                        afrocaucanadeaguas@hotmail.com
                      </a> <br />
                      <a href="mailto:gerencia@afrocaucanadeaguas.com" className="hover:text-primary-400 transition duration-200 break-all">
                        gerencia@afrocaucanadeaguas.com
                      </a> <br />
                      <a href="mailto:tesoreria@afrocaucanadeaguas.com" className="hover:text-primary-400 transition duration-200 break-all">
                        tesoreria@afrocaucanadeaguas.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Ubicación */}
                <div className="group flex items-start gap-4 p-4 rounded-lg hover:bg-secondary-50 transition">
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-secondary-200 group-hover:to-secondary-300 transition">
                    <MapPin size={24} className="text-secondary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-2">Ubicación</h3>
                    <p className="text-neutral-700 leading-relaxed">
                      Carrera 19 No. 13-57<br/>
                      Barrio Las Dos Aguas<br/>
                      Puerto Tejada, Cauca<br/>
                      Colombia
                    </p>
                  </div>
                </div>

                {/* Horario */}
                <div className="group flex items-start gap-4 p-4 rounded-lg hover:bg-primary-50 transition">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-primary-200 group-hover:to-primary-300 transition">
                    <Clock size={24} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-2">Horario de Atención</h3>
                    <p className="text-neutral-700 leading-relaxed">
                      Lunes - Viernes: 8am - 12:30 pm | 2pm - 5pm
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div>
              {/* <div className="inline-block bg-accent-100 text-accent-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
                Formulario
              </div> */}
              <h2 className="text-3xl font-bold text-neutral-900 mb-8">Envíanos tu mensaje</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-lg border border-neutral-200">
                {/* Nombre */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-900 mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition bg-neutral-50"
                    placeholder="Tu nombre"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-900 mb-2">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition bg-neutral-50"
                    placeholder="tu@email.com"
                  />
                </div>

                {/* Teléfono */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-900 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition bg-neutral-50"
                    placeholder="Tu teléfono"
                  />
                </div>

                {/* Asunto */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-900 mb-2">
                    Asunto *
                  </label>
                  <select
                    name="asunto"
                    value={formData.asunto}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition bg-neutral-50"
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="consulta">Consulta General</option>
                    <option value="reclamo">PQR'S</option>
                    <option value="servicio">Información de Servicio</option>
                    <option value="factura">Consulta de Facturación</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                {/* Mensaje */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-900 mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition resize-none bg-neutral-50"
                    placeholder="Escribe tu mensaje aquí..."
                  ></textarea>
                </div>

                {/* Botón Enviar */}
                <button
                  type="submit"
                  disabled={cargando}
                  className="w-full bg-orange-500 from-primary-600 to-primary-700 text-white font-bold py-3 px-6 rounded-lg hover:from-primary-700 hover:to-primary-800 transition flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {cargando ? (
                    <>
                      <Loader size={20} className="animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={20} className="group-hover:translate-x-1 transition" />
                      Enviar Mensaje
                    </>
                  )}
                </button>

                {/* Mensaje de Éxito */}
                {enviado && (
                  <div className="bg-accent-50 border border-accent-500 text-accent-700 px-4 py-3 rounded-lg font-medium">
                    ✓ Mensaje enviado correctamente. Nos pondremos en contacto pronto.
                  </div>
                )}

                {/* Mensaje de Error */}
                {error && (
                  <div className="bg-red-50 border border-red-500 text-red-700 px-4 py-3 rounded-lg font-medium flex items-start gap-2">
                    <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      {/* <section className="bg-gradient-to-b from-[#005F89] to-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
              Ubicación en el Mapa
            </h2>
          </div>
          <div className="w-full h-96 rounded-xl overflow-hidden shadow-xl border border-neutral-300 hover:shadow-2xl transition">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.4898327817377!2d-76.42109832413853!3d3.227516396747609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3a71a1bb8bc047%3A0xb3aebac1e9f56e7b!2sAfrocaucana%20de%20Aguas%20S.A.S.%20E.S.P.!5e0!3m2!1ses-419!2sco!4v1764427651595!5m2!1ses-419!2sco" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de ubicación Afrocaucana de Aguas"
            />
          </div>
        </div>
      </section> */}
      <section className="bg-[#f6f6f6] py-16 relative overflow-hidden">
  {/* Degradado de fondo */}
  <div className="absolute inset-0 bg-gradient-to-b from-[#F9FAFA] via-[#005F89] via-50% to-[#F9FAFA]"></div>
  
  {/* Ondas decorativas superiores */}
  <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
    <svg className="relative block w-full h-24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-[#f6f6f6]"></path>
    </svg>
  </div>
  
  {/* Efecto de fondo sutil */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
  </div>
  
  {/* Contenido */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 p-10">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
        Ubicación en el Mapa
      </h2>
    </div>
    <div className="w-full h-96 rounded-xl overflow-hidden shadow-xl border border-neutral-300 hover:shadow-2xl transition">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.4898327817377!2d-76.42109832413853!3d3.227516396747609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3a71a1bb8bc047%3A0xb3aebac1e9f56e7b!2sAfrocaucana%20de%20Aguas%20S.A.S.%20E.S.P.!5e0!3m2!1ses-419!2sco!4v1764427651595!5m2!1ses-419!2sco" 
        width="100%" 
        height="100%" 
        style={{ border: 0 }} 
        allowFullScreen="" 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        title="Mapa de ubicación Afrocaucana de Aguas"
      />
    </div>
  </div>
</section>
    </div>
  )
}
