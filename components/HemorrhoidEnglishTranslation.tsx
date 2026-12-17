"use client";

import { useEffect } from "react";

const translations: Record<string, string> = {
  "Kit hémorroïde": "Hemorrhoid Kit",
  "Bien-être général": "General well-being",
  "Kit de plantes": "Herbal kit",
  "Association de plantes traditionnellement utilisées pour accompagner le confort circulatoire et le bien-être veineux.": "A combination of plants traditionally used to support circulatory comfort and venous well-being.",
  "Le Kit hémorroïde associe le Marronnier d’Inde, le Fragon (Petit-houx), le Cassis et la Vigne rouge. Ces plantes sont traditionnellement utilisées pour accompagner la circulation et le confort veineux au quotidien.": "The Hemorrhoid Kit combines Horse Chestnut, Butcher’s Broom, Blackcurrant and Red Vine. These plants have traditionally been used to support circulation and everyday venous comfort.",
  "Marronnier d’Inde": "Horse Chestnut",
  "Fragon (Petit-houx)": "Butcher’s Broom",
  "Cassis": "Blackcurrant",
  "Vigne rouge": "Red Vine",
  "Ces plantes sont traditionnellement utilisées par voie orale dans différentes préparations destinées à accompagner le confort circulatoire et le bien-être veineux.": "These plants have traditionally been used orally in various preparations intended to support circulatory comfort and venous well-being.",
  "Voie orale. Respecter les indications de préparation et d’utilisation fournies avec le kit.": "Oral use. Follow the preparation and usage instructions provided with the kit.",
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

export default function HemorrhoidEnglishTranslation() {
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
