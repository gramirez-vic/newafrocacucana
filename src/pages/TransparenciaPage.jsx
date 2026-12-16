import { ArrowRight, ArrowUpRight, FileText, Landmark, Scale } from 'lucide-react'
import { Link } from 'react-router-dom'
import InternalPageHero from '../components/InternalPageHero'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function TransparenciaPage({ title, subtitle, intro, items }) {
  useScrollReveal()

  return (
    <div className="internal-page transparency-page">
      <InternalPageHero
        title={title}
        subtitle={subtitle}
        eyebrow="Transparencia y acceso a la información"
      />

      <section className="transparency-content">
        <div className="internal-shell">
          <div className="transparency-intro" data-reveal>
            <div className="transparency-intro__icon"><Landmark size={22} strokeWidth={1.7} /></div>
            <div>
              <p className="internal-eyebrow"><span /> Información pública</p>
              <p>{intro}</p>
            </div>
          </div>

          <div className="transparency-grid">
            {items.map((item, index) => (
              <article
                className="transparency-card"
                key={item.title}
                data-reveal
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <div className="transparency-card__top">
                  <span className="transparency-card__icon">
                    {item.icon || <FileText size={23} strokeWidth={1.7} />}
                  </span>
                  <span className="transparency-card__number">0{index + 1}</span>
                </div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                {item.link && (
                  item.link.startsWith('/') ? (
                    <Link className="internal-link" to={item.link}>
                      {item.linkLabel || 'Consultar'} <ArrowRight size={17} />
                    </Link>
                  ) : (
                    <a className="internal-link" href={item.link} target="_blank" rel="noopener noreferrer">
                      {item.linkLabel || 'Consultar'} <ArrowUpRight size={17} />
                    </a>
                  )
                )}
              </article>
            ))}
          </div>

          <aside className="transparency-contact" data-reveal>
            <div className="transparency-contact__icon"><Scale size={23} strokeWidth={1.7} /></div>
            <p>
              Para confirmar o solicitar información, escríbenos a{' '}
              <a href="mailto:pqrafrocaucana@gmail.com">pqrafrocaucana@gmail.com</a>
              {' '}o visita nuestros canales de atención.
            </p>
            <Link className="internal-link" to="/contacto">
              Ir a contacto <ArrowRight size={17} />
            </Link>
          </aside>
        </div>
      </section>
    </div>
  )
}
