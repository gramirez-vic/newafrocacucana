import { useState } from 'react'
import { AlertCircle, ArrowUpRight, Clock, Loader, Mail, MapPin, Phone, Send } from 'lucide-react'
import InternalPageHero from '../components/InternalPageHero'
import { useScrollReveal } from '../hooks/useScrollReveal'
import contactImage from '../assets/atencion.jpg'

const contactMethods = [
  {
    icon: <Phone size={21} strokeWidth={1.7} />,
    title: 'Teléfono',
    details: [
      { label: 'WhatsApp +57 313 604 61 83', href: 'tel:3136046183' },
      { label: 'Atención al usuario: +57 313 605 68 04', href: 'tel:3136056804' },
      { label: 'Emergencias: +57 321 249 31 79', href: 'tel:3212493179' }
    ]
  },
  {
    icon: <Mail size={21} strokeWidth={1.7} />,
    title: 'Correo electrónico',
    details: [
      { label: 'pqrafrocaucana@gmail.com', href: 'mailto:pqrafrocaucana@gmail.com' },
      { label: 'afrocaucanadeaguas@hotmail.com', href: 'mailto:afrocaucanadeaguas@hotmail.com' },
      { label: 'gerencia@afrocaucanadeaguas.com', href: 'mailto:gerencia@afrocaucanadeaguas.com' },
      { label: 'tesoreria@afrocaucanadeaguas.com', href: 'mailto:tesoreria@afrocaucanadeaguas.com' }
    ]
  }
]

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

  useScrollReveal()

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setCargando(true)
    setError('')

    try {
      const response = await fetch('http://localhost:5000/api/enviar-contacto', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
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
        setTimeout(() => setEnviado(false), 5000)
      } else {
        setError(data.message || 'Error al enviar el mensaje')
      }
    } catch (submitError) {
      console.error('Error:', submitError)
      setError('No se pudo conectar con el servidor. Asegúrate de que está ejecutándose en http://localhost:5000')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="internal-page contact-page">
      <InternalPageHero
        title="Hablemos."
        subtitle="Estamos aquí para ayudarte. Escríbenos o comunícate por nuestros canales de atención."
        eyebrow="Atención cercana"
        image={contactImage}
        imageAlt="Jornada de atención a usuarios de Afrocaucana de Aguas"
      />

      <section className="internal-section contact-content" aria-labelledby="contact-info-title">
        <div className="internal-shell contact-layout">
          <div className="contact-information" data-reveal>
            <header className="contact-information__heading">
              <p className="internal-eyebrow"><span /> Comunícate con nosotros</p>
              <h2 id="contact-info-title">Estamos para <em>escucharte.</em></h2>
              <p>Elige el canal que te resulte más cómodo y nuestro equipo te orientará.</p>
            </header>

            <div className="contact-information__methods">
              {contactMethods.map((method) => (
                <article className="contact-method" key={method.title}>
                  <span className="contact-method__icon">{method.icon}</span>
                  <div>
                    <h3>{method.title}</h3>
                    <ul>
                      {method.details.map((detail) => (
                        <li key={detail.href}>
                          <a href={detail.href}>{detail.label}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}

              <article className="contact-method">
                <span className="contact-method__icon"><MapPin size={21} strokeWidth={1.7} /></span>
                <div>
                  <h3>Visítanos</h3>
                  <p>Carrera 19 No. 13-57<br />Barrio Las Dos Aguas<br />Puerto Tejada, Cauca, Colombia</p>
                </div>
              </article>

              <article className="contact-method">
                <span className="contact-method__icon"><Clock size={21} strokeWidth={1.7} /></span>
                <div>
                  <h3>Horario de atención</h3>
                  <p>Lunes a viernes<br />8:00 a. m. – 12:30 p. m. | 2:00 p. m. – 5:00 p. m.</p>
                </div>
              </article>
            </div>
          </div>

          <div className="contact-form-panel" data-reveal>
            <div className="contact-form-panel__heading">
              <p className="internal-eyebrow"><span /> Formulario de contacto</p>
              <h2>Envíanos un <em>mensaje.</em></h2>
              <p>Completa tus datos y nos pondremos en contacto contigo.</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form__row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Nombre completo <span>*</span></label>
                  <input
                    id="contact-name"
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Correo electrónico <span>*</span></label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              <div className="contact-form__row">
                <div className="contact-field">
                  <label htmlFor="contact-phone">Teléfono</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    autoComplete="tel"
                    placeholder="Tu teléfono"
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-subject">Asunto <span>*</span></label>
                  <select
                    id="contact-subject"
                    name="asunto"
                    value={formData.asunto}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="consulta">Consulta general</option>
                    <option value="reclamo">PQR&apos;S</option>
                    <option value="servicio">Información de servicio</option>
                    <option value="factura">Consulta de facturación</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Mensaje <span>*</span></label>
                <textarea
                  id="contact-message"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Cuéntanos cómo podemos ayudarte..."
                />
              </div>

              <button className="contact-form__submit" type="submit" disabled={cargando}>
                {cargando ? <Loader size={18} className="contact-form__spinner" /> : <Send size={17} />}
                {cargando ? 'Enviando...' : 'Enviar mensaje'}
                {!cargando && <ArrowUpRight size={17} />}
              </button>

              {enviado && (
                <p className="contact-form__success" role="status">
                  Mensaje enviado correctamente. Nos pondremos en contacto pronto.
                </p>
              )}
              {error && (
                <p className="contact-form__error" role="alert">
                  <AlertCircle size={18} /> {error}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <section className="contact-map" aria-labelledby="map-title">
        <div className="internal-shell">
          <header className="internal-section-heading" data-reveal>
            <p className="internal-eyebrow"><span /> Encuéntranos</p>
            <h2 id="map-title">Estamos en <em>Puerto Tejada.</em></h2>
          </header>
          <div className="contact-map__frame" data-reveal>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.4898327817377!2d-76.42109832413853!3d3.227516396747609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3a71a1bb8bc047%3A0xb3aebac1e9f56e7b!2sAfrocaucana%20de%20Aguas%20S.A.S.%20E.S.P.!5e0!3m2!1ses-419!2sco!4v1764427651595!5m2!1ses-419!2sco"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de ubicación de Afrocaucana de Aguas"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  )
}
