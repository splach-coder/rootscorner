/**
 * Client feedback V9 (26 Nov), the part that lives in Shopify.
 *
 *   node scripts/shopify-v9.mjs --dry   # print what would change
 *   node scripts/shopify-v9.mjs         # apply — changes the live store
 *
 * 1. Mrirt collections renamed after benirugs.com's styles (her list):
 *    Uni → Solids, Lignes → Stripes, Losanges → Geometric,
 *    Graphique → Graphic, plus a new one, Organic. The name is English on
 *    both sites, so the English translation is set to the same word.
 * 2. "Ne pas limiter les choix de couleurs… ne pas imposer une couleur en
 *    fonction d'une forme": Solids gets every wool colour, the patterned
 *    collections every colourway. Prices stay the house's own, by size (they
 *    were the same for every colour already).
 * 3. The two finished rugs created for the local demo (named after another
 *    company's photographs, which were removed on 15 Nov) go to DRAFT: no
 *    photo, and a description of rugs that are not hers. Reversible in the
 *    admin.
 * 4. Stools: no "verni" or "doré" in any name (none is varnished or gilded);
 *    the Cameroon stools are named "Cameroon Stool N° 0x", with "sculpté dans
 *    le bois" and "fabriqué au Cameroun" in the description, never the title;
 *    her own texts for the Sénoufo and Dogon stools. English translations
 *    follow.
 *
 * Every step checks the current value first, so running it twice changes
 * nothing the second time.
 */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DRY = process.argv.includes("--dry");
