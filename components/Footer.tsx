import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand">
            <span className="brand-mark">🌿</span> Pharmacopee
          </Link>
          <p>Plantes, tisanes et produits naturels pour le bien-être.</p>
        </div>

        <div>
          <strong>Navigation</strong>
          <Link href="/produits">Produits</Link>
          <Link href="/temoignages">Témoignages</Link>
          <Link href="/a-propos">À propos</Link>
        </div>

        <div>
          <strong>Informations</strong>
          <Link href="/confidentialite">Confidentialité</Link>
          <Link href="/conditions">Conditions</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        © {new Date().getFullYear()} Pharmacopee. Tous droits réservés.
      </div>
    </footer>
  );
}
