import Link from "next/link";

export default function Privacy() {
  return (
    <main className="legal-page">
      <div className="container">
        <Link href="/">← Accueil</Link>
        <h1>Politique de confidentialité</h1>
        <p>
          Pharmacopee respecte la confidentialité des visiteurs et utilise les
          informations reçues uniquement pour répondre aux demandes, traiter
          les commandes et assurer le suivi des échanges avec les clients.
        </p>

        <h2>Données collectées</h2>
        <p>
          Lorsque vous nous contactez, notamment par WhatsApp, nous pouvons
          recevoir les informations que vous choisissez de communiquer : nom,
          numéro de téléphone, adresse de livraison, produit demandé et
          contenu de votre message.
        </p>
        <p>
          Nous ne demandons pas d'informations personnelles qui ne sont pas
          nécessaires au traitement de votre demande. Les informations de
          paiement sont traitées par le moyen de paiement utilisé et ne sont
          pas volontairement stockées sur ce site.
        </p>

        <h2>Utilisation des informations</h2>
        <p>
          Les informations servent à répondre aux demandes, confirmer les
          commandes, organiser la livraison et assurer le service après-vente.
          Elles ne sont pas vendues à des tiers.
        </p>

        <h2>Conservation</h2>
        <p>
          Les échanges sont conservés pendant la durée nécessaire au suivi de
          la relation commerciale et aux obligations applicables, puis
          supprimés ou archivés lorsque cela est possible et approprié.
        </p>

        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander l'accès, la rectification ou la suppression des
          informations personnelles vous concernant, sous réserve des
          obligations légales applicables. Pour toute demande, contactez-nous
          directement via la page Contact ou WhatsApp.
        </p>

        <h2>Cookies et services externes</h2>
        <p>
          Le site peut être hébergé par un prestataire technique et utiliser
          des services externes nécessaires à son fonctionnement. Ces services
          peuvent traiter certaines données techniques conformément à leurs
          propres politiques de confidentialité.
        </p>

        <p className="disclaimer">
          Cette politique décrit le fonctionnement actuel du site. Elle doit
          être mise à jour si de nouveaux outils de paiement, d'analyse ou de
          collecte de données sont ajoutés.
        </p>
      </div>
    </main>
  );
}
