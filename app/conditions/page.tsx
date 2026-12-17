import Link from "next/link";

export default function Terms() {
  return (
    <main className="legal-page">
      <div className="container">
        <Link href="/">← Accueil</Link>
        <h1>Conditions de vente</h1>
        <p>
          Les présentes conditions encadrent les demandes d'information et les
          commandes effectuées auprès de Pharmacopee. Les produits présentés
          sur le site sont des préparations, plantes ou infusions proposés
          dans une démarche de bien-être naturel.
        </p>

        <h2>Commandes</h2>
        <p>
          Une commande est préparée après échange avec le client et
          confirmation de la disponibilité, du prix, de la quantité et des
          modalités de livraison. Les commandes peuvent être effectuées via
          WhatsApp.
        </p>

        <h2>Prix et paiement</h2>
        <p>
          Le prix applicable est celui confirmé au moment de la commande. Les
          frais éventuels de livraison sont indiqués avant validation. Les
          moyens de paiement disponibles sont communiqués directement au
          client lors de la commande.
        </p>

        <h2>Livraison</h2>
        <p>
          Les délais et frais de livraison dépendent de la destination et de
          la disponibilité du produit. Ils sont confirmés avec le client avant
          l'expédition.
        </p>

        <h2>Produits et informations</h2>
        <p>
          Les descriptions présentes sur le site ont un objectif informatif.
          Les produits naturels ne doivent pas être présentés comme des
          traitements garantissant la guérison d'une maladie ou l'obtention
          d'un résultat médical.
        </p>

        <h2>Retours et réclamations</h2>
        <p>
          Pour toute erreur de commande, produit endommagé ou problème de
          livraison, contactez-nous rapidement via WhatsApp afin que la
          situation soit examinée. Les conditions de retour ou de remplacement
          sont communiquées selon la nature du produit et la réglementation
          applicable.
        </p>

        <h2>Responsabilité</h2>
        <p>
          Les informations du site ne remplacent pas l'avis d'un professionnel
          de santé. En cas de grossesse, d'allaitement, de traitement médical,
          de maladie connue ou de symptômes persistants, demandez conseil à un
          professionnel de santé avant d'utiliser une préparation à base de
          plantes.
        </p>

        <p className="disclaimer">
          Ces conditions doivent être complétées par les mentions légales et
          règles obligatoires applicables à votre activité et à votre pays
          avant une exploitation commerciale à grande échelle.
        </p>
      </div>
    </main>
  );
}
