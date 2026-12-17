import { Leaf, ShieldCheck, HeartHandshake } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import PageHero from "@/components/PageHero";

export default function AboutPage() {
  return (
    <main>
      <Header />

      <PageHero
        eyebrow="À PROPOS"
        title="Une approche simple et transparente du bien-être naturel."
      >
        <p>
          Pharmacopee présente une sélection de plantes, préparations et
          tisanes destinées au bien-être naturel, avec une information claire
          sur les produits proposés.
        </p>
      </PageHero>

      <section className="section">
        <div className="container value-grid">
          <div className="value-card">
            <Leaf />
            <h3>Nature</h3>
            <p>
              Nous présentons l&apos;origine, la composition et le mode de
              présentation des produits aussi clairement que possible.
            </p>
          </div>

          <div className="value-card">
            <ShieldCheck />
            <h3>Transparence</h3>
            <p>
              Les informations publiées sont présentées sans promesse de
              résultat garanti. Chaque personne peut réagir différemment aux
              produits naturels.
            </p>
          </div>

          <div className="value-card">
            <HeartHandshake />
            <h3>Accompagnement</h3>
            <p>
              Nous restons disponibles pour répondre aux questions sur les
              produits et orienter vers un professionnel de santé lorsque la
              situation le nécessite.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}
