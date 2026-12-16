import { Link } from 'react-router-dom'
import { Facebook, Instagram, MapPin, MessageCircle } from 'lucide-react'

export default function SmallNavbar() {
  return (
    <div className="utility-bar">
      <div className="utility-bar__inner">
        <span className="utility-bar__location"><MapPin size={14} /> Puerto Tejada, Cauca</span>
        <div className="utility-bar__links">
          <Link to="/quienes-somos">Quiénes somos</Link>
          <Link to="/contacto">Contáctenos</Link>
          <a href="https://wss-oficina-virtual-light-byaqcpcxc5grasge.canadacentral-01.azurewebsites.net/?clientid=afrsa83974115*/5" target="_blank" rel="noopener noreferrer">
            Oficina virtual
          </a>
        </div>
        <div className="utility-bar__socials">
          <a href="https://api.whatsapp.com/send/?phone=573136046183&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <MessageCircle size={16} />
          </a>
          <a href="https://www.facebook.com/afrocaucana.deaguas/grid/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Facebook size={16} />
          </a>
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram size={16} />
          </a>
        </div>
      </div>
    </div>
  )
}
