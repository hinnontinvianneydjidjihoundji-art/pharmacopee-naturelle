import { MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import PageHero from "@/components/PageHero";
import WhatsAppLink from "@/components/WhatsAppLink";

export default function ContactPage() {
  return (
    <main>
      <Header />

      <PageHero eyebrow="CONTACT" title="Une question ? Parlons-en.">
        <p>
          Pour connaître le prix, la disponibilité, la livraison ou obtenir
          des informations sur un produit, contactez-nous directement.
        </p>
        <WhatsAppLink className="btn btn-primary btn-large">
          <MessageCircle /> Écrire sur WhatsApp
        </WhatsAppLink>
      </PageHero>

      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}
