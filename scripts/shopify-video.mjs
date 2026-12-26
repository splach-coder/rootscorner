/**
 * Put a film into Shopify Files and print its MP4 addresses.
 *
 *   node scripts/shopify-video.mjs <file.mp4>
 *
 * Films are served from Shopify, not from public/: iPhones only play a video
 * whose server answers byte ranges, and this site's static assets do not.
 */
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { connect, gql, userErrors } from "./lib/shopify-admin.mjs";

const path = process.argv[2];
if (!path) throw new Error("usage: node scripts/shopify-video.mjs <file.mp4>");
await connect();
const bytes = readFileSync(path);
const filename = basename(path);
const staged = userErrors(
  await gql(
    `mutation($i: [StagedUploadInput!]!) { stagedUploadsCreate(input: $i) { stagedTargets { url resourceUrl parameters { name value } } userErrors { field message } } }`,
    { i: [{ resource: "VIDEO", filename, mimeType: "video/mp4", httpMethod: "POST", fileSize: String(bytes.length) }] },
  ),
).stagedUploadsCreate.stagedTargets[0];
const form = new FormData();
for (const p of staged.parameters) form.append(p.name, p.value);
form.append("file", new Blob([bytes], { type: "video/mp4" }), filename);
const up = await fetch(staged.url, { method: "POST", body: form });
if (!up.ok) throw new Error(`upload ${up.status}`);
const file = userErrors(
  await gql(
    `mutation($f: [FileCreateInput!]!) { fileCreate(files: $f) { files { id } userErrors { field message } } }`,
    { f: [{ originalSource: staged.resourceUrl, contentType: "VIDEO", alt: "" }] },
  ),
).fileCreate.files[0];
for (let i = 0; i < 60; i++) {
  const { node } = await gql(
    `query($id: ID!) { node(id: $id) { ... on Video { fileStatus sources { url mimeType width height fileSize } } } }`,
    { id: file.id },
  );
  if (node?.fileStatus === "FAILED") throw new Error("file processing failed");
  if (node?.fileStatus === "READY") {
    console.log(file.id, JSON.stringify(node.sources, null, 1));
    process.exit(0);
  }
  await new Promise((r) => setTimeout(r, 3000));
}
throw new Error(`still processing: ${file.id}`);
