/**
 * Client feedback V19 (Dec), the Shopify half. Kept as the record, like
 * shopify-v6.mts. Idempotent: every step reads first and writes only what
 * differs.
 *
 *   node scripts/shopify-v19.mjs --dry   show what would change
 *   node scripts/shopify-v19.mjs         apply
 *
 * 1. The new piece "Tambour traditionnel en bronze" had no Type, so the site
 *    could not place it in a room and skipped it. Type = the room the house
 *    put it in: "Objets Anciens et Artisanat".
 * 2. Mrirt rugs priced by surface: RUG_RATE € per m², from the "Taille"
 *    option ("160 × 230 cm"), rounded to the euro. A new size added in the
 *    admin is priced by re-running this script.
 * 3. Shipping, from the house's table "Tarifs de transport depuis le Maroc
 *    vers l'Europe" (parcel 1 to 30 kg). See SHIPPING below.
 */
import { connect, gql, userErrors } from "./lib/shopify-admin.mjs";

const DRY = process.argv.includes("--dry");
export const RUG_RATE = 300;

// --- the house's table (V19 p.4-5), € per parcel of 1 to 30 kg ------------
// Corsica is billed 150 € in the table, but Shopify has no Corsica region
// inside France, so it falls under France (90 €). The islands of Spain and
// Italy are regions in Shopify and get their own 210 € zone.
const TIERS = [
  { name: "Europe 90 €", price: 90, countries: { FR: [], BE: [], ES: [], NL: [] } },
  { name: "Europe 120 €", price: 120, countries: { PT: [], IT: [], LU: [] } },
  { name: "Europe 150 €", price: 150, countries: { DE: [], CH: [], GB: [] } },
  {
    name: "Europe 180 €",
    price: 180,
    countries: { AT: [], BG: [], HR: [], DK: [], EE: [], FI: [], HU: [], LV: [], LT: [], PL: [], IE: [], CZ: [], RO: [], SK: [], SI: [], SE: [] },
  },
  { name: "Europe 210 €", price: 210, countries: { GR: [], MT: [] }, islands: true },
];
// Balearic Islands (PM) and the provinces of Sicily and Sardinia.
const ISLANDS = {
  ES: ["PM"],
  IT: ["AG", "CL", "CT", "EN", "ME", "PA", "RG", "SR", "TP", "CA", "NU", "OR", "SS", "SU", "OT", "VS", "OG"],
};
// Shopify's region codes for Spain and Italy (read from the store). A region
// can sit in one zone only, so the mainland zone lists every region but the
// islands.
const REGIONS = {
  ES: "C VI AB A AL O AV BA PM B BU CC CA S CS CE CR CO CU GI GR GU SS H HU J LO GC LE L LU M MA ML MU NA OR P PO SA TF SG SE SO T TE TO V VA BI ZA Z".split(" "),
  IT: "AG AL AN AO AR AP AT AV BA BT BL BN BG BI BO BZ BS BR CA CL CB CE CT CZ CH CO CS CR KR CN EN FM FE FI FG FC FR OT GE GO GR IM IS AQ SP LT LE LC LI LO LU MC MN MS MT VS ME MI MO MB NA NO NU OG OR PD PA PR PV PG PU PE PC PI PT PN PZ PO RG RA RC RE RI RN RM RO SA SS SV SI SR SO SU TA TE TR TO TP TN TV TS UD VA VE VB VC VR VV VI VT".split(" "),
};
const FREE_RUG = ["FR", "BE", "NL", "ES"];

const STANDARD = "Livraison standard / Standard delivery";
const FREE = "Livraison gratuite / Free delivery";

async function step1() {
  const d = await gql(`{ products(first: 5, query: "handle:tambour-traditionnel-en-bronze-indonesie") { nodes { id title productType } } }`);
  const p = d.products.nodes[0];
  if (!p) return console.log("1. drum: not found");
  if (p.productType === "Objets Anciens et Artisanat") return console.log("1. drum: type already set");
  console.log(`1. drum: type "${p.productType}" -> "Objets Anciens et Artisanat"`);
  if (!DRY)
    userErrors(await gql(`mutation($p: ProductUpdateInput!) { productUpdate(product: $p) { userErrors { field message } } }`, {
      p: { id: p.id, productType: "Objets Anciens et Artisanat" },
    }));
}

export function rugPrice(size) {
  const m = String(size).match(/(\d+(?:[.,]\d+)?)\s*[×x]\s*(\d+(?:[.,]\d+)?)\s*cm/i);
  if (!m) return null;
  const [w, h] = [m[1], m[2]].map((s) => Number(s.replace(",", ".")));
  return Math.round(((w * h) / 10000) * RUG_RATE);
}

