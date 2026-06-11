/*
  Ferdinand the Staff e.V. — Navigation & Seiten (deutsch) über die Admin API.

  Liest nur ENV: SHOPIFY_STORE_DOMAIN, SHOPIFY_CLIENT_ID, SHOPIFY_CLIENT_SECRET
  Legt an / aktualisiert (idempotent):
    - Seiten: Kontakt, Versand & Lieferung, Zahlung, Rückgabe & Widerruf, Häufige Fragen,
      Unsere Mission, Über Ferdinand, Impressum, Datenschutz, AGB (Platzhaltertexte)
    - Menüs: main-menu (Header, deutsch, mit „Geschenke"-Dropdown),
      shop-menu, hilfe-info, verein-rechtliches (Footer-Spalten)

  Aufruf: node scripts/setup-navigation.mjs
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
function ue(label, arr) {
  if (arr && arr.length) throw new Error(`${label}: ${JSON.stringify(arr)}`);
}

// ---------------------------------------------------------------------------
const LEGAL = '<p><strong>Platzhalter.</strong> Bitte hier den rechtsgültigen Text einfügen (von einer fachkundigen Stelle prüfen lassen).</p>';
const PAGES = [
  { handle: 'kontakt', title: 'Kontakt', suffix: 'contact', body: '<p>Du hast eine Frage zu einem Geschenk oder zu Ferdinands-Hof? Schreib uns – wir freuen uns auf deine Nachricht.</p>' },
  { handle: 'versand-lieferung', title: 'Versand & Lieferung', body: '<p>Wir versenden sorgfältig verpackt aus Österreich. Die Lieferzeit beträgt in der Regel 2–4 Werktage. (Platzhalter – bitte Versanddetails ergänzen.)</p>' },
  { handle: 'zahlung', title: 'Zahlung', body: '<p>Hier findest du die verfügbaren Zahlungsarten. (Platzhalter – bitte ergänzen, sobald die Zahlungsanbieter eingerichtet sind.)</p>' },
  { handle: 'rueckgabe-widerruf', title: 'Rückgabe & Widerruf', body: LEGAL },
  { handle: 'haeufige-fragen', title: 'Häufige Fragen', body: '<p>Antworten auf die häufigsten Fragen rund um Bestellung, Versand und unsere Tierprojekte. (Platzhalter – bitte ergänzen.)</p>' },
  { handle: 'unsere-mission', title: 'Unsere Mission', body: '<p>Auf Ferdinands-Hof finden gerettete Tiere Schutz, Pflege und ein liebevolles Zuhause. Mit jedem Einkauf in unserem Shop unterstützt du diese Arbeit – Stück für Stück, Geschenk für Geschenk.</p>' },
  { handle: 'ueber-ferdinand', title: 'Über Ferdinand', body: '<p>Unser Verein trägt den Namen eines ganz besonderen Hundes: Ferdinand. Er steht für Mut, Freundschaft und bedingungslose Liebe – genau dieses Gefühl begleitet unsere Arbeit.</p>' },
  { handle: 'impressum', title: 'Impressum', body: LEGAL },
  { handle: 'datenschutz', title: 'Datenschutz', body: LEGAL },
  { handle: 'agb', title: 'AGB', body: LEGAL },
];

async function findPage(handle) {
  const d = await gql(`query($q:String!){ pages(first:1, query:$q){ nodes { id handle } } }`, { q: `handle:${handle}` });
  return d.pages.nodes[0] || null;
}
async function upsertPage(p) {
  const existing = await findPage(p.handle);
  if (existing) { console.log(`  • Seite „${p.title}" existiert bereits`); return; }
  const d = await gql(
    `mutation Page($page: PageCreateInput!) {
      pageCreate(page: $page) { page { id handle } userErrors { field message } }
    }`,
    { page: { title: p.title, handle: p.handle, body: p.body, isPublished: true, templateSuffix: p.suffix || null } }
  );
  ue('pageCreate ' + p.title, d.pageCreate.userErrors);
  console.log(`  ✓ Seite „${p.title}"`);
}

// ---------------------------------------------------------------------------
function http(title, url, items) {
  const item = { title, type: 'HTTP', url };
  if (items) item.items = items;
  return item;
}

const HEADER_ITEMS = [
  http('Startseite', '/'),
  http('Geschenke', '/collections/all', [
    http('Hund', '/collections/hund'),
    http('Katze', '/collections/katze'),
    http('Pferd & Hof', '/collections/pferd-hof'),
    http('Geschenkideen', '/collections/geschenkideen'),
    http('Weihnachten & Saison', '/collections/weihnachten-saison'),
  ]),
  http('Über uns', '/pages/ueber-ferdinand'),
  http('Kontakt', '/pages/kontakt'),
];
const SHOP_ITEMS = [
  http('Alle Produkte', '/collections/all'),
  http('Hund', '/collections/hund'),
  http('Katze', '/collections/katze'),
  http('Pferd & Hof', '/collections/pferd-hof'),
  http('Geschenkideen', '/collections/geschenkideen'),
  http('Weihnachten & Saison', '/collections/weihnachten-saison'),
];
const HILFE_ITEMS = [
  http('Kontakt', '/pages/kontakt'),
  http('Versand & Lieferung', '/pages/versand-lieferung'),
  http('Zahlung', '/pages/zahlung'),
  http('Rückgabe & Widerruf', '/pages/rueckgabe-widerruf'),
  http('Häufige Fragen', '/pages/haeufige-fragen'),
];
const VEREIN_ITEMS = [
  http('Unsere Mission', '/pages/unsere-mission'),
  http('Unsere Hofbewohner', '/'),
  http('Über Ferdinand', '/pages/ueber-ferdinand'),
  http('Impressum', '/pages/impressum'),
  http('Datenschutz', '/pages/datenschutz'),
  http('AGB', '/pages/agb'),
];

async function findMenu(handle) {
  const d = await gql(`query($q:String!){ menus(first:5, query:$q){ nodes { id handle } } }`, { q: `handle:${handle}` });
  return d.menus.nodes.find((m) => m.handle === handle) || null;
}
async function upsertMenu(handle, title, items) {
  const existing = await findMenu(handle);
  if (existing) {
    const d = await gql(
      `mutation MenuUpd($id: ID!, $title: String!, $handle: String!, $items: [MenuItemUpdateInput!]!) {
        menuUpdate(id: $id, title: $title, handle: $handle, items: $items) { menu { id } userErrors { field message } }
      }`,
      { id: existing.id, title, handle, items }
    );
    ue('menuUpdate ' + handle, d.menuUpdate.userErrors);
    console.log(`  ✓ Menü „${handle}" aktualisiert`);
  } else {
    const d = await gql(
      `mutation MenuNew($title: String!, $handle: String!, $items: [MenuItemCreateInput!]!) {
        menuCreate(title: $title, handle: $handle, items: $items) { menu { id } userErrors { field message } }
      }`,
      { title, handle, items }
    );
    ue('menuCreate ' + handle, d.menuCreate.userErrors);
    console.log(`  ✓ Menü „${handle}" erstellt`);
  }
}

// ---------------------------------------------------------------------------
async function main() {
  console.log(`→ Verbinde mit ${DOMAIN} …`);
  TOKEN = await getToken();
  console.log('  ✓ Token erhalten');

  console.log('\n→ Seiten …');
  for (const p of PAGES) await upsertPage(p);

  console.log('\n→ Menüs …');
  await upsertMenu('main-menu', 'Hauptmenü', HEADER_ITEMS);
  await upsertMenu('shop-menu', 'Shop', SHOP_ITEMS);
  await upsertMenu('hilfe-info', 'Hilfe & Info', HILFE_ITEMS);
  await upsertMenu('verein-rechtliches', 'Verein & Rechtliches', VEREIN_ITEMS);

  console.log('\n✅ Fertig.');
}

main().catch((e) => { console.error('\n❌ Abbruch:', e.message); process.exit(1); });
