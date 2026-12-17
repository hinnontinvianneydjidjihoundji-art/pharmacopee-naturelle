# Pharmacopee Naturelle

Site web Next.js consacré aux plantes, tisanes et produits naturels autour de la **vitalité sexuelle** et de la **fertilité / du bien-être reproductif**.

> **État actuel : version 1 en cours de finalisation.** Le catalogue, les pages produits, les commandes WhatsApp, le multilingue, le mode sombre et l'affichage des devises sont en place. Le paiement en ligne FedaPay reste à intégrer et certains contenus doivent encore être finalisés avant une utilisation commerciale complète.

## Fonctionnalités actuellement disponibles

- Interface Next.js avec React et TypeScript.
- Page d'accueil, catalogue et fiches détaillées pour chaque produit.
- Pages **À propos**, **Contact**, **Témoignages**, **Confidentialité** et **Conditions de vente**.
- Catalogue organisé autour de deux catégories principales :
  - **Vitalité Sexuelle** ;
  - **Fertilité**.
- Boutons de commande et de contact reliés à **WhatsApp**.
- Bouton WhatsApp flottant pour une assistance rapide.
- Sélecteur **français / anglais**.
- **Mode sombre / clair**.
- Prix affichés en **FCFA**, avec équivalents **EUR (€)** et **USD ($US)**.
- Conversion des devises via l'API interne `/api/rates`, avec taux de secours en cas d'indisponibilité.
- Gestion des images locales dans `public/images/`.
- Page dédiée aux témoignages vidéo, prête à recevoir les contenus définitifs.
- Gestion automatique des informations manquantes de **préparation et utilisation** : si les indications détaillées ne sont pas disponibles, la fiche invite à consulter l'étiquette du produit, à suivre les recommandations du médecin et à contacter l'équipe via WhatsApp.

## Technologies

- Next.js 15
- React 19
- TypeScript 5
- Lucide React
- CSS personnalisé

## Structure principale

```text
app/
├── page.tsx                 # Accueil
├── produits/               # Catalogue et fiches produits
├── conditions/             # Conditions de vente
├── confidentialite/        # Politique de confidentialité
├── temoignages/            # Témoignages vidéo
├── a-propos/               # Présentation
├── contact/                # Contact
└── api/rates/              # Conversion XOF → EUR/USD

components/
├── CurrencyPrice.tsx       # Affichage FCFA + EUR + USD
├── LanguageToggle.tsx      # Français / Anglais
├── ThemeToggle.tsx         # Mode clair / sombre
├── FloatingWhatsapp.tsx    # Assistance WhatsApp flottante
├── WhatsAppLink.tsx        # Commandes et contacts WhatsApp
├── ProductCard.tsx         # Carte produit
├── Header.tsx              # En-tête et navigation
└── Footer.tsx              # Pied de page

lib/
├── data.ts                 # Produits et données du catalogue
└── whatsapp.ts             # Configuration WhatsApp

public/images/              # Images locales du projet
```

## Installation locale

```bash
npm install
npm run dev
```

Puis ouvrir `http://localhost:3000`.

Pour tester une version de production :

```bash
npm run build
npm run start
```

## Déploiement

Le projet est conçu pour être déployé sur **Vercel** depuis le dépôt GitHub.

Étapes générales :

1. Connecter le dépôt GitHub à Vercel.
2. Vérifier la configuration du projet et les éventuelles variables d'environnement.
3. Déployer la branche `main`.
4. Vérifier après déploiement les pages, images, liens WhatsApp, langues, thème et affichage des prix.

## Produits et préparation / utilisation

Les informations disponibles de préparation et d'utilisation sont affichées directement sur les fiches produits.

Lorsqu'une information détaillée n'est pas encore renseignée, le site affiche automatiquement une formulation de référence :

> Les informations de préparation et d’utilisation sont indiquées sur l’étiquette du produit. Pour une utilisation adaptée, suivez les recommandations du médecin et contactez-nous via WhatsApp pour obtenir les indications nécessaires.

Cette logique permet d'éviter d'afficher une méthode de préparation ou une posologie non vérifiée.

## Prix et devises

Les prix de référence sont enregistrés en **FCFA (XOF)**. Le site affiche également une estimation en **EUR** et en **USD**.

Le composant `CurrencyPrice.tsx` utilise `/api/rates` pour récupérer les taux de conversion et prévoit des taux de secours en cas d'échec de l'API.

Les prix et conversions doivent être vérifiés avant toute communication commerciale ou campagne publicitaire.

## Commandes et assistance WhatsApp

WhatsApp est actuellement le principal canal de commande et d'assistance :

- commande directement depuis une fiche produit ;
- contact depuis les pages du site ;
- assistance via le bouton WhatsApp flottant.

Le numéro WhatsApp configuré dans le projet doit être vérifié avant la mise en production définitive.

## Images et témoignages

Le projet dispose d'un emplacement `public/images/` pour les images locales des produits et des contenus du site.

La section témoignages est préparée pour accueillir les vidéos définitives. Les témoignages doivent être authentiques et publiés avec l'autorisation des personnes concernées.

## FedaPay

**FedaPay n'est pas encore intégré.**

L'intégration prévue pourra notamment couvrir :

- création d'une commande ;
- paiement en ligne ;
- confirmation du paiement côté serveur ;
- suivi du statut de la commande.

Les clés secrètes de paiement devront rester côté serveur et ne jamais être exposées dans le frontend.

## Avant la mise en production commerciale

Les éléments suivants doivent encore être vérifiés ou finalisés :

- identité définitive de la marque ;
- numéro WhatsApp ;
- produits et données du catalogue ;
- photos définitives ;
- prix ;
- descriptions, compositions et indications ;
- précautions et informations d'utilisation ;
- témoignages authentiques et autorisés ;
- mentions légales ;
- politique de confidentialité ;
- conditions de vente ;
- conformité des allégations liées à la santé, à la fertilité et à la sexualité dans les pays ciblés.

Les informations présentées sur le site ne doivent pas être considérées comme des preuves d'efficacité médicale ni comme des garanties de résultat.

## Prochaine étape

**Intégrer FedaPay pour permettre le paiement en ligne**, puis finaliser les contenus, images, témoignages et informations commerciales avant la promotion publique du site.
