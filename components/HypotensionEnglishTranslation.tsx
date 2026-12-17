"use client";

import { useEffect } from "react";

const translations: Record<string, string> = {
  "Kit Hypotension": "Low Blood Pressure Kit",
  "Bien-être général": "General well-being",
  "Kit de plantes": "Plant kit",
  "Association de ginseng, d’éleuthérocoque, de réglisse, de romarin et d’aubépine, traditionnellement utilisés pour accompagner la vitalité et le confort circulatoire.": "A combination of ginseng, eleuthero, licorice, rosemary and hawthorn, traditionally used to support vitality and circulatory comfort.",
  "Le Kit Hypotension réunit cinq plantes : le ginseng, l’éleuthérocoque (ginseng sibérien), la réglisse, le romarin et l’aubépine. Elles sont traditionnellement utilisées dans différentes préparations destinées à accompagner la vitalité, l’énergie et le confort circulatoire.": "The Low Blood Pressure Kit combines five plants: ginseng, eleuthero (Siberian ginseng), licorice, rosemary and hawthorn. They are traditionally used in various preparations to support vitality, energy and circulatory comfort.",
  "Ginseng (rouge ou blanc)": "Ginseng (red or white)",
  "Éleuthérocoque (ginseng sibérien)": "Eleuthero (Siberian ginseng)",
  "Réglisse (racine)": "Licorice (root)",
  "Romarin (feuilles)": "Rosemary (leaves)",
  "Aubépine (fleurs et feuilles)": "Hawthorn (flowers and leaves)",
  "Le ginseng et l’éleuthérocoque sont traditionnellement utilisés comme plantes toniques et adaptogènes. La réglisse, le romarin et l’aubépine sont traditionnellement utilisés dans différentes préparations liées à la circulation, à la vitalité et au confort cardiovasculaire. Ces usages traditionnels ne constituent pas une garantie d’efficacité médicale.": "Ginseng and eleuthero are traditionally used as tonic and adaptogenic plants. Licorice, rosemary and hawthorn are traditionally used in various preparations related to circulation, vitality and cardiovascular comfort. These traditional uses do not constitute a guarantee of medical effectiveness.",
  "Préparer les plantes selon les indications du produit. La réglisse, le romarin et l’aubépine peuvent être préparés en infusion ou décoction ; le ginseng et l’éleuthérocoque sont souvent utilisés en décoction, poudre ou gélules. Respecter les doses indiquées sur l’étiquette. La réglisse est à éviter en cas d’hypertension ou de troubles rénaux et son usage prolongé n’est pas recommandé.": "Prepare the plants according to the product instructions. Licorice, rosemary and hawthorn can be prepared as an infusion or decoction; ginseng and eleuthero are often used as a decoction, powder or capsules. Follow the doses indicated on the label. Licorice should be avoided in cases of high blood pressure or kidney disorders, and prolonged use is not recommended."
};

function translateText(text: string) {
  const leading = text.match(/^\s*/)?.[0] ?? "";
  const trailing = text.match(/\s*$/)?.[0] ?? "";
  const key = text.trim();
  return translations[key] ? `${leading}${translations[key]}${trailing}` : text;
}

function translatePage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let node: Node | null;

  while ((node = walker.nextNode())) nodes.push(node as Text);

  for (const textNode of nodes) {
    const parent = textNode.parentElement;
    if (!parent || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) continue;
    const translated = translateText(textNode.nodeValue ?? "");
    if (translated !== textNode.nodeValue) textNode.nodeValue = translated;
  }
}

export default function HypotensionEnglishTranslation() {
  useEffect(() => {
    if (window.localStorage.getItem("pharmacopee-language") !== "en") return;

    translatePage();
    const observer = new MutationObserver(translatePage);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    return () => observer.disconnect();
  }, []);

  return null;
}
