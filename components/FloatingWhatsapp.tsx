import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";

export default function FloatingWhatsapp() {
  return (
    <WhatsAppLink
      className="floating-whatsapp"
      ariaLabel="Contacter sur WhatsApp"
    >
      <MessageCircle />
    </WhatsAppLink>
  );
}
