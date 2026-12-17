"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackToProducts() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="back-link"
      aria-label="Retour aux produits"
    >
      <ArrowLeft size={16} /> Retour aux produits
    </button>
  );
}
