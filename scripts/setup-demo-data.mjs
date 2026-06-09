/*
  Ferdinand the Staff e.V. — Demo-Daten-Setup über die Shopify Admin API.

  Liest ausschließlich Environment-Variablen (keine Secrets im Code/Log):
    SHOPIFY_STORE_DOMAIN, SHOPIFY_CLIENT_ID, SHOPIFY_CLIENT_SECRET

  Holt per client_credentials einen Access Token und legt an:
    - 6 Collections (5 smart per Tag + 1 manuell "Social-Lieblinge")
    - ~10 Demo-Produkte inkl. Preis, Tags, Produkttyp, Bild, Metafields
    - optionale Metafield-Definitionen (custom.*)
    - veröffentlicht alles im Online Store
    - aktiviert + veröffentlicht Deutsch (de) als Sprache

  Idempotent: vorhandene Collections/Produkte (per Handle/Titel) werden übersprungen.
  Aufruf:  node scripts/setup-demo-data.mjs
*/

const DOMAIN = process.env.SHOPIFY_STORE_DOMAIN;
const CLIENT_ID = process.env.SHOPIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SHOPIFY_CLIENT_SECRET;
const API_VERSION = '2025-01';

if (!DOMAIN || !CLIENT_ID || !CLIENT_SECRET) {
  console.error('FEHLER: SHOPIFY_STORE_DOMAIN, SHOPIFY_CLIENT_ID und SHOPIFY_CLIENT_SECRET müssen als Environment-Variablen gesetzt sein.');
  process.exit(1);
}

let TOKEN = null;

async function getToken() {
  const res = await fetch(`https://${DOMAIN}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
    }),
  });
  if (!res.ok) {
    throw new Error(`Token-Anfrage fehlgeschlagen: HTTP ${res.status}`);
  }
  const json = await res.json();
  if (!json.access_token) throw new Error('Kein access_token erhalten.');
  return json.access_token;
}

async function gql(query, variables = {}) {
  const res = await fetch(`https://${DOMAIN}/admin/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': TOKEN },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) {
    throw new Error('GraphQL-Fehler: ' + JSON.stringify(json.errors));
  }
  return json.data;
}

function ue(label, arr) {
  if (arr && arr.length) {
    // Bekannte "schon vorhanden" Fälle nicht als harten Fehler werten
    const onlyTaken = arr.every((e) => /taken|already|bereits/i.test(e.message));
    if (!onlyTaken) throw new Error(`${label}: ${JSON.stringify(arr)}`);
  }
}

// ---------------------------------------------------------------------------
// Daten
// ---------------------------------------------------------------------------
const PFLEGE_STANDARD = 'Bei Bedarf mit einem feuchten Tuch abwischen. Nicht in der Maschine waschen.';

const COLLECTIONS = [
  { handle: 'hund', title: 'Hund', tag: 'hund', img: 'dog' },
  { handle: 'katze', title: 'Katze', tag: 'katze', img: 'cat' },
  { handle: 'pferd-hof', title: 'Pferd & Hof', tag: 'pferd', img: 'horse' },
  { handle: 'geschenkideen', title: 'Geschenkideen', tag: 'geschenkidee', img: 'gift' },
  { handle: 'weihnachten-saison', title: 'Weihnachten & Saison', tag: 'weihnachten', img: 'xmas' },
];
const SOCIAL_HANDLE = 'social-lieblinge';

