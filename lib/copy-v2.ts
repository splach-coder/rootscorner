import type { Locale } from "./dictionaries";

/**
 * V2 feedback (10 Oct 2026) — "Feedback - The Roots Corner website V2.pdf".
 *
 * Every French string below is the client's own text, verbatim, except that
 * em dashes are written as commas or colons (house rule, CLAUDE.md §69).
 * The English is a faithful translation of that French, to be approved by the
 * client ("once the French version is finalized and approved, it can be
 * translated into English"); nothing is added to it.
 */

type Both = Record<Locale, string>;
const t = (fr: string, en: string): Both => ({ fr, en });

export const HOME = {
  // V3 (11 Oct): the English line on both versions, at the client's request.
  heroTitle: t("Rooted in every corner", "Rooted in every corner"),
  // V5 (14 Oct): no arrow.
  heroCta: t("Découvrir la collection", "Discover the collection"),
  rugs: {
    // V5 (14 Oct): the section is "Berber Rugs" now; Mrirt is one kind of it.
    label: t("Tapis berbère", "Berber Rugs"),
    body: t(
      "Une collection de tapis noués à la main dans le Moyen Atlas, au Maroc.",
      "A collection of rugs hand-knotted in the Middle Atlas, Morocco.",
    ),
    cta: t("Découvrir les tapis", "Discover the rugs"),
  },
  collection: {
    label: t("La Collection", "The Collection"),
    body: t(
      "Une sélection de pièces venues du Maroc et d’ailleurs, au croisement des cultures et des savoir-faire.",
      "A selection of pieces from Morocco and beyond, where cultures and crafts meet.",
    ),
    cta: t("Découvrez la collection", "Discover the collection"),
  },
  story: {
    label: t("Notre histoire", "Our story"),
    body: t(
      "The Roots Corner s’inspire d’un héritage marocain et d’une curiosité pour les savoir-faire d’ailleurs.",
      "The Roots Corner draws on a Moroccan heritage and a curiosity for the crafts of other places.",
    ),
    cta: t("Découvrir notre histoire", "Discover our story"),
  },
  instagram: {
    heading: t("Suivez The Roots Corner", "Follow The Roots Corner"),
    cta: t("Découvrir notre Instagram", "Discover our Instagram"),
  },
};

export const FOOTER = {
  /** §3 — the one footer statement, everywhere. */
  statement: t(
    "Pièces rares, artisanat d’exception et objets choisis à travers le Maroc, l’Afrique et ailleurs.",
    "Rare pieces, exceptional craftsmanship and objects chosen across Morocco, Africa and beyond.",
  ),
  place: t("Marrakech, Maroc", "Marrakech, Morocco"),
  newsletter: {
    heading: t("Restons en contact.", "Let’s stay in touch."),
    body: t(
      "Recevez des nouvelles de nos collections, de nos découvertes et de l’univers The Roots Corner.",
      "Receive news of our collections, our discoveries and the world of The Roots Corner.",
    ),
    placeholder: t("Votre adresse e-mail", "Your email address"),
    submit: t("S’inscrire", "Subscribe"),
    consent: t(
      "En vous inscrivant, vous acceptez de recevoir nos e-mails. Désinscription possible à tout moment.",
      "By subscribing, you agree to receive our emails. You can unsubscribe at any time.",
    ),
    privacy: t("Confidentialité", "Privacy"),
    done: t("Merci, votre inscription est enregistrée.", "Thank you, you are subscribed."),
    error: t(
      "L’inscription n’a pas abouti. Vérifiez votre adresse et réessayez.",
      "That did not go through. Check your address and try again.",
    ),
  },
  groups: {
    shop: t("Boutique", "Shop"),
    house: t("La maison", "The house"),
    follow: t("Suivre", "Follow"),
  },
};

/** §Collection — five categories, N° numbering kept (§20). */
export const COLLECTION = {
  title: t("La Collection", "The Collection"),
  count: t("{n} pièces", "{n} pieces"),
  countOne: t("{n} pièce", "{n} piece"),
  all: t("Toute la collection", "The whole collection"),
  others: t("Les autres catégories", "The other categories"),
  /** The rugs' tile among the categories, in the client's words (31 Dec). */
  rugs: t("Tapis berbères", "Berber Rugs"),
};

/** V3: every piece of the collection on one page, "Toute la collection". */
export const ALL_SLUG = "toute-la-collection";

export type GroupSlug =
  | "sieges-tabourets"
  | "objets-sculptures"
  | "poteries-ceramiques"
  | "objets-anciens-artisanat"
  | "mobilier-luminaires";

export const GROUPS: { slug: GroupSlug; no: string; name: Both }[] = [
  { slug: "sieges-tabourets", no: "01", name: t("Sièges et Tabourets", "Seating and Stools") },
  { slug: "objets-sculptures", no: "02", name: t("Objets et Sculptures", "Objects and Sculptures") },
  { slug: "poteries-ceramiques", no: "03", name: t("Poteries et Céramiques", "Pottery and Ceramics") },
  {
    slug: "objets-anciens-artisanat",
    no: "04",
    name: t("Objets Anciens et Artisanat", "Antique Objects and Craft"),
  },
  { slug: "mobilier-luminaires", no: "05", name: t("Mobilier et Luminaires", "Furniture and Lighting") },
];

