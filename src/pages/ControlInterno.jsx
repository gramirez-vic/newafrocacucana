import { ClipboardCheck, Gavel, ShieldCheck } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function ControlInterno() {
  return <TransparenciaPage title="Control interno" subtitle="Seguimiento, evaluación y mejora continua" intro="El sistema de control interno contribuye a asegurar el cumplimiento de objetivos, la gestión adecuada de riesgos y la mejora continua de los procesos." items={[
    { icon: <ShieldCheck size={24} />, title: 'Sistema de control', description: 'Responsabilidades, políticas y seguimiento a la gestión institucional.' },
    { icon: <ClipboardCheck size={24} />, title: 'Planes y seguimiento', description: 'Planes de auditoría, seguimiento y acciones orientadas a evaluar los controles internos.' },
    { icon: <Gavel size={24} />, title: 'Vigilancia externa', description: 'Consulte los mecanismos de control y vigilancia aplicables a las entidades públicas.', link: 'https://www.contraloria.gov.co/', linkLabel: 'Contraloría General' }
  ]} />
}
