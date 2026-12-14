import { Map, Route, Target } from 'lucide-react'
import TransparenciaPage from './TransparenciaPage'

export default function Planeacion() {
  return <TransparenciaPage title="Planeación" subtitle="Objetivos, proyectos y ruta de mejora institucional" intro="La planeación orienta las decisiones de inversión, operación y atención al usuario, articulando resultados de corto, mediano y largo plazo." items={[
    { icon: <Target size={24} />, title: 'Planes institucionales', description: 'Planes de desarrollo, acción y mejora aplicables a los procesos de la empresa.' },
    { icon: <Map size={24} />, title: 'Programación de proyectos', description: 'Información sobre proyectos, inversiones y metas relacionadas con los servicios públicos.' },
    { icon: <Route size={24} />, title: 'Seguimiento estratégico', description: 'Avances, riesgos y acciones correctivas asociadas a la planeación institucional.', link: '/informes-gestion', linkLabel: 'Ver informes de gestión' }
  ]} />
}