/** §19 / Collection §5 — the product page, one template. */
export const PRODUCT = {
  pieceNo: t("Pièce N° {n}", "Piece N° {n}"),
  short: t("Description courte", "Short description"),
  info: t("Informations", "Details"),
  about: t("À propos de cette pièce", "About this piece"),
  care: t("Entretien", "Care"),
  shipping: t("Livraison et retours", "Shipping and returns"),
  fields: {
    origin: t("Origine", "Origin"),
    region: t("Région", "Region"),
    period: t("Époque", "Period"),
    material: t("Matière", "Material"),
    dimensions: t("Dimensions", "Dimensions"),
    nature: t("Nature", "Nature"),
    condition: t("État", "Condition"),
  },
  shippingBody: t(
    "Pour les pièces disponibles, le délai de livraison standard est estimé à 15 jours ouvrés. Les frais de livraison sont à la charge du client : le montant est calculé en fonction de l’adresse de livraison et affiché au moment de la commande.",
    "For available pieces, standard delivery is estimated at 15 working days. Shipping costs are paid by the customer: the amount is calculated from the delivery address and shown when you order.",
  ),
  returnsBody: t(
    "Les pièces éligibles peuvent être retournées dans un délai de 14 jours suivant leur réception, conformément à notre politique de rétractation.",
    "Eligible pieces can be returned within 14 days of receipt, in line with our withdrawal policy.",
  ),
  policyLink: t("Politique de rétractation", "Withdrawal policy"),
  deliveryLink: t("Politique de livraison", "Delivery policy"),
  /** V19: under every price, with a link to the delivery page. */
  shippingAtCheckout: t("Frais de livraison calculés au moment du paiement", "Shipping calculated at checkout"),
  shippingInfo: t("Informations sur la livraison", "Shipping information"),
  /** V19: under a rug's price. Free to these four countries only. */
  rugFreeShipping: t(
    "Livraison gratuite en France, Belgique, Pays-Bas et Espagne. Autres destinations : frais calculés au moment du paiement",
    "Free delivery to France, Belgium, the Netherlands and Spain. Other destinations: shipping calculated at checkout",
  ),
  /** V2 §7: a buyer can ask for an accurate shipping quote before ordering. */
  quote: t("Demander une estimation de livraison", "Ask for a shipping quote"),
  size: t("Taille", "Size"),
};

/** §Contact — redesign. */
export const CONTACT = {
  // V3 (11 Oct).
  title: t("Contactez-nous", "Contact us"),
  // Two lines, as the client set them out.
  intro: t(
    "Une question sur une pièce, une commande ou un projet sur mesure ?",
    "A question about a piece, an order or a made-to-measure project?",
  ),
  intro2: t("Nous serons ravis d’échanger avec vous.", "We would be delighted to talk with you."),
  name: t("Nom complet", "Full name"),
  email: t("Adresse e-mail", "Email address"),
  message: t("Message", "Message"),
  send: t("Envoyer le message", "Send the message"),
  sending: t("Envoi…", "Sending…"),
  collectionCta: t("Découvrir la collection", "Discover the collection"),
};

/** §Notre histoire — the client's text, in its order. */
export const STORY = {
  eyebrow: t("Histoire", "Story"),
  chapters: [
    {
      heading: t("Tout commence par des racines", "Everything begins with roots"),
      body: [
        t(
          "Certaines histoires commencent par un lieu. La nôtre prend racine au Maroc.",
          "Some stories begin with a place. Ours takes root in Morocco.",
        ),
        t(
          "Un pays auquel nous sommes profondément attachés, où l’amour des matières, des objets et du travail artisanal s’est transmis au fil des générations. C’est dans cet héritage familial, dans cette attention portée aux détails et aux mains qui façonnent, que The Roots Corner trouve son origine.",
          "A country we are deeply attached to, where a love of materials, of objects and of handwork has been passed down through the generations. It is in this family heritage, in this attention to detail and to the hands that shape things, that The Roots Corner finds its origin.",
        ),
      ],
    },
    {
      heading: t("Un regard ouvert sur le monde", "A gaze open to the world"),
      body: [
        t(
          "Si nos racines sont marocaines, notre curiosité nous porte bien au-delà.",
          "Our roots are Moroccan, but our curiosity carries us much further.",
        ),
        t(
          "Au fil des voyages et des rencontres, nous découvrons d’autres cultures, d’autres traditions, d’autres façons de travailler la matière. Des objets façonnés pour le quotidien, des pièces anciennes, des créations artisanales dont les formes et les usages reflètent les lieux d’où elles viennent.",
          "Through travel and encounters, we discover other cultures, other traditions, other ways of working materials. Objects shaped for everyday life, antique pieces, handmade creations whose forms and uses reflect the places they come from.",
        ),
        t(
          "C’est cette diversité de regards et de savoir-faire qui nourrit notre collection.",
          "It is this diversity of perspectives and skills that nourishes our collection.",
        ),
      ],
    },
    {
      heading: t("The Roots Corner, une histoire à partager", "The Roots Corner, a story to share"),
      // V19 (Dec): the house's new text for this chapter, verbatim.
      body: [
        t(
          "The Roots Corner est née de l’envie de réunir ces découvertes et de les partager.",
          "The Roots Corner was born of the wish to bring these discoveries together and to share them.",
        ),
        t(
          "Depuis Marrakech, nous sélectionnons des tapis tissés à la main au sein de coopératives artisanales, témoins d’un savoir-faire transmis de génération en génération. Nous proposons également du mobilier, des objets anciens, des céramiques et des pièces singulières, issus du Maroc et d’autres horizons.",
          "From Marrakech, we select rugs handwoven within artisan cooperatives, bearing witness to a skill passed down from generation to generation. We also offer furniture, antique objects, ceramics and singular pieces from Morocco and other horizons.",
        ),
        t(
          "Derrière chaque pièce, il y a une histoire, un geste et un savoir-faire transmis au fil des générations. Certains objets évoquent des souvenirs personnels, d’autres témoignent de traditions artisanales que nous souhaitons préserver et faire découvrir.",
          "Behind every piece there is a story, a gesture and a skill handed down through the generations. Some objects recall personal memories; others bear witness to craft traditions we wish to preserve and share.",
        ),
        t(
          "Notre démarche consiste à donner une nouvelle place à ces pièces dans des intérieurs contemporains, sans jamais leur faire perdre leur âme ni ce qui les rend uniques.",
          "Our approach is to give these pieces a new place in contemporary interiors, without ever letting them lose their soul or what makes them unique.",
        ),
      ],
    },
  ],
  founder: {
    name: "Dahab",
    role: t("Fondatrice de The Roots Corner", "Founder of The Roots Corner"),
    quote: t(
      "Le Maroc m’a transmis bien plus qu’un attachement à un pays : une façon de regarder les choses, de reconnaître la beauté d’un geste et de m’intéresser aux histoires qui se cachent derrière les objets. Avec The Roots Corner, j’ai voulu partager ce regard et les découvertes qui continuent de le nourrir.",
      "Morocco gave me much more than an attachment to a country: a way of looking at things, of recognising the beauty of a gesture and of taking an interest in the stories hidden behind objects. With The Roots Corner, I wanted to share that way of seeing and the discoveries that keep nourishing it.",
    ),
    alt: t(
      "Dahab portant un tapis dans la campagne marocaine",
      "Dahab carrying a rug in the Moroccan countryside",
    ),
  },
};

