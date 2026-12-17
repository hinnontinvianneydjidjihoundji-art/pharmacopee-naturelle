import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Leaf,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { products, testimonials } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import ProductCard from "@/components/ProductCard";
import WhatsAppLink from "@/components/WhatsAppLink";

export default function Home() {
  return (
    <main>
      <Header />

      <section className="certification-section" aria-label="Certification">
        <div className="container">
          <Image
            src="/images/Certification.jpeg"
            alt="Certification"
            width={1200}
            height={500}
            style={{ width: "100%", height: "auto", display: "block" }}
            priority
          />
        </div>
      </section>

      <section className="hero">
        <div className="container hero-grid" style={{ gridTemplateColumns: "1fr" }}>
          <div>
            <div className="eyebrow">PLANTES • TISANES • BIEN-ÊTRE</div>
            <h1>
              Votre bien-être intime, <span>naturellement.</span>
            </h1>
            <p>
              Découvrez notre sélection de plantes, tisanes et produits
              naturels proposés pour accompagner la vitalité sexuelle et le
              bien-être reproductif.
            </p>

            <div className="hero-actions">
              <Link href="/produits?category=sexual_wellness" className="btn btn-primary">
                Vitalité sexuelle <ArrowRight size={18} />
              </Link>
              <Link href="/produits?category=fertility" className="btn btn-outline">
                Fertilité
              </Link>
              <Link href="/produits?category=general_wellness" className="btn btn-outline">
                Bien-être général
              </Link>
            </div>

            <div className="trust-row">
              <span><Leaf size={16} /> Sélection naturelle</span>
              <span><MessageCircle size={16} /> Assistance WhatsApp</span>
              <span><ShieldCheck size={16} /> Informations transparentes</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft popular-products-section">
        <div className="container">
          <div className="section-head popular-products-head">
            <div>
              <div className="eyebrow">SÉLECTION</div>
              <h2>Produits populaires</h2>
              <Link href="/produits" className="text-link">
                Voir tous les produits <ArrowRight size={20} />
              </Link>
            </div>
          </div>

          <div className="product-grid">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container testimonial-highlight">
          <div>
            <div className="eyebrow">TÉMOIGNAGES</div>
            <h2>Des expériences partagées par nos clients</h2>
            <Link href="/temoignages" className="btn btn-outline">
              Voir les témoignages <ArrowRight size={17} />
            </Link>
          </div>

          <div className="testimonial-mini">
            <div className="stars">★★★★★</div>
            <p>📍 {testimonials[0].city}</p>
            <strong>{testimonials[0].product}</strong>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta">
          <div>
            <div className="eyebrow">BESOIN D&apos;INFORMATIONS ?</div>
            <h2>Parlez directement à notre équipe.</h2>
            <p>
              Une question sur un produit, le prix ou la commande ?
              Contactez-nous sur WhatsApp.
            </p>
          </div>
          <WhatsAppLink className="btn btn-light">
            <MessageCircle size={18} /> Nous écrire sur WhatsApp
          </WhatsAppLink>
        </div>
      </section>

      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}
