import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919890370849"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-6
        right-6
        bg-green-500
        hover:bg-green-600
        text-white
        p-4
        rounded-full
        shadow-xl
        flex
        items-center
        justify-center
        transition-all
        duration-300
      "
    >
      <FaWhatsapp size={24} />
    </a>
  );
}

export default WhatsAppButton;