const PRODUCTS = [
  {
    title: 'Hunde-Schnüffelteppich', type: 'Spielzeug', price: '24.90', compareAt: '29.90',
    tags: ['hund', 'geschenkidee'], img: 'hund-schnuffel',
    desc: 'Beschäftigung und Schnüffelspaß für deinen Hund – fördert spielerisch Konzentration und Ruhe.',
    mf: { tierart: 'Hund', anlass: 'Alltag', material: 'Filz', pflegehinweis: PFLEGE_STANDARD, geschenkidee: 'true' },
  },
  {
    title: 'Personalisierte Hundemarke', type: 'Accessoire', price: '12.90',
    tags: ['hund'], img: 'hundemarke',
    desc: 'Hübsche Hundemarke aus Edelstahl – ein kleines, persönliches Geschenk mit großer Wirkung.',
    mf: { tierart: 'Hund', anlass: 'Geburtstag', material: 'Edelstahl', impact_hinweis: 'Mit dieser Marke unterstützt du direkt unsere Tierschutz-Patenschaften.' },
  },
  {
    title: 'Katzen-Spielmaus 3er-Set', type: 'Spielzeug', price: '9.90',
    tags: ['katze'], img: 'spielmaus',
    desc: 'Drei flauschige Spielmäuse, die jede Katze in Bewegung bringen.',
    mf: { tierart: 'Katze', anlass: 'Alltag', material: 'Baumwolle & Catnip' },
  },
  {
    title: 'Katzen-Kuscheldecke', type: 'Wohnen', price: '29.90',
    tags: ['katze', 'weihnachten', 'geschenkidee'], img: 'kuscheldecke',
    desc: 'Weiche Decke für gemütliche Schmusestunden – auch ein schönes Weihnachtsgeschenk.',
    mf: { tierart: 'Katze', anlass: 'Weihnachten', material: 'Fleece', pflegehinweis: 'Maschinenwäsche bei 30°C.', geschenkidee: 'true' },
  },
  {
    title: 'Pferde-Leckerli „Apfel & Möhre“', type: 'Snack', price: '7.90',
    tags: ['pferd'], img: 'pferde-leckerli',
    desc: 'Natürliche Leckerlis aus Apfel und Möhre – die gesunde Belohnung fürs Pferd.',
    mf: { tierart: 'Pferd', anlass: 'Alltag', material: 'Bio-Zutaten' },
  },
  {
    title: 'Putzbox für den Stall', type: 'Zubehör', price: '19.90',
    tags: ['pferd'], img: 'putzbox',
    desc: 'Robuste Box für Striegel, Bürsten & Co. – alles griffbereit am Stall.',
    mf: { tierart: 'Pferd', anlass: 'Alltag', material: 'Kunststoff' },
  },
  {
    title: 'Emaille-Tasse „Tierliebe“', type: 'Wohnen', price: '14.90', compareAt: '17.90',
    tags: ['geschenkidee'], img: 'emaille-tasse',
    desc: 'Charmante Emaille-Tasse für alle, die Tiere lieben – fürs Lieblingsgetränk daheim oder unterwegs.',
    mf: { anlass: 'Geschenk', material: 'Emaille', geschenkidee: 'true' },
  },
  {
    title: 'Stofftasche „Adoptiere mich“', type: 'Accessoire', price: '11.90',
    tags: ['geschenkidee'], img: 'stofftasche',
    desc: 'Praktische Stofftasche aus Bio-Baumwolle – ein Statement für den Tierschutz.',
    mf: { anlass: 'Geschenk', material: 'Bio-Baumwolle', impact_hinweis: 'Jede Tasche finanziert mit einen Teil unserer Futterspenden.' },
  },
  {
    title: 'Weihnachts-Adventskalender Hund', type: 'Snack', price: '19.90',
    tags: ['hund', 'weihnachten', 'geschenkidee'], img: 'adventskalender',
    desc: '24 Überraschungen für deinen Hund – gemeinsam durch die Adventszeit.',
    mf: { tierart: 'Hund', anlass: 'Weihnachten', material: 'Snacks & Spielzeug', geschenkidee: 'true' },
  },
  {
    title: 'Grußkarten-Set Tiere', type: 'Karten', price: '8.90',
    tags: ['geschenkidee'], img: 'grusskarten',
    desc: 'Liebevoll gestaltete Grußkarten mit Tiermotiven – für jede Gelegenheit.',
    mf: { anlass: 'Geschenk', material: 'Recyclingpapier', geschenkidee: 'true' },
  },
];

const SOCIAL_PRODUCTS = ['Hunde-Schnüffelteppich', 'Katzen-Kuscheldecke', 'Emaille-Tasse „Tierliebe“', 'Grußkarten-Set Tiere'];

const METAFIELD_DEFS = [
  { key: 'tierart', name: 'Tierart', type: 'single_line_text_field' },
  { key: 'anlass', name: 'Anlass', type: 'single_line_text_field' },
  { key: 'material', name: 'Material', type: 'single_line_text_field' },
  { key: 'pflegehinweis', name: 'Pflegehinweis', type: 'multi_line_text_field' },
  { key: 'geschenkidee', name: 'Geschenkidee', type: 'boolean' },
  { key: 'impact_hinweis', name: 'Impact-Hinweis', type: 'multi_line_text_field' },
];

const MF_TYPES = {
  tierart: 'single_line_text_field', anlass: 'single_line_text_field', material: 'single_line_text_field',
  pflegehinweis: 'multi_line_text_field', geschenkidee: 'boolean', impact_hinweis: 'multi_line_text_field',
};

function img(seed) {
  return `https://picsum.photos/seed/ferdinand-${seed}/900/900`;
}

// ---------------------------------------------------------------------------
async function getOnlineStorePublicationId() {
  const data = await gql(`{ publications(first: 25) { nodes { id name } } }`);
  const pub = data.publications.nodes.find((p) => /online store|onlineshop|online-shop/i.test(p.name)) || data.publications.nodes[0];
  return pub ? pub.id : null;
}

