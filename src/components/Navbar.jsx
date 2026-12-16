import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import logo from '../assets/AFROCAUCANA.png'

const officeUrl = 'https://wss-oficina-virtual-light-byaqcpcxc5grasge.canadacentral-01.azurewebsites.net/?clientid=afrsa83974115*/5'

const transparencyLinks = [
  ['Normatividad', '/normatividad'],
  ['Contratación', '/contratacion'],
  ['Informes de gestión', '/informes-gestion'],
  ['Control interno', '/control-interno'],
  ['Presupuestos e información financiera', '/presupuestos-informacion-financiera'],
  ['Planeación', '/planeacion'],
  ['Datos abiertos', '/datos-abiertos'],
  ['PQRS', '/pqrs'],
  ['Participación ciudadana', '/participacion-ciudadana'],
  ['Gestión documental', '/gestion-documental']
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isTransparencyOpen, setIsTransparencyOpen] = useState(false)

  const closeMenus = () => {
    setIsOpen(false)
    setIsTransparencyOpen(false)
  }

  return (
    <nav className="site-nav" aria-label="Navegación principal">
      <div className="site-nav__inner">
        <Link to="/" className="site-nav__brand" onClick={closeMenus}>
          <img src={logo} alt="Afrocaucana de Aguas" />
        </Link>

        <div className="site-nav__links">
          <Link to="/" className="site-nav__link">Inicio</Link>
          <Link to="/quienes-somos" className="site-nav__link">Quiénes somos</Link>
          <Link to="/servicios" className="site-nav__link">Servicios</Link>
          <Link to="/documentos_interes" className="site-nav__link">Documentos</Link>
          <div className="site-nav__dropdown-wrap">
            <button
              className="site-nav__link site-nav__dropdown-toggle"
              onClick={() => setIsTransparencyOpen(!isTransparencyOpen)}
              aria-expanded={isTransparencyOpen}
              aria-controls="transparency-menu"
            >
              Transparencia
              <ChevronDown size={15} className={isTransparencyOpen ? 'is-rotated' : ''} />
            </button>
            {isTransparencyOpen && (
              <div className="site-nav__dropdown" id="transparency-menu">
                <p>Información pública</p>
                <div>
                  {transparencyLinks.map(([label, path]) => (
                    <Link key={path} to={path} onClick={closeMenus}>{label}</Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link to="/contacto" className="site-nav__link">Contacto</Link>
          <a className="site-nav__office" href={officeUrl} target="_blank" rel="noopener noreferrer">
            Oficina virtual <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          className="site-nav__menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {isOpen && (
        <div className="site-nav__mobile-panel" id="mobile-menu">
          <Link to="/" onClick={closeMenus}>Inicio</Link>
          <Link to="/quienes-somos" onClick={closeMenus}>Quiénes somos</Link>
          <Link to="/servicios" onClick={closeMenus}>Servicios</Link>
          <Link to="/documentos_interes" onClick={closeMenus}>Documentos de interés</Link>
          <button
            onClick={() => setIsTransparencyOpen(!isTransparencyOpen)}
            aria-expanded={isTransparencyOpen}
            aria-controls="mobile-transparency-menu"
          >
            Transparencia <ChevronDown size={16} className={isTransparencyOpen ? 'is-rotated' : ''} />
          </button>
          {isTransparencyOpen && (
            <div className="site-nav__mobile-submenu" id="mobile-transparency-menu">
              {transparencyLinks.map(([label, path]) => (
                <Link key={path} to={path} onClick={closeMenus}>{label}</Link>
              ))}
            </div>
          )}
          <Link to="/contacto" onClick={closeMenus}>Contacto</Link>
          <a href={officeUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenus}>
            Oficina virtual <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </nav>
  )
}
