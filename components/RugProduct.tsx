import Image from "@/components/Img";
import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import MoreRugs from "./MoreRugs";
import EmailText from "./EmailText";
import RugDetails from "./RugDetails";
import RugTabs from "./RugTabs";
import { MADE_TO_ORDER, PRODUCT, STANDARD_DELIVERY } from "@/lib/copy-v2";
import RugGallery from "./RugGallery";
import { RUG_SHOTS } from "@/lib/catalog";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { rugLabels } from "@/lib/rug-labels";
import { rugFaq } from "@/lib/rug-faq";
import { whatsappHref } from "@/lib/site";

/** The house's own photographs: the wool, a rug, the flock. */
// V19 (Dec): the house replaced the three room shots with these four.
const REEL = [
  { src: "/rugs/reel/wool-ball.jpg", w: 735, h: 1286, alt: { fr: "Une pelote de laine filée, derrière des bâtons de bois", en: "A ball of spun wool behind wooden sticks" } },
  { src: "/rugs/reel/rug-outdoors.jpg", w: 735, h: 1271, alt: { fr: "Un tapis noir et ocre à franges, suspendu en plein air", en: "A black and ochre fringed rug hanging outdoors" } },
  { src: "/rugs/reel/wool-fringes.jpg", w: 735, h: 1272, alt: { fr: "Des franges de laine nouées, perlées d'eau", en: "Knotted wool fringes beaded with water" } },
  { src: "/rugs/reel/sheep-field.jpg", w: 735, h: 1269, alt: { fr: "Des moutons dans un champ de chaume", en: "Sheep in a stubble field" } },
];

export type RugImage = { src: string; w: number; h: number; alt: string };

/**
 * A rug's page — benirugs.com's product page, structure for structure, in
 * this house's palette and type (client, 6 Oct: "our rug product is identical
 * to the articles, we don't want that"). The piece pages hang an object beside
 * its label; a rug is chosen, so it gets the shape of a page you order from:
 *
 *   1. The order panel on the LEFT, narrow — breadcrumb, the name with the
 *      figure beside it, one line, the choices, one filled bar, the weaving
 *      link, the lead time, three folds. The photographs on the RIGHT, large,
 *      on the tile ground the rug wall uses.
 *   2. "Les détails" — four short facts, each with one photograph.
 *   3. A ruled box that offers help, and nothing else.
 *   4. One room, full width.
 *   5. How it is made: a photograph and the cooperative, side by side.
 *   6. More rugs — the other collections and the rugs already woven.
 *
 * Plus the bar that docks at the foot of the screen once the panel has gone
 * (RugDock). Every sentence is the house's own copy or the FAQ's
 * (lib/rug-faq.ts); the photographs beside the facts are the house's own rug
 * photographs, never a street photograph tied to a claim about wool (§51).
 */
