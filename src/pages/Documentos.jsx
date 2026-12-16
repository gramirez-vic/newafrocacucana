import { useEffect, useState } from 'react'
import { ArrowUpRight, FileText, X } from 'lucide-react'
import InternalPageHero from '../components/InternalPageHero'
import { useScrollReveal } from '../hooks/useScrollReveal'
import catastroObando from '../assets/Catastro-Usuarios-Obando.jpg'
import obandoPDF from '../assets/Publicacion-BD-Catastro-Suscriptores_Obando.pdf'
import ley142Img from '../assets/Ley-142-1994.jpg'
import ley142PDF from '../assets/Ley-142-1994-Servicios-Publicos.pdf'

const documents = [
  {
    cover: catastroObando,
    title: 'Catastro de Usuarios Obando',
    description: 'Este documento corresponde al listado oficial publicado por AFROCAUCANA DE AGUAS S.A.S. E.S.P como parte del Plan de Aseguramiento Cauca 2023.',
    pdf: obandoPDF
  },
  {
    cover: ley142Img,
    title: 'Ley 142 de 1994 - Servicios Públicos',
    description: 'Este documento contiene la Ley 142 de 1994 que regula los servicios públicos domiciliarios en Colombia.',
    pdf: ley142PDF
  }
]

export default function Documentos() {
  const [selectedPDF, setSelectedPDF] = useState(null)

  useScrollReveal()

  useEffect(() => {
    if (!selectedPDF) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedPDF(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPDF])

  return (
    <div className="internal-page documents-page">
      <InternalPageHero
        title="Documentos de interés"
        subtitle="Consulta información y publicaciones importantes de Afrocaucana de Aguas."
        eyebrow="Información para la comunidad"
        image={catastroObando}
        imageAlt="Publicación institucional del catastro de usuarios de Obando"
      />

      <section className="internal-section documents-content" aria-labelledby="documents-title">
        <div className="internal-shell">
          <header className="internal-section-heading" data-reveal>
            <p className="internal-eyebrow"><span /> Biblioteca pública</p>
            <h2 id="documents-title">Documentos <em>disponibles.</em></h2>
            <p>Selecciona una publicación para consultarla en línea.</p>
          </header>

          <div className="documents-grid">
            {documents.map((document, index) => (
              <article
                className="document-card"
                key={document.title}
                data-reveal
                style={{ '--reveal-delay': `${index * 100}ms` }}
              >
                <div className="document-card__cover">
                  <img src={document.cover} alt="" loading="lazy" />
                  <span><FileText size={17} /> Documento PDF</span>
                </div>
                <div className="document-card__body">
                  <p className="document-card__eyebrow">Publicación institucional</p>
                  <h3>{document.title}</h3>
                  <p>{document.description}</p>
                  <button
                    className="internal-link"
                    type="button"
                    onClick={() => setSelectedPDF(document.pdf)}
                    aria-label={`Consultar ${document.title}`}
                  >
                    Consultar documento <ArrowUpRight size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedPDF && (
        <div className="document-viewer" onClick={() => setSelectedPDF(null)}>
          <section
            className="document-viewer__panel"
            role="dialog"
            aria-modal="true"
            aria-label="Visor de documento PDF"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="document-viewer__toolbar">
              <span><FileText size={17} /> Vista previa del documento</span>
              <button type="button" onClick={() => setSelectedPDF(null)} aria-label="Cerrar documento">
                <X size={21} />
              </button>
            </div>
            <iframe src={selectedPDF} title="Documento PDF seleccionado" />
          </section>
        </div>
      )}
    </div>
  )
}
