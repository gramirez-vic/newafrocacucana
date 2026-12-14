import { Handshake, Megaphone, Users } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function ParticipacionCiudadana() {
  return <TransparenciaPage title="Participación ciudadana" subtitle="Espacios de diálogo, escucha y colaboración" intro="La participación ciudadana permite a los usuarios y comunidades aportar información, expresar necesidades y hacer seguimiento a la gestión institucional." items={[
    { icon: <Users size={24} />, title: 'Canales de participación', description: 'Los usuarios pueden presentar aportes, solicitar información y participar en actividades de socialización.' },
    { icon: <Megaphone size={24} />, title: 'Consultas y divulgación', description: 'Información sobre convocatorias, encuentros, jornadas y comunicaciones dirigidas a la comunidad.' },
    { icon: <Handshake size={24} />, title: 'Rendición de cuentas', description: 'Consulte los mecanismos oficiales de rendición de cuentas y participación en entidades públicas.', link: 'https://www.dnp.gov.co/', linkLabel: 'Información DNP' }
  ]} />
}
