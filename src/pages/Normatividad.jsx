import { BookOpen, Building2, Scale } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function Normatividad() {
  return <TransparenciaPage title="Normatividad" subtitle="Marco legal que orienta la gestión institucional" intro="Afrocaucana de Aguas desarrolla su gestión bajo las normas constitucionales y legales aplicables a los servicios públicos domiciliarios, la contratación pública y la gestión administrativa." items={[
    { icon: <Scale size={24} />, title: 'Servicios públicos domiciliarios', description: 'Consulte el régimen especial establecido para la prestación y regulación de acueducto, alcantarillado y aseo.', link: 'https://www.minvivienda.gov.co/viceministerio-de-agua-y-saneamiento-basico/servicios-publicos-domiciliarios', linkLabel: 'Normativa MinVivienda' },
    { icon: <BookOpen size={24} />, title: 'Contratos y compras públicas', description: 'Información sobre el Estatuto General de Contratación de la Administración Pública y sus modificaciones.', link: 'https://www.colombiacompra.gov.co/normatividad', linkLabel: 'Colombia Compra Eficiente' },
    { icon: <Building2 size={24} />, title: 'Gestor normativo', description: 'Busque leyes, decretos, resoluciones y conceptos vigentes aplicables a la entidad.', link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/normograma.php', linkLabel: 'Consultar gestor normativo' }
  ]} />
}
