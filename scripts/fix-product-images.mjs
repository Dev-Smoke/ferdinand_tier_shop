/*
  Ersetzt fehlgeschlagene Produktbilder der Demo-Produkte durch zuverlässige
  Platzhalterbilder (placehold.co, direktes PNG ohne Redirect).

  Liest nur Environment-Variablen: SHOPIFY_STORE_DOMAIN, SHOPIFY_CLIENT_ID, SHOPIFY_CLIENT_SECRET
  Aufruf: node scripts/fix-product-images.mjs
*/

const DOMAIN = process.env.SHOPIFY_STORE_DOMAIN;
const CLIENT_ID = process.env.SHOPIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SHOPIFY_CLIENT_SECRET;
const API_VERSION = '2025-01';

if (!DOMAIN || !CLIENT_ID || !CLIENT_SECRET) {
  console.error('FEHLER: SHOPIFY_STORE_DOMAIN, SHOPIFY_CLIENT_ID, SHOPIFY_CLIENT_SECRET nötig.');
  process.exit(1);
}

let TOKEN = null;
async function getToken() {
  const res = await fetch(`https://${DOMAIN}/admin/oauth/access_token`, {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: CLIENT_ID, client_secret: CLIENT_SECRET }),
  });
  if (!res.ok) throw new Error('Token-Anfrage fehlgeschlagen: HTTP ' + res.status);
  return (await res.json()).access_token;
}
async function gql(query, variables = {}) {
  const res = await fetch(`https://${DOMAIN}/admin/api/${API_VERSION}/graphql.json`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': TOKEN },
    body: JSON.stringify({ query, variables }),
  });
  const j = await res.json();
  if (j.errors) throw new Error('GraphQL: ' + JSON.stringify(j.errors));
  return j.data;
}

// Markentreue Platzhalter (grün-geführt + Bone, ein Amber-Akzent) statt Buntmix.
const SWATCHES = [
  { bg: '2E4633', fg: 'F1F0E8' },
  { bg: '6D8D79', fg: '1B2A20' },
  { bg: '41614C', fg: 'F1F0E8' },
  { bg: 'F1F0E8', fg: '2E4633' },
  { bg: '556C72', fg: 'F1F0E8' },
  { bg: '3A5240', fg: 'F1F0E8' },
  { bg: 'EDEFE6', fg: '2E4633' },
  { bg: 'C8893C', fg: '23291F' },
];
function translit(s) {
  return s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue').replace(/ß/g, 'ss').replace(/[„“"]/g, '');
}
function imageUrl(title, i) {
  const s = SWATCHES[i % SWATCHES.length];
  const text = encodeURIComponent(translit(title));
  return `https://placehold.co/900x900/${s.bg}/${s.fg}/png?text=${text}`;
}

async function main() {
  console.log(`→ Verbinde mit ${DOMAIN} …`);
  TOKEN = await getToken();
  console.log('  ✓ Token erhalten');

  const data = await gql(`{
    products(first: 50, query: "vendor:\\"Ferdinand the Staff e.V.\\"") {
      nodes { id title media(first: 10) { nodes { ... on MediaImage { id status } } } }
    }
  }`);

  let i = 0;
  for (const p of data.products.nodes) {
    const failed = p.media.nodes.filter((m) => m && (m.status === 'FAILED' || m.status === 'ERROR')).map((m) => m.id);
    if (failed.length) {
      const del = await gql(
        `mutation($productId: ID!, $mediaIds: [ID!]!) {
          productDeleteMedia(productId: $productId, mediaIds: $mediaIds) { deletedMediaIds mediaUserErrors { message } }
        }`,
        { productId: p.id, mediaIds: failed }
      );
      if (del.productDeleteMedia.mediaUserErrors.length) console.log('  ! delete:', del.productDeleteMedia.mediaUserErrors.map((e) => e.message).join(', '));
    }
    const url = imageUrl(p.title, i);
    const add = await gql(
      `mutation($productId: ID!, $media: [CreateMediaInput!]!) {
        productCreateMedia(productId: $productId, media: $media) {
          media { ... on MediaImage { id status } }
          mediaUserErrors { field message }
        }
      }`,
      { productId: p.id, media: [{ originalSource: url, mediaContentType: 'IMAGE', alt: p.title }] }
    );
    const errs = add.productCreateMedia.mediaUserErrors;
    if (errs.length) console.log(`  ! ${p.title}: ${errs.map((e) => e.message).join(', ')}`);
    else console.log(`  ✓ Bild ersetzt: ${p.title}`);
    i++;
  }
  console.log('\n✅ Fertig. Hinweis: Bildverarbeitung läuft asynchron, ein paar Sekunden warten.');
}

main().catch((e) => { console.error('\n❌ Abbruch:', e.message); process.exit(1); });
