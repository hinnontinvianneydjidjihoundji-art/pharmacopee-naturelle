import Link from "next/link";
import { Product } from "@/lib/data";
import WhatsAppLink from "@/components/WhatsAppLink";
import CurrencyPrice from "@/components/CurrencyPrice";
import FadeInImage from "@/components/FadeInImage";
import { getCurrentPrice } from "@/lib/prices";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/produits/${product.slug}`} className="product-image">
        <FadeInImage
          src={product.images[0]}
          alt={product.name}
          width={400}
          height={300}
          loading="lazy"
        />
        <span>{product.type}</span>
      </Link>

      <div className="product-body">
        <small>{product.categoryLabel}</small>
        <h3>{product.name}</h3>
        <p>{product.shortDescription}</p>

        <div className="product-bottom">
          <CurrencyPrice amountXof={getCurrentPrice(product)} />
          <WhatsAppLink
            productName={product.name}
            className="btn btn-primary btn-small"
          >
            Commander
          </WhatsAppLink>
        </div>
      </div>
    </article>
  );
}
