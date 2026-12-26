/**
 * Switch off the 0 EUR "to be confirmed" delivery rates (client, 26 Dec):
 * Morocco and the rest of the world, in every profile. A country with no
 * active rate cannot check out, so nobody orders without paying delivery.
 * The free rug delivery (FR, BE, NL, ES) is left alone.
 *
 *   node scripts/shopify-no-zero-rates.mjs          show what would change
 *   node scripts/shopify-no-zero-rates.mjs --apply  switch them off
 */
import { connect, gql, userErrors } from "./lib/shopify-admin.mjs";

const apply = process.argv.includes("--apply");
await connect();

const zonesOf = async (id) =>
  (
    await gql(
      `query($id: ID!) { deliveryProfile(id: $id) { profileLocationGroups { locationGroup { id } locationGroupZones(first: 25) { nodes {
        zone { id name countries { code { countryCode restOfWorld } } }
        methodDefinitions(first: 8) { nodes { id name active rateProvider { ... on DeliveryRateDefinition { price { amount } } } } }
      } } } } }`,
      { id },
    )
  ).deliveryProfile.profileLocationGroups;

const { deliveryProfiles } = await gql(`{ deliveryProfiles(first: 10) { nodes { id name } } }`);
for (const profile of deliveryProfiles.nodes) {
  for (const group of await zonesOf(profile.id)) {
    for (const { zone, methodDefinitions } of group.locationGroupZones.nodes) {
      const unpriced = zone.countries.every((c) => c.code.restOfWorld || c.code.countryCode === "MA");
      const zero = methodDefinitions.nodes.filter((m) => m.active && Number(m.rateProvider.price?.amount) === 0);
      if (!unpriced || !zero.length) continue;
      console.log(`${profile.name} / ${zone.name}: ${zero.map((m) => m.name).join(", ")}`);
      if (!apply) continue;
      userErrors(
        await gql(
          `mutation($id: ID!, $p: DeliveryProfileInput!) { deliveryProfileUpdate(id: $id, profile: $p) { profile { id } userErrors { field message } } }`,
          {
            id: profile.id,
            p: {
              locationGroupsToUpdate: [
                {
                  id: group.locationGroup.id,
                  zonesToUpdate: [{ id: zone.id, methodDefinitionsToUpdate: zero.map((m) => ({ id: m.id, active: false })) }],
                },
              ],
            },
          },
        ),
      );
    }
  }
  if (apply)
    for (const g of await zonesOf(profile.id))
      for (const z of g.locationGroupZones.nodes)
        console.log("   ", z.zone.name, "=>", z.methodDefinitions.nodes.map((m) => `${m.active ? "ON" : "OFF"} ${m.rateProvider.price?.amount}`).join(", "));
}