async function createMetafieldDefinitions() {
  for (const def of METAFIELD_DEFS) {
    const data = await gql(
      `mutation Def($d: MetafieldDefinitionInput!) {
        metafieldDefinitionCreate(definition: $d) {
          createdDefinition { id }
          userErrors { field message code }
        }
      }`,
      { d: { name: def.name, namespace: 'custom', key: def.key, type: def.type, ownerType: 'PRODUCT' } }
    );
    const errs = data.metafieldDefinitionCreate.userErrors || [];
    const ok = data.metafieldDefinitionCreate.createdDefinition;
    if (ok) console.log(`  ✓ Metafield-Definition custom.${def.key}`);
    else if (errs.every((e) => /taken|exist|bereits/i.test(e.message) || e.code === 'TAKEN')) console.log(`  • Metafield-Definition custom.${def.key} existiert bereits`);
    else console.log(`  ! custom.${def.key}: ${errs.map((e) => e.message).join(', ')}`);
  }
}

async function findCollectionByHandle(handle) {
  const data = await gql(`query($q:String!){ collections(first:1, query:$q){ nodes { id handle } } }`, { q: `handle:${handle}` });
  return data.collections.nodes[0] || null;
}

async function createSmartCollection(c) {
  const existing = await findCollectionByHandle(c.handle);
  if (existing) { console.log(`  • Collection ${c.title} existiert bereits`); return existing.id; }
  const data = await gql(
    `mutation Coll($input: CollectionInput!) {
      collectionCreate(input: $input) { collection { id handle } userErrors { field message } }
    }`,
    {
      input: {
        title: c.title,
        handle: c.handle,
        descriptionHtml: `<p>Alles rund um ${c.title} – liebevoll ausgewählt.</p>`,
        ruleSet: { appliedDisjunctively: false, rules: [{ column: 'TAG', relation: 'EQUALS', condition: c.tag }] },
      },
    }
  );
  ue('collectionCreate ' + c.title, data.collectionCreate.userErrors);
  console.log(`  ✓ Collection (smart) ${c.title}`);
  return data.collectionCreate.collection.id;
}

async function createManualCollection(handle, title, imgSeed) {
  const existing = await findCollectionByHandle(handle);
  if (existing) { console.log(`  • Collection ${title} existiert bereits`); return existing.id; }
  const data = await gql(
    `mutation Coll($input: CollectionInput!) {
      collectionCreate(input: $input) { collection { id handle } userErrors { field message } }
    }`,
    { input: { title, handle, descriptionHtml: `<p>Unsere Lieblingsprodukte aus Social Media.</p>` } }
  );
  ue('collectionCreate ' + title, data.collectionCreate.userErrors);
  console.log(`  ✓ Collection (manuell) ${title}`);
  return data.collectionCreate.collection.id;
}

async function findProductByTitle(title) {
  const data = await gql(`query($q:String!){ products(first:1, query:$q){ nodes { id title } } }`, { q: `title:"${title.replace(/"/g, '\\"')}"` });
  const n = data.products.nodes[0];
  return n && n.title === title ? n : null;
}

async function createProduct(p, publicationId) {
  const existing = await findProductByTitle(p.title);
  if (existing) { console.log(`  • Produkt "${p.title}" existiert bereits`); return existing.id; }

  const metafields = Object.entries(p.mf).map(([key, value]) => ({ namespace: 'custom', key, type: MF_TYPES[key], value: String(value) }));

  const data = await gql(
    `mutation Prod($input: ProductInput!, $media: [CreateMediaInput!]) {
      productCreate(input: $input, media: $media) {
        product { id handle variants(first: 1) { nodes { id } } }
        userErrors { field message }
      }
    }`,
    {
      input: {
        title: p.title,
        descriptionHtml: `<p>${p.desc}</p>`,
        productType: p.type,
        vendor: 'Ferdinand the Staff e.V.',
        status: 'ACTIVE',
        tags: p.tags,
        metafields,
      },
      media: [{ originalSource: img(p.img), mediaContentType: 'IMAGE', alt: p.title }],
    }
  );
  ue('productCreate ' + p.title, data.productCreate.userErrors);
  const product = data.productCreate.product;
  const variantId = product.variants.nodes[0].id;

  // Preis + Vergleichspreis setzen
  const vData = await gql(
    `mutation Var($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
      productVariantsBulkUpdate(productId: $productId, variants: $variants) {
        userErrors { field message }
      }
    }`,
    { productId: product.id, variants: [{ id: variantId, price: p.price, compareAtPrice: p.compareAt || null }] }
  );
  ue('variantUpdate ' + p.title, vData.productVariantsBulkUpdate.userErrors);

  // Im Online Store veröffentlichen
  if (publicationId) {
    const pubData = await gql(
      `mutation Pub($id: ID!, $input: [PublicationInput!]!) {
        publishablePublish(id: $id, input: $input) { userErrors { field message } }
      }`,
      { id: product.id, input: [{ publicationId }] }
    );
    ue('publish ' + p.title, pubData.publishablePublish.userErrors);
  }

  console.log(`  ✓ Produkt "${p.title}" (${p.price} €${p.compareAt ? ', Sale' : ''})`);
  return product.id;
}

