import type { Locale } from "@/lib/dictionaries";

/**
 * The rug questions — one list, shown in three places: the FAQ page (as its
 * own "Tapis Mrirt" group, so it is also FAQPage markup), the foot of /mrirt,
 * and folded under the order panel of every rug page.
 *
 * After benirugs.com, which the house sent as the reference (V1 §7 and §18):
 * Beni answers, beside the rug, how it is made, how long it takes, how far a
 * handwoven size can vary, what can be chosen and how returns work. Every
 * answer here is a fact the site already states elsewhere — the house's Mrirt
 * copy, the FAQ, the delivery table and §4 of the withdrawal policy. Nothing
 * new is claimed (CLAUDE.md §5). The lead time stays "confirmed with the
 * quote" until the house gives a range.
 */
export type RugQuestion = { key: string; q: string; a: string };

const FR: RugQuestion[] = [
  {
    key: "made",
    q: "Comment sont tissés vos tapis ?",
    a: "À la main, en laine, par une coopérative de femmes à Mrirt, dans le Moyen Atlas. Le tapis Mrirt se distingue par la qualité de sa laine, son épaisseur généreuse et la précision de ses finitions à la main.",
  },
  {
    key: "choose",
    q: "Que puis-je choisir ?",
    a: "La collection, la couleur et la taille parmi celles proposées. Pour d’autres dimensions, un autre motif ou une autre texture, le tapis est tissé sur mesure : décrivez-le dans le formulaire « Tapis sur mesure ».",
  },
  {
    key: "lead",
    q: "Quels sont les délais pour un tapis sur mesure ?",
    a: "Chaque tapis est fabriqué sur commande. Délai de fabrication avant l’expédition : tailles standards, 12 semaines ; grandes dimensions (à partir de 275 × 370 cm / 9' × 12'), 16 à 24 semaines. Le délai de livraison standard, estimé à 15 jours ouvrés, s’y ajoute.",
  },
  {
    key: "variations",
    q: "Les dimensions et les couleurs sont-elles exactes ?",
    a: "Un tapis tissé main peut varier légèrement de la taille annoncée, et quelques centimètres d’écart sont possibles. Les couleurs vues à l’écran peuvent aussi différer un peu de la laine. Si une mesure précise compte pour vous, dites-le-nous avant de commander.",
  },
  {
    key: "help",
    q: "Puis-je être accompagnée dans mon choix ?",
    a: "Oui. Cochez « Être accompagnée dans mon choix » dans le formulaire, ou écrivez-nous sur WhatsApp : nous vous répondons personnellement.",
  },
  {
    key: "returns",
    q: "Puis-je retourner un tapis ?",
    a: "Les tapis déjà tissés et les tapis de nos collections dans une taille proposée bénéficient du droit de rétractation de 14 jours, comme toute autre pièce. Un tapis tissé selon vos propres dimensions ou votre propre motif est confectionné selon vos spécifications : le droit de rétractation ne s’y applique pas.",
  },
  {
    key: "delivery",
    q: "Combien coûte la livraison ?",
    a: "Pour les tapis, la livraison est gratuite uniquement en France, en Belgique, aux Pays-Bas et en Espagne : elle est déjà incluse dans le prix. Pour tous les autres pays, des frais de livraison supplémentaires s’appliquent : ils varient selon le pays de destination et sont calculés et affichés avant la validation de votre commande. Pour toute question concernant les frais de livraison ou les modalités d’envoi, veuillez nous contacter avant de passer commande : therootscornerm@gmail.com.",
  },
];

const EN: RugQuestion[] = [
  {
    key: "made",
    q: "How are your rugs woven?",
    a: "By hand, in wool, by a women’s cooperative in Mrirt, in the Middle Atlas. A Mrirt rug stands out for the quality of its wool, its generous thickness and the precision of its hand finishing.",
  },
  {
    key: "choose",
    q: "What can I choose?",
    a: "The collection, the colour and the size from those offered. For other dimensions, another design or another texture, the rug is made to measure: describe it in the “Made-to-measure rugs” form.",
  },
  {
    key: "lead",
    q: "How long does a made-to-measure rug take?",
    a: "Each rug is made to order. Making time before shipping: standard sizes, 12 weeks; larger sizes (from 275 × 370 cm / 9' × 12'), 16 to 24 weeks. Standard delivery, estimated at 15 working days, comes on top.",
  },
  {
    key: "variations",
    q: "Are the dimensions and colours exact?",
    a: "A handwoven rug can vary slightly from its stated size, and a few centimetres of difference are possible. Colours on a screen can also differ a little from the wool. If a precise measurement matters to you, tell us before you order.",
  },
  {
    key: "help",
    q: "Can you help me choose?",
    a: "Yes. Tick “Be guided in my choice” in the form, or write to us on WhatsApp: we reply personally.",
  },
  {
    key: "returns",
    q: "Can I return a rug?",
    a: "Finished rugs and rugs from our collections in a listed size carry the 14-day right of withdrawal, like any other piece. A rug woven to your own dimensions or your own design is made to your specifications, and the right of withdrawal does not apply to it.",
  },
  {
    key: "delivery",
    q: "How much is delivery?",
    a: "For rugs, delivery is free only to France, Belgium, the Netherlands and Spain: it is already included in the price. For every other country, additional shipping costs apply: they vary with the destination country and are calculated and shown before you confirm your order. For any questions regarding shipping costs or delivery arrangements, please contact us before placing your order: therootscornerm@gmail.com.",
  },
];

export function rugFaq(locale: Locale): RugQuestion[] {
  return locale === "fr" ? FR : EN;
}

export const RUG_FAQ_HEADING = { fr: "Tapis Mrirt", en: "Mrirt rugs" } as const;
export const RUG_FAQ_TITLE = { fr: "Questions fréquentes", en: "Frequently asked" } as const;
