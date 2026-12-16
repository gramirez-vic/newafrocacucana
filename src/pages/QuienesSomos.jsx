import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Heart,
  Target,
  X
} from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import tanques from '../assets/20200321_151625-scaled.jpg'
import imgColl1 from '../assets/Imagen3.jpeg'
import img202202 from '../assets/IMG_20220212_170045.jpg'
import img202205 from '../assets/IMG_20220525_174213.jpg'
import dsc8485 from '../assets/DSC_8485.JPG'
import img202209a from '../assets/IMG_20220903_140233.jpg'
import img202209b from '../assets/IMG_20220903_104521.jpg'
import img202209c from '../assets/planta.jpg'
import img202209d from '../assets/visita.jpg'
import './QuienesSomos.css'

const gallery = [
  { src: imgColl1, alt: 'Equipo de Afrocaucana de Aguas en Puerto Tejada' },
  { src: img202202, alt: 'Registro de las actividades de Afrocaucana de Aguas' },
  { src: img202205, alt: 'Registro de las actividades de Afrocaucana de Aguas' },
  { src: dsc8485, alt: 'Registro de las actividades de Afrocaucana de Aguas' },
  { src: img202209a, alt: 'Registro de las actividades de Afrocaucana de Aguas' },
  { src: img202209b, alt: 'Registro de las actividades de Afrocaucana de Aguas' },
  { src: img202209c, alt: 'Instalaciones de Afrocaucana de Aguas' },
  { src: img202209d, alt: 'Registro de las actividades de Afrocaucana de Aguas' }
]

const values = [
  {
    icon: <Target size={23} strokeWidth={1.7} />,
    title: 'Misión',
    description: 'Somos una empresa prestadora de servicios públicos domiciliarios que aporta al bienestar y calidad de vida de las poblaciones del Norte del Departamento del Cauca, mediante la operación de los servicios de acueducto, alcantarillado y aseo; actuamos con responsabilidad social y ambiental, contribuyendo al desarrollo sostenible de nuestra región.'
  },
  {
    icon: <Award size={23} strokeWidth={1.7} />,
    title: 'Visión',
    description: 'Para el año 2030 Afrocaucana de Aguas E.S.P. habrá logrado la excelencia, maximizando su valor público, mediante mejores condiciones en la prestación de los servicios públicos domiciliarios a su cargo, en cuanto a eficiencia, cobertura, calidad y continuidad, acorde con las exigencias de la comunidad, y expandiendo su gestión a otras áreas geográficas.'
  },
  {
    icon: <Heart size={23} strokeWidth={1.7} />,
    title: 'Compromiso social',
    description: 'Garantizar acceso universal a servicios públicos de calidad, respetando los derechos de todos nuestros usuarios y promoviendo equidad en la prestación de servicios domiciliarios.'
  },
  {
    icon: <Building2 size={23} strokeWidth={1.7} />,
    title: 'Valores corporativos',
    description: 'Transparencia en nuestras acciones, responsabilidad con stakeholders, innovación continua, compromiso ambiental y excelencia operativa en todos nuestros procesos.'
  }
]

const impactStats = [
  { value: '15+', label: 'años de experiencia' },
  { value: '5K+', label: 'usuarios satisfechos' },
  { value: '100%', label: 'compromiso ambiental' }
]