/** §Tapis Mrirt — the page. */
export const MRIRT = {
  /** Replaces "Photos d'illustration" above the rug collection. */
  variationsNote: t(
    "Les tapis sur commande peuvent présenter de légères variations, propres au travail artisanal.",
    "Rugs made to order may show slight variations, inherent to handwork.",
  ),
  /** §5 — on a rug that is already woven. */
  availableNote: t("Tapis disponible.", "Rug available."),
  /** §5 — on a rug made to order. */
  orderNote: t(
    "Pour les tapis sur commande, les photographies présentent le modèle de référence. De légères variations peuvent apparaître d’une pièce à l’autre en raison du travail artisanal.",
    "For rugs made to order, the photographs show the reference model. Slight variations may appear from one piece to another because of the handwork.",
  ),
  hands: {
    eyebrow: t("Les mains derrière nos tapis", "The hands behind our rugs"),
    // V6 (17 Oct): the client's new text, verbatim.
    // V8 (13 Nov): the client's shorter text, verbatim. V9 (26 Nov): she
    // asked to keep her heading "Là où le geste devient matière".
    heading: t("Là où le geste devient matière", "Where the gesture becomes material"),
    body: [
      t(
        "À Mrirt, au cœur du Moyen Atlas, le tissage fait partie d’un savoir-faire ancestral, transmis de génération en génération.",
        "In Mrirt, in the heart of the Middle Atlas, weaving is part of an ancestral craft, passed down from generation to generation.",
      ),
      t(
        "Nous collaborons avec une coopérative de femmes qui façonnent chaque tapis à la main, en travaillant la laine avec patience et précision. Chaque pièce est unique, marquée par ses textures, ses reliefs et les subtilités du travail artisanal.",
        "We work with a cooperative of women who shape every rug by hand, working the wool with patience and precision. Each piece is unique, marked by its textures, its relief and the subtleties of handcraft.",
      ),
      t(
        "Chez The Roots Corner, nous souhaitons mettre en lumière ces femmes, leur savoir-faire et les traditions qui donnent vie à chaque création.",
        "At The Roots Corner, we want to shine a light on these women, their craft and the traditions that bring each creation to life.",
      ),
      t(
        "Bien plus qu’un tapis, chaque pièce porte en elle une histoire et un héritage vivant du Maroc.",
        "More than a rug, each piece carries a story and a living heritage of Morocco.",
      ),
    ],
  },
  /** Replaces "Chaque terme se choisit, aucun n'est obligatoire…". */
  customTerms: t(
    "Chaque détail est personnalisable, selon vos envies. Si vous hésitez, nous sommes là pour vous conseiller et vous accompagner dans vos choix.",
    "Every detail can be customised to your wishes. If you are unsure, we are here to advise you and help you choose.",
  ),
  faqHeading: t("Questions fréquentes", "Frequently asked questions"),
  faq: [
    {
      q: t("Comment sont confectionnés nos tapis ?", "How are our rugs made?"),
      a: t(
        "Chaque tapis est tissé à la main par une coopérative de femmes à Mrirt, dans le Moyen Atlas marocain, selon un savoir-faire artisanal.",
        "Each rug is woven by hand by a women’s cooperative in Mrirt, in Morocco’s Middle Atlas, following an artisanal craft.",
      ),
    },
    {
      q: t("Puis-je personnaliser mon tapis ?", "Can I customise my rug?"),
      a: t(
        "Oui. Dimensions, couleurs et motifs peuvent être adaptés à vos envies. Il vous suffit de nous faire part de votre projet.",
        "Yes. Dimensions, colours and patterns can be adapted to your wishes. Simply tell us about your project.",
      ),
    },
    {
      q: t("Quels sont les délais de confection ?", "How long does a rug take to make?"),
      a: t(
        "Chaque tapis est fabriqué sur commande. Délai de fabrication avant l’expédition : tailles standards, 12 semaines ; grandes dimensions (à partir de 275 × 370 cm / 9' × 12'), 16 à 24 semaines. Le délai de livraison standard, estimé à 15 jours ouvrés, s’y ajoute.",
        "Each rug is made to order. Making time before shipping: standard sizes, 12 weeks; larger sizes (from 275 × 370 cm / 9' × 12'), 16 to 24 weeks. Standard delivery, estimated at 15 working days, comes on top.",
      ),
    },
    {
      q: t("Comment entretenir mon tapis ?", "How do I care for my rug?"),
      a: t(
        "Un entretien régulier et délicat permet de préserver la laine. Retrouvez nos conseils dans notre guide d’entretien.",
        "Regular, gentle care keeps the wool at its best. You will find our advice in our care guide.",
      ),
    },
  ],
};

