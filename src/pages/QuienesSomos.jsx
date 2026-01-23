import { Building2, Award, Target, Heart, ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import tanques from '../assets/20200321_151625-scaled.jpg'
import imgColl1 from '../assets/Imagen3.jpeg'
import img202202 from '../assets/IMG_20220212_170045.jpg'
import img202205 from '../assets/IMG_20220525_174213.jpg'
import dsc8485 from '../assets/DSC_8485.JPG'
import img202209a from '../assets/IMG_20220903_140233.jpg'
import img202209b from '../assets/IMG_20220903_104521.jpg'
import img202209c from '../assets/planta.jpg'
import img202209d from '../assets/visita.jpg'

export default function QuienesSomos() {
  // Galería - lista de imágenes y estado para modal
  const gallery = [imgColl1, img202202, img202205, dsc8485, img202209a, img202209b, img202209c, img202209d]
  const [isOpen, setIsOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openModal = (index) => {
    setCurrentIndex(index)
    setIsOpen(true)
  }

  const closeModal = () => setIsOpen(false)

  const prev = (e) => {
    if (e) e.stopPropagation()
    setCurrentIndex((i) => (i - 1 + gallery.length) % gallery.length)
  }

  const next = (e) => {
    if (e) e.stopPropagation()
    setCurrentIndex((i) => (i + 1) % gallery.length)
  }

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeModal()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])
  const valores = [
    {
      icon: <Target size={40} />,
      title: 'Misión',
      description: 'Somos una empresa prestadora de servicios públicos domiciliarios que aporta al bienestar y calidad de vida de las poblaciones del Norte del Departamento del Cauca, mediante la operación de los servicios de acueducto, alcantarillado y aseo; actuamos con responsabilidad social y ambiental, contribuyendo al desarrollo sostenible de nuestra región.'
    },
    {
      icon: <Award size={40} />,
      title: 'Visión',
      description: 'Para el año 2030 Afrocaucana de Aguas E.S.P. habrá logrado la excelencia, maximizando su valor público, mediante mejores condiciones en la prestación de los servicios públicos domiciliarios a su cargo, en cuanto a eficiencia, cobertura, calidad y continuidad, acorde con las exigencias de la comunidad, y expandiendo su gestión a otras áreas geográficas.'
    },
    {
      icon: <Heart size={40} />,
      title: 'Compromiso Social',
      description: 'Garantizar acceso universal a servicios públicos de calidad, respetando los derechos de todos nuestros usuarios y promoviendo equidad en la prestación de servicios domiciliarios.'
    },
    {
      icon: <Building2 size={40} />,
      title: 'Valores Corporativos',
      description: 'Transparencia en nuestras acciones, responsabilidad con stakeholders, innovación continua, compromiso ambiental y excelencia operativa en todos nuestros procesos.'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#005F89] from-30% via-[#FFA574] via-55% to-white text-white py-24 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Quiénes Somos</h1>
          <p className="text-xl md:text-2xl text-white/90">
            Conoce más sobre nuestra empresa y el compromiso que nos define
          </p>
        </div>
      </section>

      {/* Empresa Info */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                Afrocaucana de Aguas S.A.S. E.S.P.
              </h2>
              <p className="text-lg text-neutral-700 mb-4 leading-relaxed text-justify">
                La Empresa AFROCAUCANA DE AGUAS S.A.S. E.S.P., fue constituida mediante escritura pública No. 1107 de la Notaría Única del Círculo de Puerto Tejada (Cauca), el 23 de octubre de 2013, como una sociedad anónima de carácter público, sometida a lo dispuesto por la Constitución Política de Colombia, la Ley 142 de 1994, al Código de Comercio, el Código Laboral, a las regulaciones establecidas por la Comisión de Regulación de Agua Potable y Saneamiento Básico.
              </p>
              <p className="text-lg text-neutral-700 mb-4 leading-relaxed text-justify">
                Con Autonomía Administrativa y Presupuestal, y tiene domicilio en el Municipio de Puerto Tejada (Cauca). La Empresa es propiedad de los Municipios de Caloto, Guachené, Padilla, Puerto Tejada y Villa Rica.
              </p>
              <p className="text-lg text-neutral-700 leading-relaxed text-justify">
                AFROCAUCANA DE AGUAS S.A.S. E.S.P., tiene como objeto la prestación de los servicios públicos de Acueducto, Alcantarillado y Aseo, sus Actividades Complementarias, así como las Actividades encaminadas a su conservación y mantenimiento.
              </p>
            </div>
            <div className="group relative bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
              <img 
                src={tanques} 
                alt="Instalaciones de Afrocaucana de Aguas" 
                className="w-full h-auto transform group-hover:scale-110 transition-transform duration-500 ease-in-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores Section */}
      <section className="bg-[#f6f6f6] py-16 md:py-24 relative overflow-hidden">
        {/* Degradado de fondo */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f6f6f6] via-[#005F89] via-50% to-white"></div>
        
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 p-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-4">
              Misión, Visión y Valores
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Los principios que guían nuestro compromiso con la excelencia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {valores.map((valor, index) => (
              <div key={index} className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border-l-4 border-orange-500 hover:border-secondary-500 hover:-translate-y-1">
                <div className="inline-block p-3 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-4 group-hover:from-secondary-100 group-hover:to-secondary-200 transition">
                  <div className="text-primary-600 group-hover:text-secondary-600">
                    {valor.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-3">
                  {valor.title}
                </h3>
                <p className="text-neutral-700 leading-relaxed">
                  {valor.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-accent-100 text-accent-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              Nuestro Impacto
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Compromiso con la Excelencia
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Nuestro equipo está compuesto por profesionales altamente capacitados y comprometidos con la satisfacción de nuestros clientes y el cuidado del medio ambiente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-8 text-center border border-green-500 hover:border-primary-400 hover:shadow-lg transition">
              <div className="text-5xl font-bold text-primary-600 mb-2 group-hover:scale-110 transition">15+</div>
              <p className="text-neutral-700 font-semibold">Años de Experiencia</p>
              <p className="text-sm text-neutral-600 mt-2">Sirviendo a la comunidad con dedicación</p>
            </div>
            <div className="group bg-gradient-to-br from-accent-50 to-accent-100 rounded-xl p-8 text-center border border-green-500 hover:border-accent-400 hover:shadow-lg transition">
              <div className="text-5xl font-bold text-accent-600 mb-2 group-hover:scale-110 transition">5K+</div>
              <p className="text-neutral-700 font-semibold">Usuarios Satisfechos</p>
              <p className="text-sm text-neutral-600 mt-2">Confiando en nuestros servicios</p>
            </div>
            <div className="group bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-xl p-8 text-center border border-green-500 hover:border-secondary-400 hover:shadow-lg transition">
              <div className="text-5xl font-bold text-secondary-600 mb-2 group-hover:scale-110 transition">100%</div>
              <p className="text-neutral-700 font-semibold">Compromiso Ambiental</p>
              <p className="text-sm text-neutral-600 mt-2">Cuidando nuestro planeta</p>
            </div>
          </div>
        </div>
      </section>

      {/* Collage de fotos - sección final en Quiénes Somos */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Galería</h2>
          <p className="text-center text-neutral-600 mb-8 max-w-2xl mx-auto">Imágenes de nuestras instalaciones y actividades.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 md:col-span-2 md:row-span-2 overflow-hidden rounded-lg shadow">
              <img onClick={() => openModal(0)} src={imgColl1} alt="Imagen principal" className="w-full h-full object-cover transform hover:scale-105 transition duration-500 cursor-pointer" />
            </div>

            <div className="overflow-hidden rounded-lg shadow">
              <img onClick={() => openModal(1)} src={img202202} alt="IMG_20220212_170045" className="w-full h-full object-cover transform hover:scale-105 transition duration-500 cursor-pointer" />
            </div>

            <div className="overflow-hidden rounded-lg shadow">
              <img onClick={() => openModal(2)} src={img202205} alt="IMG_20220525_174213" className="w-full h-full object-cover transform hover:scale-105 transition duration-500 cursor-pointer" />
            </div>

            <div className="overflow-hidden rounded-lg md:col-span-2 shadow">
              <img onClick={() => openModal(3)} src={dsc8485} alt="DSC_8485" className="w-full h-full object-cover transform hover:scale-105 transition duration-500 cursor-pointer" />
            </div>

            <div className="overflow-hidden rounded-lg shadow">
              <img onClick={() => openModal(4)} src={img202209a} alt="IMG_20220903_140233" className="w-full h-full object-cover transform hover:scale-105 transition duration-500 cursor-pointer" />
            </div>

            <div className="overflow-hidden rounded-lg shadow">
              <img onClick={() => openModal(5)} src={img202209b} alt="IMG_20220903_104521" className="w-full h-full object-cover transform hover:scale-105 transition duration-500 cursor-pointer" />
            </div>
            <div className="overflow-hidden rounded-lg shadow">
              <img onClick={() => openModal(5)} src={img202209c} alt="IMG_20220903_104521" className="w-full h-full object-cover transform hover:scale-105 transition duration-500 cursor-pointer" />
            </div>
            <div className="overflow-hidden rounded-lg shadow">
              <img onClick={() => openModal(5)} src={img202209d} alt="IMG_20220903_104521" className="w-full h-full object-cover transform hover:scale-105 transition duration-500 cursor-pointer" />
            </div>
          </div>
        </div>
      </section>

      {/* Modal / Lightbox */}
      {isOpen && (
        <div onClick={closeModal} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div onClick={(e) => e.stopPropagation()} className="relative max-w-[95vw] max-h-[95vh]">
            <button onClick={closeModal} aria-label="Cerrar" className="absolute -top-6 right-0 text-white bg-black/40 p-2 rounded-full hover:bg-black/60">
              <X size={20} />
            </button>

            <img src={gallery[currentIndex]} alt={`Imagen ${currentIndex + 1}`} className="w-full h-auto max-h-[85vh] object-contain rounded" />

            <button onClick={prev} aria-label="Anterior" className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 bg-black/40 text-white rounded-full p-3 hover:bg-black/60">
              <ArrowLeft size={20} />
            </button>
            <button onClick={next} aria-label="Siguiente" className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 bg-black/40 text-white rounded-full p-3 hover:bg-black/60">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}