export default function QuienesSomos() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  useScrollReveal()

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
      if (event.key === 'ArrowLeft') {
        setCurrentIndex((index) => (index - 1 + gallery.length) % gallery.length)
      }
      if (event.key === 'ArrowRight') {
        setCurrentIndex((index) => (index + 1) % gallery.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const openModal = (index) => {
    setCurrentIndex(index)
    setIsOpen(true)
  }

  const closeModal = () => setIsOpen(false)

  const prev = () => {
    setCurrentIndex((index) => (index - 1 + gallery.length) % gallery.length)
  }

  const next = () => {
    setCurrentIndex((index) => (index + 1) % gallery.length)
  }

  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <img className="about-hero__image" src={tanques} alt="" fetchPriority="high" />
        <div className="about-hero__shade" aria-hidden="true" />
        <div className="about-shell about-hero__content">
          <p className="about-eyebrow about-eyebrow--light" data-reveal>
            <span /> Afrocaucana de Aguas · Puerto Tejada
          </p>
          <h1 id="about-title" data-reveal>
            Una empresa de aquí,
            <br />
            <em>al servicio de todos.</em>
          </h1>
          <p className="about-hero__description" data-reveal>
            Conoce nuestra historia y el compromiso que nos une con las comunidades del norte del Cauca.
          </p>
          <a className="about-hero__scroll" href="#historia">
            Nuestra historia <ArrowDown size={16} />
          </a>
        </div>
      </section>

      <section className="about-history" id="historia" aria-labelledby="history-title">
        <div className="about-shell about-history__grid">
          <div className="about-history__copy" data-reveal>
            <p className="about-eyebrow"><span /> Nuestra empresa</p>
            <h2 id="history-title">
              Al servicio del territorio <em>desde 2013.</em>
            </h2>
            <p>
              La Empresa AFROCAUCANA DE AGUAS S.A.S. E.S.P., fue constituida mediante escritura pública No. 1107 de la Notaría Única del Círculo de Puerto Tejada (Cauca), el 23 de octubre de 2013, como una sociedad anónima de carácter público, sometida a lo dispuesto por la Constitución Política de Colombia, la Ley 142 de 1994, al Código de Comercio, el Código Laboral, a las regulaciones establecidas por la Comisión de Regulación de Agua Potable y Saneamiento Básico.
            </p>
            <p>
              Con Autonomía Administrativa y Presupuestal, y tiene domicilio en el Municipio de Puerto Tejada (Cauca). La Empresa es propiedad de los Municipios de Caloto, Guachené, Padilla, Puerto Tejada y Villa Rica.
            </p>
            <p>
              AFROCAUCANA DE AGUAS S.A.S. E.S.P., tiene como objeto la prestación de los servicios públicos de Acueducto, Alcantarillado y Aseo, sus Actividades Complementarias, así como las Actividades encaminadas a su conservación y mantenimiento.
            </p>
            <div className="about-history__fact">
              <Building2 size={20} strokeWidth={1.7} />
              <span>Una empresa pública comprometida con el norte del Cauca.</span>
            </div>
          </div>

          <figure className="about-history__photo" data-reveal>
            <img src={tanques} alt="Instalaciones de Afrocaucana de Aguas" loading="lazy" />
            <figcaption>
              <span>Infraestructura para nuestra comunidad</span>
              <span>Puerto Tejada · Cauca</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="about-values" aria-labelledby="values-title">
        <div className="about-shell">
          <header className="about-section-heading" data-reveal>
            <p className="about-eyebrow"><span /> Lo que nos guía</p>
            <h2 id="values-title">Misión, visión <em>y compromiso.</em></h2>
            <p>Los principios que orientan nuestro trabajo y nuestro servicio a la comunidad.</p>
          </header>

          <div className="about-values__grid">
            {values.map((value, index) => (
              <article
                className="about-value-card"
                key={value.title}
                data-reveal
                style={{ '--reveal-delay': `${index * 80}ms` }}
              >
                <div className="about-value-card__icon">{value.icon}</div>
                <span className="about-value-card__number">0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-impact" aria-label="Nuestro impacto">
        <div className="about-shell about-impact__inner">
          <div className="about-impact__intro" data-reveal>
            <p className="about-eyebrow about-eyebrow--light"><span /> Nuestro impacto</p>
            <h2>Compromiso con <em>la excelencia.</em></h2>
            <p>
              Un equipo dedicado a la satisfacción de nuestros usuarios y al cuidado del medio ambiente.
            </p>
          </div>
          <div className="about-impact__stats">
            {impactStats.map((stat, index) => (
              <div
                className="about-impact__stat"
                key={stat.label}
                data-reveal
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-gallery" aria-labelledby="gallery-title">
        <div className="about-shell">
          <header className="about-section-heading" data-reveal>
            <p className="about-eyebrow"><span /> En imágenes</p>
            <h2 id="gallery-title">Nuestra comunidad, <em>de cerca.</em></h2>
            <p>Un recorrido por nuestras instalaciones y las actividades que compartimos.</p>
          </header>
          <div className="about-gallery__grid">
            {gallery.map((image, index) => (
              <button
                className={`about-gallery__tile${index === 0 ? ' about-gallery__tile--featured' : ''}${index === 3 ? ' about-gallery__tile--wide' : ''}`}
                key={image.src}
                type="button"
                onClick={() => openModal(index)}
                aria-label={`Ampliar foto ${index + 1}: ${image.alt}`}
                data-reveal
                style={{ '--reveal-delay': `${(index % 4) * 70}ms` }}
              >
                <img src={image.src} alt={image.alt} loading="lazy" />
                <span>Ver imagen</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {isOpen && (
        <div className="about-lightbox" onClick={closeModal}>
          <div
            className="about-lightbox__dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Galería fotográfica"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="about-lightbox__close" type="button" onClick={closeModal} aria-label="Cerrar galería">
              <X size={21} />
            </button>
            <button className="about-lightbox__arrow about-lightbox__arrow--prev" type="button" onClick={prev} aria-label="Imagen anterior">
              <ArrowLeft size={21} />
            </button>
            <img src={gallery[currentIndex].src} alt={gallery[currentIndex].alt} />
            <button className="about-lightbox__arrow about-lightbox__arrow--next" type="button" onClick={next} aria-label="Imagen siguiente">
              <ArrowRight size={21} />
            </button>
            <p>{currentIndex + 1} / {gallery.length}</p>
          </div>
        </div>
      )}
    </div>
  )
}
