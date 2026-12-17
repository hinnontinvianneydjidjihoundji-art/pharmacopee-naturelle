"use client";

import { useEffect, useState } from "react";
import { productWhatsAppLink, whatsappLink } from "@/lib/whatsapp";

type WhatsAppLinkProps = {
  productName?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

export default function WhatsAppLink({
  productName,
  className,
  children,
  ariaLabel,
}: WhatsAppLinkProps) {
  const [href, setHref] = useState(() =>
    productName ? productWhatsAppLink(productName, "fr") : whatsappLink(undefined, "fr")
  );

  useEffect(() => {
    const saved = window.localStorage.getItem("pharmacopee-language");
    const language = saved === "en" ? "en" : "fr";
    setHref(
      productName ? productWhatsAppLink(productName, language) : whatsappLink(undefined, language)
    );
  }, [productName]);

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={ariaLabel}
      onClick={(event) => {
        const language = window.localStorage.getItem("pharmacopee-language") === "en" ? "en" : "fr";
        event.currentTarget.href = productName
          ? productWhatsAppLink(productName, language)
          : whatsappLink(undefined, language);
      }}
    >
      {children}
    </a>
  );
}
