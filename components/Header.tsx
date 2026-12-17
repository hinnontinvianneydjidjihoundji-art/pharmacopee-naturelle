import Link from "next/link";
import { MessageCircle } from "lucide-react";
import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";
import WhatsAppLink from "@/components/WhatsAppLink";

type HeaderProps = {
  links?: { href: string; label: string }[];
};

const defaultLinks = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/temoignages", label: "Témoignages" },
  { href: "/a-propos", label: "À propos" },
];

export default function Header({ links = defaultLinks }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="brand">
          <span className="brand-mark">🌿</span> Pharmacopee
        </Link>

        <nav className="desktop-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <ThemeToggle />
          <LanguageToggle />
          <WhatsAppLink className="btn btn-whatsapp btn-small" ariaLabel="Contacter sur WhatsApp">
            <MessageCircle size={17} /> WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </header>
  );
}
