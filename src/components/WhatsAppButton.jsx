
import { MessageCircle } from "lucide-react";
import "./WhatsAppButton.css";

function WhatsAppButton() {
  const whatsappNumber = "918082338807";

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Hello Travel With Roman! I want to know more about Kashmir tour packages."
      )}`}
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={28} />
      <span>Chat with us</span>
    </a>
  );
}

export default WhatsAppButton;