export default function RugProduct({
  locale,
  crumbs,
  title,
  headPrice,
  line,
  note,
  images,
  specs,
  order,
  exclude,
  madeToOrder = false,
}: {
  locale: Locale;
  crumbs: { label: string; href: string }[];
  title: string;
  headPrice: string;
  line?: string | null;
  note?: string | null;
  images: RugImage[];
  specs?: ReactNode;
  order: ReactNode;
  exclude: { piece?: string; series?: string };
  /** V9: a rug woven to order (a collection), not one already woven. */
  madeToOrder?: boolean;
}) {
  const t = getDictionary(locale);
  const l = rugLabels(locale);
  const faq = Object.fromEntries(rugFaq(locale).map((r) => [r.key, r.a]));
  const wa = whatsappHref(title);
  const help = wa ?? `/${locale}/mrirt#sur-mesure`;


  return (
    <>
      <article className="rugp">
        {/* --- 1. Panel left, photographs right. --- */}
        <div className="rugp-top">
          <div className="rugp-panel" id="rug-order">
            <div className="rugp-panel-inner">
              <p className="label rugp-crumbs">
                {crumbs.map((c, i) => (
                  <span key={c.href}>
                    {i > 0 && <span className="rugp-crumb-sep" aria-hidden="true"> | </span>}
                    <Link href={c.href} className="rugp-crumb">
                      {c.label}
                    </Link>
                  </span>
                ))}
              </p>

              <div className="rug-head">
                <h1 className="display d-2 piece-name">{title}</h1>
                <p className="display d-3 rug-head-price">{headPrice}</p>
              </div>
              {line && <p className="rugp-line">{line}</p>}
              {note && <p className="rug-note">{note}</p>}
              {madeToOrder && (
                <div className="rug-made" role="note">
                  <p className="label rug-made-title">{MADE_TO_ORDER.title[locale]}</p>
                  <p>{MADE_TO_ORDER.lines[2][locale]}</p>
                </div>
              )}

              {specs}

              {order}

              <p className="label piece-ship">
                {PRODUCT.rugFreeShipping[locale]}
                <span aria-hidden="true"> · </span>
                <Link href={`/${locale}/legal/delivery`} className="link">
                  {PRODUCT.shippingInfo[locale]}
                </Link>
              </p>

              <RugTabs
                label={l.tabsLabel}
                tabs={[
                  {
                    key: "lead",
                    label: l.leadKey,
                    content: (
                      <>
                        <p>{l.leadBody}</p>
                        <ul className="rug-lead-list">
                          <li>{l.leadStandard}</li>
                          <li>{l.leadLarge}</li>
                        </ul>
                        <p>{l.leadTransport}</p>
                      </>
                    ),
                  },
                  // V19 (Dec): the house's standard text, one tab per subject.
                  {
                    key: "delivery",
                    label: l.deliveryTab,
                    content: (
                      <>
                        {STANDARD_DELIVERY.body.map((p) => (
                          <p key={p.fr}>{p[locale]}</p>
                        ))}
                        {l.deliveryText.map((p, i) => (
                          <p key={i}>
                            <EmailText text={p} />
                          </p>
                        ))}
                        <p className="rug-fold-links">
                          <Link href={`/${locale}/legal/delivery`} className="label rug-btn">
                            {l.policyLink}
                          </Link>
                        </p>
                      </>
                    ),
                  },
                  { key: "cancel", label: l.cancelTab, content: <>{l.cancelText.map((p, i) => (
                          <p key={i}>
                            <EmailText text={p} />
                          </p>
                        ))}</> },
                  {
                    key: "returns",
                    label: l.returnsTab,
                    content: (
                      <>
                        {l.returnsText.map((p, i) => (
                          <p key={i}>
                            <EmailText text={p} />
                          </p>
                        ))}
                        <p className="rug-fold-links">
                          <Link href={`/${locale}/legal/withdrawal`} className="label rug-btn">
                            {t.legal.items.withdrawal}
                          </Link>
                        </p>
                      </>
                    ),
                  },
                  {
                    key: "care",
                    label: l.careTab,
                    content: (
                      <>
                        {l.careText.map((p, i) => (
                          <p key={i}>
                            <EmailText text={p} />
                          </p>
                        ))}
                        <p className="rug-fold-links">
                          <Link href={`/${locale}/guide-entretien#tapis`} className="label rug-btn">
                            {l.careLink}
                          </Link>
                        </p>
                      </>
                    ),
                  },
                  { key: "variations", label: l.variationsKey, content: <p>{faq.variations}</p> },
                  {
                    key: "help",
                    label: l.helpTab,
                    content: (
                      <>
                        <p>{l.helpBody}</p>
                        <p className="rug-fold-links">
                          {wa && (
                            <a href={wa} className="label rug-btn rug-btn-fill" target="_blank" rel="noreferrer noopener">
                              {l.helpWhatsapp}
                            </a>
                          )}
                          <Link href={`/${locale}/mrirt#sur-mesure`} className="label rug-btn">
                            {l.helpForm}
                          </Link>
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </div>
          </div>

          <div className="rugp-media">
            <RugGallery slides={images} labels={{ prev: l.prev, next: l.next }} />
          </div>
        </div>

        {/* --- 2. Les détails: the client's four texts (V9), shared with /mrirt. --- */}
        <RugDetails locale={locale} heading={l.detailsHeading} id="tissage" />

        {/* --- 3. Help, in a ruled box. --- */}
        <section className="rugp-help">
          <Reveal className="rugp-help-box">
            <p className="display d-3">{l.helpBox}</p>
            <a
              href={help}
              className="link label"
              {...(wa ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            >
              {l.helpBoxCta}
            </a>
          </Reveal>
        </section>

        {/* --- 4. A big slider of the rugs at home — the house's own rooms. --- */}
        <section className="rugp-reel">
          <RugGallery variant="reel" slides={REEL.map((r) => ({ ...r, alt: r.alt[locale] }))} labels={{ prev: l.prev, next: l.next }} />
        </section>

        {/* --- 5. How it is made. --- */}
        <section className="rugp-process">
          <div className="rugp-process-plate">
            <Image src={RUG_SHOTS.rug} alt={t.mrirtPage.rug.alt} width={1800} height={3200} sizes="(max-width: 900px) 100vw, 56vw" />
          </div>
          <div className="rugp-process-said">
            <p className="label">{l.processEyebrow}</p>
            <h2 className="display d-1">{t.mrirtPage.coopHeading}</h2>
            <div className="rugp-process-body">
              <p>{t.rugs.body[1]}</p>
              <p>{t.rugs.craft}</p>
            </div>
          </div>
        </section>
      </article>

      {/* --- 6. More rugs. --- */}
      <MoreRugs
        locale={locale}
        heading={l.moreFrom}
        excludePiece={exclude.piece}
        excludeSeries={exclude.series}
        layout="cards"
        labels={{ from: l.from, onRequest: l.onRequest, rugName: l.rugName, line: l.cardLine }}
      />
    </>
  );
}
