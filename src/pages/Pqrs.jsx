import { Mail, MessageSquareText, SearchCheck } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function Pqrs() {
  return <TransparenciaPage title="PQRS" subtitle="Peticiones, quejas, reclamos y solicitudes" intro="Afrocaucana de Aguas ofrece canales para recibir y gestionar las solicitudes de sus usuarios, con información clara sobre el trámite y el seguimiento correspondiente." items={[
    { icon: <Mail size={24} />, title: 'Presentar una solicitud', description: 'Envía tu petición por correo electrónico o utiliza el formulario de contacto.', link: '/contacto', linkLabel: 'Ir a contacto' },
    { icon: <SearchCheck size={24} />, title: 'Consulta y seguimiento', description: 'Registra el número de radicado recibido para realizar el seguimiento a tu solicitud.' },
    { icon: <MessageSquareText size={24} />, title: 'Canal alternativo', description: 'También puedes comunicarte por WhatsApp o a través de los datos publicados en la página de contacto.', link: 'https://wa.me/573136046183', linkLabel: 'Abrir WhatsApp' }
  ]} />
}