/**
 * 31 Dec: the client's own wording, verbatim, so that no buyer misreads the
 * delivery time. One source for the FAQ, the piece pages, the rug pages and
 * the checkout page; the delivery policy (lib/legal.ts) repeats it.
 */
export const STANDARD_DELIVERY = {
  title: t("Délai de livraison standard", "Standard delivery time"),
  body: [
    t(
      "Le délai de livraison standard est estimé à 15 jours ouvrés.",
      "Standard delivery is estimated at 15 working days.",
    ),
    t(
      "Ce délai peut exceptionnellement varier en raison de circonstances indépendantes de notre volonté, notamment les formalités douanières, les délais portuaires, les conditions de transport maritime ou les contraintes logistiques.",
      "This time may exceptionally vary because of circumstances beyond our control, in particular customs formalities, port delays, sea transport conditions or logistical constraints.",
    ),
    t(
      "Nous mettons tout en œuvre pour assurer une livraison dans les meilleurs délais et vous informerons de tout retard éventuel.",
      "We do everything we can to deliver as soon as possible and will let you know of any delay.",
    ),
  ],
  /** One line, under a price. */
  short: t("Livraison standard : 15 jours ouvrés (estimation)", "Standard delivery: 15 working days (estimate)"),
};

/** §7 — the general FAQ, the client's final copy, in its four categories. */
export type FaqLink = { path: string; label: Both };
export const FAQ: { id: string; title: Both; items: { q: Both; a: Both[]; link?: FaqLink }[] }[] = [
  {
    id: "commandes-livraisons",
    title: t("Commandes et livraisons", "Orders and delivery"),
    items: [
      {
        q: t("Dans quels pays livrez-vous ?", "Which countries do you deliver to?"),
        a: [
          t(
            "Toutes nos pièces sont expédiées avec soin depuis Marrakech, au Maroc. Nous assurons des livraisons au Maroc et à l’international, notamment en Europe, aux États-Unis et dans d’autres destinations.",
            "All our pieces are carefully shipped from Marrakech, Morocco. We deliver within Morocco and internationally, including Europe, the United States and other destinations.",
          ),
        ],
      },
      {
        q: t("Quels sont les délais de livraison ?", "How long does delivery take?"),
        a: [
          ...STANDARD_DELIVERY.body,
          // V9 (26 Nov): making time apart from transport; FedEx on request.
          t(
            "Les tapis Mrirt fabriqués sur commande demandent en plus un délai de fabrication avant l’expédition de 12 semaines pour les tailles standards et de 16 à 24 semaines pour les grandes dimensions (à partir de 275 × 370 cm / 9' × 12'), auxquels s’ajoute le délai de livraison standard.",
            "Made-to-order Mrirt rugs also need a making time before shipping: 12 weeks for standard sizes and 16 to 24 weeks for larger sizes (from 275 × 370 cm / 9' × 12'), plus the standard delivery time.",
          ),
          t(
            "Sur demande, un envoi express FedEx est possible : environ 2 à 3 jours de transport, tarif communiqué sur demande.",
            "On request, FedEx express shipping is possible: about 2 to 3 days of transport, rate given on request.",
          ),
        ],
      },
      {
        q: t("Quel est le délai de fabrication d’un tapis ?", "How long does a rug take to make?"),
        a: [
          t(
            "Cela concerne uniquement les tapis Mrirt fabriqués sur commande, et non les autres pièces.",
            "This applies only to made-to-order Mrirt rugs, not to our other pieces.",
          ),
          t(
            "Tailles standards : 12 semaines. Grandes dimensions (à partir de 275 × 370 cm / 9' × 12') : 16 à 24 semaines. Le délai de livraison standard, estimé à 15 jours ouvrés, s’y ajoute.",
            "Standard sizes: 12 weeks. Larger sizes (from 275 × 370 cm / 9' × 12'): 16 to 24 weeks. Standard delivery, estimated at 15 working days, comes on top.",
          ),
        ],
      },
      {
        q: t("Quels sont les frais de livraison ?", "How much is delivery?"),
        a: [
          t(
            "Les frais de livraison varient selon la destination, les dimensions et la nature de la pièce.",
            "Shipping costs vary with the destination, the dimensions and the nature of the piece.",
          ),
          t(
            "Tapis : la livraison est gratuite uniquement pour les commandes livrées en France, en Belgique, aux Pays-Bas et en Espagne, car elle est déjà incluse dans le prix. Pour tous les autres pays, des frais de livraison supplémentaires s’appliquent : ajoutez le tapis à votre panier et renseignez votre adresse, les frais exacts sont calculés et affichés avant la validation de votre commande.",
            "Rugs: delivery is free only for orders delivered to France, Belgium, the Netherlands and Spain, because it is already included in the price. For every other country, additional shipping costs apply: add the rug to your cart and enter your address, and the exact cost is calculated and shown before you confirm your order.",
          ),
          t(
            "Tabourets et autres pièces : la livraison n’est pas gratuite. Les frais dépendent du produit, de son poids, de ses dimensions et de sa destination ; ils sont calculés selon votre adresse de livraison et affichés avant la finalisation de votre commande.",
            "Stools and other pieces: delivery is not free. The cost depends on the product, its weight, its dimensions and its destination; it is calculated from your delivery address and shown before you finalise your order.",
          ),
          t(
            "Pour toute question concernant les frais de livraison ou les modalités d’envoi, veuillez nous contacter avant de passer commande : therootscornerm@gmail.com.",
            "For any questions regarding shipping costs or delivery arrangements, please contact us before placing your order: therootscornerm@gmail.com.",
          ),
        ],
      },
      {
        q: t("Comment suivre ma commande ?", "How do I track my order?"),
        a: [
          t(
            "Le suivi dépend du mode de livraison choisi.",
            "Tracking depends on the delivery method you chose.",
          ),
          t(
            "Transport classique : le suivi est assuré directement par The Roots Corner. Contactez-nous par e-mail pour obtenir des informations sur l’acheminement de votre colis : therootscornerm@gmail.com.",
            "Standard transport: tracking is handled directly by The Roots Corner. Write to us by email for information on how your parcel is getting on: therootscornerm@gmail.com.",
          ),
          t(
            "DHL et FedEx : vous recevez automatiquement un lien de suivi et les notifications d’expédition de votre commande.",
            "DHL and FedEx: you automatically receive a tracking link and the shipping notifications for your order.",
          ),
          t(
            "Vous pouvez aussi suivre votre commande depuis la rubrique « Mes commandes » de notre site.",
            "You can also follow your order from the “My orders” section of our site.",
          ),
        ],
      },
      {
        q: t("Les droits de douane et les taxes sont-ils inclus ?", "Are customs duties and taxes included?"),
        a: [
          t(
            "Pour les commandes livrées en Europe, aucun frais de douane supplémentaire n’est appliqué.",
            "For orders delivered in Europe, no additional customs charges apply.",
          ),
          t(
            "Pour les commandes expédiées en dehors de l’Europe, des frais de douane et d’éventuelles taxes d’importation peuvent s’appliquer selon le pays de destination. Ils ne sont inclus ni dans le prix d’achat ni dans les frais de livraison et restent à la charge du client.",
            "For orders shipped outside Europe, customs duties and any import taxes may apply depending on the destination country. They are included neither in the purchase price nor in the shipping cost, and are paid by the customer.",
          ),
          t(
            "Pour toute question relative à une livraison internationale, notre équipe se tient à votre disposition avant votre commande.",
            "For any question about an international delivery, our team is available before you order.",
          ),
        ],
      },
    ],
  },
  {
    id: "collection",
    title: t("Notre collection", "Our collection"),
    items: [
      {
        q: t("Les dimensions indiquées sont-elles exactes ?", "Are the dimensions exact?"),
        a: [
          t(
            "Les dimensions sont indiquées avec le plus grand soin. La nature artisanale de certaines pièces peut toutefois entraîner de légères variations.",
            "Dimensions are given with the greatest care. The handmade nature of some pieces may, however, lead to slight variations.",
          ),
          t(
            "Si des mesures précises sont essentielles à votre projet, nous vous invitons à nous contacter avant votre achat.",
            "If precise measurements matter for your project, please contact us before buying.",
          ),
        ],
      },
      {
        q: t(
          "Les imperfections font-elles partie du caractère des pièces ?",
          "Are imperfections part of the pieces’ character?",
        ),
        a: [
          t(
            "Les marques du temps, les irrégularités naturelles et les traces du travail artisanal participent au caractère singulier de chaque pièce.",
            "The marks of time, natural irregularities and traces of handwork are part of each piece’s character.",
          ),
          t(
            "Elles témoignent de son histoire, de ses matières et du savoir-faire qui lui a donné vie.",
            "They bear witness to its history, its materials and the skill that brought it to life.",
          ),
          t(
            "Toute imperfection notable est précisée dans la description du produit ou visible sur les photographies.",
            "Any notable imperfection is stated in the product description or visible in the photographs.",
          ),
        ],
      },
      {
        q: t(
          "Puis-je obtenir des informations sur une pièce avant de passer commande ?",
          "Can I get information about a piece before ordering?",
        ),
        a: [
          t(
            "Notre équipe se tient à votre disposition par e-mail ou via notre formulaire de contact pour répondre à vos questions et vous apporter toute précision complémentaire.",
            "Our team is available by email or through our contact form to answer your questions and give you any further detail.",
          ),
        ],
      },
    ],
  },
  {
    id: "paiements-retours",
    title: t("Paiements et retours", "Payments and returns"),
    items: [
      {
        q: t("Quels moyens de paiement acceptez-vous ?", "Which payment methods do you accept?"),
        a: [
          t(
            "Nous acceptons les paiements sécurisés via PayPal, y compris par carte bancaire, sans qu’il soit nécessaire de posséder un compte PayPal.",
            "We accept secure payments through PayPal, including by bank card, without needing a PayPal account.",
          ),
          t(
            "Le paiement par virement bancaire SEPA est également possible. Les informations nécessaires vous seront communiquées lors de la confirmation de votre commande.",
            "Payment by SEPA bank transfer is also possible. The details will be sent to you when your order is confirmed.",
          ),
          t(
            "La pièce sélectionnée vous est alors réservée pendant trois jours, dans l’attente de la réception de votre paiement.",
            "The piece you chose is then reserved for you for three days while we wait for your payment.",
          ),
        ],
      },
      // V19 (Dec): the house's cancel and return answers, verbatim, and a
      // direct link to the withdrawal policy.
      {
        q: t("Puis-je annuler ma commande ?", "Can I cancel my order?"),
        a: [
          t(
            "Oui. Vous pouvez annuler votre commande dans les 24 heures suivant sa validation. Passé ce délai, l’annulation ne sera plus possible.",
            "Yes. You can cancel your order within 24 hours of confirming it. After that, cancellation is no longer possible.",
          ),
          t(
            "Pour toute demande, contactez-nous à therootscornerm@gmail.com.",
            "For any request, contact us at therootscornerm@gmail.com.",
          ),
        ],
      },
      {
        q: t("Puis-je retourner ma commande ?", "Can I return my order?"),
        a: [
          t(
            "Oui. En cas de changement d’avis, les frais directs de retour vers Marrakech sont à votre charge.",
            "Yes. If you change your mind, the direct cost of returning it to Marrakech is yours to pay.",
          ),
          t(
            "Les articles doivent être retournés dans leur état d’origine. En cas d’article défectueux ou non conforme, veuillez nous contacter. Toute marchandise retournée fera l’objet d’un contrôle minutieux afin de vérifier son état et de s’assurer qu’elle n’a pas été utilisée ou endommagée.",
            "Items must be returned in their original condition. If an item is defective or not as described, please contact us. Every returned item is checked carefully to verify its condition and make sure it has not been used or damaged.",
          ),
          t(
            "Si des traces d’utilisation ou des dégradations sont constatées, le retour pourra être refusé. La marchandise sera alors réexpédiée au client et aucun remboursement ne pourra être effectué.",
            "If signs of use or damage are found, the return may be refused. The item will then be sent back to the customer and no refund can be made.",
          ),
          t(
            "Les tapis réalisés sur mesure selon vos spécifications personnelles ne bénéficient pas du droit de rétractation habituel.",
            "Rugs made to measure to your own specifications do not carry the usual right of withdrawal.",
          ),
          t(
            "Pour toute demande, contactez-nous à therootscornerm@gmail.com.",
            "For any request, contact us at therootscornerm@gmail.com.",
          ),
        ],
        link: { path: "/legal/withdrawal", label: t("Consulter notre politique de rétractation", "See our withdrawal policy") },
      },
      {
        q: t("Que faire si ma commande arrive endommagée ?", "What if my order arrives damaged?"),
        a: [
          t(
            "En cas de problème constaté à la réception de votre commande (produit endommagé, colis abîmé ou autre anomalie), vous devez impérativement contacter The Roots Corner par e-mail dans les 24 heures suivant la réception de votre commande : therootscornerm@gmail.com.",
            "If you find a problem when your order arrives (a damaged product, a damaged parcel or anything else wrong), you must contact The Roots Corner by email within 24 hours of receiving your order: therootscornerm@gmail.com.",
          ),
          t(
            "L’objectif est de nous permettre de prendre connaissance du problème le plus rapidement possible et de trouver une solution adaptée.",
            "This lets us learn about the problem as quickly as possible and find a suitable solution.",
          ),
        ],
      },
    ],
  },
  {
    id: "accompagnement",
    title: t("Accompagnement personnalisé", "Personal assistance"),
    items: [
      {
        q: t("Comment contacter The Roots Corner ?", "How do I contact The Roots Corner?"),
        a: [
          t(
            "Pour toute question concernant notre collection, une pièce en particulier, un tapis sur mesure ou une commande en cours, notre équipe se tient à votre disposition par e-mail ou via notre formulaire de contact.",
            "For any question about our collection, a particular piece, a made-to-measure rug or an order in progress, our team is available by email or through our contact form.",
          ),
          // V19: the address, visible.
          t("E-mail : therootscornerm@gmail.com", "Email: therootscornerm@gmail.com"),
        ],
      },
    ],
  },
];

