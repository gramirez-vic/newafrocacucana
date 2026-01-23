import { Droplet, Gauge, Trash2, CheckCircle } from 'lucide-react'

export default function Servicios() {
  const serviciosPrincipales = [
    {
      icon: <Droplet size={50} />,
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
      icon: <Gauge size={50} />,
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
      icon: <Trash2 size={50} />,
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

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#005F89] from-30% via-[#FFA574] via-55% to-white text-white py-24 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Nuestros Servicios</h1>
          <p className="text-xl md:text-2xl text-white/90">
            Ofrecemos soluciones completas en servicios públicos domiciliarios
          </p>
        </div>
      </section>

      {/* Servicios Principales */}
      <section className="bg-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              Nuestros Servicios
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-900">
              Servicios Principales
            </h2>
            <p className="text-lg text-neutral-600">
              Cobertura integral de servicios públicos domiciliarios
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {serviciosPrincipales.map((servicio, index) => (
              <div key={index} className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border-l-4 border-green-500 hover:border-secondary-500">
                <div className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-8 flex justify-center group-hover:from-primary-600 group-hover:to-primary-800 transition">
                  <div className="text-white transform group-hover:scale-110 transition">
                    {servicio.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                    {servicio.title}
                  </h3>
                  <p className="text-neutral-600 mb-6">
                    {servicio.description}
                  </p>
                  <ul className="space-y-3">
                    {servicio.detalles.map((detalle, i) => (
                      <li key={i} className="flex items-start gap-3 text-neutral-700">
                        <CheckCircle size={20} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>{detalle}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trámites y Procesos */}
      <section className="bg-white py-16 md:py-24 relative overflow-hidden">
        {/* Degradado de fondo */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#005F89] via-50% to-white"></div>
        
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
              Trámites y Procedimientos
            </h2>
            <p className="text-lg text-white/90">
              Conoce nuestros procesos de atención al usuario
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tramites.map((tramite, index) => (
              <div key={index} className="group bg-white rounded-xl shadow-lg p-8 border border-orange-500 hover:border-primary-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900">
                    {tramite.titulo}
                  </h3>
                </div>
                <p className="text-neutral-600 mb-6">
                  {tramite.descripcion}
                </p>
                <div className="space-y-2 border-t border-neutral-200 pt-6">
                  <p className="text-sm font-semibold text-neutral-900">Proceso:</p>
                  <ol className="space-y-2">
                    {tramite.proceso.map((paso, i) => (
                      <li key={i} className="text-sm text-neutral-700 flex items-start gap-2">
                        <span className="text-primary-600 font-bold">{i + 1}.</span>
                        {paso}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compromiso de Calidad */}
      <section className="bg-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-8">
              Nuestro Compromiso de Calidad
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="group bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-8 border border-green-500 hover:border-primary-400 hover:shadow-lg transition">
                <div className="text-5xl font-bold text-primary-600 mb-3 group-hover:scale-110 transition">24/7</div>
                <p className="font-semibold text-neutral-900">Atención disponible</p>
                <p className="text-sm text-neutral-600 mt-2">Siempre listos para ti</p>
              </div>
              <div className="group bg-gradient-to-br from-accent-50 to-accent-100 rounded-xl p-8 border border-orange-500 hover:border-accent-400 hover:shadow-lg transition">
                <div className="text-5xl font-bold text-accent-600 mb-3 group-hover:scale-110 transition">100%</div>
                <p className="font-semibold text-neutral-900">Transparencia tarifaria</p>
                <p className="text-sm text-neutral-600 mt-2">Sin sorpresas</p>
              </div>
              <div className="group bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-8 border border-green-500 hover:border-primary-400 hover:shadow-lg transition">
                <div className="text-5xl font-bold text-primary-600 mb-3 group-hover:scale-110 transition">ISO</div>
                <p className="font-semibold text-neutral-900">Certificaciones internacionales</p>
                <p className="text-sm text-neutral-600 mt-2">Estándares globales</p>
              </div>
              <div className="group bg-gradient-to-br from-accent-50 to-accent-100 rounded-xl p-8 border border-orange-500 hover:border-accent-400 hover:shadow-lg transition">
                <div className="text-5xl font-bold text-accent-600 mb-3 group-hover:scale-110 transition">♻️</div>
                <p className="font-semibold text-neutral-900">Compromiso Ambiental</p>
                <p className="text-sm text-neutral-600 mt-2">Sostenibilidad total</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}