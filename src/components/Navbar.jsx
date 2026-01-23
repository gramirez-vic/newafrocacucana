import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/AFROCAUCANA.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-primary-600 p-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="absolute left-4 md:left-6 lg:left-8 flex items-center gap-3 hover:opacity-80 transition">
            <img src={logo} alt="Afrocaucana de Aguas - logo" className="w-70 h-25" />
            <span className="sr-only">Afrocaucana de Aguas</span>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center gap-8 ml-auto">
            <Link to="/" className="text-neutral-700 font-medium transition duration-200 relative group px-2 py-1 rounded hover:bg-[#005F89] hover:text-white">
              Inicio
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/quienes-somos" className="text-neutral-700 font-medium transition duration-200 relative group px-2 py-1 rounded hover:bg-[#005F89] hover:text-white">
              Quiénes Somos
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/servicios" className="text-neutral-700 font-medium transition duration-200 relative group px-2 py-1 rounded hover:bg-[#005F89] hover:text-white">
              Servicios
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/contacto" className="text-neutral-700 font-medium transition duration-200 relative group px-2 py-1 rounded hover:bg-[#005F89] hover:text-white">
              Contacto
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/documentos_interes" className="text-neutral-700 font-medium transition duration-200 relative group px-2 py-1 rounded hover:bg-[#005F89] hover:text-white">
              Documentos de Interés
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="https://wss-oficina-virtual-light-byaqcpcxc5grasge.canadacentral-01.azurewebsites.net/?clientid=afrsa83974115*/5" className="text-neutral-700 font-medium transition duration-200 relative group px-2 py-1 rounded hover:bg-[#005F89] hover:text-white">
              Oficina Virtual
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Botón Menú Mobile */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-neutral-700 hover:text-primary-600 transition absolute right-4"
            aria-label="Abrir menú"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu Mobile */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-neutral-200 animate-in">
            <Link to="/" className="block py-3 px-4 text-neutral-700 hover:bg-[#005F89] hover:text-white rounded transition">
              Inicio
            </Link>
            <Link to="/quienes-somos" className="block py-3 px-4 text-neutral-700 hover:bg-[#005F89] hover:text-white rounded transition">
              Quiénes Somos
            </Link>
            <Link to="/servicios" className="block py-3 px-4 text-neutral-700 hover:bg-[#005F89] hover:text-white rounded transition">
              Servicios
            </Link>
            <Link to="/contacto" className="block py-3 px-4 text-neutral-700 hover:bg-[#005F89] hover:text-white rounded transition">
              Contacto
            </Link>
            <Link to="/documentos_interes" className="block py-3 px-4 text-neutral-700 hover:bg-[#005F89] hover:text-white rounded transition">
              Documentos de Interés
            </Link>
            <Link to="https://wss-oficina-virtual-light-byaqcpcxc5grasge.canadacentral-01.azurewebsites.net/?clientid=afrsa83974115*/5" target="_blank"  className="block py-3 px-4 text-neutral-700 hover:bg-[#005F89] hover:text-white rounded transition">
              Oficina Virtual
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
