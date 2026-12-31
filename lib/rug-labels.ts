import type { Locale } from "@/lib/dictionaries";

/** Copy for the rug collection and series pages, both locales. */
export function rugLabels(locale: Locale) {
  const fr = locale === "fr";
  return {
    collectionEyebrow: fr ? "Tapis sur commande" : "Rugs to order",
    rugName: fr ? "Tapis Mrirt" : "Mrirt rug",
    homeLine: fr
      ? "Tissés main à Mrirt, dans le Moyen Atlas. Déjà tissés ou à votre mesure."
      : "Handwoven in Mrirt, in the Middle Atlas. Already woven, or made to your measure.",
    homeCta: fr ? "Voir les tapis" : "See the rugs",
    illustration: fr ? "Photos d’illustration." : "Illustrative photographs.",
    demoAsk: fr ? "Demander ce tapis" : "Ask about this rug",
    collectionWord: fr ? "Collection" : "Collection",
    // /mrirt, after Beni's collection page (client, 5 Oct).
    shopIntro: fr
      ? "Tissés main par une coopérative de femmes à Mrirt, dans le Moyen Atlas. Déjà tissés, ou à votre mesure."
      : "Handwoven by a women’s cooperative in Mrirt, in the Middle Atlas. Already woven, or made to your measure.",
    browser: {
      type: fr ? "Tapis" : "Rugs",
      all: fr ? "Tous" : "All",
      ready: fr ? "Tapis disponibles" : "Available rugs",
      order: fr ? "Tapis sur commande" : "Rugs to order",
      custom: fr ? "Tapis sur mesure" : "Made-to-measure rugs",
      collection: fr ? "Collection" : "Collection",
      allCollections: fr ? "Toutes" : "All",
      view: fr ? "Vue" : "View",
      grid: fr ? "Mur" : "Wall",
      column: fr ? "Colonne" : "Column",
      count: fr ? "{n} tapis" : "{n} rugs",
      countOne: fr ? "{n} tapis" : "{n} rug",
      empty: fr ? "Aucun tapis ici pour le moment." : "No rug here for now.",
    },
    availableWord: fr ? "Disponible" : "Available",
    prev: fr ? "Tapis précédent" : "Previous rug",
    next: fr ? "Tapis suivant" : "Next rug",
    // V1 §7–8: the rugs woven to order, as named collections.
    collectionHeading: fr ? "Nos collections" : "Our collections",
    collectionNote: fr
      ? "Tissés selon vos dimensions et vos choix."
      : "Woven to your dimensions and your choices.",
    colour: fr ? "Couleur" : "Colour",
    otherColour: fr ? "Autre couleur (sur demande)" : "Other colour (on request)",
    size: fr ? "Taille" : "Size",
    from: fr ? "À partir de" : "From",
    onRequest: fr ? "Prix sur demande" : "Price on request",
    onRequestNote: fr
      ? "Écrivez-nous pour cette couleur et cette taille : nous vous répondons avec le prix."
      : "Ask us about this colour and size and we will reply with the price.",
    ask: fr ? "Demander le prix" : "Ask for the price",
    madeToOrder: fr ? "Tissé main sur commande." : "Handwoven to order.",
    colourways: fr ? "couleurs" : "colourways",
    colourwaysOne: fr ? "couleur" : "colourway",
    craft: fr ? "Le tissage" : "The weaving",
    material: fr ? "La matière" : "The material",
    materialBody: fr
      ? "Laine, tissée à la main à Mrirt, dans le Moyen Atlas, par une coopérative de femmes."
      : "Wool, handwoven in Mrirt, in the Middle Atlas, by a women’s cooperative.",
    shipping: fr ? "Livraison" : "Shipping",
    shippingBody: fr
      ? "Les frais de livraison varient selon la destination, les dimensions et la nature de la pièce. Ils sont confirmés individuellement avant la finalisation de votre commande. Pour toute question concernant les frais de livraison ou les modalités d’envoi, veuillez nous contacter avant de passer commande : therootscornerm@gmail.com. Hors du Maroc, des droits de douane et des taxes à l’importation peuvent s’appliquer."
      : "Shipping costs vary with the destination, the dimensions and the nature of the piece. They are confirmed individually before your order is finalised. For any questions regarding shipping costs or delivery arrangements, please contact us before placing your order: therootscornerm@gmail.com. Outside Morocco, customs duties and import taxes may apply.",
    custom: fr ? "Une autre taille, une autre couleur ?" : "Another size, another colour?",
    customBody: fr
      ? "Chaque tapis est tissé sur commande : décrivez-nous le vôtre."
      : "Every rug is woven to order: describe yours to us.",
    customCta: fr ? "Tapis sur mesure" : "Made-to-measure rugs",
    // The order panel, after benirugs.com (V1 §7; client, 6 Oct). Every line
    // restates a fact from lib/rug-faq.ts — nothing new is claimed.
    askBar: fr ? "Demander ce tapis" : "Ask about this rug",
    craftLink: fr ? "Le tissage" : "The weaving",
    severalColours: fr ? "Sur commande, plusieurs couleurs" : "Made to order, several colours",
    leadKey: fr ? "Délai" : "Lead time",
    leadBody: fr
      ? "Chaque tapis Mrirt est tissé entièrement à la main, sur commande, par une coopérative de femmes du Moyen Atlas. Délais de fabrication avant l’expédition :"
      : "Every Mrirt rug is woven entirely by hand, to order, by a women’s cooperative in the Middle Atlas. Making time before shipping:",
    leadStandard: fr ? "Tailles standards : 12 semaines" : "Standard sizes: 12 weeks",
    leadLarge: fr
      ? "Grandes dimensions (à partir de 275 × 370 cm / 9' × 12') : 16 à 24 semaines"
      : "Larger sizes (from 275 × 370 cm / 9' × 12'): 16 to 24 weeks",
    leadTransport: fr ? "Le délai de livraison standard, estimé à 15 jours ouvrés, s’y ajoute." : "Standard delivery, estimated at 15 working days, comes on top.",
    tabsLabel: fr ? "Informations sur le tapis" : "Rug information",
    careKey: fr ? "Entretien" : "Care",
    careLink: fr ? "Voir le guide d’entretien" : "See the care guide",
    leadNote: fr ? "Fabrication sur commande : 12 semaines (16 à 24 semaines à partir de 275 × 370 cm)." : "Made to order: 12 weeks (16 to 24 weeks from 275 × 370 cm).",
    variationsKey: fr ? "Variations naturelles" : "Natural variations",
    helpTab: fr ? "Aide" : "Help",
    helpKey: fr ? "Besoin d’aide ? Parlez-nous de votre tapis" : "Need help? Talk to us about your rug",
    helpBody: fr
      ? "Nous vous accompagnons dans le choix de la collection, de la couleur et de la taille, et nous répondons personnellement."
      : "We guide you through the collection, the colour and the size, and we reply personally.",
    helpWhatsapp: fr ? "Écrire sur WhatsApp" : "Write on WhatsApp",
    helpForm: fr ? "Le formulaire sur mesure" : "The made-to-measure form",
    returnsKey: fr ? "Retours et livraison" : "Returns and delivery",
    // V19 (Dec): the house's standard text for every rug, one tab each.
    // French verbatim; the English is our translation.
    deliveryTab: fr ? "Livraison" : "Delivery",
    deliveryText: fr
      ? [
          "Toutes nos pièces sont expédiées depuis Marrakech, au Maroc.",
          "Nous livrons au Maroc ainsi que dans le monde entier, en Europe et à l’international.",
          "La livraison est gratuite pour les commandes expédiées en France, en Belgique, aux Pays-Bas et en Espagne.",
          "Pour les autres destinations, les frais de livraison varient en fonction du pays de destination. Il vous suffit d’ajouter le tapis à votre panier et de renseigner votre adresse afin que les frais de livraison exacts soient automatiquement calculés et affichés avant la validation de votre commande.",
          "Pour les commandes expédiées hors de l’Union européenne, des droits de douane et taxes d’importation peuvent éventuellement s’appliquer. Ceux-ci restent à la charge du client.",
        ]
      : [
          "All our pieces are shipped from Marrakech, Morocco.",
          "We deliver within Morocco and worldwide, in Europe and internationally.",
          "Delivery is free for orders shipped to France, Belgium, the Netherlands and Spain.",
          "For other destinations, shipping costs vary with the destination country. Simply add the rug to your cart and enter your address, and the exact shipping cost is calculated automatically and shown before you confirm your order.",
          "For orders shipped outside the European Union, customs duties and import taxes may apply. They are paid by the customer.",
        ],
    cancelTab: fr ? "Annulation" : "Cancellation",
    cancelText: fr
      ? [
          "Vous disposez d’un délai de 24 heures après la validation de votre commande pour demander son annulation. Passé ce délai, la commande entre en préparation et ne pourra plus être annulée selon cette procédure.",
          "Pour toute demande d’annulation, merci de nous contacter directement par e-mail : therootscornerm@gmail.com.",
        ]
      : [
          "You have 24 hours after confirming your order to ask for it to be cancelled. After that, the order goes into preparation and can no longer be cancelled under this procedure.",
          "For any cancellation request, please contact us directly by email: therootscornerm@gmail.com.",
        ],
    returnsTab: fr ? "Retours et remboursements" : "Returns and refunds",
    returnsText: fr
      ? [
          "Vous disposez d’un délai de rétractation de 7 jours à compter de la réception de votre commande pour demander un retour ou un remboursement, conformément aux conditions applicables.",
          "Les tapis réalisés sur mesure ou personnalisés ne sont pas éligibles au droit de rétractation, conformément à la réglementation applicable.",
          "En cas de réception d’un article endommagé ou non conforme, contactez-nous afin que nous puissions trouver une solution adaptée. Les pièces reconnues comme endommagées pourront faire l’objet d’un remboursement intégral.",
          "Pour toute demande de retour ou de remboursement, veuillez nous contacter par e-mail avant de renvoyer votre commande : therootscornerm@gmail.com.",
        ]
      : [
          "You have a 7-day withdrawal period from receipt of your order to ask for a return or a refund, under the applicable conditions.",
          "Rugs made to measure or personalised are not eligible for the right of withdrawal, under the applicable regulations.",
          "If you receive a damaged item or one that is not as described, contact us so that we can find a suitable solution. Pieces confirmed as damaged may be refunded in full.",
          "For any return or refund request, please contact us by email before sending your order back: therootscornerm@gmail.com.",
        ],
    careTab: fr ? "Entretien" : "Care",
    careText: fr
      ? [
          "Nos tapis artisanaux en laine nécessitent un entretien adapté afin de préserver leur beauté, leur texture et leur qualité au fil du temps.",
          "Retrouvez nos conseils d’entretien pour prendre soin de votre tapis et le conserver dans les meilleures conditions.",
        ]
      : [
          "Our handmade wool rugs need suitable care to keep their beauty, their texture and their quality over time.",
          "Find our care advice to look after your rug and keep it in the best condition.",
        ],
    policyLink: fr ? "Politique de livraison, d’annulation et de retour" : "Shipping, cancellation and returns policy",
    faqTitle: fr ? "Questions fréquentes" : "Frequently asked",
    faqAll: fr ? "Toutes les questions" : "All questions",
    // The rug product page, built on benirugs.com's structure (client, 6 Oct).
    detailsHeading: fr ? "Les détails" : "The details",
    details: {
      unique: fr ? "Une pièce unique" : "One of a kind",
      wool: fr ? "La laine" : "The wool",
      weaving: fr ? "Le tissage" : "The weaving",
      custom: fr ? "À votre mesure" : "To your measure",
    },
    helpBox: fr
      ? "Pas sûre de votre choix ? Nous vous accompagnons, personnellement."
      : "Not sure where to go from here? We will guide you, personally.",
    helpBoxCta: fr ? "Parler de votre tapis" : "Talk about your rug",
    processEyebrow: fr ? "Notre façon de faire" : "How it is made",
    moreFrom: fr ? "D’autres tapis Mrirt" : "More Mrirt rugs",
    cardLine: fr ? "Laine · Tissé main" : "Wool · Handwoven",
    dockEdit: fr ? "Modifier" : "Edit",
    shopCrumb: fr ? "Tapis berbère" : "Berber Rugs",
    readyCrumb: fr ? "Tapis disponibles" : "Available rugs",
  };
}