export function pick(locale: Locale, s: Both): string {
  return s[locale];
}

/**
 * V4 (11 Oct): the care guides the house wrote — one for the wool rugs, one
 * for the wooden pieces. French verbatim; the English is our translation.
 * Shown on /guide-entretien, which the rug FAQ points to.
 */
export const CARE_GUIDE = {
  title: t("Guide d’entretien", "Care guide"),
  sections: [
    {
      id: "tapis",
      heading: t("Les tapis en laine", "Wool rugs"),
      body: [
        t(
          "Pour préserver la douceur et la beauté de votre tapis en laine, aspirez régulièrement à faible puissance, sans brosse rotative.",
          "To keep your wool rug soft and beautiful, vacuum it regularly on low power, without a rotating brush.",
        ),
        t(
          "En cas de tache, tamponnez délicatement avec un chiffon propre et de l’eau froide, sans frotter.",
          "If there is a stain, dab it gently with a clean cloth and cold water, without rubbing.",
        ),
        t(
          "Pour un lavage complet, privilégiez un savon doux, un rinçage minutieux et un séchage intégral à l’air libre. Compte tenu de la densité de la laine Mrirt, un lavage professionnel est recommandé afin de préserver les fibres et les couleurs naturelles.",
          "For a full wash, use a mild soap, rinse thoroughly and let it dry completely in the open air. Given how dense Mrirt wool is, professional cleaning is recommended to preserve the fibres and the natural colours.",
        ),
      ],
    },
    {
      id: "bois",
      heading: t("Les pièces en bois", "Wooden pieces"),
      subheading: t("Entretien et détachage", "Care and stain removal"),
      body: [
        t(
          "Dépoussiérez régulièrement votre tabouret à l’aide d’un chiffon doux et sec, en prenant soin des reliefs sculptés.",
          "Dust your stool regularly with a soft, dry cloth, taking care of the carved reliefs.",
        ),
        t(
          "Évitez l’eau en abondance, les produits ménagers et les nettoyants abrasifs afin de préserver la patine naturelle du bois.",
          "Avoid large amounts of water, household products and abrasive cleaners, to preserve the natural patina of the wood.",
        ),
        t(
          "En cas de tache d’huile, absorbez délicatement l’excédent avec du papier absorbant, sans frotter. Saupoudrez ensuite de terre de Sommières, laissez agir plusieurs heures, puis retirez doucement la poudre. Faites d’abord un essai sur une zone discrète.",
          "For an oil stain, gently blot the excess with paper towel, without rubbing. Then sprinkle with fuller’s earth (terre de Sommières), leave it for several hours, and gently remove the powder. Test on a discreet area first.",
        ),
        t(
          "Préservez votre pièce de l’humidité, de la chaleur excessive et du soleil direct pour conserver toute la beauté de son bois et de sa patine.",
          "Keep your piece away from damp, excessive heat and direct sunlight, to preserve all the beauty of its wood and its patina.",
        ),
      ],
    },
  ],
  link: t("Voir le guide d’entretien", "See the care guide"),
};

