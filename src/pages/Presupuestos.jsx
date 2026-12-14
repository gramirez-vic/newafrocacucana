import { ChartNoAxesCombined, Landmark, WalletCards } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function Presupuestos() {
  return <TransparenciaPage title="Presupuestos e información financiera" subtitle="Programación, ejecución y resultados financieros" intro="Esta sección facilita el acceso a la información presupuestal y financiera. Los documentos vigentes corresponden a las publicaciones oficiales emitidas por la empresa." items={[
    { icon: <Landmark size={24} />, title: 'Presupuesto anual', description: 'Información sobre ingresos, gastos, apropiaciones y modificaciones presupuestales aprobadas.' },
    { icon: <ChartNoAxesCombined size={24} />, title: 'Ejecutación presupuestal', description: 'Información de ejecución por periodo, compromisos, obligaciones y pagos.' },
    { icon: <WalletCards size={24} />, title: 'Estados financieros', description: 'Estados contables preparados conforme al marco normativo aplicable.', link: '/contacto', linkLabel: 'Solicitar documentos' }
  ]} />
}
