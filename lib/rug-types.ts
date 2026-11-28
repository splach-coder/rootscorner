import type { Locale } from "./dictionaries";
import live from "@/docs/shopify-live.json";

/**
 * The kinds of Berber rug (V5 feedback, 14 Oct).
 *
 * The client renamed "Tapis Mrirt" to "Tapis berbère" / "Berber Rugs" and
 * asked for the rugs to be grouped by kind, each with its own name, after
 * HOMURA's menu. The names and the order are theirs: Mrirt, vintage and Beni
 * Ouarain first (WhatsApp, 13 Oct; "Ouarain", not "Ourain", 14 Oct), the rest
 * of their HOMURA reference, and the Tuareg mat they added. Nothing is said
 * about any kind beyond its name (§5).
 *
 * A rug's kind is chosen in Shopify, in the product field "Type de tapis"
 * (namespace trc, key type_tapis, created by scripts/shopify-rug-types.mts),
 * whose choices are the `value`s below. A Mrirt series (product type "Tapis
 * Mrirt") is Mrirt when the field is empty: that is what its type says.
 *
 * To add or remove a kind: change this list AND the field's choices in Shopify
 * (Settings → Custom data → Products → Type de tapis).
 */
export type RugType = {
  slug: string;
  value: string;
  name: Record<Locale, string>;
  /**
   * Hidden from the site (menu, pages, sitemap) without being deleted
   * (feedback V9, 26 Nov: "mettre hors ligne, afin de pouvoir les remettre
   * plus tard"). Delete the line to put the kind back online.
   */
  offline?: true;
};

/** Every kind, online or not. Shopify values are matched against this. */
export const ALL_RUG_TYPES: RugType[] = [
  { slug: "mrirt", value: "Mrirt", name: { fr: "Tapis Mrirt", en: "Mrirt Rugs" } },
  { slug: "vintage", value: "Tapis vintage", name: { fr: "Tapis vintage", en: "Vintage Rugs" } },
  { slug: "beni-ouarain", value: "Beni Ouarain", name: { fr: "Tapis Beni Ouarain", en: "Beni Ouarain Rugs" }, offline: true },
  { slug: "azilal", value: "Azilal", name: { fr: "Tapis Azilal", en: "Azilal Rugs" }, offline: true },
  { slug: "boucherouite", value: "Boucherouite", name: { fr: "Tapis Boucherouite", en: "Boucherouite Rugs" }, offline: true },
  { slug: "boujaad", value: "Boujaad", name: { fr: "Tapis Boujaad", en: "Boujaad Rugs" }, offline: true },
  { slug: "kilim", value: "Kilim", name: { fr: "Kilims", en: "Kilim Rugs" }, offline: true },
  { slug: "natte-touareg", value: "Natte touareg", name: { fr: "Natte touareg", en: "Tuareg Mats" }, offline: true },
  // V6 (17 Oct).
  { slug: "pouf-berbere", value: "Pouf berbère", name: { fr: "Pouf berbère", en: "Berber Poufs" } },
];

/**
 * The kinds shown on the site. V9 (26 Nov): only Mrirt, vintage and Berber
 * poufs stay online. A hidden kind comes back by itself as soon as a rug of
 * that kind is published in Shopify ("Type de tapis"), so the house can put a
 * category back online without a developer.
 */
export const RUG_TYPES: RugType[] = ALL_RUG_TYPES.filter((t) => !t.offline || inUse(t));

/** The whole rug section, and "every kind" in its menu. */
export const RUGS_NAME: Record<Locale, string> = { fr: "Tapis berbère", en: "Berber Rugs" };
export const ALL_RUGS: Record<Locale, string> = { fr: "Tous les tapis", en: "All Rugs" };

// A declaration, not a const: RUG_TYPES calls it while the module loads.
function norm(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** The value typed or chosen in Shopify → the kind's slug, or null. */
export function rugTypeSlug(value: string | null | undefined): string | null {
  if (!value?.trim()) return null;
  const n = norm(value);
  return ALL_RUG_TYPES.find((t) => t.slug === n || norm(t.value) === n)?.slug ?? null;
}

export function rugTypeBySlug(slug: string): RugType | undefined {
  return RUG_TYPES.find((t) => t.slug === slug);
}

/** True when the Shopify snapshot holds at least one rug of this kind. */
function inUse(t: RugType): boolean {
  type Entry = { rugType?: string | null };
  const data = live as unknown as { pieces?: Record<string, Entry> | Entry[]; extra?: Entry[]; rugSeries?: Entry[] };
  const pieces = Array.isArray(data.pieces) ? data.pieces : Object.values(data.pieces ?? {});
  const n = norm(t.value);
  return [...pieces, ...(data.extra ?? []), ...(data.rugSeries ?? [])].some((p) => p.rugType && norm(p.rugType) === n);
}
