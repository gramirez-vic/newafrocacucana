import { Archive, FileInput, FolderArchive } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function GestionDocumental() {
  return <TransparenciaPage title="Gestión documental" subtitle="Producción, organización, conservación y acceso a documentos" intro="La gestión documental garantiza la integridad, disponibilidad y trazabilidad de la información institucional durante su ciclo de vida." items={[
    { icon: <FolderArchive size={24} />, title: 'Programa de gestión documental', description: 'Políticas y procedimientos para administrar documentos y expedientes institucionales.' },
    { icon: <Archive size={24} />, title: 'Tablas de retención documental', description: 'Series documentales, tiempos de conservación y disposición final conforme a la normatividad archivística.' },
    { icon: <FileInput size={24} />, title: 'Solicitud de documentos', description: 'Las solicitudes de información o copias deben gestionarse por los canales oficiales de atención.', link: '/pqrs', linkLabel: 'Consultar canal PQRS' }
  ]} />
}
