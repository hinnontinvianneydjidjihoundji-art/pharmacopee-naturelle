"use client";

import { useEffect } from "react";

const translations: Record<string, string> = {
  "Kit Hypertension": "Hypertension Kit",
  "Bien-être général": "General well-being",
  "Kit de plantes": "Plant kit",
  "Association de bissap, d’olivier, d’aubépine et de plantes relaxantes, traditionnellement utilisées pour accompagner le bien-être cardiovasculaire et la détente.": "A combination of hibiscus, olive leaves, hawthorn and relaxing herbs, traditionally used to support cardiovascular well-being and relaxation.",
  "Le Kit Hypertension réunit le bissap (Hibiscus sabdariffa), les feuilles d’olivier (Olea europaea), l’aubépine (Crataegus) et des plantes relaxantes : valériane, mélisse, passiflore et tilleul. Elles sont traditionnellement utilisées dans différentes préparations destinées à accompagner le bien-être circulatoire, cardiovasculaire et nerveux.": "The Hypertension Kit combines hibiscus (Hibiscus sabdariffa), olive leaves (Olea europaea), hawthorn (Crataegus), and relaxing herbs: valerian, lemon balm, passionflower and linden. These plants are traditionally used in various preparations to support circulatory, cardiovascular and nervous well-being.",
  "Bissap (Hibiscus sabdariffa)": "Hibiscus (Hibiscus sabdariffa)",
  "Feuilles d’olivier (Olea europaea)": "Olive leaves (Olea europaea)",
  "Aubépine (Crataegus)": "Hawthorn (Crataegus)",
  "Valériane": "Valerian",
  "Mélisse": "Lemon balm",
  "Passiflore": "Passionflower",
  "Tilleul": "Linden",
  "Le bissap, l’olivier et l’aubépine sont traditionnellement utilisés dans des préparations liées au confort circulatoire et au bien-être cardiovasculaire. La valériane, la mélisse, la passiflore et le tilleul sont traditionnellement utilisés pour favoriser la détente et apaiser le système nerveux. Ces usages traditionnels ne constituent pas une garantie d’efficacité médicale ni un remplacement d’un traitement prescrit.": "Hibiscus, olive leaves and hawthorn are traditionally used in preparations related to circulatory comfort and cardiovascular well-being. Valerian, lemon balm, passionflower and linden are traditionally used to promote relaxation and calm the nervous system. These traditional uses do not constitute a guarantee of medical effectiveness or a replacement for prescribed treatment.",
  "Préparer chaque plante selon les indications du produit. Le bissap, l’olivier, l’aubépine et le mélange mélisse–passiflore–tilleul peuvent être préparés en infusion ; la valériane est généralement utilisée en gélules ou extrait, souvent le soir. Respecter les doses indiquées sur l’étiquette et ne pas remplacer un traitement médical.": "Prepare each plant according to the product instructions. Hibiscus, olive leaves, hawthorn and the lemon balm–passionflower–linden blend can be prepared as herbal tea; valerian is generally used as capsules or an extract, often in the evening. Follow the doses indicated on the label and do not replace medical treatment."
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

export default function HypertensionEnglishTranslation() {
  useEffect(() => {
    if (window.localStorage.getItem("pharmacopee-language") !== "en") return;

    translatePage();
    const observer = new MutationObserver(translatePage);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    return () => observer.disconnect();
  }, []);

  return null;
}
