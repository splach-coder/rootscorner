import Image from "@/components/Img";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta, og } from "@/lib/seo";
import { fill, getDictionary, isLocale, type Locale } from "@/lib/dictionaries";
import { groups, imagePath } from "@/lib/catalog";
import { RUGS_COVER } from "@/lib/rug-wall";
import { COLLECTION } from "@/lib/copy-v2";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return pageMeta({
    locale,
    path: "/collection",
    title: `${COLLECTION.title[locale]} | The Roots Corner`,
    description:
      locale === "fr"
        ? "La collection The Roots Corner : sièges et tabourets, objets et sculptures, poteries et céramiques, objets anciens, mobilier et luminaires."
        : "The Roots Corner collection: seating and stools, objects and sculptures, pottery and ceramics, antique objects, furniture and lighting.",
    image: og(`${locale}/collection.jpg`),
  });
}

/**
 * La Collection — V2 (10 Oct).
 *
 * The client: "when visitors click on Collection, they should first discover a
 * selection of clearly defined categories", "no introductory paragraph", "the
 * page should immediately present the five categories through large editorial
 * photographs, their numbers and their titles". The N° numbering is kept (§20).
 * The rugs keep their own page; since 31 Dec a sixth tile here leads to it, titled
 * like the others.
 */
export default async function CollectionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale as Locale);
  const list = groups();

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "The Roots Corner", path: `/${locale}` },
          { name: COLLECTION.title[locale], path: `/${locale}/collection` },
        ])}
      />
      <section className="collection-head shell">
        <Reveal as="h1" className="display d-1 collection-title">
          {COLLECTION.title[locale]}
        </Reveal>
      </section>

      <section className="section collection-groups-section">
        <ul className="shell collection-groups">
          {list.map((g, i) => {
            const src = imagePath(g.cover?.images[0]);
            return (
              <li key={g.slug} className="collection-group">
                <Link href={`/${locale}/collection/${g.slug}`} className="collection-group-link">
                  <Reveal variant="frame" delay={(i % 3) * 90} className="frame collection-group-frame">
                    {src && (
                      <Image
                        src={src}
                        alt={g.name[locale]}
                        width={1400}
                        height={1750}
                        sizes="(max-width: 699px) 100vw, 33vw"
                      />
                    )}
                  </Reveal>
                  <span className="collection-group-said">
                    <span className="label collection-group-no">N° {g.no}</span>
                    <span className="display collection-group-name">{g.name[locale]}</span>
                    <span className="label collection-group-count">
                      {fill(g.count === 1 ? COLLECTION.countOne[locale] : COLLECTION.count[locale], { n: g.count })}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
          <li className="collection-group">
            <Link href={`/${locale}/mrirt`} className="collection-group-link">
              <Reveal variant="frame" delay={180} className="frame collection-group-frame">
                <Image
                  src={RUGS_COVER.src}
                  alt={COLLECTION.rugs[locale]}
                  width={RUGS_COVER.w}
                  height={RUGS_COVER.h}
                  sizes="(max-width: 699px) 100vw, 33vw"
                />
              </Reveal>
              <span className="collection-group-said">
                <span className="label collection-group-no">N° {String(list.length + 1).padStart(2, "0")}</span>
                <span className="display collection-group-name">{COLLECTION.rugs[locale]}</span>
              </span>
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
