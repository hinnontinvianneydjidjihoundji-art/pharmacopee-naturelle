"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/data";
import { getCurrentPrice } from "@/lib/prices";

type ProductSearchProps = {
  products: Product[];
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// English search terms mapped to the French catalogue vocabulary.
const englishSearchTerms: Record<string, string[]> = {
  product: ["produit"],
  products: ["produits"],
  plant: ["plante"],
  plants: ["plantes"],
  herb: ["plante"],
  herbs: ["plantes"],
  ingredient: ["ingredient"],
  ingredients: ["ingredients"],
  "sexual vitality": ["vitalite sexuelle"],
  vitality: ["vitalite"],
  sexual: ["sexuel", "sexuelle"],
  fertility: ["fertilite"],
  reproductive: ["reproductif", "reproductive"],
  pregnancy: ["grossesse"],
  motherhood: ["maternite"],
  prostate: ["prostate", "urinaire", "urinary"],
  "prostate health": ["prostate", "bien-etre prostatique"],
  urinary: ["urinaire"],
  "urinary comfort": ["confort urinaire"],
  "saw palmetto": ["palmier nain"],
  palmetto: ["palmier nain"],
  nettle: ["ortie"],
  "nettle root": ["racine d'ortie", "racine ortie"],
  "african plum": ["prunier d'afrique"],
  pygeum: ["pygeum", "prunier d'afrique"],
  "general well-being": ["bien-etre general"],
  "well-being": ["bien-etre"],
  wellbeing: ["bien-etre"],
  health: ["sante"],
  energy: ["energie"],
  endurance: ["endurance"],
  stress: ["stress"],
  fatigue: ["fatigue"],
  digestion: ["digestion"],
  sleep: ["sommeil"],
  relaxation: ["detente"],
  immunity: ["immunite", "defenses naturelles"],
  immune: ["immunite"],
  skin: ["peau"],
  joint: ["articulaire", "articulations"],
  joints: ["articulations"],
  liver: ["foie", "hepatique"],
  root: ["racine"],
  roots: ["racines"],
  bark: ["ecorces"],
  mushroom: ["champignon"],
  mushrooms: ["champignons"],
  tea: ["tisane", "the"],
  infusion: ["infusion"],
  powder: ["poudre"],
  preparation: ["preparation"],
  ginger: ["gingembre"],
  ginseng: ["ginseng"],
  maca: ["maca"],
  clove: ["clou de girofle"],
  mint: ["menthe"],
  moringa: ["moringa"],
  hibiscus: ["hibiscus", "bissap"],
  turmeric: ["curcuma"],
  pepper: ["poivre"],
  "black pepper": ["poivre noir"],
  ashwagandha: ["ashwagandha"],
  licorice: ["reglisse"],
  "aloe vera": ["aloe vera"],
  shiitake: ["shiitake"],
  chaga: ["chaga"],
  cinnamon: ["cannelle"],
  tribulus: ["tribulus"],
  fenugreek: ["fenugrec"],
  sage: ["sauge"],
  raspberry: ["framboisier", "framboise"],
  "red clover": ["trefle rouge"],
  chasteberry: ["gattilier"],
};

const englishProductNames: Record<string, string> = {
  "Bébé Trésor": "Bébé Trésor",
  "Thé Naturel de Fertilité": "Natural Fertility Tea",
  "Le Miracle de la Grossesse": "Pregnancy Miracle",
  "Traitement préconception": "Preconception Support",
  "Le Démarreur – Racine de cure-dent Gouro": "The Starter – Gouro toothpick root",
  "Préparation naturelle – Vitalité sexuelle": "Natural preparation – Sexual vitality",
  "Robuste santé": "Robust Health",
  "Santé de fer": "Iron Health",
  "Kit hémorroïde": "Hemorrhoid Kit",
  "Kit prostate": "Prostate Kit",
};

const englishCategories: Record<string, string> = {
  sexual_wellness: "Sexual vitality",
  fertility: "Fertility",
  general_wellness: "General well-being",
};

function getSearchText(product: Product) {
  return normalize(
    [
      product.name,
      product.category,
      product.categoryLabel,
      product.type,
      product.shortDescription,
      product.description,
      product.ingredients.join(" "),
      product.traditionalUses,
      product.preparation,
      String(getCurrentPrice(product)),
    ].join(" ")
  );
}

function getEnglishSearchText(product: Product) {
  const frenchText = getSearchText(product);
  const aliases = Object.entries(englishSearchTerms)
    .filter(([, frenchTerms]) => frenchTerms.some((term) => frenchText.includes(normalize(term))))
    .map(([english]) => english);

  return normalize(
    [
      englishProductNames[product.name] ?? "",
      englishCategories[product.category] ?? "",
      ...aliases,
    ].join(" ")
  );
}

export default function ProductSearch({ products }: ProductSearchProps) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<"fr" | "en">("fr");

  useEffect(() => {
    const readLanguage = () => {
      const saved = window.localStorage.getItem("pharmacopee-language");
      setLanguage(saved === "en" ? "en" : "fr");
    };

    readLanguage();
    window.addEventListener("storage", readLanguage);
    window.addEventListener("pharmacopee-language-change", readLanguage);

    return () => {
      window.removeEventListener("storage", readLanguage);
      window.removeEventListener("pharmacopee-language-change", readLanguage);
    };
  }, []);

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) return [];

    const searchTerms = [q];
    Object.entries(englishSearchTerms).forEach(([english, frenchTerms]) => {
      const normalizedEnglish = normalize(english);
      if (q === normalizedEnglish || q.includes(normalizedEnglish)) {
        searchTerms.push(...frenchTerms.map(normalize));
      }
    });

    return products.filter((product) => {
      const frenchText = getSearchText(product);
      const englishText = getEnglishSearchText(product);
      return searchTerms.some((term) => frenchText.includes(term) || englishText.includes(term));
    });
  }, [products, query]);

  const isEnglish = language === "en";
  const placeholder = isEnglish
    ? "Search for a product, plant, ingredient, use..."
    : "Rechercher un produit, une plante, un ingrédient, un usage...";
  const ariaLabel = isEnglish ? "Search all products" : "Rechercher dans tous les produits";
  const resultLabel = isEnglish ? "result" : "résultat";
  const resultsLabel = isEnglish ? "results" : "résultats";
  const noResultsLabel = isEnglish ? "No product matches" : "Aucun produit ne correspond";
  const clearLabel = isEnglish ? "Clear search" : "Effacer la recherche";

  return (
    <div className="product-search" style={{ marginBottom: 32, position: "relative" }}>
      <div style={{ position: "relative" }}>
        <Search
          size={20}
          aria-hidden="true"
          style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", opacity: 0.7 }}
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          aria-label={ariaLabel}
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "15px 48px 15px 48px",
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,.16)",
            background: "var(--surface, #111a16)",
            color: "inherit",
            fontSize: 16,
            outline: "none",
          }}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={clearLabel}
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              border: 0,
              background: "transparent",
              color: "inherit",
              cursor: "pointer",
              padding: 6,
            }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {query && (
        <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
          {results.length > 0 ? (
            <>
              <div style={{ fontSize: 14, opacity: 0.7, marginBottom: 2 }}>
                {results.length} {results.length > 1 ? resultsLabel : resultLabel}
              </div>
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/produits/${product.slug}`}
                  className="search-result"
                  style={{
                    display: "block",
                    padding: "13px 15px",
                    borderRadius: 12,
                    border: "1px solid rgba(255,255,255,.1)",
                    background: "rgba(255,255,255,.035)",
                    color: "inherit",
                    textDecoration: "none",
                  }}
                >
                  <strong style={{ display: "block", marginBottom: 4 }}>
                    {isEnglish ? englishProductNames[product.name] ?? product.name : product.name}
                  </strong>
                  <span style={{ fontSize: 13, opacity: 0.7 }}>
                    {isEnglish ? englishCategories[product.category] ?? product.categoryLabel : product.categoryLabel} · {product.type}
                  </span>
                  <span style={{ display: "block", marginTop: 5, fontSize: 14, opacity: 0.85 }}>
                    {isEnglish
                      ? "Matching product information found in the catalogue."
                      : product.shortDescription}
                  </span>
                </Link>
              ))}
            </>
          ) : (
            <div style={{ padding: 15, borderRadius: 12, background: "rgba(255,255,255,.035)", opacity: 0.8 }}>
              {noResultsLabel} « {query} ».
            </div>
          )}
        </div>
      )}
    </div>
  );
}
