/**
 * The two rugs the client says are available (31 Dec), as DRAFT products: photo,
 * name, colour and English are ready; the house adds the size and the price,
 * then activates. The site shows them as "on request" until then
 * (AVAILABLE_RUGS in lib/catalog.ts, same handles). Idempotent.
 *
 *   node scripts/shopify-available-rugs.mjs
 */
import { readFileSync } from "node:fs";
import { connect, gql, userErrors } from "./lib/shopify-admin.mjs";

const RUGS = [
  { handle: "tapis-berbere-uni-beige", fr: "Tapis berbère uni", en: "Plain Berber rug", file: "public/rugs/series/solids-natural.jpg" },
  { handle: "tapis-berbere-relief-beige", fr: "Tapis berbère à motifs en relief", en: "Berber rug with a raised pattern", file: "public/rugs/series/organic-natural-beige.jpg" },
];
const TEXT = { fr: "<p>Tapis en laine, beige naturel.</p>", en: "<p>Wool rug, natural beige.</p>" };

await connect();
const { deliveryProfiles } = await gql(`{ deliveryProfiles(first: 10) { nodes { id name } } }`);
const rugProfile = deliveryProfiles.nodes.find((p) => p.name.startsWith("Tapis"));

for (const rug of RUGS) {
  const found = await gql(`query($q: String!) { products(first: 1, query: $q) { nodes { id status } } }`, { q: `handle:${rug.handle}` });
  if (found.products.nodes[0]) {
    console.log("already there:", rug.handle, found.products.nodes[0].status);
    continue;
  }
  const bytes = readFileSync(rug.file);
  const target = userErrors(
    await gql(
      `mutation($i: [StagedUploadInput!]!) { stagedUploadsCreate(input: $i) { stagedTargets { url resourceUrl parameters { name value } } userErrors { field message } } }`,
      { i: [{ resource: "IMAGE", filename: `${rug.handle}.jpg`, mimeType: "image/jpeg", httpMethod: "POST" }] },
    ),
  ).stagedUploadsCreate.stagedTargets[0];
  const form = new FormData();
  for (const p of target.parameters) form.append(p.name, p.value);
  form.append("file", new Blob([bytes], { type: "image/jpeg" }), `${rug.handle}.jpg`);
  const up = await fetch(target.url, { method: "POST", body: form });
  if (!up.ok) throw new Error(`upload ${up.status}`);

  const { product } = userErrors(
    await gql(
      `mutation($p: ProductCreateInput!, $m: [CreateMediaInput!]) { productCreate(product: $p, media: $m) { product { id variants(first: 1) { nodes { id inventoryItem { id } } } } userErrors { field message } } }`,
      {
        p: {
          handle: rug.handle,
          title: rug.fr,
          descriptionHtml: TEXT.fr,
          productType: "Tapis",
          status: "DRAFT",
          metafields: [
            { namespace: "trc", key: "matiere", type: "single_line_text_field", value: "Laine, beige naturel" },
            { namespace: "trc", key: "type_tapis", type: "single_line_text_field", value: "Mrirt" },
          ],
        },
        m: [{ mediaContentType: "IMAGE", originalSource: target.resourceUrl, alt: rug.fr }],
      },
    ),
  ).productCreate;
  const variant = product.variants.nodes[0];
  userErrors(
    await gql(
      `mutation($id: ID!) { inventoryItemUpdate(id: $id, input: { tracked: true }) { userErrors { field message } } }`,
      { id: variant.inventoryItem.id },
    ),
  );
  if (rugProfile)
    userErrors(
      await gql(
        `mutation($id: ID!, $p: DeliveryProfileInput!) { deliveryProfileUpdate(id: $id, profile: $p) { userErrors { field message } } }`,
        { id: rugProfile.id, p: { variantsToAssociate: [variant.id] } },
      ),
    );
  const { translatableResource } = await gql(
    `query($id: ID!) { translatableResource(resourceId: $id) { translatableContent { key digest } } }`,
    { id: product.id },
  );
  const digest = (k) => translatableResource.translatableContent.find((c) => c.key === k)?.digest;
  userErrors(
    await gql(
      `mutation($id: ID!, $t: [TranslationInput!]!) { translationsRegister(resourceId: $id, translations: $t) { userErrors { field message } } }`,
      {
        id: product.id,
        t: [
          { locale: "en", key: "title", value: rug.en, translatableContentDigest: digest("title") },
          { locale: "en", key: "body_html", value: TEXT.en, translatableContentDigest: digest("body_html") },
        ],
      },
    ),
  );
  console.log("draft created:", rug.handle, product.id);
}
