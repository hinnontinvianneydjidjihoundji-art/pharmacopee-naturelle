"use client";

import { useEffect, useState } from "react";

const translations: Record<string, string> = {
  "Accueil": "Home",
  "Produits": "Products",
  "Témoignages": "Testimonials",
  "À propos": "About us",
  "WhatsApp": "WhatsApp",
  "Vitalité sexuelle": "Sexual vitality",
  "Fertilité": "Fertility",
  "Fertilité & bien-être reproductif": "Fertility & reproductive well-being",
  "Bien-être général": "General well-being",
  "Tous nos produits": "All products",
  "Sélection naturelle": "Natural selection",
  "Assistance WhatsApp": "WhatsApp support",
  "Informations transparentes": "Transparent information",
  "Produits populaires": "Popular products",
  "Voir tous les produits": "View all products",
  "TÉMOIGNAGES": "TESTIMONIALS",
  "Des expériences partagées par nos clients": "Experiences shared by our customers",
  "Voir les témoignages": "View testimonials",
  "BESOIN D'INFORMATIONS ?": "NEED INFORMATION?",
  "Parlez directement à notre équipe.": "Talk directly to our team.",
  "Une question sur un produit, le prix ou la commande ? Contactez-nous sur WhatsApp.": "Have a question about a product, price or order? Contact us on WhatsApp.",
  "Nous écrire sur WhatsApp": "Message us on WhatsApp",
  "PLANTES • TISANES • BIEN-ÊTRE": "PLANTS • HERBAL TEAS • WELL-BEING",
  "Votre bien-être intime, naturellement.": "Your intimate well-being, naturally.",
  "Découvrez notre sélection de plantes, tisanes et produits naturels proposés pour accompagner la vitalité sexuelle et le bien-être reproductif.": "Discover our selection of plants, herbal teas and natural products offered to support sexual vitality and reproductive well-being.",
  "Sélection": "Selection",
  "CATALOGUE": "CATALOG",
  "Découvrez les produits disponibles. Les informations doivent être vérifiées avant publication commerciale.": "Discover the products available. Information should be verified before commercial publication.",
  "Retour aux produits": "Back to products",
  "Commander": "Order",
  "Commander sur WhatsApp": "Order on WhatsApp",
  "Usage traditionnel": "Traditional use",
  "Composition": "Composition",
  "Préparation et utilisation": "Preparation and use",
  "Ils partagent leur expérience": "They share their experience",
  "Découvrez les témoignages vidéo de nos clients.": "Discover video testimonials from our customers.",
  "Votre navigateur ne prend pas en charge la lecture vidéo.": "Your browser does not support video playback.",
  "Vidéo à intégrer": "Video to be added",
  "Les témoignages reflètent des expériences personnelles et ne constituent pas une preuve d'efficacité médicale ni une garantie de résultat.": "Testimonials reflect personal experiences and do not constitute proof of medical effectiveness or a guarantee of results.",
  "À PROPOS": "ABOUT US",
  "Une approche simple et transparente du bien-être naturel.": "A simple and transparent approach to natural well-being.",
  "Nature": "Nature",
  "Transparence": "Transparency",
  "Accompagnement": "Support",
  "CONTACT": "CONTACT",
  "Une question ? Parlons-en.": "Have a question? Let's talk.",
  "Écrire sur WhatsApp": "Message us on WhatsApp",
  "Navigation": "Navigation",
  "Informations": "Information",
  "Confidentialité": "Privacy",
  "Conditions": "Terms",
  "Contact": "Contact",
  "Plantes, tisanes et produits naturels pour le bien-être.": "Plants, herbal teas and natural products for well-being.",
  "Tous droits réservés.": "All rights reserved.",
  "← Accueil": "← Home",
  "Conditions de vente": "Terms of sale",
  "Commandes": "Orders",
  "Prix et paiement": "Prices and payment",
  "Livraison": "Delivery",
  "Produits et informations": "Products and information",
  "Retours et réclamations": "Returns and complaints",
  "Responsabilité": "Liability",
  "Politique de confidentialité": "Privacy policy",
  "Données collectées": "Data collected",
  "Utilisation des informations": "Use of information",
  "Conservation": "Data retention",
  "Vos droits": "Your rights",
  "Cookies et services externes": "Cookies and external services",
  "Bébé Trésor": "Bébé Trésor",
  "Thé Naturel de Fertilité": "Natural Fertility Tea",
  "Le Miracle de la Grossesse": "Pregnancy Miracle",
  "Traitement préconception": "Preconception Support",
  "Le Démarreur – Racine de cure-dent Gouro": "The Starter – Gouro toothpick root",
  "NatuRobot": "NatuRobot",
  "Préparation naturelle – Vitalité sexuelle": "Natural preparation – Sexual vitality",
  "Préparation naturelle": "Natural preparation",
  "Infusion": "Herbal tea",
  "Préparation avant grossesse": "Pre-pregnancy preparation",
  "Racine / préparation traditionnelle": "Root / traditional preparation",
  "Méthode / accompagnement naturel": "Method / natural support",
  "Extrait de plante": "Plant extract",
  "Poudre": "Powder",
  "À compléter": "To be completed",
  "Rooibos": "Rooibos",
  "Hibiscus (bissap)": "Hibiscus (bissap)",
  "Feuilles de framboisier": "Raspberry leaves",
  "Menthe douce": "Sweet mint",
  "Gingembre": "Ginger",
  "Moringa": "Moringa",
  "Bissap / hibiscus (calices)": "Bissap / hibiscus (calyces)",
  "Citronnelle": "Lemongrass",
  "Feuilles de menthe": "Mint leaves",
  "Trèfle rouge": "Red clover",
  "Ortie": "Nettle",
  "Gattilier": "Chasteberry",
  "Alchémille": "Lady's mantle",
  "Sauge": "Sage",
  "Framboisier": "Raspberry",
  "Maca": "Maca",
  "Racine de cure-dent Gouro (selon le nom fourni)": "Gouro toothpick root (according to the supplied name)",
  "Kinkéliba": "Kinkeliba",
  "Menthe": "Mint",
  "Clou de girofle": "Clove",
  "Ginseng": "Ginseng",
  "Tribulus": "Tribulus",
  "Fenugrec": "Fenugreek",
  "Cannelle (écorce intérieure séchée du cannelier)": "Cinnamon (dried inner bark of the cinnamon tree)",
  "Maca (Lepidium meyenii), racine": "Maca (Lepidium meyenii), root",
  "Rehmannia glutinosa (racine)": "Rehmannia glutinosa (root)",
  "Lycium chinense (baie de goji)": "Lycium chinense (goji berry)",
  "Cuscuta chinensis (graine)": "Cuscuta chinensis (seed)",
  "Cornus officinalis (fruit)": "Cornus officinalis (fruit)",
  "Synergie de plantes traditionnelles chinoises ciblant le système hépato-biliaire": "Synergy of traditional Chinese herbs targeting the hepatobiliary system",
  "Houttuynia cordata (extrait)": "Houttuynia cordata (extract)",
  "Plantes sédatives et apaisantes issues de la pharmacopée chinoise": "Sedative and calming herbs from traditional Chinese medicine",
  "Ganoderma lucidum (Reishi)": "Ganoderma lucidum (Reishi)",
  "Reynoutria multiflora (Renouée multiflore)": "Reynoutria multiflora (Fo-ti)",
  "Zingiber officinale (Gingembre)": "Zingiber officinale (Ginger)",
  "100 % poudre de perles de Chine d'eau douce micronisée": "100% micronized freshwater Chinese pearl powder",
  "Calcium": "Calcium",
  "Acides aminés": "Amino acids",
  "Oligo-éléments": "Trace elements",
  "Leonurus japonicus": "Leonurus japonicus",
  "Angelica sinensis (Dong Quai)": "Angelica sinensis (Dong Quai)",
  "Paeonia lactiflora (Pivoine blanche)": "Paeonia lactiflora (White peony)",
  "Ophiopogon japonicus": "Ophiopogon japonicus",
  "Une préparation naturelle pour le bien-être féminin et l'accompagnement d'un projet de conception.": "A natural preparation for women's well-being and support during a conception project.",
  "Bébé Trésor est une préparation naturelle destinée au bien-être féminin dans le cadre d'un projet de conception.": "Bébé Trésor is a natural preparation intended to support women's well-being as part of a conception project.",
  "Cette préparation est traditionnellement utilisée pour accompagner le bien-être féminin et le parcours de conception. Ces usages relèvent de la tradition et ne constituent pas un traitement médical de l'infertilité.": "This preparation is traditionally used to support women's well-being and the conception journey. These uses are part of traditional practice and do not constitute a medical treatment for infertility.",
  "Pour une infusion : utiliser environ 2 à 3 g du mélange (1 petite cuillère à café) dans 250 ml d'eau chaude ; couvrir et laisser infuser 7 à 10 minutes ; filtrer et boire.": "For an infusion: use about 2 to 3 g of the blend (1 small teaspoon) in 250 ml of hot water; cover and steep for 7 to 10 minutes; strain and drink.",
  "Une infusion de plantes destinée au bien-être féminin dans le cadre d'un projet de conception.": "A herbal infusion intended to support women's well-being as part of a conception project.",
  "Le Thé Naturel de Fertilité est une infusion de plantes qui s'intègre à une routine de bien-être féminin.": "Natural Fertility Tea is a herbal infusion that can be part of a women's well-being routine.",
  "Cette infusion est traditionnellement utilisée comme boisson de bien-être féminin pouvant accompagner une démarche de préparation à la conception. Cela ne permet pas d'affirmer un effet sur la fertilité.": "This infusion is traditionally used as a women's well-being beverage that may accompany preparation for conception. This does not establish an effect on fertility.",
  "Suivez en priorité les indications figurant sur le produit. Une infusion ne constitue pas une posologie médicale.": "Follow the instructions provided on the product as a priority. An infusion does not constitute a medical dosage.",
  "Un accompagnement naturel destiné aux femmes engagées dans un projet de maternité.": "Natural support for women pursuing a journey toward motherhood.",
  "Le Miracle de la Grossesse est une méthode d'accompagnement naturel destinée aux femmes qui souhaitent avancer dans leur projet de maternité.": "Pregnancy Miracle is a natural support approach intended for women who wish to move forward with their journey toward motherhood.",
  "Cette méthode est utilisée comme un accompagnement naturel du parcours de maternité et du bien-être féminin. Les témoignages rapportés décrivent des expériences personnelles et ne permettent pas d'établir une efficacité médicale.": "This approach is used as natural support for the journey toward motherhood and women's well-being. Reported testimonials describe personal experiences and do not establish medical effectiveness.",
  "Pour une infusion : utiliser environ 2 à 3 g du mélange (1 petite cuillère à café) dans 250 ml d'eau chaude ; couvrir et laisser infuser 7 à 10 minutes ; filtrer et boire sans ajouter beaucoup de sucre.": "For an infusion: use about 2 to 3 g of the blend (1 small teaspoon) in 250 ml of hot water; cover and steep for 7 to 10 minutes; strain and drink without adding much sugar.",
  "Une préparation destinée au bien-être du couple avant la conception.": "A preparation intended to support the couple's well-being before conception.",
  "Le Traitement préconception accompagne la période qui précède une grossesse et s'inscrit dans une démarche de bien-être avant la conception.": "Preconception Support accompanies the period before pregnancy and is part of a well-being approach before conception.",
  "Cette préparation est utilisée dans certaines approches traditionnelles et naturopathiques pour accompagner le bien-être avant la conception. Cela ne constitue pas un traitement de l'infertilité.": "This preparation is used in some traditional and naturopathic approaches to support well-being before conception. It does not constitute a treatment for infertility.",
  "Suivez les indications figurant sur l'emballage et demandez les instructions au vendeur si elles ne sont pas suffisamment précises.": "Follow the instructions on the packaging and ask the seller for instructions if they are not sufficiently clear.",
  "Une préparation traditionnelle à base de racine de cure-dent Gouro pour le bien-être et la vitalité masculine.": "A traditional preparation based on Gouro toothpick root for men's well-being and vitality.",
  "Le Démarreur est une préparation traditionnelle à base de racine de cure-dent Gouro, destinée au bien-être et à la vitalité masculine.": "The Starter is a traditional preparation based on Gouro toothpick root, intended to support men's well-being and vitality.",
  "Cette racine est traditionnellement utilisée pour accompagner la vitalité masculine et le bien-être général. Ces usages ne constituent pas une preuve d'efficacité médicale.": "This root is traditionally used to support male vitality and general well-being. These uses do not constitute evidence of medical effectiveness.",
  "Respectez les indications du produit et demandez au vendeur la quantité, la fréquence et la durée d'utilisation.": "Follow the product instructions and ask the seller about the amount, frequency and duration of use.",
  "Une préparation naturelle destinée au bien-être, à la vitalité et à l'endurance masculine.": "A natural preparation intended to support men's well-being, vitality and endurance.",
  "NatuRobot est une préparation naturelle destinée aux hommes qui souhaitent prendre soin de leur vitalité et de leur endurance.": "NatuRobot is a natural preparation intended for men who wish to take care of their vitality and endurance.",
  "Cette préparation est utilisée dans une démarche de bien-être sexuel, de vitalité et d'endurance masculine. Ces usages ne permettent pas de garantir une efficacité particulière.": "This preparation is used as part of a routine for sexual well-being, vitality and male endurance. These traditional uses do not guarantee any particular effectiveness.",
  "Pour une infusion : utiliser environ 2 à 3 g du mélange (1 petite cuillère à café) dans 250 ml d'eau chaude ; couvrir et laisser infuser 7 à 10 minutes ; filtrer avant de boire. À consommer de préférence 1 fois par jour, dans le cadre d'une routine de bien-être.": "For an infusion: use about 2 to 3 g of the blend (1 small teaspoon) in 250 ml of hot water; cover and steep for 7 to 10 minutes; strain before drinking. Preferably consume once a day as part of a well-being routine.",
  "Une préparation naturelle pour accompagner le bien-être sexuel, la vitalité masculine et la vie de couple.": "A natural preparation to support sexual well-being, male vitality and couples' well-being.",
  "Cette préparation naturelle associe plusieurs plantes traditionnellement utilisées dans les préparations de bien-être masculin.": "This natural preparation combines several plants traditionally used in men's well-being preparations.",
  "Cette préparation est traditionnellement utilisée pour accompagner le bien-être sexuel et la vitalité masculine. Cela ne permet pas de garantir un effet sur la fonction sexuelle.": "This preparation is traditionally used to support sexual well-being and male vitality. This does not guarantee an effect on sexual function.",
  "Suivez les indications figurant sur l'emballage et demandez conseil au vendeur si les instructions ne sont pas claires.": "Follow the instructions on the packaging and ask the seller for advice if the instructions are unclear.",
  "Cette préparation est destinée aux hommes qui souhaitent prendre soin de leur vitalité et de leur endurance.": "This preparation is intended for men who wish to take care of their vitality and endurance.",
  "Préparation pour accompagner le confort féminin pendant la ménopause et la périménopause.": "Preparation to support women's comfort during menopause and perimenopause.",
  "Menobao accompagne le confort féminin pendant la ménopause et la périménopause, notamment face aux bouffées de chaleur, à la sudation, à l'irritabilité et à la fatigue passagère.": "Menobao supports women's comfort during menopause and perimenopause, particularly with hot flashes, sweating, irritability and temporary fatigue.",
  "Traditionnellement, cette préparation est utilisée pour accompagner le bien-être féminin pendant la ménopause et la périménopause. Les effets annoncés ne constituent pas une garantie médicale.": "Traditionally, this preparation is used to support women's well-being during menopause and perimenopause. The stated effects do not constitute a medical guarantee.",
  "Préparation pour soutenir le confort et le bien-être hépatique.": "Preparation to support liver comfort and well-being.",
  "Hepatobao est formulé pour soutenir le confort hépatique, le bon fonctionnement du foie et les fonctions de détoxification du foie.": "Hepatobao is formulated to support liver comfort, normal liver function and the body's natural detoxification processes.",
  "Cette préparation s'inscrit dans les usages traditionnels de plantes destinées au confort du foie et du système hépato-biliaire. Les allégations de détoxification ne constituent pas une preuve d'efficacité médicale.": "This preparation is rooted in traditional uses of herbs intended to support liver and hepatobiliary comfort. Detoxification claims do not constitute proof of medical effectiveness.",
  "Extrait de Houttuynia cordata utilisé traditionnellement pour le bien-être général.": "Houttuynia cordata extract traditionally used for general well-being.",
  "Houttuynia est un extrait de Houttuynia cordata traditionnellement associé au bien-être et au soutien des défenses naturelles de l'organisme.": "Houttuynia is a Houttuynia cordata extract traditionally associated with well-being and support for the body's natural defenses.",
  "La Houttuynia cordata est traditionnellement utilisée pour ses propriétés antibactériennes, antivirales et anti-inflammatoires, ainsi que pour accompagner les défenses naturelles. Ces propriétés ne constituent pas une garantie thérapeutique.": "Houttuynia cordata is traditionally used for its antibacterial, antiviral and anti-inflammatory properties, as well as to support natural defenses. These properties do not constitute a therapeutic guarantee.",
  "Préparation pour accompagner la détente et le bien-être du sommeil.": "Preparation to support relaxation and sleep well-being.",
  "Nightbao est présenté comme une préparation destinée à accompagner l'endormissement naturel, à réduire les réveils nocturnes et à améliorer la qualité globale du repos.": "Nightbao is presented as a preparation intended to support natural sleep onset, reduce nighttime awakenings and improve overall rest quality.",
  "Traditionnellement, ces plantes sont utilisées pour favoriser la détente et accompagner le sommeil. En cas de troubles persistants, un avis médical est recommandé.": "Traditionally, these herbs are used to promote relaxation and support sleep. If problems persist, medical advice is recommended.",
  "Préparation pour accompagner la récupération physique et nerveuse et le bien-être général.": "Preparation to support physical and nervous recovery and general well-being.",
  "Neurobao est présenté comme un soutien antioxydant et comme une préparation destinée à accompagner la récupération physique et nerveuse après une fatigue prolongée.": "Neurobao is presented as antioxidant support and as a preparation intended to support physical and nervous recovery after prolonged fatigue.",
  "Traditionnellement, cette préparation est utilisée pour accompagner la récupération physique et nerveuse, le confort circulatoire et le bien-être nerveux. Ces indications ne constituent pas une preuve d'efficacité médicale.": "Traditionally, this preparation is used to support physical and nervous recovery, circulatory comfort and nervous well-being. These indications do not constitute proof of medical effectiveness.",
  "Poudre de perles fines destinée à la beauté et au bien-être.": "Fine pearl powder intended for beauty and well-being.",
  "La Poudre de Perles fines est une poudre de perles de Chine d'eau douce micronisée, présentée comme riche en calcium, acides aminés et oligo-éléments.": "Fine Pearl Powder is micronized Chinese freshwater pearl powder, presented as rich in calcium, amino acids and trace elements.",
  "Traditionnellement, la poudre de perles est utilisée dans des soins de beauté et de bien-être, notamment pour l'éclat de la peau. Les mentions anti-âge, sommeil ou équilibre de l'énergie vitale restent des allégations de présentation et ne constituent pas une garantie médicale.": "Traditionally, pearl powder is used in beauty and well-being care, particularly for skin radiance. Anti-aging, sleep and vital-energy balance claims are presentation claims and do not constitute a medical guarantee.",
  "Préparation pour accompagner le confort féminin et l'équilibre du bien-être intime.": "Preparation to support women's comfort and intimate well-being balance.",
  "Feminabao est dédié au confort féminin global et à l'équilibre de la flore intime, avec une présentation orientée vers le cycle menstruel et le confort pendant les règles.": "Feminabao is intended to support overall women's comfort and intimate flora balance, with a focus on the menstrual cycle and comfort during periods.",
  "Traditionnellement, cette préparation est utilisée pour accompagner le confort féminin et l'équilibre intime, notamment autour du cycle menstruel. Ces informations ne constituent pas une garantie thérapeutique.": "Traditionally, this preparation is used to support women's comfort and intimate balance, particularly around the menstrual cycle. This information does not constitute a therapeutic guarantee.",
  "Informations à compléter.": "Information to be completed.",
  "Préparation à base de cannelle présentée pour accompagner la vitalité et le bien-être sexuel.": "Cinnamon-based preparation presented to support vitality and sexual well-being.",
  "Totolato est une préparation traditionnelle à base de cannelle, l'écorce intérieure séchée du cannelier. Elle accompagne la vitalité, le tonus et le bien-être sexuel chez l'homme et la femme.": "Totolato is a traditional cinnamon-based preparation made from the dried inner bark of the cinnamon tree. It is presented to support vitality, energy and sexual well-being in both men and women.",
  "La cannelle est traditionnellement utilisée comme tonifiant et aphrodisiaque naturel. Les mentions de soutien hormonal, d'amélioration de la circulation sanguine et de fonction sexuelle restent des allégations traditionnelles et ne constituent pas une preuve d'efficacité médicale.": "Cinnamon is traditionally used as a tonic and natural aphrodisiac. Claims about hormonal support, improved blood circulation and sexual function remain traditional claims and do not constitute proof of medical effectiveness.",
  "Pour une infusion : faire bouillir 1 à 2 bâtons de cannelle, ou environ 1 cuillère à café de cannelle en poudre, dans de l'eau pendant 10 à 15 minutes. Laisser infuser puis boire chaud. La quantité et la fréquence doivent rester conformes aux indications du produit ou du vendeur.": "For an infusion: boil 1 to 2 cinnamon sticks, or about 1 teaspoon of ground cinnamon, in water for 10 to 15 minutes. Let steep, then drink warm. The amount and frequency should follow the product or seller's instructions.",
  "Préparation à base de maca présentée pour accompagner l'énergie, la vitalité et le bien-être sexuel.": "Maca-based preparation presented to support energy, vitality and sexual well-being.",
  "Gbanguinan est une préparation à base de maca (Lepidium meyenii), également appelé ginseng péruvien. Elle met en avant l'énergie et la vitalité, le désir sexuel et le soutien des fonctions de reproduction, ainsi qu'un accompagnement de l'équilibre hormonal.": "Gbanguinan is a maca-based preparation (Lepidium meyenii), also known as Peruvian ginseng. It is presented to support energy and vitality, sexual desire and reproductive functions, as well as hormonal balance.",
  "Le maca est traditionnellement présenté comme une plante de vitalité et de bien-être, notamment autour de l'énergie, de la libido et des fonctions reproductives. Ces allégations traditionnelles ne constituent pas une garantie d'efficacité médicale.": "Maca is traditionally presented as a plant associated with vitality and well-being, particularly around energy, libido and reproductive functions. These traditional claims do not constitute a guarantee of medical effectiveness.",
  "En poudre : intégrer la poudre de maca dans des boissons (smoothies, jus) ou des aliments (yaourts, céréales). Commencer par une petite quantité afin d'évaluer la tolérance. En gélules ou comprimés : suivre les indications figurant sur l'étiquetage du produit.": "As a powder: add maca powder to drinks (smoothies, juices) or foods (yogurt, cereals). Start with a small amount to assess tolerance. For capsules or tablets, follow the instructions on the product label.",
  "Informations de préparation à compléter selon l'emballage du produit.": "Preparation information is to be completed according to the product packaging.",
  "Informations de préparation et d'utilisation à compléter selon l'emballage du produit.": "Preparation and use information is to be completed according to the product packaging.",
  "Les informations de préparation et d’utilisation sont indiquées sur l’étiquette du produit. Pour une utilisation adaptée, suivez les recommandations du médecin et contactez-nous via WhatsApp pour obtenir les indications nécessaires.": "Preparation and use information is provided on the product label. For appropriate use, follow the doctor's recommendations and contact us via WhatsApp for the necessary guidance.",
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
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (parent && !["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) {
      nodes.push(node as Text);
    }
  }
  nodes.forEach((textNode) => {
    const current = textNode.textContent || "";
    const translated = translateText(current);
    if (translated !== current) textNode.textContent = translated;
  });
}

export default function LanguageToggle() {
  const [language, setLanguage] = useState<"fr" | "en">("fr");

  useEffect(() => {
    const saved = window.localStorage.getItem("pharmacopee-language") as "en" | "fr" | null;
    const lang = saved === "en" ? "en" : "fr";
    setLanguage(lang);
    document.documentElement.lang = lang;

    if (lang !== "en") return;

    translatePage();

    const observer = new MutationObserver(() => {
      translatePage();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, []);

  const toggleLanguage = () => {
    const next = language === "fr" ? "en" : "fr";
    window.localStorage.setItem("pharmacopee-language", next);
    document.documentElement.lang = next;
    setLanguage(next);
    window.location.reload();
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="language-toggle"
      aria-label={language === "fr" ? "Switch to English" : "Passer au français"}
      title={language === "fr" ? "English" : "Français"}
    >
      {language === "fr" ? "EN" : "FR"}
    </button>
  );
}