/**
 * V9 (26 Nov) — "Les détails" of a Mrirt rug, the client's own four texts,
 * verbatim in French. Shown on /mrirt right under the collections (her green
 * cross) and on every rug page. `link` closes the fourth with the way to the
 * made-to-measure form.
 */
export const RUG_DETAILS: {
  key: string;
  title: Both;
  body: Both[];
  link?: Both;
  src: string;
  w: number;
  h: number;
}[] = [
  {
    key: "unique",
    title: t("Chaque pièce est unique", "Each piece is unique"),
    body: [
      t(
        "Chaque tapis est tissé à la main et possède ses propres nuances. De légères variations de dimensions, de couleurs et de texture peuvent apparaître d’une pièce à l’autre. Ces particularités font partie de son caractère et témoignent de son authenticité.",
        "Each rug is woven by hand and has its own nuances. Slight variations in size, colour and texture can appear from one piece to the next. These particularities are part of its character and bear witness to its authenticity.",
      ),
      t(
        "Les couleurs peuvent également légèrement varier selon les écrans.",
        "Colours may also vary slightly from one screen to another.",
      ),
    ],
    src: "/rugs/rug-fire-card.jpg",
    w: 1800,
    h: 2250,
  },
  {
    key: "wool",
    title: t("La laine", "The wool"),
    body: [
      t(
        "Une laine naturelle, sélectionnée pour sa douceur et sa texture généreuse. Son toucher moelleux, son relief et sa densité confèrent à chaque tapis une présence particulière. Une matière vivante, pensée pour traverser le temps.",
        "A natural wool, chosen for its softness and its generous texture. Its plush feel, its relief and its density give every rug a presence of its own. A living material, made to last through time.",
      ),
    ],
    src: "/rugs/rug-wool-sq.jpg",
    w: 1000,
    h: 1000,
  },
  {
    key: "weaving",
    title: t("Le tissage", "The weaving"),
    body: [
      t(
        "Chaque tapis prend forme au fil d’un travail minutieux réalisé à la main. Le geste, le temps et le savoir-faire des artisanes donnent naissance à une pièce singulière, où chaque détail compte.",
        "Each rug takes shape through meticulous work done by hand. The gesture, the time and the skill of the women weavers give birth to a singular piece, where every detail counts.",
      ),
    ],
    src: "/rugs/rug-weaving-sq.jpg",
    w: 1000,
    h: 1000,
  },
  {
    key: "custom",
    title: t("À votre mesure", "Made to your measure"),
    body: [
      t(
        "Choisissez parmi nos collections les dimensions, les couleurs et les modèles proposés. Pour un projet particulier, une autre dimension, un motif ou une texture spécifique, nous réalisons également des tapis sur mesure.",
        "Choose from the sizes, colours and designs offered in our collections. For a particular project, another size, a specific pattern or texture, we also make rugs to measure.",
      ),
    ],
    link: t("Décrivez-nous votre projet dans la rubrique « Tapis sur mesure ».", "Describe your project in the “Made-to-measure rugs” section."),
    // 31 Dec: cropped in so that no floor shows around the rug.
    src: "/rugs/rug-room-close.jpg",
    w: 900,
    h: 900,
  },
];

