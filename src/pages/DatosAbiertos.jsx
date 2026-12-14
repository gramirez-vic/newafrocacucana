import { Database, Download, ExternalLink } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function DatosAbiertos() {
  return <TransparenciaPage title="Datos abiertos" subtitle="Información pública disponible para consulta y reutilización" intro="Los datos abiertos facilitan el acceso a información institucional en formatos que permiten su consulta, análisis y reutilización por parte de la ciudadanía." items={[
    { icon: <Database size={24} />, title: 'Catálogo de datos', description: 'Inventario de conjuntos de datos institucionales publicados o disponibles para consulta.' },
    { icon: <Download size={24} />, title: 'Formatos reutilizables', description: 'La información publicada debe estar disponible en formatos abiertos y acompañada de su descripción.' },
    { icon: <ExternalLink size={24} />, title: 'Portal nacional', description: 'Consulte el portal oficial de datos abiertos del Estado colombiano.', link: 'https://www.datos.gov.co/', linkLabel: 'Ir a datos.gov.co' }
  ]} />
}