async function addProductsToCollection(collectionId, productIds) {
  const data = await gql(
    `mutation Add($id: ID!, $productIds: [ID!]!) {
      collectionAddProducts(id: $id, productIds: $productIds) { userErrors { field message } }
    }`,
    { id: collectionId, productIds }
  );
  ue('collectionAddProducts', data.collectionAddProducts.userErrors);
}

async function publishCollection(collectionId, publicationId) {
  if (!publicationId) return;
  const data = await gql(
    `mutation Pub($id: ID!, $input: [PublicationInput!]!) {
      publishablePublish(id: $id, input: $input) { userErrors { field message } }
    }`,
    { id: collectionId, input: [{ publicationId }] }
  );
  ue('publishCollection', data.publishablePublish.userErrors);
}

async function enableGerman() {
  const cur = await gql(`{ shopLocales { locale primary published } }`);
  const de = cur.shopLocales.find((l) => l.locale === 'de');
  if (!de) {
    const en = await gql(
      `mutation { shopLocaleEnable(locale: "de") { shopLocale { locale published } userErrors { message } } }`
    );
    ue('shopLocaleEnable', en.shopLocaleEnable.userErrors);
    console.log('  ✓ Deutsch (de) hinzugefügt');
  } else {
    console.log('  • Deutsch (de) bereits vorhanden');
  }
  const upd = await gql(
    `mutation { shopLocaleUpdate(locale: "de", shopLocale: { published: true }) { shopLocale { locale published primary } userErrors { message } } }`
  );
  ue('shopLocaleUpdate', upd.shopLocaleUpdate.userErrors);
  const final = await gql(`{ shopLocales { locale primary published } }`);
  const primary = final.shopLocales.find((l) => l.primary);
  console.log(`  ✓ Deutsch veröffentlicht. Primäre Sprache aktuell: ${primary ? primary.locale : '?'}`);
  return primary ? primary.locale : null;
}

// ---------------------------------------------------------------------------
async function main() {
  console.log(`→ Verbinde mit ${DOMAIN} …`);
  TOKEN = await getToken();
  console.log('  ✓ Access Token erhalten (client_credentials)');

  const publicationId = await getOnlineStorePublicationId();
  console.log(`  ✓ Online-Store-Publication gefunden`);

  console.log('\n→ Metafield-Definitionen (custom.*) …');
  await createMetafieldDefinitions();

  console.log('\n→ Collections …');
  const collIds = {};
  for (const c of COLLECTIONS) {
    const id = await createSmartCollection(c);
    collIds[c.handle] = id;
    await publishCollection(id, publicationId);
  }
  const socialId = await createManualCollection(SOCIAL_HANDLE, 'Social-Lieblinge', 'social');
  collIds[SOCIAL_HANDLE] = socialId;
  await publishCollection(socialId, publicationId);

  console.log('\n→ Produkte …');
  const productIdByTitle = {};
  for (const p of PRODUCTS) {
    const id = await createProduct(p, publicationId);
    productIdByTitle[p.title] = id;
  }

  console.log('\n→ Social-Lieblinge befüllen …');
  const socialPids = SOCIAL_PRODUCTS.map((t) => productIdByTitle[t]).filter(Boolean);
  if (socialPids.length) {
    await addProductsToCollection(socialId, socialPids);
    console.log(`  ✓ ${socialPids.length} Produkte zu Social-Lieblinge hinzugefügt`);
  }

  console.log('\n→ Sprache Deutsch …');
  const primary = await enableGerman();

  console.log('\n✅ Fertig.');
  if (primary && primary !== 'de') {
    console.log('HINWEIS: Deutsch ist aktiv & veröffentlicht, aber primäre Sprache ist noch "' + primary + '".');
    console.log('         Primäre Sprache per API nicht änderbar → Admin: Einstellungen → Sprachen → Standardsprache ändern.');
  }
}

main().catch((err) => {
  console.error('\n❌ Abbruch:', err.message);
  process.exit(1);
});