/**
 * V9 (26 Nov), "très important": a Mrirt rug is made to order. Said on every
 * rug page, in the cart and on the checkout page, before payment.
 */
export const MADE_TO_ORDER = {
  title: t("Tapis fabriqué sur mesure", "Made-to-order rug"),
  lines: [
    t("Délai de fabrication : tailles standards, 12 semaines.", "Making time: standard sizes, 12 weeks."),
    t(
      "Grandes dimensions (à partir de 275 × 370 cm / 9' × 12') : 16 à 24 semaines.",
      "Larger sizes (from 275 × 370 cm / 9' × 12'): 16 to 24 weeks.",
    ),
    t(
      "Ce tapis n’est pas disponible immédiatement en stock.",
      "This rug is not available immediately from stock.",
    ),
  ],
  cart: t(
    "Les tapis Mrirt sont fabriqués sur commande : 12 semaines de fabrication avant l’expédition pour les tailles standards, 16 à 24 semaines pour les grandes dimensions (à partir de 275 × 370 cm / 9' × 12'). Ils ne sont pas disponibles immédiatement en stock.",
    "Mrirt rugs are made to order: 12 weeks of making before shipping for standard sizes, 16 to 24 weeks for larger sizes (from 275 × 370 cm / 9' × 12'). They are not available immediately from stock.",
  ),
  confirm: t(
    "J’ai bien compris que mon tapis est fabriqué sur commande, avec un délai de fabrication de 12 semaines (tailles standards) ou de 16 à 24 semaines (à partir de 275 × 370 cm / 9' × 12') avant son expédition.",
    "I understand that my rug is made to order, with a making time of 12 weeks (standard sizes) or 16 to 24 weeks (from 275 × 370 cm / 9' × 12') before it ships.",
  ),
};

