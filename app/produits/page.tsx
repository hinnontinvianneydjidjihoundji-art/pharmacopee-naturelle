import { products } from "@/lib/data";
import { additionalProducts } from "@/lib/additional-products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import ProductSearch from "@/components/ProductSearch";

type ProductsPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const allProducts = [...products, ...additionalProducts];

  const filtered = params.category
    ? allProducts.filter((p) => p.category === params.category)
    : allProducts;

  const title =
    params.category === "fertility"
      ? "Fertilité & bien-être reproductif"
      : params.category === "sexual_wellness"
      ? "Vitalité sexuelle"
      : params.category === "general_wellness"
      ? "Bien-être général"
      : "Tous nos produits";

  return (
    <main>
      <Header />

      <PageHero eyebrow="CATALOGUE" title={title}>
        <p>
          Découvrez les produits disponibles. Les informations doivent être
          vérifiées avant publication commerciale.
        </p>
      </PageHero>

      <section className="section">
        <div className="container">
          <ProductSearch products={allProducts} />

          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}
