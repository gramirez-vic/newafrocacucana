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
import './App.css'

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
          </Routes>
        </main>

        <Footer />

        <FloatingButtons />
      </div>
    </Router>
  )
}

export default App
