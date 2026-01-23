import { Link } from 'react-router-dom'
import { Facebook, Instagram, Phone } from 'lucide-react'

export default function SmallNavbar() {
  return (
    <div className="bg-[#f7f7f7] shadow-sm text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Left: links */}
          <div className="flex items-center gap-4 text-sm">
            <Link to="/quienes-somos" className="group flex items-center gap-2 text-gray-800 hover:text-primary-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-caret-right inline-block transform transition-transform duration-200 group-hover:translate-x-1 group-hover:scale-105" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 12.796V3.204L11.481 8zm.659.753 5.48-4.796a1 1 0 0 0 0-1.506L6.66 2.451C6.011 1.885 5 2.345 5 3.204v9.592a1 1 0 0 0 1.659.753"/>
              </svg>
              <span>Quiénes Somos</span>
            </Link>

            <Link to="/contacto" className="group flex items-center gap-2 text-gray-800 hover:text-primary-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-caret-right inline-block transform transition-transform duration-200 group-hover:translate-x-1 group-hover:scale-105" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 12.796V3.204L11.481 8zm.659.753 5.48-4.796a1 1 0 0 0 0-1.506L6.66 2.451C6.011 1.885 5 2.345 5 3.204v9.592a1 1 0 0 0 1.659.753"/>
              </svg>
              <span>Contáctenos</span>
            </Link>

            <a href="https://wss-oficina-virtual-light-byaqcpcxc5grasge.canadacentral-01.azurewebsites.net/?clientid=afrsa83974115*/5" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-gray-800 hover:text-primary-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-caret-right inline-block transform transition-transform duration-200 group-hover:translate-x-1 group-hover:scale-105" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 12.796V3.204L11.481 8zm.659.753 5.48-4.796a1 1 0 0 0 0-1.506L6.66 2.451C6.011 1.885 5 2.345 5 3.204v9.592a1 1 0 0 0 1.659.753"/>
              </svg>
              <span>Oficina Virtual</span>
            </a>
          </div>

          {/* Right: social icons */}
          <div className="flex items-center gap-3">
            <a href="https://api.whatsapp.com/send/?phone=573136046183&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-gray-800 hover:text-green-600">
              {/* simple WhatsApp SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="currentColor" className="inline-block">
                <path d="M20.52 3.48A11.9 11.9 0 0012.02.5C6.06.5 1.12 5.44 1.12 11.4c0 2.01.53 3.96 1.53 5.69L.5 23.5l6.7-1.76a11.86 11.86 0 005.8 1.5h.01c6 0 10.94-4.94 10.94-10.9 0-3-1.17-5.83-3.13-7.86zM12.02 21.5h-.01a9.36 9.36 0 01-4.78-1.3l-.34-.2-3.98 1.05 1.06-3.88-.22-.39A9.33 9.33 0 012.7 11.4c0-5.05 4.12-9.16 9.32-9.16 2.49 0 4.83.97 6.59 2.74a9.17 9.17 0 012.7 6.44c0 5.05-4.12 9.16-9.32 9.16z"/>
                <path d="M17.18 14.35c-.29-.15-1.7-.84-1.97-.94-.27-.1-.47-.15-.67.15-.2.29-.78.94-.95 1.13-.18.2-.36.22-.66.07-.29-.15-1.22-.45-2.33-1.44-.86-.76-1.44-1.71-1.61-2-.17-.29-.02-.45.13-.6.13-.12.29-.33.44-.5.15-.17.2-.29.3-.48.1-.2 0-.37-.05-.52-.05-.15-.67-1.6-.92-2.18-.24-.57-.49-.49-.67-.5l-.57-.01c-.19 0-.5.07-.76.36-.27.29-1.02 1-1.02 2.46 0 1.46 1.04 2.87 1.18 3.07.15.2 2.04 3.2 4.95 4.49 2.91 1.29 2.91.86 3.44.81.53-.05 1.7-.69 1.94-1.36.24-.67.24-1.25.17-1.36-.07-.1-.27-.15-.56-.29z"/>
              </svg>
            </a>

            <a href="https://www.facebook.com/afrocaucana.deaguas/grid/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-800 hover:text-blue-600">
              <Facebook size={25} />
            </a>

            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-800 hover:text-pink-500">
              <Instagram size={25} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
