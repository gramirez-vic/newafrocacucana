import { ArrowUpRight, FileText, Landmark, Scale } from 'lucide-react'

export default function TransparenciaPage({ title, subtitle, intro, items }) {
  return (
    <div>
      <section className="bg-gradient-to-b from-[#005F89] from-30% via-[#FFA574] via-55% to-white text-white py-24 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">{title}</h1>
          <p className="text-xl md:text-2xl text-white/90">{subtitle}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Landmark size={16} /> Transparencia y acceso a la información
            </div>
            <p className="text-lg text-neutral-700 leading-relaxed">{intro}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item, index) => (
              <article key={index} className="group bg-white rounded-xl border border-neutral-200 border-l-4 border-l-orange-500 shadow-lg p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center mb-5 text-primary-600">
                  {item.icon || <FileText size={24} />}
                </div>
                <h2 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h2>
                <p className="text-neutral-700 leading-relaxed mb-5">{item.description}</p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-800 transition">
                    {item.linkLabel || 'Consultar'} <ArrowUpRight size={18} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f6f6f6] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Scale size={32} className="mx-auto text-primary-600 mb-4" />
          <p className="text-neutral-700">
            Si requiere confirmar, solicitar o actualizar información, comuníquese con la empresa a través de{' '}
            <a href="mailto:pqrafrocaucana@gmail.com" className="font-semibold text-primary-600 hover:text-primary-800">
              pqrafrocaucana@gmail.com
            </a>
            {' '}o la sección de <a href="/contacto" className="font-semibold text-primary-600 hover:text-primary-800">Contacto</a>.
          </p>
        </div>
      </section>
    </div>
  )
}
