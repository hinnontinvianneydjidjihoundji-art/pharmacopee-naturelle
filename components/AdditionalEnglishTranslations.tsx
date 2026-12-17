"use client";

import { useEffect } from "react";

const additionalTranslations: Record<string, string> = {
  "Bonne maman": "Good Mom",
  "Suivez les indications figurant sur l'étiquette du produit. Pour des conseils adaptés, contactez-nous via WhatsApp ou demandez l'avis d'un professionnel de santé.": "Follow the instructions on the product label. For personalized guidance, contact us via WhatsApp or ask a healthcare professional.",
  "Bonne maman est une préparation naturelle à base de plantes, proposée pour accompagner le bien-être féminin dans le cadre d'un projet de maternité.": "Good Mom is a natural plant-based preparation intended to support women's well-being as part of a journey toward motherhood.",
  "Une préparation naturelle à base de plantes, destinée à accompagner le bien-être féminin dans le cadre d'un projet de maternité.": "A natural plant-based preparation intended to support women's well-being in the context of a journey toward motherhood.",
  "Ces plantes sont traditionnellement utilisées dans certaines préparations de bien-être féminin et d'accompagnement du parcours de maternité. Ces usages relèvent de la tradition et ne constituent pas une garantie d'efficacité médicale.": "These plants are traditionally used in some preparations for women's well-being and support during the journey toward motherhood. These uses are part of traditional practice and do not guarantee medical effectiveness.",
  "Robuste Bébé": "Robust Baby",
  "Une préparation naturelle à base de pulpe de baobab, traditionnellement appréciée dans l'alimentation et le bien-être du jeune enfant.": "A natural preparation made from baobab pulp, traditionally appreciated as part of children's nutrition and well-being.",
  "Robuste Bébé est une préparation naturelle à base de pulpe de baobab, communément appelée « pain de singe ». Elle est traditionnellement appréciée comme aliment naturel dans l'accompagnement du bien-être et de la vitalité du bébé.": "Robust Baby is a natural preparation made from baobab pulp, commonly known as baobab fruit. It is traditionally appreciated as a natural food to support the baby's well-being and vitality.",
  "Pulpe de baobab": "Baobab pulp",
  "Naturellement riche en calcium": "Naturally rich in calcium",
  "Vitamine C": "Vitamin C",
  "Minéraux": "Minerals",
  "La pulpe de baobab est traditionnellement consommée comme aliment et appréciée pour sa richesse naturelle en nutriments. Pour le jeune enfant, elle s'intègre dans l'alimentation selon l'âge et les recommandations adaptées.": "Baobab pulp is traditionally consumed as a food and appreciated for its natural nutritional value. For young children, it can be introduced into the diet according to age and appropriate recommendations.",
  "Introduire progressivement en petite quantité dans les bouillies ou préparations alimentaires adaptées à l'âge de l'enfant. Toujours respecter les conseils du professionnel de santé et les indications figurant sur l'étiquette du produit.": "Introduce gradually in small amounts into porridge or food preparations suitable for the child's age. Always follow healthcare professional advice and the instructions on the product label.",
  "Totolato": "Totolato",
  "Une préparation traditionnelle à base de cannelle présentée pour accompagner la vitalité et le bien-être sexuel.": "A traditional cinnamon-based preparation presented to support vitality and sexual well-being.",
  "Totolato est une préparation traditionnelle à base de cannelle, l'écorce intérieure séchée du cannelier. Elle accompagne la vitalité, le tonus et le bien-être sexuel chez l'homme et la femme.": "Totolato is a traditional cinnamon-based preparation made from the dried inner bark of the cinnamon tree. It is presented to support vitality, energy and sexual well-being in both men and women.",
  "Cannelle (écorce intérieure séchée du cannelier)": "Cinnamon (dried inner bark of the cinnamon tree)",
  "La cannelle est traditionnellement utilisée comme tonifiant et aphrodisiaque naturel. Les mentions de soutien hormonal, d'amélioration de la circulation sanguine et de fonction sexuelle restent des allégations traditionnelles et ne constituent pas une preuve d'efficacité médicale.": "Cinnamon is traditionally used as a natural tonic and aphrodisiac. Claims about hormonal support, improved blood circulation and sexual function remain traditional claims and do not constitute evidence of medical effectiveness.",
  "Pour une infusion : faire bouillir 1 à 2 bâtons de cannelle, ou environ 1 cuillère à café de cannelle en poudre, dans de l'eau pendant 10 à 15 minutes. Laisser infuser puis boire chaud. La quantité et la fréquence doivent rester conformes aux indications du produit ou du vendeur.": "For an infusion: boil 1 to 2 cinnamon sticks, or about 1 teaspoon of ground cinnamon, in water for 10 to 15 minutes. Let it steep, then drink warm. The amount and frequency should follow the product instructions or the seller's guidance.",
  "Robuste santé": "Robust Health",
  "Mélange de plantes": "Plant blend",
  "Champignon Chaga": "Chaga mushroom",
  "Ginseng ou Astragale": "Ginseng or Astragalus",
  "Écorces séchées": "Dried bark",
  "Racines séchées": "Dried roots",
  "Champignon Chaga (à gauche, morceaux bruns/oranges)": "Chaga mushroom (left, brown/orange pieces)",
  "Racine de Ginseng ou d'Astragale (au centre, bocal jaune)": "Ginseng or Astragalus root (center, yellow jar)",
  "Écorces et Racines séchées (bocaux du bas et de droite)": "Dried bark and roots (bottom and right jars)",
  "Riche en antioxydants, il aide à renforcer le système immunitaire, à lutter contre le stress oxydatif et à soutenir la vitalité générale.": "Rich in antioxidants, it is traditionally used to support natural defenses, help the body cope with oxidative stress and support general vitality.",
  "Un mélange de champignon Chaga, de racine de Ginseng ou d'Astragale, ainsi que d'écorces et racines séchées, proposé pour accompagner le bien-être et la vitalité générale.": "A blend of Chaga mushroom, Ginseng or Astragalus root, as well as dried bark and roots, presented to support general well-being and vitality.",
  "Plantes adaptogènes majeures utilisées pour stimuler l'énergie, réduire la fatigue physique et mentale, et améliorer la résistance au stress.": "Major adaptogenic plants traditionally used to support energy, reduce physical and mental fatigue, and improve the body's response to stress.",
  "Généralement utilisées sous forme d'infusions ou de décoctions pour soutenir la digestion, réduire les inflammations ou détoxifier l'organisme.": "Generally used as infusions or decoctions to support digestion, soothe inflammation and support the body's natural processes.",
  "Ces ingrédients s'utilisent principalement sous forme de décoction (ébullition prolongée dans l'eau pour extraire les principes actifs des racines et écorces) ou de macération.": "These ingredients are mainly used as a decoction (prolonged boiling in water to extract compounds from roots and bark) or as a maceration.",
  "Les plantes médicinales contiennent des principes actifs puissants. Il est essentiel de vérifier les interactions possibles avec d'autres traitements et d'adapter le dosage selon vos besoins.": "Medicinal plants contain potent active compounds. It is important to check for possible interactions with other treatments and to use an appropriate amount according to your needs.",
  "Santé de fer": "Iron Health",
  "Un mélange de plantes traditionnellement utilisé pour accompagner le bien-être, la vitalité et le confort général.": "A blend of plants traditionally used to support general well-being, vitality and overall comfort.",
  "Santé de fer associe plusieurs plantes et ingrédients traditionnellement utilisés dans des préparations de bien-être, notamment le curcuma, le ginseng rouge, l'ashwagandha, la réglisse, l'aloe vera, le poivre noir et les champignons séchés / shiitake.": "Iron Health combines several plants and ingredients traditionally used in wellness preparations, including turmeric, red ginseng, ashwagandha, licorice, aloe vera, black pepper and dried mushrooms / shiitake.",
  "Curcuma": "Turmeric",
  "Ginseng rouge": "Red ginseng",
  "Ashwagandha": "Ashwagandha",
  "Bâtons de réglisse": "Licorice sticks",
  "Aloe vera": "Aloe vera",
  "Poivre noir": "Black pepper",
  "Champignons séchés / Shiitake": "Dried mushrooms / Shiitake",
  "Ces ingrédients sont traditionnellement utilisés pour accompagner le bien-être général, la vitalité, le confort digestif et articulaire, ainsi que les défenses naturelles. Ces usages traditionnels ne constituent pas une garantie d'efficacité médicale.": "These ingredients are traditionally used to support general well-being, vitality, digestive and joint comfort, and natural defenses. These traditional uses do not constitute a guarantee of medical effectiveness.",
  "Les informations précises de préparation et de dosage doivent être suivies selon l'étiquette du produit. La réglisse et certaines plantes adaptogènes peuvent interagir avec des médicaments ou influencer la tension artérielle ; demandez conseil à un professionnel de santé en cas de traitement ou de problème de santé.": "Follow the product label for precise preparation and dosage. Licorice and some adaptogenic plants may interact with medicines or affect blood pressure; seek advice from a healthcare professional if you take medication or have a health condition.",
  "Kit hémorroïde": "Hemorrhoid Kit",
  "Kit de plantes": "Plant kit",
  "Association de plantes traditionnellement utilisées pour accompagner le confort circulatoire et le bien-être veineux.": "A combination of plants traditionally used to support circulatory comfort and venous well-being.",
  "Le Kit hémorroïde associe le Marronnier d’Inde, le Fragon (Petit-houx), le Cassis et la Vigne rouge. Ces plantes sont traditionnellement utilisées pour accompagner la circulation et le confort veineux au quotidien.": "The Hemorrhoid Kit combines horse chestnut, butcher’s broom, blackcurrant and red vine. These plants are traditionally used to support circulation and everyday venous comfort.",
  "Marronnier d’Inde": "Horse chestnut",
  "Fragon (Petit-houx)": "Butcher’s broom",
  "Cassis": "Blackcurrant",
  "Vigne rouge": "Red vine",
  "Ces plantes sont traditionnellement utilisées par voie orale dans différentes préparations destinées à accompagner le confort circulatoire et le bien-être veineux.": "These plants are traditionally used orally in various preparations intended to support circulatory comfort and venous well-being.",
  "Voie orale. Respecter les indications de préparation et d’utilisation fournies avec le kit.": "Oral use. Follow the preparation and use instructions provided with the kit.",
  "Kit prostate": "Prostate Kit",
  "Association de palmier nain, racine d’ortie et prunier d’Afrique, traditionnellement utilisés pour accompagner le confort urinaire et le bien-être de la prostate.": "A combination of saw palmetto, nettle root and African plum, traditionally used to support urinary comfort and prostate well-being.",
  "Le Kit prostate réunit trois plantes : le palmier nain (Serenoa repens), la racine d’ortie (Urtica dioica) et le prunier d’Afrique (Pygeum africanum). Elles sont traditionnellement utilisées dans différentes préparations destinées à accompagner le confort urinaire et le bien-être prostatique.": "The Prostate Kit brings together three plants: saw palmetto (Serenoa repens), nettle root (Urtica dioica) and African plum (Pygeum africanum). They are traditionally used in various preparations intended to support urinary comfort and prostate well-being.",
  "Palmier nain (Serenoa repens)": "Saw palmetto (Serenoa repens)",
  "Racine d’ortie (Urtica dioica)": "Nettle root (Urtica dioica)",
  "Prunier d’Afrique (Pygeum africanum)": "African plum (Pygeum africanum)",
  "Le palmier nain, la racine d’ortie et le prunier d’Afrique sont traditionnellement utilisés dans des préparations destinées au confort urinaire et au bien-être de la prostate. Ces usages traditionnels ne constituent pas une garantie d’efficacité médicale.": "Saw palmetto, nettle root and African plum are traditionally used in preparations intended to support urinary comfort and prostate well-being. These traditional uses do not constitute a guarantee of medical effectiveness.",
  "Palmier nain : les extraits standardisés sont généralement proposés en gélules ou capsules ; un usage type cité pour les extraits standardisés est de 320 mg par jour, pris au moment des repas. Racine d’ortie : elle peut être utilisée en décoction ou sous forme de poudre/extrait sec ; pour une préparation maison, environ 3 à 5 g de racines séchées et concassées dans 250 ml d’eau, porter à ébullition puis laisser frémir 10 minutes, infuser 10 minutes hors du feu et filtrer. Un usage traditionnel cité est de 2 à 3 tasses par jour. Prunier d’Afrique : les extraits lipidiques ou gélules standardisées sont les formes couramment utilisées ; les indications présentées citent généralement 100 à 200 mg d’extrait par jour. Suivre en priorité l’étiquetage du produit et les conseils d’un professionnel de santé pour la forme, le dosage et la durée adaptés.": "Saw palmetto: standardized extracts are generally available as capsules; one cited typical use for standardized extracts is 320 mg per day, taken with meals. Nettle root: it can be used as a decoction or as dried powder/extract; for a homemade preparation, use about 3 to 5 g of dried, crushed roots in 250 ml of water, bring to a boil, simmer for 10 minutes, steep off the heat for another 10 minutes, then strain. A traditional use cited is 2 to 3 cups per day. African plum: lipid extracts or standardized capsules are commonly used; the information provided cites generally 100 to 200 mg of extract per day. Prioritize the product label and advice from a healthcare professional for the appropriate form, amount and duration.",
  "Kit diabète": "Diabetes Kit",
  "Association de cannelle, fenugrec, gymnema et thé vert, traditionnellement utilisés pour accompagner le bien-être métabolique et la gestion de l’alimentation.": "A combination of cinnamon, fenugreek, gymnema and green tea, traditionally used to support metabolic well-being and dietary management.",
  "Le Kit diabète réunit quatre plantes : la cannelle (Chine ou Ceylan), le fenugrec, le gymnema (Gymnema sylvestre) et le thé vert. Elles sont traditionnellement utilisées dans différentes préparations destinées à accompagner le bien-être métabolique et la gestion de l'alimentation.": "The Diabetes Kit brings together four plants: cinnamon (Chinese or Ceylon), fenugreek, gymnema (Gymnema sylvestre) and green tea. They are traditionally used in various preparations intended to support metabolic well-being and dietary management.",
  "Cannelle (Chine ou Ceylan)": "Cinnamon (Chinese or Ceylon)",
  "Fenugrec": "Fenugreek",
  "Gymnema (Gymnema sylvestre)": "Gymnema (Gymnema sylvestre)",
  "Thé vert": "Green tea",
  "La cannelle, le fenugrec, le gymnema et le thé vert sont traditionnellement utilisés dans des préparations destinées à accompagner le bien-être métabolique et la gestion de l'alimentation. Ces usages traditionnels ne constituent pas une garantie d'efficacité médicale.": "Cinnamon, fenugreek, gymnema and green tea are traditionally used in preparations intended to support metabolic well-being and dietary management. These traditional uses do not constitute a guarantee of medical effectiveness.",
  "Cannelle : peut être intégrée à l’alimentation sous forme de poudre ou préparée en infusion, en quantité modérée. Fenugrec : les graines peuvent être incorporées moulues dans les plats, préparées en décoction ou utilisées sous forme de gélules selon la notice du fabricant. Gymnema : principalement sous forme de gélules ou d’extrait sec ; les feuilles séchées peuvent aussi être préparées en infusion. Thé vert : se boit sous forme d’infusion quotidienne, de préférence sans sucre ajouté. Suivre les indications du produit et demander conseil à un professionnel de santé, notamment en cas de traitement qui agit sur la glycémie.": "Cinnamon: can be added to food as a powder or prepared as an infusion in moderate amounts. Fenugreek: seeds can be ground and added to meals, prepared as a decoction, or used as capsules according to the manufacturer's instructions. Gymnema: mainly used as capsules or dry extract; dried leaves can also be prepared as a traditional infusion. Green tea: consumed as a daily infusion, preferably without added sugar. Follow the product instructions and seek healthcare professional advice, especially when taking medication that affects blood glucose.",
  "Les plantes de ce kit peuvent influencer la glycémie. Elles ne doivent pas remplacer un traitement médical. Demander conseil à un professionnel de santé avant utilisation, notamment en cas de diabète, de traitement hypoglycémiant, de grossesse ou d’allaitement.": "The plants in this kit may affect blood glucose levels. They should not replace medical treatment. Seek advice from a healthcare professional before use, especially if you have diabetes or take glucose-lowering medication, or during pregnancy or breastfeeding.",
};

function translatePage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let node: Node | null;

  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (parent && !["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) {
      nodes.push(node as Text);
    }
  }

  nodes.forEach((textNode) => {
    const current = textNode.textContent || "";
    const leading = current.match(/^\s*/)?.[0] ?? "";
    const trailing = current.match(/\s*$/)?.[0] ?? "";
    const key = current.trim();
    const translated = additionalTranslations[key];

    if (translated && key !== translated) {
      textNode.textContent = `${leading}${translated}${trailing}`;
    }
  });
}

export default function AdditionalEnglishTranslations() {
  useEffect(() => {
    const applyIfEnglish = () => {
      if (window.localStorage.getItem("pharmacopee-language") === "en") {
        translatePage();
      }
    };

    applyIfEnglish();

    const observer = new MutationObserver(applyIfEnglish);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
