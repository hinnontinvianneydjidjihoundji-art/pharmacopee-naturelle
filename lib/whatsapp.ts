const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2290140890495").replace(/\D/g, "");

export type WhatsAppLanguage = "fr" | "en";

const productNames: Record<string, string> = {
  "Bébé Trésor": "Bébé Trésor",
  "Thé Naturel de Fertilité": "Natural Fertility Tea",
  "Le Miracle de la Grossesse": "Pregnancy Miracle",
  "Traitement préconception": "Preconception Support",
  "Le Démarreur – Racine de cure-dent Gouro": "The Starter – Gouro toothpick root",
  NatuRobot: "NatuRobot",
  "Préparation naturelle – Vitalité sexuelle": "Natural preparation – Sexual vitality",
};

const messages = {
  fr: "Bonjour, je souhaite avoir des informations sur vos produits.",
  en: "Hello, I would like to get information about your products.",
};

export function whatsappLink(message?: string, language: WhatsAppLanguage = "fr") {
  const text = message || messages[language];
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function productWhatsAppLink(productName: string, language: WhatsAppLanguage = "fr") {
  const name = language === "en" ? productNames[productName] || productName : productName;
  const text = language === "en"
    ? `Hello, I would like to order the product "${name}". Could you please tell me the price, how to use it and the delivery options?`
    : `Bonjour, je souhaite commander le produit "${name}". Pouvez-vous m'indiquer le prix, le mode d'utilisation et les modalités de livraison ?`;
  return whatsappLink(text, language);
}