async function step2() {
  const d = await gql(`{ products(first: 20, query: "product_type:'Tapis Mrirt'") { nodes { id title
    variants(first: 250) { nodes { id price selectedOptions { name value } } } } } }`);
  for (const p of d.products.nodes) {
    const changes = [];
    for (const v of p.variants.nodes) {
      const size = v.selectedOptions.find((o) => o.name === "Taille")?.value;
      const want = rugPrice(size);
      if (want === null) { console.log(`2. ${p.title}: size "${size}" not understood, left alone`); continue; }
      if (Number(v.price) !== want) changes.push({ id: v.id, price: String(want), _size: size, _was: v.price });
    }
    const seen = new Map(changes.map((c) => [c._size, `${c._was} -> ${c.price}`]));
    console.log(`2. ${p.title}: ${changes.length} variant price(s)`, Object.fromEntries(seen));
    if (!DRY && changes.length)
      userErrors(await gql(`mutation($id: ID!, $v: [ProductVariantsBulkInput!]!) { productVariantsBulkUpdate(productId: $id, variants: $v) { userErrors { field message } } }`, {
        id: p.id,
        v: changes.map(({ id, price }) => ({ id, price })),
      }));
  }
}

function zoneCountries(tier, { skip = [] } = {}) {
  const out = [];
  for (const code of Object.keys(tier.countries)) {
    if (skip.includes(code)) continue;
    if (ISLANDS[code] && !skip.includes(`${code}-islands`)) {
      const mainland = REGIONS[code].filter((r) => !ISLANDS[code].includes(r));
      out.push({ code, provinces: mainland.map((p) => ({ code: p })) });
    } else out.push({ code, includeAllProvinces: true });
  }
  if (tier.islands)
    for (const [code, provinces] of Object.entries(ISLANDS))
      if (!skip.includes(code)) out.push({ code, provinces: provinces.map((p) => ({ code: p })) });
  return out;
}

const method = (name, price) => ({
  name,
  active: true,
  rateDefinition: { price: { amount: price, currencyCode: "EUR" } },
});

async function step3() {
  const d = await gql(`{ deliveryProfiles(first: 10) { nodes { id name default
    profileLocationGroups { locationGroup { id } locationGroupZones(first: 50) { nodes { zone { id name } } } } } } }`);
  for (const prof of d.deliveryProfiles.nodes) {
    const isRug = !prof.default;
    const group = prof.profileLocationGroups[0];
    const existing = group.locationGroupZones.nodes.map((z) => z.zone);
    const managed = existing.filter((z) => /^Europe/.test(z.name) || /^Livraison gratuite/.test(z.name));
    const create = [];
    if (isRug) {
      // Rugs: free to the four countries, the table everywhere else in Europe.
      create.push({ name: "Livraison gratuite (FR, BE, NL, ES)", countries: FREE_RUG.map((code) => ({ code, includeAllProvinces: true })), methodDefinitionsToCreate: [method(FREE, 0)] });
      for (const tier of TIERS) {
        // Spain is free in full for a rug, the Balearics included ("en Espagne").
        const countries = zoneCountries(tier, { skip: FREE_RUG });
        if (countries.length) create.push({ name: tier.name, countries, methodDefinitionsToCreate: [method(STANDARD, tier.price)] });
      }
    } else {
      for (const tier of TIERS)
        create.push({ name: tier.name, countries: zoneCountries(tier), methodDefinitionsToCreate: [method(STANDARD, tier.price)] });
    }
    for (const z of create) for (const c of z.countries) if (c.provinces && !c.provinces.length) throw new Error(`empty region list ${z.name} ${c.code}`);
    console.log(`3. ${prof.name}: delete zones [${managed.map((z) => z.name).join(", ")}], create [${create.map((z) => z.name).join(", ")}]`);
    if (DRY) continue;
    userErrors(await gql(`mutation($id: ID!, $p: DeliveryProfileInput!) { deliveryProfileUpdate(id: $id, profile: $p) { userErrors { field message } } }`, {
      id: prof.id,
      p: {
        ...(isRug ? { name: "Tapis (livraison gratuite FR, BE, NL, ES)" } : {}),
        zonesToDelete: managed.map((z) => z.id),
        locationGroupsToUpdate: [{ id: group.locationGroup.id, zonesToCreate: create }],
      },
    }));
  }
}

await connect();
const only = process.argv.find((a) => /^--step=/.test(a))?.split("=")[1];
if (!only || only === "1") await step1();
if (!only || only === "2") await step2();
if (!only || only === "3") await step3();