/**
 * V9 (26 Nov): the client's Tamegroute text, verbatim, on the Pottery and
 * Ceramics page.
 */
export const TAMEGROUTE = {
  eyebrow: t("Tamegroute", "Tamegroute"),
  heading: t("L’art de la terre", "The art of clay"),
  body: [
    t(
      "Façonnées à la main dans le village de Tamegroute, au sud du Maroc, ces pièces en céramique sont le fruit d’un savoir-faire ancestral transmis de génération en génération.",
      "Shaped by hand in the village of Tamegroute, in southern Morocco, these ceramic pieces are the fruit of an ancestral craft passed down from generation to generation.",
    ),
    t(
      "Reconnaissables à leurs nuances naturelles et leurs irrégularités singulières, elles racontent l’histoire d’un artisanat marocain authentique.",
      "Recognisable by their natural shades and their singular irregularities, they tell the story of an authentic Moroccan craft.",
    ),
    t(
      "Chaque pièce possède son propre caractère. Les variations de teintes, les aspérités et les petites imperfections témoignent de leur fabrication artisanale et font toute leur beauté.",
      "Each piece has its own character. The variations in shade, the rough patches and the small imperfections bear witness to their handmade origin, and are what make them beautiful.",
    ),
    t(
      "Bien plus que de simples objets décoratifs, les céramiques de Tamegroute sont des pièces de caractère, chargées d’histoire, qui traversent le temps.",
      "Far more than simple decorative objects, Tamegroute ceramics are pieces of character, steeped in history, that stand the test of time.",
    ),
    t("Chaque pièce est unique.", "Each piece is unique."),
  ],
};

/** V19 (Dec): the client's text on the African stools, shown on their room. */
export const STOOLS_HISTORY = {
  eyebrow: t("Histoire", "History"),
  heading: t("Les tabourets africains", "African stools"),
  /** V19: the house's photograph (sent in the PDF; a full-size file may follow). */
  photo: { src: "/stools/history.jpg", w: 1032, h: 1280 },
  body: [
    t(
      "Au fil de ses découvertes à travers l’Afrique, The Roots Corner explore des objets qui racontent une histoire et témoignent d’un savoir-faire artisanal unique.",
      "Through its discoveries across Africa, The Roots Corner explores objects that tell a story and bear witness to a unique artisanal craft.",
    ),
    t(
      "Le Maroc occupe une place centrale dans l’univers de la marque, mais son regard s’étend bien au-delà de ses frontières. À travers différentes régions du continent africain, The Roots Corner part à la découverte de traditions, de matières et de cultures qui inspirent sa sélection.",
      "Morocco holds a central place in the brand’s world, but its gaze extends well beyond its borders. Across different regions of the African continent, The Roots Corner sets out to discover the traditions, materials and cultures that inspire its selection.",
    ),
    t(
      "Les tabourets traditionnels en sont une belle illustration. D’origine et de styles variés, ils se distinguent par leurs formes singulières, leurs matières naturelles et leur caractère authentique. Chaque pièce reflète une identité culturelle et un héritage artisanal qui méritent d’être préservés et transmis.",
      "Traditional stools are a fine illustration. Varied in origin and style, they stand out for their singular shapes, natural materials and authentic character. Each piece reflects a cultural identity and an artisanal heritage that deserve to be preserved and passed on.",
    ),
  ],
};

export const UNIQUE_ONE = t(
  "Chaque pièce est unique et disponible en un seul exemplaire.",
  "Each piece is unique and available in a single example.",
);