for (const l of existsSync(join(ROOT, ".env.local")) ? readFileSync(join(ROOT, ".env.local"), "utf8").split("\n") : []) {
  const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
}
const SHOP = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN;
const auth = await (await fetch(`https://${SHOP}/admin/oauth/access_token`, {
  method: "POST",
  body: new URLSearchParams({ grant_type: "client_credentials", client_id: process.env.SHOPIFY_CLIENT_ID, client_secret: process.env.SHOPIFY_CLIENT_SECRET }),
})).json();
async function gql(query, variables = {}) {
  const r = await fetch(`https://${SHOP}/admin/api/2025-01/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": auth.access_token },
    body: JSON.stringify({ query, variables }),
  });
  const j = await r.json();
  if (j.errors?.length) throw new Error(j.errors.map((e) => e.message).join("; "));
  return j.data;
}
const errs = (d) => {
  const e = Object.values(d)[0]?.userErrors;
  if (e?.length) throw new Error(e.map((x) => `${x.field ?? ""} ${x.message}`).join("; "));
};
const say = (s) => console.log((DRY ? "[dry] " : "") + s);

const SIZES = ["60 × 90 cm", "80 × 150 cm", "120 × 180 cm", "160 × 230 cm", "200 × 300 cm", "250 × 350 cm"];
const PRICE = { "60 × 90 cm": "290.00", "80 × 150 cm": "490.00", "120 × 180 cm": "790.00", "160 × 230 cm": "1190.00", "200 × 300 cm": "1690.00", "250 × 350 cm": "2390.00" };
const SOLID = ["Laine naturelle", "Caramel", "Taupe", "Noir", "Brun chocolat", "Terracotta", "Sable"];
const PATTERN = [
  "Laine naturelle + Taupe",
  "Laine naturelle + Noir",
  "Laine naturelle + Brun chocolat",
  "Sable + Taupe",
  "Terracotta + Brun chocolat",
  "Terracotta + Brun chocolat + Taupe",
];
const SERIES = [
  { handle: "mrirt-uni", title: "Solids", colours: SOLID },
  { handle: "mrirt-lignes", title: "Stripes", colours: PATTERN },
  { handle: "mrirt-losanges", title: "Geometric", colours: PATTERN },
  { handle: "mrirt-graphique", title: "Graphic", colours: PATTERN },
  { handle: "mrirt-organic", title: "Organic", colours: PATTERN, create: true },
];

const p = (...paras) => paras.map((x) => `<p>${x}</p>`).join("");
const STOOLS = [
  {
    handle: "handmade-wooden-stool",
    title: { fr: "Cameroon Stool N° 01", en: "Cameroon Stool N° 01" },
    prepend: { fr: "Sculpté dans le bois et fabriqué au Cameroun.", en: "Carved from wood and made in Cameroon." },
  },
  {
    handle: "handcrafted-stool-from-cameroon",
    title: { fr: "Cameroon Stool N° 02", en: "Cameroon Stool N° 02" },
    prepend: { fr: "Fabriqué au Cameroun.", en: "Made in Cameroon." },
  },
  { handle: "wooden-carved-stool", title: { fr: "Tabouret en bois noir, Côte d’Ivoire", en: "Black wooden stool, Côte d’Ivoire" } },
  { handle: "handcrafted-stool", title: { fr: "Tabouret en bois brun", en: "Brown wooden stool" } },
  { handle: "handcrafted-varnished-wooden-stool", title: { fr: "Tabouret ajouré en bois", en: "Openwork wooden stool" } },
  {
    handle: "senufo-stool",
    body: {
      fr: p(
        "Le tabouret Sénoufo est un meuble traditionnel originaire de la culture Sénoufo, principalement présente en Côte d’Ivoire et au Mali. Entièrement sculpté dans une seule et unique pièce de bois, il est utilisé comme pièce polyvalente dans la maison, servant aussi bien de tabouret que de bout de canapé.",
      ),
      en: p(
        "The Senufo stool is a traditional piece of furniture from the Senufo culture, found mainly in Côte d’Ivoire and Mali. Carved entirely from one single piece of wood, it is a versatile piece in the home, used as a stool as well as a side table.",
      ),
    },
  },
  {
    handle: "dogon-stool",
    body: {
      fr: p(
        "Un beau tabouret en bois fabriqué dans un seul bloc par l’ethnie Dogon du Mali. Ancien symbole d’autorité, il est réalisé dans un bois de qualité et finement sculpté, représentant la riche cosmogonie Dogon. Sa belle patine et son design original ajoutent une touche de caractère et de créativité à votre intérieur.",
      ),
      en: p(
        "A beautiful wooden stool made from a single block by the Dogon people of Mali. Once a symbol of authority, it is made from quality wood and finely carved, depicting the rich Dogon cosmogony. Its beautiful patina and original design add a touch of character and creativity to your interior.",
      ),
    },
  },
];
const DEMO_RUGS = ["tapis-laine-sable-carreaux-ocre", "tapis-laine-prune-frise"];

const byHandle = async (h) =>
  (await gql(
    `query($h: String!) { productByHandle(handle: $h) { id title status descriptionHtml
       variants(first: 100) { nodes { selectedOptions { name value } } } } }`,
    { h },
  )).productByHandle;

/** Register English translations for a product's title and/or body. */
async function translate(id, en) {
  const res = (await gql(
    `query($id: ID!) { translatableResource(resourceId: $id) { translatableContent { key digest } } }`,
    { id },
  )).translatableResource;
  const digest = Object.fromEntries(res.translatableContent.map((c) => [c.key, c.digest]));
  const translations = [];
  if (en.title) translations.push({ key: "title", value: en.title, locale: "en", translatableContentDigest: digest.title });
  if (en.body) translations.push({ key: "body_html", value: en.body, locale: "en", translatableContentDigest: digest.body_html });
  if (!translations.length) return;
  const d = await gql(
    `mutation($id: ID!, $t: [TranslationInput!]!) { translationsRegister(resourceId: $id, translations: $t) { userErrors { field message } } }`,
    { id, t: translations },
  );
  errs(d);
}

const online = (await gql(`{ publications(first: 20) { nodes { id name } } }`)).publications.nodes.find((x) => x.name === "Online Store");

/* ---- 1 + 2. Mrirt collections --------------------------------------------- */
for (const s of SERIES) {
  const found = await byHandle(s.handle);
  if (!found) {
    if (!s.create) { say(`series ${s.handle}: not found, skipped`); continue; }
    say(`series ${s.title}: create with ${s.colours.length} colours × ${SIZES.length} sizes`);
    if (DRY) continue;
    const d = await gql(
      `mutation($input: ProductSetInput!) { productSet(synchronous: true, input: $input) { product { id } userErrors { field message } } }`,
      {
        input: {
          handle: s.handle,
          title: s.title,
          vendor: "The Roots Corner",
          productType: "Tapis Mrirt",
          status: "ACTIVE",
          productOptions: [
            { name: "Couleur", values: s.colours.map((name) => ({ name })) },
            { name: "Taille", values: SIZES.map((name) => ({ name })) },
          ],
          variants: s.colours.flatMap((c) =>
            SIZES.map((z) => ({
              optionValues: [{ optionName: "Couleur", name: c }, { optionName: "Taille", name: z }],
              price: PRICE[z],
              inventoryItem: { tracked: false },
            })),
          ),
        },
      },
    );
    errs(d);
    const id = d.productSet.product.id;
    await gql(`mutation($id: ID!, $input: [PublicationInput!]!) { publishablePublish(id: $id, input: $input) { userErrors { message } } }`, { id, input: [{ publicationId: online.id }] });
    await translate(id, { title: s.title });
    say(`series ${s.title}: created, published, English title set`);
    continue;
  }

  if (found.title !== s.title) {
    say(`series ${s.handle}: title "${found.title}" → "${s.title}"`);
    if (!DRY) errs(await gql(`mutation($i: ProductInput!) { productUpdate(input: $i) { userErrors { field message } } }`, { i: { id: found.id, title: s.title } }));
  }
  if (!DRY) await translate(found.id, { title: s.title });

  const have = new Set(found.variants.nodes.map((v) => v.selectedOptions.find((o) => o.name === "Couleur")?.value + "|" + v.selectedOptions.find((o) => o.name === "Taille")?.value));
  const missing = s.colours.flatMap((c) => SIZES.filter((z) => !have.has(`${c}|${z}`)).map((z) => ({ c, z })));
  if (!missing.length) { say(`series ${s.title}: all colours already offered`); continue; }
  say(`series ${s.title}: add ${missing.length} variants (${[...new Set(missing.map((m) => m.c))].join(", ")})`);
  if (DRY) continue;
  const d = await gql(
    `mutation($id: ID!, $v: [ProductVariantsBulkInput!]!) { productVariantsBulkCreate(productId: $id, variants: $v) { userErrors { field message } } }`,
    {
      id: found.id,
      v: missing.map(({ c, z }) => ({
        optionValues: [{ optionName: "Couleur", name: c }, { optionName: "Taille", name: z }],
        price: PRICE[z],
        inventoryItem: { tracked: false },
      })),
    },
  );
  errs(d);
}

/* ---- 3. The demo's finished rugs → draft ---------------------------------- */
for (const h of DEMO_RUGS) {
  const found = await byHandle(h);
  if (!found) { say(`rug ${h}: not found`); continue; }
  if (found.status === "DRAFT") { say(`rug ${h}: already draft`); continue; }
  say(`rug ${h} ("${found.title}"): ${found.status} → DRAFT`);
  if (!DRY) errs(await gql(`mutation($i: ProductInput!) { productUpdate(input: $i) { userErrors { field message } } }`, { i: { id: found.id, status: "DRAFT" } }));
}

/* ---- 4. Stools -------------------------------------------------------------- */
for (const s of STOOLS) {
  const found = await byHandle(s.handle);
  if (!found) { say(`stool ${s.handle}: not found`); continue; }
  const input = { id: found.id };
  if (s.title && found.title !== s.title.fr) input.title = s.title.fr;
  let enBody;
  if (s.body) {
    if (found.descriptionHtml.trim() !== s.body.fr) input.descriptionHtml = s.body.fr;
    enBody = s.body.en;
  }
  if (s.prepend && !found.descriptionHtml.includes(s.prepend.fr)) {
    input.descriptionHtml = `<p>${s.prepend.fr}</p>${found.descriptionHtml}`;
  }
  const changes = Object.keys(input).filter((k) => k !== "id");
  say(`stool ${s.handle}: ${changes.length ? changes.map((k) => (k === "title" ? `title "${found.title}" → "${input.title}"` : "description")).join(", ") : "nothing to change"}`);
  if (DRY) continue;
  if (changes.length) errs(await gql(`mutation($i: ProductInput!) { productUpdate(input: $i) { userErrors { field message } } }`, { i: input }));
  if (s.prepend) {
    // English body: the current translation with the same sentence in front.
    const cur = (await gql(
      `query($id: ID!) { translatableResource(resourceId: $id) { translations(locale: "en") { key value } } }`,
      { id: found.id },
    )).translatableResource.translations.find((t) => t.key === "body_html")?.value;
    if (cur && !cur.includes(s.prepend.en)) enBody = `<p>${s.prepend.en}</p>${cur}`;
  }
  await translate(found.id, { title: s.title?.en, body: enBody });
}

say("done");
