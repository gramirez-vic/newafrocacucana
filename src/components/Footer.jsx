import { MapPin, Phone, Mail, Clock, Droplet } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-neutral-900 to-neutral-800 text-white">
      <div className="border-t-4 border-primary-600"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Empresa */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <Droplet size={20} className="text-white" />
              </div>
              <h3 className="font-bold text-lg">Afrocaucana de aguas</h3>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Servicios de acueducto, alcantarillado y aseo con compromiso ambiental y social para el Cauca.
            </p>
          </div>

          {/* Ubicación */}
          <div>
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-primary-400" />
              Ubicación
            </h4>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Carrera 19 No. 13-57<br/>
              Barrio Las Dos Aguas<br/>
              Puerto Tejada, Cauca<br/>
              Colombia - Sur América
            </p>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Phone size={20} className="text-primary-400" />
              Teléfono
            </h4>
            <p className="text-neutral-400 text-sm mb-3">
              <a href="tel:3136046183" className="hover:text-primary-400 transition duration-200">
                Whatsapp +57 313 604 61 83
              </a>
            </p>
            <p className="text-neutral-400 text-sm">
              <a href="tel:3136056804" className="hover:text-primary-400 transition duration-200">
                Atención al Usuario: +57 313 605 68 04
              </a>
            </p>
            <p className="text-neutral-400 text-sm">
              <a href="tel:3212493179" className="hover:text-primary-400 transition duration-200">
                Emergencias: +57 321 249 31 79
              </a>
            </p>
          </div>

          {/* Email y Horario */}
          <div>
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Mail size={20} className="text-primary-400" />
              Contacto
            </h4>
            <p className="text-neutral-400 text-sm mb-4">
              <a href="mailto:pqrafrocaucana@gmail.com" className="hover:text-primary-400 transition duration-200 break-all">
                pqrafrocaucana@gmail.com
              </a> <br />
              <a href="mailto:afrocaucanadeaguas@hotmail.com" className="hover:text-primary-400 transition duration-200 break-all">
                afrocaucanadeaguas@hotmail.com
              </a> <br />
              <a href="mailto:gerencia@afrocaucanadeaguas.com" className="hover:text-primary-400 transition duration-200 break-all">
                gerencia@afrocaucanadeaguas.com
              </a> <br />
              <a href="mailto:tesoreria@afrocaucanadeaguas.com" className="hover:text-primary-400 transition duration-200 break-all">
                tesoreria@afrocaucanadeaguas.com
              </a>
            </p>
            <p className="text-neutral-400 text-xs flex items-start gap-2">
              <Clock size={16} className="text-primary-400 mt-1 flex-shrink-0" />
              <span>L-V: 8am - 12:30 pm | 2pm - 5pm</span>
            </p>
          </div>
        </div>

        <div className="border-t border-neutral-700 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-neutral-400 text-sm">
              © 2024 Afrocaucana de Aguas S.A.S. E.S.P. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <Droplet size={14} className="text-primary-500" />
              <span>Agua de Calidad | Compromiso Ambiental</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
