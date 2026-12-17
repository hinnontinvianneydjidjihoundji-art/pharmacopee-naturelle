import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { products } from "@/lib/data";
import { additionalProducts } from "@/lib/additional-products";
import Header from "@/components/Header";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import WhatsAppLink from "@/components/WhatsAppLink";
import CurrencyPrice from "@/components/CurrencyPrice";
import BackToProducts from "@/components/BackToProducts";
import FadeInImage from "@/components/FadeInImage";
import { getCurrentPrice } from "@/lib/prices";

const allProducts = [...products, ...additionalProducts];

export function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

function getTraditionalUses(product: (typeof allProducts)[number]) {
  // Keep the two newest products consistent with the concise presentation
  // used by the older products: no extra disclaimer inside this section.
  if (product.slug === "robuste-sante") {
    return "Le Chaga, le Ginseng, l'Astragale et certaines écorces ou racines sont utilisés traditionnellement dans différentes préparations de bien-être, notamment pour accompagner la vitalité générale.";
  }

  if (product.slug === "sante-de-fer") {
    return "Ces ingrédients sont traditionnellement utilisés dans différentes préparations de bien-être pour accompagner la vitalité, le confort digestif et articulaire, ainsi que les défenses naturelles.";
  }

  return product.traditionalUses;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);

  if (!product) notFound();

  const preparationText = product.preparation.includes("à compléter")
    ? "Les informations de préparation et d’utilisation sont indiquées sur l’étiquette du produit. Pour une utilisation adaptée, suivez les recommandations du médecin et contactez-nous via WhatsApp pour obtenir les indications nécessaires."
    : product.preparation;

  const traditionalUsesText = getTraditionalUses(product);

  return (
    <main>
      <Header />

      <section className="section">
        <div className="container">
          <BackToProducts />

          <div className="detail-grid">
            <div className="detail-gallery">
              <FadeInImage
                src={product.images[0]}
                alt={product.name}
                width={800}
                height={600}
                loading="eager"
              />
            </div>

            <div className="detail-info">
              <div className="eyebrow">{product.categoryLabel}</div>
              <h1>{product.name}</h1>
              <p className="lead">{product.description}</p>
              <CurrencyPrice amountXof={getCurrentPrice(product)} className="price-large" />

              <WhatsAppLink productName={product.name} className="btn btn-primary btn-large">
                <MessageCircle size={19} /> Commander sur WhatsApp
              </WhatsAppLink>
            </div>
          </div>

          <div className="detail-sections">
            <section>
              <h2>Usage traditionnel</h2>
              <p>{traditionalUsesText}</p>
            </section>

            <section>
              <h2>Composition</h2>
              <ul>
                {product.ingredients.map((ingredient) => (
                  <li key={ingredient}>{ingredient}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2>Préparation et utilisation</h2>
              <p>{preparationText}</p>
            </section>
          </div>
        </div>
      </section>

      <FloatingWhatsapp />
    </main>
  );
}

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};
