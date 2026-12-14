import { ClipboardCheck, Search, ScrollText } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function Contratacion() {
  return <TransparenciaPage title="Contratación" subtitle="Planeación, selección y ejecución contractual" intro="Esta sección publica y facilita el acceso a la información sobre los procesos contractuales de la empresa, conforme a las reglas de publicidad y transparencia aplicables." items={[
    { icon: <ScrollText size={24} />, title: 'Planes de adquisición', description: 'Consulte la programación anual de contratación y las necesidades que planea atender la entidad.' },
    { icon: <Search size={24} />, title: 'Procesos y resultados', description: 'Información sobre convocatorias, términos de referencia, adjudicaciones y resultados de contratación.', link: 'https://community.secop.gov.co/Public/Tendering/ContractNoticeManagement/Index', linkLabel: 'Buscar en SECOP' },
    { icon: <ClipboardCheck size={24} />, title: 'Seguimiento a contratos', description: 'Las actas, informes y documentos vigentes deben ser solicitados a través de los canales oficiales de atención.', link: '/contacto', linkLabel: 'Solicitar información' }
  ]} />
}
