import { Link } from 'react-router-dom'
import { Droplet, Users, Phone, ArrowRight, ArrowLeft } from 'lucide-react'
import { useEffect, useState } from 'react'
import equipo from '../assets/Imagen3.jpeg'
import nosotros from '../assets/Portada.JPG'
import atencion from '../assets/atencion.jpg'
import img1 from '../assets/IMG_20220705_171749.jpg'
import img2 from '../assets/IMG_20220830_113211.jpg'
import img3 from '../assets/IMG_20220524_091751.jpg'


export default function Home() {
  const servicios = [
    {
      icon: <Droplet size={40} />,
      title: 'Acueducto',
      description: 'Suministro confiable de agua potable tratada, certificada y de calidad con cobertura 24/7 para toda la comunidad'
    },
    {
      icon: <Droplet size={40} />,
      title: 'Alcantarillado',
      description: 'Sistema integral de recolección y tratamiento de aguas residuales con responsabilidad ambiental y protección de cuencas'
    },
    {
      icon: <Droplet size={40} />,
      title: 'Aseo',
      description: 'Recolección, gestión y disposición segura de residuos con programas de reciclaje y aprovechamiento'
    }
  ]

  // Carrusel: imágenes, índice y autoplay cada 5 segundos
  const carouselImages = [nosotros, atencion, img1, img2, img3]
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + carouselImages.length) % carouselImages.length)
  const next = () => setCurrent((c) => (c + 1) % carouselImages.length)

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % carouselImages.length)
    }, 7000)
    return () => clearInterval(id)
  }, [carouselImages.length])

  return (
    <div>
      {/* Carrusel full-width al inicio */}
      <section className="w-full relative overflow-hidden">
        <div className="relative w-full h-[450px] md:h-[700px] overflow-hidden">
          {/* Controles prev/next */}
          <button onClick={prev} aria-label="Anterior" className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/40 text-white rounded-full p-3 hover:bg-black/60">
            <ArrowLeft size={20} />
          </button>
          <button onClick={next} aria-label="Siguiente" className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/40 text-white rounded-full p-3 hover:bg-black/60">
            <ArrowRight size={20} />
          </button>

          {carouselImages.map((src, idx) => {
            const active = idx === current
            return (
              <div key={idx} className={`absolute inset-0 transition-opacity duration-700 ${active ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                <img
                  src={src}
                  alt={`carrusel-${idx}`}
                  className={`w-full h-full object-cover transform transition-transform duration-700 ${active ? 'scale-105' : 'scale-100'}`}
                  style={{ transitionProperty: 'opacity, transform' }}
                />
              </div>
            )
          })}
        </div>
      </section>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 text-white py-20 md:py-32 relative overflow-hidden">
        {/* Patrón de fondo */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-10 right-20 w-96 h-96 bg-accent-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-300 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-secondary-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-black">
                Servicios Públicos de Excelencia para Puerto Tejada
              </h1>
              <p className="text-xl text-black mb-8 leading-relaxed text-justify">
                Afrocaucana de Aguas es una empresa líder en la prestación de servicios domiciliarios de acueducto, alcantarillado y aseo. Con más de 10 años de experiencia, garantizamos servicios de calidad, sostenibilidad ambiental y atención excepcional a nuestros usuarios.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/quienes-somos" className="bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:opacity-90 transition transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
                  Conoce más <ArrowRight size={20} />   
                </Link>
                <Link to="/contacto" className="bg-green-500 text-white font-bold py-3 px-8 rounded-lg hover:opacity-90 transition transform hover:scale-105 shadow-lg">
                  Contáctanos
                </Link>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-400 to-primary-600 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition duration-300 cursor:pointer"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-lg group-hover:shadow-2xl transition duration-300 border-2 border-accent-300/30 backdrop-blur-sm group-hover:scale-110 transform">
                  <div className="aspect-square flex items-center justify-center bg-gradient-to-br from-accent-50 to-primary-50">
                    <img src={equipo} alt="Afrocaucana de Aguas - logo" className="w-100 h-100 object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Sección Intermedia - Degradado azul → blanco (sin olas) */}
      <section className="relative overflow-hidden pt-[100px] pb-[100px] bg-gradient-to-b from-[#005F89] to-white">

        {/* Deco ligero (mantengo algunas formas para profundidad) */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-10 right-10 w-80 h-80 bg-accent-400/20 rounded-full blur-3xl scale-95"></div>
          <div className="absolute bottom-[-40px] left-1/4 w-72 h-72 bg-secondary-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center p-5">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Soluciones a tu alcance</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Servicios confiables, atención rápida y opciones de pago seguras. Actuamos con responsabilidad ambiental y compromiso social.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://www.avalpaycenter.com/wps/portal/portal-de-pagos/web/pagos-aval/resultado-busqueda/realizar-pago?idConv=00022036&origen=buscar" target="_blank" rel="noopener noreferrer" className="inline-block bg-orange-500 text-white font-bold py-3 px-6 rounded-lg shadow-md transform transition hover:opacity-90 transition transform hover:scale-105" aria-label="Pagar factura">
                Pagar Grupo AVAL
              </a>
              <a href="https://wss-oficina-virtual-light-byaqcpcxc5grasge.canadacentral-01.azurewebsites.net/?clientid=afrsa83974115*/5" target="_blank" rel="noopener noreferrer" className="inline-block bg-green-500 text-white font-bold py-3 px-6 rounded-lg shadow-md transform transition hover:opacity-90 transition transform hover:scale-105" aria-label="Solicitar servicio">
                Pagar PSE
              </a>
          </div>
        </div>

        {/* Bottom wave (degradado a blanco puro) */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-1/3 pointer-events-none overflow-hidden">
          <svg className="w-full h-56" viewBox="0 0 1440 320" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden={true}>
            <defs>
              <linearGradient id="botGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.3" />
                <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path fill="url(#botGrad)" d="M0,160 C120,100 240,100 360,160 C480,220 600,220 720,160 C840,100 960,100 1080,160 C1200,220 1320,220 1440,160 L1440,320 L0,320 Z" />
          </svg>
        </div>
      </section>

      {/* Servicios Section - Inicio en blanco para coincidir con la onda anterior */}
      <section className="py-16 md:py-24 bg-white text-primary-900 relative overflow-hidden">
        {/* Top wave continuation (degradado blanco desde la onda azul anterior) */}
        <div className="absolute top-0 left-0 right-0 -translate-y-1/2 pointer-events-none overflow-hidden">
          <svg className="w-full h-32" viewBox="0 0 1440 320" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden={true}>
            <defs>
              <linearGradient id="serviceTopGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path fill="url(#serviceTopGrad)" d="M0,160 C120,100 240,100 360,160 C480,220 600,220 720,160 C840,100 960,100 1080,160 C1200,220 1320,220 1440,160 L1440,320 L0,320 Z" />
          </svg>
        </div>

        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -left-20 -top-20 w-80 h-80 bg-white/6 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute right-10 top-8 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
           
            {/* <div className="inline-block mt-4 mb-4">
              <span className="bg-gradient-to-r from-primary-100 to-accent-100 text-primary-900 px-4 py-2 rounded-full text-sm font-semibold">
                Nuestros Servicios
              </span>
            </div> */}
            <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
              Tres Servicios, Una Misión
            </h2>
            <p className="text-lg text-primary-700 max-w-2xl mx-auto">
              Ofrecemos soluciones completas en servicios públicos domiciliarios con calidad, transparencia y compromiso ambiental.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicios.map((servicio, index) => {
              let borderColor = 'border-[#005F89] hover:border-[#005F89]';
              if (index === 1) borderColor = 'border-green-500 hover:border-green-600';
              if (index === 2) borderColor = 'border-orange-500 hover:border-orange-600';
              
              return (
              <div key={index} className={`group bg-primary-50 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 overflow-hidden border-t-4 border-b-4 ${borderColor}`}>
                <div className="bg-gradient-to-r from-primary-50 via-accent-50 to-primary-100 p-8 flex justify-center group-hover:from-primary-100 group-hover:to-accent-100 transition">
                  <div className="text-primary-600 group-hover:text-accent-600 group-hover:scale-125 transition duration-300">
                    {servicio.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    {servicio.title}
                  </h3>
                  <p className="text-neutral-700 leading-relaxed">
                    {servicio.description}
                  </p>
                </div>
              </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/servicios" className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-accent-700 transition transform hover:scale-105 shadow-lg">
              Ver todos los servicios →
            </Link>
          </div>

          {/* <div className="mt-8 text-center">
            <p className="text-sm text-primary-700">¡Hola! Gracias por recorrer nuestros servicios. Estamos para ayudarte.</p>
          </div> */}
        </div>
      </section>

      <section className="relative overflow-hidden pt-[100px] pb-[100px] bg-gradient-to-b from-[#005F89] to-white">
        {/* Top: degradado tipo 'nube' -> formas difuminadas superpuestas */}
        <div className="absolute top-0 left-0 right-0 -translate-y-1/3 pointer-events-none overflow-hidden">
          <div className="w-full h-56 relative">
            <div className="absolute -top-6 -left-4 w-72 h-40 bg-white/40 rounded-full blur-3xl opacity-80"></div>
            <div className="absolute -top-10 left-1/4 w-96 h-44 bg-white/30 rounded-full blur-3xl opacity-70"></div>
            <div className="absolute -top-12 right-6 w-64 h-32 bg-white/25 rounded-full blur-3xl opacity-60"></div>
          </div>
        </div>

        {/* Deco ligero (mantengo algunas formas para profundidad) */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-10 right-10 w-80 h-80 bg-accent-400/20 rounded-full blur-3xl scale-95"></div>
          <div className="absolute bottom-[-40px] left-1/4 w-72 h-72 bg-secondary-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8 bg-opacity-10 rounded-lg backdrop-blur-sm hover:bg-opacity-20 transition group">
              <div className="text-5xl font-bold mb-2 text-black group-hover:scale-110 transition">15+</div>
              <p className="text-lg text-white/90 font-semibold">Años de Trayectoria</p>
              <p className="text-sm text-white/80 mt-2">Liderando en servicios públicos</p>
            </div>
            <div className="p-8 bg-opacity-10 rounded-lg backdrop-blur-sm hover:bg-opacity-20 transition group">
              <div className="text-5xl font-bold mb-2 text-black group-hover:scale-110 transition">5,200+</div>
              <p className="text-lg text-white/90 font-semibold">Usuarios Activos</p>
              <p className="text-sm text-white/80 mt-2">Confiando en nosotros</p>
            </div>
            <div className="p-8 bg-opacity-10 rounded-lg backdrop-blur-sm hover:bg-opacity-20 transition group">
              <div className="text-5xl font-bold mb-2 text-black group-hover:scale-110 transition">24/7</div>
              <p className="text-lg text-white/90 font-semibold">Soporte Permanente</p>
              <p className="text-sm text-white/80 mt-2">Siempre disponibles</p>
            </div>
          </div>
        </div>

        {/* (ondas eliminadas) */}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-secondary-600 to-secondary-700 text-white py-16 relative overflow-hidden text-black">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 text-black">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Preguntas sobre nuestros servicios?
          </h2>
          <p className="text-lg text-secondary-100 mb-8 max-w-2xl mx-auto text-black">
            Nuestro equipo de expertos está disponible para resolver todas tus inquietudes y brindarte la mejor atención
          </p>
          <Link to="/contacto" className="inline-flex items-center gap-2 bg-green-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-accent-700 transition transform hover:scale-105 shadow-lg">
            <Phone size={20} /> Contáctanos Ahora 
          </Link>
        </div>
      </section>
    </div>
  )
}
