import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppFloatingIcon = () => {
  const whatsappNumber = "917349417010";

  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition duration-300 ease-in-out"
    >
      <FaWhatsapp size={24} />
    </a>
  );
};

export default WhatsAppFloatingIcon;
