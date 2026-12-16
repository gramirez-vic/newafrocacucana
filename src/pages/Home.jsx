import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  Droplet,
  Leaf,
  MapPin,
  Phone,
  Recycle,
  Waves
} from 'lucide-react'
import portada from '../assets/Portada.JPG'

const officeUrl = 'https://wss-oficina-virtual-light-byaqcpcxc5grasge.canadacentral-01.azurewebsites.net/?clientid=afrsa83974115*/5'
const avalPayUrl = 'https://www.avalpaycenter.com/wps/portal/portal-de-pagos/web/pagos-aval/resultado-busqueda/realizar-pago?idConv=00022036&origen=buscar'

const quickActions = [
  {
    icon: <CreditCard size={22} strokeWidth={1.8} />,
    label: 'Paga tu factura',
    detail: 'Pago seguro en línea',
    href: avalPayUrl
  },
  {
    icon: <ArrowUpRight size={22} strokeWidth={1.8} />,
    label: 'Paga por PSE',
    detail: 'Desde tu banco',
    href: officeUrl
  },
  {
    icon: <Phone size={22} strokeWidth={1.8} />,
    label: 'Oficina virtual',
    detail: 'Realiza tus trámites',
    href: officeUrl
  }
]

const services = [
  {
    icon: <Droplet size={25} strokeWidth={1.7} />,
    number: '01',
    title: 'Acueducto',
    description: 'Agua potable de calidad, con compromiso y cuidado por la salud de nuestra comunidad.'
  },
  {
    icon: <Waves size={25} strokeWidth={1.7} />,
    number: '02',
    title: 'Alcantarillado',
    description: 'Gestión responsable de las aguas residuales para proteger nuestro entorno y bienestar.'
  },
  {
    icon: <Recycle size={25} strokeWidth={1.7} />,
    number: '03',
    title: 'Aseo',
    description: 'Espacios más limpios gracias a una recolección cercana y una gestión responsable.'
  }
]

const impactStats = [
  { value: '15+', label: 'años de trayectoria' },
  { value: '5.200+', label: 'usuarios activos' },
  { value: '24/7', label: 'compromiso con nuestra gente' }
]

export default function Home() {
  useScrollReveal()

  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <img className="home-hero__image" src={portada} alt="" fetchPriority="high" />
        <div className="home-hero__shade" aria-hidden="true" />

        <div className="home-hero__content">
          <p className="home-eyebrow home-eyebrow--light" data-reveal>
            <span />
            Afrocaucana de Aguas · Puerto Tejada
          </p>
          <h1 id="home-title" data-reveal>
            Agua que conecta
            <br />
            <em>nuestra comunidad.</em>
          </h1>
          <p className="home-hero__description" data-reveal>
            Trabajamos cada día para llevar bienestar a los hogares de Puerto Tejada,
            con servicios públicos cercanos, confiables y responsables con nuestro territorio.
          </p>
          <div className="home-hero__actions" data-reveal>
            <a className="home-button home-button--primary" href={avalPayUrl} target="_blank" rel="noopener noreferrer">
              Paga tu factura <ArrowUpRight size={18} />
            </a>
            <Link className="home-button home-button--outline" to="/servicios">
              Conoce nuestros servicios <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <a className="home-hero__scroll" href="#accesos" aria-label="Desplazarse a accesos rápidos">
          <ArrowDown size={17} />
          <span>Descubre más</span>
        </a>
        <div className="home-hero__index" aria-hidden="true">01 / 01</div>
      </section>

      <section className="home-quick-actions" id="accesos" aria-label="Accesos rápidos">
        <div className="home-quick-actions__grid">
          {quickActions.map((action, index) => (
            <a
              className="quick-action"
              href={action.href}
              key={action.label}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={{ '--reveal-delay': `${index * 90}ms` }}
            >
              <span className="quick-action__icon">{action.icon}</span>
              <span className="quick-action__copy">
                <strong>{action.label}</strong>
                <span>{action.detail}</span>
              </span>
              <ArrowUpRight className="quick-action__arrow" size={18} />
            </a>
          ))}
        </div>
      </section>

      <section className="home-services" id="servicios" aria-labelledby="services-title">
        <div className="home-section-heading" data-reveal>
          <p className="home-eyebrow"><span /> Lo esencial para tu hogar</p>
          <h2 id="services-title">Servicios que cuidan <em>de todos.</em></h2>
          <p>
            Soluciones confiables para acompañar la vida de nuestra comunidad y cuidar el lugar que compartimos.
          </p>
        </div>

        <div className="home-services__grid">
          {services.map((service, index) => (
            <article
              className="service-card"
              key={service.title}
              data-reveal
              style={{ '--reveal-delay': `${index * 100}ms` }}
            >
              <div className="service-card__top">
                <span className="service-card__icon">{service.icon}</span>
                <span className="service-card__number">{service.number}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to="/servicios" className="service-card__link">
                Conocer el servicio <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-impact" aria-label="Nuestro impacto">
        <div className="home-impact__inner">
          <div className="home-impact__intro" data-reveal>
            <p className="home-eyebrow home-eyebrow--light"><span /> Cerca de nuestra gente</p>
            <h2>Un compromiso que se siente <em>en cada hogar.</em></h2>
          </div>
          <div className="home-impact__stats">
            {impactStats.map((stat, index) => (
              <div
                className="impact-stat"
                key={stat.label}
                data-reveal
                style={{ '--reveal-delay': `${index * 100}ms` }}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-contact" data-reveal aria-labelledby="contact-title">
        <div className="home-contact__mark" aria-hidden="true"><Leaf size={29} strokeWidth={1.5} /></div>
        <p className="home-eyebrow"><span /> Estamos para ayudarte</p>
        <h2 id="contact-title">¿Tienes alguna pregunta?</h2>
        <p>Nuestro equipo está listo para escucharte y brindarte la orientación que necesitas.</p>
        <Link className="home-button home-button--dark" to="/contacto">
          Hablemos <ArrowRight size={18} />
        </Link>
        <span className="home-contact__location"><MapPin size={15} /> Puerto Tejada, Cauca</span>
      </section>
    </div>
  )
}
