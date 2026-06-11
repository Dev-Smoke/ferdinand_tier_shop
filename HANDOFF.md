# HANDOFF — Ferdinand the Staff e.V. Shop

Portable Projekt-Übergabe. Wenn du auf einen neuen Rechner/Account/eine neue Session
umziehst: **diese Datei zuerst lesen.** Sie enthält alles Wichtige, inkl. der Notizen,
die sich der KI-Assistent gemerkt hatte (Rohkopien unter `docs/memory/`).

---

## 1. Was ist das Projekt
Neuer Shopify-Shop für **Ferdinand the Staff e.V.** (Tier-Geschenke; ein Verein, der
Hunde/Pferde trainiert und auf Ferdinands-Hof gerettete Tiere hält). Ersetzt einen alten
Shop. Vereins-Hauptseite: **https://www.ferdithestaff.at/** (verlinkt auf diesen Shop).

**Constraints:** Go-Live **01.10.2026** · Shopify **Basic** · laufende Kosten 50–80 €/Monat →
**keine kostenpflichtigen Apps**, keine externen Tracking-Scripts · Basis **Dawn-Theme**
(Online Store 2.0) · kein Headless, Standard-Checkout/Payment unverändert · Mobile-first ·
barrierearm (auch ältere Nutzer:innen) · **Deutsch**.

---

## 2. Marke & Design (markentreu zu ferdithestaff.at)
**Palette (grün-geführt, NICHT Terracotta — das war ein AI-Tell):**
- Bone/Papier `#F1F0E8` · Karten near-white `#FBFAF4`
- Waldgrün `#2E4633` (Buttons, dunkle Panels, Headlines)
- Salbei `#6D8D79` / tiefes Salbei `#41614C`
- **Honig-Amber `#C8893C` = einziger warmer Akzent** (Badges, Linien, Icons)
- Text warmes Fast-Schwarz `#23291F` · kühles Schiefer `#556C72` (sparsam)

**Dawn Color-Schemes** (`config/settings_data.json`): scheme-1 Bone · scheme-2 Karten ·
scheme-3 Waldgrün · scheme-4 Fast-Schwarz · scheme-5 Salbei-Akzent + Sale-Badge.

**Schrift markentreu:** **Catamaran** (Body `catamaran_n4`, Headlines `catamaran_n8`).
Hinweis: `news_cycle_n7` löst Shopify-seitig fälschlich zu „Roboto Condensed" auf → daher
Catamaran-Einfamilien-System.

**Konventionen:** Eigene Sections heißen `custom-*.liquid`, eigene Snippets/CSS-Klassen
`ft-*`. Globale Anpassungen in `assets/ferdinand.css` (in `layout/theme.liquid` nach
base.css geladen) — base.css selbst unangetastet. Dezente Fade-ups via
`animations_reveal_on_scroll`.

---

