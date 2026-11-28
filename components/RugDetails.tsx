import Image from "@/components/Img";
import Link from "next/link";
import Reveal from "./Reveal";
import { RUG_DETAILS } from "@/lib/copy-v2";
import type { Locale } from "@/lib/dictionaries";

/**
 * "Les détails" of a Mrirt rug — the client's four texts (V9, 26 Nov).
 *
 * One component for the two places they appear: /mrirt, right under the
 * collections, where the client asked for them so a visitor meets them before
 * scrolling far ("c'est des choses importantes"), and every rug page. Needs a
 * `.rugp` ancestor for its spacing and tile colour.
 */
export default function RugDetails({ locale, heading, id }: { locale: Locale; heading: string; id?: string }) {
  return (
    <section className="rugp-details" id={id}>
      <h2 className="display d-1 rugp-h">{heading}</h2>
      <div className="rugp-details-grid">
        {RUG_DETAILS.map((d, i) => (
          <Reveal key={d.key} className="rugp-detail">
            <div className="rugp-detail-said">
              <p className="label rugp-detail-no">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display d-3">{d.title[locale]}</h3>
              {d.body.map((p, j) => (
                <p key={j}>{p[locale]}</p>
              ))}
              {d.link && (
                <p>
                  <Link href={`/${locale}/mrirt#sur-mesure`} className="link">
                    {d.link[locale]}
                  </Link>
                </p>
              )}
            </div>
            <div className="rugp-detail-plate">
              <Image src={d.src} alt="" width={d.w} height={d.h} sizes="(max-width: 700px) 50vw, 16vw" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
