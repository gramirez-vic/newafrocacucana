import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Small from './components/SmallNavbar'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import Home from './pages/Home'
import QuienesSomos from './pages/QuienesSomos'
import Servicios from './pages/Servicios'
import Contacto from './pages/Contacto'
import Documentos from './pages/Documentos'
import Normatividad from './pages/Normatividad'
import Contratacion from './pages/Contratacion'
import InformesGestion from './pages/InformesGestion'
import ControlInterno from './pages/ControlInterno'
import Presupuestos from './pages/Presupuestos'
import Planeacion from './pages/Planeacion'
import DatosAbiertos from './pages/DatosAbiertos'
import Pqrs from './pages/Pqrs'
import ParticipacionCiudadana from './pages/ParticipacionCiudadana'
import GestionDocumental from './pages/GestionDocumental'
import './App.css'
import './InternalPages.css'
import './pages/TransparencyPage.css'
import './pages/Servicios.css'
import './pages/Contacto.css'
import './pages/Documentos.css'

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        <Small />
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quienes-somos" element={<QuienesSomos />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/documentos_interes" element={<Documentos />} />
            <Route path="/normatividad" element={<Normatividad />} />
            <Route path="/contratacion" element={<Contratacion />} />
            <Route path="/informes-gestion" element={<InformesGestion />} />
            <Route path="/control-interno" element={<ControlInterno />} />
            <Route path="/presupuestos-informacion-financiera" element={<Presupuestos />} />
            <Route path="/planeacion" element={<Planeacion />} />
            <Route path="/datos-abiertos" element={<DatosAbiertos />} />
            <Route path="/pqrs" element={<Pqrs />} />
            <Route path="/participacion-ciudadana" element={<ParticipacionCiudadana />} />
            <Route path="/gestion-documental" element={<GestionDocumental />} />
          </Routes>
        </main>

        <Footer />

        <FloatingButtons />
      </div>
    </Router>
  )
}

export default App
