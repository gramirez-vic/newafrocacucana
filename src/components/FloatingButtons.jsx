import { useState } from "react";
import { Plus, MessageCircle } from "lucide-react";
import pseLogo from "../assets/logo-pse.png";
import avalPayLogo from "../assets/AVAL_PAY_CENTER.webp";

export default function FloatingButtons() {
  const [isOpen, setIsOpen] = useState(false);

  const buttons = [
    {
      // WhatsApp (solo icono)
      type: "icon",
      icon: <MessageCircle size={22} />,
      label: "WhatsApp",
      bg: "bg-green-500 hover:bg-green-600",
      link: "https://wa.me/573136046183",
    },
    {
      // PSE (imagen)
      type: "image",
      image: pseLogo,
      label: "PSE",
      bg: "bg-white hover:bg-gray-100 border border-gray-300",
      link: "https://wss-oficina-virtual-light-byaqcpcxc5grasge.canadacentral-01.azurewebsites.net/?clientid=afrsa83974115*/5",
    },
    {
      // Aval Pay (imagen)
      type: "image",
      image: avalPayLogo,
      label: "Aval Pay",
      bg: "bg-white hover:bg-gray-100 border border-gray-300",
      link: "https://www.avalpaycenter.com/wps/portal/portal-de-pagos/web/pagos-aval/resultado-busqueda/realizar-pago?idConv=00022036&origen=buscar",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* Botones que se despliegan */}
      <div
        className={`flex flex-col gap-3 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {buttons.map((button, index) => (
          <a
            key={index}
            href={button.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button.bg} w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl overflow-hidden`}
            title={button.label}
            aria-label={button.label}
          >

            {/* Si es icono lucide-react */}
            {button.type === "icon" && (
              <span className="text-white">{button.icon}</span>
            )}

            {/* Si es imagen (llenan todo sin bordes) */}
            {button.type === "image" && (
              <img
                src={button.image}
                alt={button.label}
                className="w-full h-full object-contain p-1"
              />
            )}

          </a>
        ))}
      </div>

      {/* Botón principal (+) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#A45D2C] hover:bg-[#874B25] text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-2xl"
        title={isOpen ? "Cerrar menú de accesos" : "Abrir menú de accesos"}
        aria-label={isOpen ? "Cerrar menú de accesos" : "Abrir menú de accesos"}
        aria-expanded={isOpen}
      >
        <Plus
          size={32}
          className={`transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}
        />
      </button>

    </div>
  );
}
