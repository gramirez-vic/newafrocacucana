import { Check, Droplet, Gauge, Recycle, Trash2 } from 'lucide-react'
import InternalPageHero from '../components/InternalPageHero'
import { useScrollReveal } from '../hooks/useScrollReveal'
import servicesBanner from '../assets/20200321_151625-scaled.jpg'

const serviciosPrincipales = [
  {
    icon: <Droplet size={24} strokeWidth={1.7} />,
    title: 'Acueducto',
    description: 'Suministro confiable de agua potable tratada y certificada',
    detalles: [
      'Captación de fuentes hídricas sostenibles',
      'Tratamiento y purificación avanzada',
      'Red de distribución de última generación',
      'Control de calidad continuo'
    ]
  },
  {
    icon: <Gauge size={24} strokeWidth={1.7} />,
    title: 'Alcantarillado',
    description: 'Sistema completo de gestión de aguas residuales',
    detalles: [
      'Recolección eficiente de aguas residuales',
      'Tratamiento con tecnología ambiental',
      'Protección y conservación de cuencas',
      'Cumplimiento de normativas ambientales'
    ]
  },
  {
    icon: <Trash2 size={24} strokeWidth={1.7} />,
    title: 'Aseo',
    description: 'Gestión integral y sostenible de residuos sólidos',
    detalles: [
      'Recolección domiciliaria eficiente',
      'Separación y reciclaje de residuos',
      'Aprovechamiento de materiales',
      'Disposición ambiental responsable'
    ]
  }
]

const tramites = [
  {
    titulo: 'Toma de Lectura',
    descripcion: 'Verificación profesional y registro de consumo',
    proceso: ['Solicitar cita en línea o presencial', 'Visita del técnico especializado', 'Lectura certificada del consumo']
  },
  {
    titulo: 'Facturación Mensual',
    descripcion: 'Emisión de facturas claras y detalladas',
    proceso: ['Cálculo automático del consumo', 'Factura digital, física o por email', 'Detalles completos de consumo y tarifas']
  },
  {
    titulo: 'Gestión de Pagos',
    descripcion: 'Múltiples opciones seguras de pago',
    proceso: ['Oficina física, transferencia bancaria', 'Plataformas digitales seguras', 'Confirmación inmediata de pago']
  }
]

const qualityItems = [
  { value: '24/7', title: 'Atención disponible', description: 'Siempre listos para ti' },
  { value: '100%', title: 'Transparencia tarifaria', description: 'Sin sorpresas' },
  { value: 'ISO', title: 'Certificaciones internacionales', description: 'Estándares globales' },
  { value: <Recycle size={29} strokeWidth={1.7} />, title: 'Compromiso ambiental', description: 'Sostenibilidad en cada proceso' }
]

export default function Servicios() {
  useScrollReveal()

  return (
    <div className="internal-page services-page">
      <InternalPageHero
        title="Nuestros servicios"
        subtitle="Soluciones esenciales para el bienestar de las familias y el cuidado de nuestro territorio."
        eyebrow="Servicios para tu hogar"
        image={servicesBanner}
        imageAlt="Instalaciones del sistema de tratamiento de agua de Afrocaucana de Aguas"
      />

      <section className="internal-section services-main" aria-labelledby="services-title">
        <div className="internal-shell">
          <header className="internal-section-heading" data-reveal>
            <p className="internal-eyebrow"><span /> Lo esencial para tu hogar</p>
            <h2 id="services-title">Servicios que cuidan <em>de todos.</em></h2>
            <p>Cobertura integral de servicios públicos domiciliarios para nuestra comunidad.</p>
          </header>

          <div className="services-grid">
            {serviciosPrincipales.map((servicio, index) => (
              <article
                className="service-detail-card"
                key={servicio.title}
                data-reveal
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <div className="service-detail-card__top">
                  <span className="service-detail-card__icon">{servicio.icon}</span>
                  <span>0{index + 1}</span>
                </div>
                <h3>{servicio.title}</h3>
                <p className="service-detail-card__description">{servicio.description}</p>
                <ul>
                  {servicio.detalles.map((detalle) => (
                    <li key={detalle}><Check size={16} /> {detalle}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="internal-section internal-section--soft services-process" aria-labelledby="process-title">
        <div className="internal-shell">
          <header className="internal-section-heading" data-reveal>
            <p className="internal-eyebrow"><span /> Atención al usuario</p>
            <h2 id="process-title">Trámites y <em>procedimientos.</em></h2>
            <p>Conoce nuestros procesos de atención al usuario.</p>
          </header>

          <div className="services-process__grid">
            {tramites.map((tramite, index) => (
              <article
                className="service-process-card"
                key={tramite.titulo}
                data-reveal
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <span className="service-process-card__number">0{index + 1}</span>
                <h3>{tramite.titulo}</h3>
                <p>{tramite.descripcion}</p>
                <div className="service-process-card__steps">
                  <strong>Proceso</strong>
                  <ol>
                    {tramite.proceso.map((paso, stepIndex) => (
                      <li key={paso}><span>{stepIndex + 1}</span>{paso}</li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-quality" aria-labelledby="quality-title">
        <div className="internal-shell">
          <header className="services-quality__heading" data-reveal>
            <p className="internal-eyebrow internal-eyebrow--light"><span /> Nuestro compromiso</p>
            <h2 id="quality-title">Calidad en cada <em>servicio.</em></h2>
          </header>
          <div className="services-quality__grid">
            {qualityItems.map((item, index) => (
              <article
                className="services-quality__item"
                key={item.title}
                data-reveal
                style={{ '--reveal-delay': `${index * 80}ms` }}
              >
                <strong>{item.value}</strong>
                <span>{item.title}</span>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
