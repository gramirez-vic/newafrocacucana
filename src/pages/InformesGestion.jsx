import { BarChart3, CalendarDays, FileCheck } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function InformesGestion() {
  return <TransparenciaPage title="Informes de gestión" subtitle="Resultados, avances y seguimiento institucional" intro="Los informes de gestión permiten conocer los resultados alcanzados, los compromisos asumidos y los avances en la prestación de los servicios públicos." items={[
    { icon: <CalendarDays size={24} />, title: 'Informe anual de gestión', description: 'Presentación del cumplimiento de objetivos, indicadores, actividades y resultados del periodo reportado.' },
    { icon: <BarChart3 size={24} />, title: 'Seguimiento a indicadores', description: 'Información sobre el desempeño operativo, administrativo, financiero y ambiental de la entidad.' },
    { icon: <FileCheck size={24} />, title: 'Documentos vigentes', description: 'Los informes disponibles pueden ser confirmados o solicitados a las dependencias responsables.', link: '/contacto', linkLabel: 'Solicitar informes' }
  ]} />
}
