import { useState } from "react";
import catastroObando from '../assets/Catastro-Usuarios-Obando.jpg';
import obandoPDF from '../assets/Publicacion-BD-Catastro-Suscriptores_Obando.pdf';
import ley142Img from '../assets/Ley-142-1994.jpg';
import ley142PDF from '../assets/Ley-142-1994-Servicios-Publicos.pdf';

export default function Documentos() {
  const [selectedPDF, setSelectedPDF] = useState(null);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#005F89] from-30% via-[#FFA574] via-55% to-white text-white py-24 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Documentos de Interés
          </h1>
          <p className="text-xl md:text-2xl text-white/90">
            Información y documentación importante
          </p>
        </div>
      </section>

      {/* Sección de cards */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

            {/* CARD 1: Catastro de Usuarios Obando */}
            <div
              onClick={() => setSelectedPDF(obandoPDF)}
              className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-4 border border-gray-100 hover:shadow-xl cursor-pointer transition-shadow duration-300"
            >
              <img
                src={catastroObando}
                alt="Afrocaucana de Aguas - logo"
                className="w-full h-64 object-cover rounded-lg"
              />
              <h2 className="text-lg font-semibold mt-3 text-gray-800 leading-tight">
                Catastro de Usuarios Obando
              </h2>
              <p className="text-sm text-gray-600 mt-2 leading-snug text-justify">
                Este documento corresponde al listado oficial publicado por
                AFROCAUCANA DE AGUAS S.A.S. E.S.P como parte del Plan de
                Aseguramiento Cauca 2023.
              </p>
            </div>

            {/* CARD 2: Ley 142 de 1994 */}
            <div
              onClick={() => setSelectedPDF(ley142PDF)}
              className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-4 border border-gray-100 hover:shadow-xl cursor-pointer transition-shadow duration-300"
            >
              <img
                src={ley142Img}
                alt="Ley 142 de 1994 - Servicios Públicos"
                className="w-full h-64 object-cover rounded-lg"
              />
              <h2 className="text-lg font-semibold mt-3 text-gray-800 leading-tight">
                Ley 142 de 1994 - Servicios Públicos
              </h2>
              <p className="text-sm text-gray-600 mt-2 leading-snug text-justify">
                Este documento contiene la Ley 142 de 1994 que regula los servicios
                públicos domiciliarios en Colombia.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedPDF && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setSelectedPDF(null)}
        >
          <div
            className="bg-white rounded-lg shadow-lg w-11/12 max-w-4xl h-[100vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => setSelectedPDF(null)}
              className="absolute top-2 right-2 text-gray-700 hover:text-gray-1000 text-2xl font-bold"
              aria-label="Cerrar modal"
            >
              &times;
            </button>

            {/* PDF embebido */}
            <iframe
              src={selectedPDF}
              className="w-full h-full rounded-b-lg"
              title="Documento PDF"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
