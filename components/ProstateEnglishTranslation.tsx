"use client";

import { useEffect } from "react";

const translations: Record<string, string> = {
  "Kit prostate": "Prostate Kit",
  "Bien-être général": "General well-being",
  "Kit de plantes": "Herbal kit",
  "Association de palmier nain, racine d’ortie et prunier d’Afrique, traditionnellement utilisés pour accompagner le confort urinaire et le bien-être de la prostate.": "A combination of saw palmetto, nettle root and African plum, traditionally used to support urinary comfort and prostate well-being.",
  "Le Kit prostate réunit trois plantes : le palmier nain (Serenoa repens), la racine d’ortie (Urtica dioica) et le prunier d’Afrique (Pygeum africanum). Elles sont traditionnellement utilisées dans différentes préparations destinées à accompagner le confort urinaire et le bien-être prostatique.": "The Prostate Kit brings together three plants: saw palmetto (Serenoa repens), nettle root (Urtica dioica) and African plum (Pygeum africanum). They are traditionally used in various preparations intended to support urinary comfort and prostate well-being.",
  "Palmier nain (Serenoa repens)": "Saw palmetto (Serenoa repens)",
  "Racine d’ortie (Urtica dioica)": "Nettle root (Urtica dioica)",
  "Prunier d’Afrique (Pygeum africanum)": "African plum (Pygeum africanum)",
  "Le palmier nain, la racine d’ortie et le prunier d’Afrique sont traditionnellement utilisés dans des préparations destinées au confort urinaire et au bien-être de la prostate.": "Saw palmetto, nettle root and African plum are traditionally used in preparations intended to support urinary comfort and prostate well-being.",
  "Palmier nain : les extraits standardisés sont généralement proposés en gélules ou capsules. Racine d’ortie : elle peut être utilisée en décoction ou sous forme de poudre/extrait sec. Prunier d’Afrique : les extraits lipidiques ou gélules standardisées sont les formes couramment utilisées. Suivre en priorité l’étiquetage du produit et les conseils d’un professionnel de santé pour la forme, le dosage et la durée adaptés.": "Saw palmetto: standardized extracts are generally available as capsules. Nettle root: it can be used as a decoction or as dried powder/extract. African plum: lipid extracts or standardized capsules are commonly used. Prioritize the product label and advice from a healthcare professional for the appropriate form, amount and duration.",
};

function translate() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const text = node as Text;
    const key = (text.textContent || "").trim();
    const translated = translations[key];
    if (translated) text.textContent = translated;
  }
}

export default function ProstateEnglishTranslation() {
  useEffect(() => {
    const apply = () => {
      if (window.localStorage.getItem("pharmacopee-language") === "en") translate();
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