## 3. Was im Theme dazukam
**Neue Sections:** `custom-warm-hero` (Split, Bild-Slot + Salbei-Platzhalter),
`custom-category-cards` (Collection-basiert), `custom-impact-banner`,
`custom-trust-icons` (Inline-SVG + „Folge uns"-Fußnote), `custom-product-benefits`
(Metafield-Accordions + Impact), `custom-ferdinand-story` („Warum Ferdinand?"),
`custom-hofbewohner` (runde Tier-Avatare), `custom-faq-accordion`, `custom-social-products`.

**Neue Snippets:** `ft-acc-icon`, `ft-card-badges` (Metafield-Badges auf Produktkarten),
`ft-social-buttons` (runde Social-Buttons, Markenfarben on hover).

**Neue Assets:** `assets/ferdinand.css` (komplettes Akzent-/Typo-System),
`assets/ft-sort-select.js` (eigenes themetreues Sortier-Dropdown statt nativem `<select>`).

**Angepasste Dawn-Dateien:** `layout/theme.liquid` (lädt ferdinand.css + ft-sort-select.js),
`sections/footer.liquid` + `footer-group.json` (4-Spalten-Footer, Social-Spalte, Mission,
Custom-Copyright, kein Newsletter), `sections/main-cart-items.liquid` (Mission-Note +
Produkt-Meta), `snippets/card-product.liquid` (rendert ft-card-badges),
`sections/header-group.json` (deutsche Ankündigungsleiste), `collection.json`
(`filter_type: drawer`, `image_ratio: square`), `index.json`, `product.json`, `cart.json`,
`page.contact.json` + neue Templates `page.ueber-uns.json`, `page.faq.json`,
`page.social.json`. Plus 2 fehlende Schema-Translation-Keys in `locales/en.default.schema.json`.

---

## 4. Shopify-Store-Daten (per API angelegt — re-erzeugbar via Scripts)
- **6 Collections:** `hund`, `katze`, `pferd-hof`, `geschenkideen`, `weihnachten-saison`
  (Smart per Tag) + `social-lieblinge` (manuell). Verknüpft in Kategorie-Karten & Social-Block.
- **10 Demo-Produkte** (Vendor „Ferdinand the Staff e.V."), Preise, 2 im Sale, markenfarbene
  Platzhalterbilder.
- **6 Metafield-Definitionen** `custom.*`: tierart, anlass, material, pflegehinweis,
  geschenkidee (boolean), impact_hinweis.
- **Seiten:** kontakt (Template `contact`), ueber-ferdinand (Titel „Über uns", Template
  `ueber-uns`), versand-lieferung, zahlung, haeufige-fragen (Template `faq`),
  unsere-mission, impressum (echte Vereinsdaten), datenschutz, agb, rueckgabe-widerruf.
  → **datenschutz/agb/rueckgabe-widerruf sind Platzhalter** (siehe To-dos).
- **Menüs:** `main-menu` (Header, „Geschenke"-Dropdown) + `shop-menu`, `hilfe-info`,
  `verein-rechtliches` (Footer-Spalten).
- **Sprache:** Deutsch ist Standard (Admin → Sprachen). **Search & Discovery** Filter aktiviert.
- **Theme:** „Ferdinand Demo (Claude)" (#193585545598) ist aktuell das **MAIN/aktive** Theme;
  Shop ist **passwortgeschützt** (Vorschau für Kundin = Store-URL + Passwort).

**Echte Versanddaten (aus altem Jimdo-Shop):** Österreich 8 € (1–7 Werktage),
EU 14 € (1–2 Wochen). **Impressum:** Ferdinand the Staff, Am Schwechatbach, 2534 Alland, NÖ;
Obfrau Andrea März, Tel. 0660 1965215 (ZVR + E-Mail noch ergänzen).

---

## 5. Scripts (`scripts/`, lesen nur ENV — keine Secrets im Code)
- `setup-demo-data.mjs` — Collections, Produkte, Metafield-Defs, Publish, Deutsch aktivieren.
- `fix-product-images.mjs` — markenfarbene Platzhalterbilder (placehold.co) anhängen.
- `setup-navigation.mjs` — deutsche Seiten + Menüs (Header/Footer).

**Ausführen** (Bash): `set -a && . ./.env.local && set +a && node scripts/<datei>.mjs`
Alle sind **idempotent** (vorhandenes wird übersprungen) und nutzen die GraphQL Admin API
`2025-01` via **client_credentials**-Flow.

`.env.local` (gitignored, **nie committen**) enthält:
```
SHOPIFY_STORE_DOMAIN="...myshopify.com"
SHOPIFY_CLIENT_ID="..."
SHOPIFY_CLIENT_SECRET="shpss_..."
```

---

## 6. Shopify-Gotchas (hart erlernt)
- **Upload-Validator strenger als `theme check`:** leere `default:""` in Schemas verboten;
  `range`-Werte müssen auf der Schema-Schrittweite liegen (shadow_blur nur 0/5/10/15/20;
  scale Schritt 5); `select`-Werte in Templates als **String** (`"4"` nicht `4`). Immer einmal
  `shopify theme push` testen, nicht nur `theme check`.
- **Bild-Ingestion** lehnt **redirectende** URLs ab (picsum → FAILED). Direkte PNGs nutzen
  (`placehold.co`, `dummyimage.com`). Media ist async → Status auf `READY` pollen.
- **Sprache (primär) nicht per API änderbar** → Admin: Einstellungen → Sprachen.
- **Filter** (Tierart/Anlass/Material/Produkttyp) nur via **Search & Discovery** App
  (kein API/Theme-Weg). Metafield-Defs existieren bereits.
- **App-Scopes** der Custom-App nötig: write_products, write_publications, write_locales,
  write_content, write_online_store_navigation, write_online_store_pages.
- **Externer `theme push` desynct den laufenden `theme dev`** → danach Dev-Server neu starten.
  Port 9292 ggf. vorher freigeben.

---

## 7. Offene To-dos bis Go-Live (01.10.2026)
- [ ] **Echte Fotos** (Hero, Produkte, Ferdinand-Porträt, Hoftiere, Collection-Bilder) — der
  größte Qualitätssprung. Slots sind im Editor bereit.
- [ ] **Rechtstexte** Datenschutz/AGB/Widerruf: NICHT von ferdithestaff.at übernehmen (das sind
  Jimdo/Trainings-Texte). Stattdessen **Shopify-Richtlinien-Vorlagen** (Einstellungen →
  Richtlinien → „Aus Vorlage erstellen") + rechtliche Prüfung. Impressum: ZVR + E-Mail ergänzen.
- [ ] **Versandzonen in Shopify** auf 8 €/14 € einstellen (Einstellungen → Versand), damit
  Checkout = Seitentext.
- [ ] **Zahlungsarten** in Shopify aktivieren.
- [ ] **Social-URLs** (Theme-Einstellungen → Social Media) auf echte Profile (aktuell Platzhalter).
- [ ] **Hofbewohner-Namen/Notizen** durch echte Tiere ersetzen.
- [ ] Eigene **Domain** verbinden, Passwortschutz vor Go-Live entfernen.
- [ ] Auf Smartphone/Tablet/Desktop gegenlesen.

---

## 8. Umzug auf neues Projekt / neuen Account — Schritt für Schritt
1. **Code:** Im alten Repo committen & pushen (Remote: `github.com/Dev-Smoke/ferdinand_tier_shop`).
   Auf dem neuen Rechner: `git clone` → fertig (Theme-Code + Scripts + diese Doc + `docs/memory/`).
2. **Memory:** Die Rohkopien liegen in `docs/memory/`. In einer neuen Claude-Code-Session im
   neuen Projekt diese Inhalte ins Memory übernehmen (oder einfach `HANDOFF.md` lesen lassen —
   sie enthält das Wichtigste).
3. **Neuer Shopify-Store/Account:**
   - Custom App anlegen (Einstellungen → Apps → Apps entwickeln), Scopes aus §6, installieren.
   - **Neue** Zugangsdaten in eine **neue** `.env.local` (alte Secrets NICHT mitnehmen).
   - Theme hochladen: `shopify theme push` (bzw. `shopify theme dev` zum Vorschauen).
   - Store-Daten neu erzeugen: `node scripts/setup-demo-data.mjs`,
     `node scripts/fix-product-images.mjs`, `node scripts/setup-navigation.mjs`.
   - Deutsch als Sprache + Search & Discovery Filter im Admin aktivieren (§6).
4. **Produkte echt befüllen:** Demo-Produkte ersetzen/ergänzen, Metafields pflegen (§4).

> Secrets reisen **nicht** mit: `.env.local` ist gitignored. Jeder Store braucht eigene
> Custom-App-Credentials. Alte App/Token im alten Store nach dem Umzug deaktivieren.
