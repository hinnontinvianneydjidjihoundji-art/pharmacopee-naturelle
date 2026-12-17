import type { Product } from "@/lib/data";

/** Prix commerciaux actuels affichés sur le site, en FCFA. */
export const currentPrices: Record<string, number> = {
  "bebe-tresor": 50000,
  "the-naturel-de-fertilite": 38000,
  "le-miracle-de-la-grossesse": 45000,
  "traitement-preconception": 20000,
  "le-demarreur": 19000,
  "naturobot": 14000,
  "preparation-vitalite-sexuelle": 15000,
  "sante-de-fer": 16000,
  "kit-hemorroide": 26000,
  "kit-prostate": 18000,
  "kit-diabete": 16000,
  "kit-hypertension": 25000,
  "kit-hypotension": 23000,
  menobao: 8000,
  hepatobao: 10000,
  houttuynia: 8000,
  nightbao: 10000,
  neurobao: 9000,
  "poudre-de-perles-fines": 10000,
  feminabao: 8000,
};

export function getCurrentPrice(product: Pick<Product, "slug" | "price">): number {
  return currentPrices[product.slug] ?? product.price;
}
