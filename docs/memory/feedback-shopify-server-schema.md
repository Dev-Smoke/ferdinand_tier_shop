---
name: feedback-shopify-server-schema
description: Shopify server-side schema/settings rules that local theme-check does NOT catch
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 9215127d-9ed6-4e0f-8cc1-7cc80c936fc2
---

Beim `shopify theme push`/`dev` validiert Shopify **strenger** als der lokale `shopify theme check`. Diese Fehler bestanden den lokalen Check, brachen aber den Upload (→ Storefront zeigt dann „Failed to Upload Theme Files"):

- Ein Setting `default` darf **nicht leer** sein (`"default": ""` wird abgelehnt). Für optionale Felder das `default` einfach **weglassen** (ggf. `info` für „leer lassen, um auszublenden").
- `range`-Werte in `config/settings_data.json` müssen exakt auf der **Schrittweite** des Schemas liegen: `*_shadow_blur` nur 0/5/10/15/20; `*_shadow_opacity` Schritt 5; `heading_scale`/`body_scale` Schritt 5 (100–150 bzw. 100–130).
- `select`-Settings geben **Strings** zurück: in JSON-Templates den Wert als String setzen (z. B. `"columns_desktop": "4"`, nicht `4`).
- Ein invalides Section-Schema führt dazu, dass die Section serverseitig **nicht registriert** wird → referenzierende JSON-Templates melden „Abschnittstyp … bezieht sich nicht auf eine existierende Abschnittsdatei". Erst die Section fixen, dann das Template.

**Why:** `theme check` ist nicht deckungsgleich mit Shopifys Upload-Validator; grün heißt nicht „pusht sauber".
**How to apply:** Nach Section-/Settings-Änderungen immer einmal `shopify theme push --unpublished` (oder gegen das Demo-Theme) laufen lassen und die per-Datei-Fehler abarbeiten — nicht nur auf `theme check` verlassen. Siehe [[project-ferdinand-shop]].

Demo-Theme dieses Projekts: **„Ferdinand Demo (Claude)"** (unveröffentlicht), Store `ferdinand-the-staff-e-v.myshopify.com`. Preview lokal über `shopify theme dev --store … --theme "Ferdinand Demo (Claude)"` auf http://127.0.0.1:9292. Port 9292 kann durch alte Dev-Server blockiert sein → Prozess auf 9292 beenden, dann neu starten. **Achtung:** ein externer `shopify theme push` aufs gleiche Theme desynct den laufenden Dev-Server (→ 500/„Failed to Upload") → Dev-Server danach neu starten.

## Demo-Daten via Admin API (scripts/)
- Auth: **client_credentials**-Flow (Custom App „Demo Setup") — POST `/admin/oauth/access_token` mit `grant_type=client_credentials` + `SHOPIFY_CLIENT_ID`/`SHOPIFY_CLIENT_SECRET` aus `.env.local` (gitignored), Token via `X-Shopify-Access-Token`. Es gibt **keinen** `shpat_`-Token bei dieser App. Scopes: write_products, write_publications, write_locales.
- Skripte: `scripts/setup-demo-data.mjs` (Collections, Produkte, Metafields, Publish, Deutsch) und `scripts/fix-product-images.mjs`. Lesen nur ENV, idempotent, GraphQL Admin API `2025-01`, Node 24/global fetch.
- **Bild-Gotcha:** Shopify-Media-Ingestion lehnt **redirectende** Bild-URLs ab (picsum.photos → 302 → Media-Status `FAILED`, Collection-`image.src` → „corrupt"). Stattdessen **direkte** Bild-URLs ohne Redirect: `placehold.co/900x900/<bg>/<fg>/png?text=…` oder `dummyimage.com` (beide HTTP 200, image/png). Media ist async → Status auf `READY` pollen.
- **Sprache:** `shopLocaleEnable` + `shopLocaleUpdate(published:true)` aktiviert/veröffentlicht Deutsch. Die **primäre/Standardsprache ist NICHT per API änderbar** → nur Admin: Einstellungen → Sprachen → Standard ändern.
- Smart-Collections per Tag (`ruleSet` column TAG, relation EQUALS); Produkt-Tags steuern Zuordnung. Manuelle Collection via `collectionAddProducts`.
- `scripts/setup-navigation.mjs`: legt deutsche Seiten (`pageCreate`) + Menüs (`menuCreate`/`menuUpdate`, nested items via `items`, type HTTP + url-Pfade) an. Header = `main-menu` (mit „Geschenke"-Dropdown), Footer = `shop-menu`/`hilfe-info`/`verein-rechtliches`. **Braucht Scopes** `write_content`, `write_online_store_navigation`, `write_online_store_pages` — wurden vom Kunden ergänzt (App „Demo Setup" hat jetzt breite Scopes inkl. read/write_discovery, write_files, write_themes). Rechts-Seiten (Impressum/Datenschutz/AGB/Widerruf) sind Platzhalter — kein Fake-Legal-Text.
- Footer (Dawn `sections/footer.liquid` + `footer-group.json`) angepasst: 4 Spalten (3 link_list + eigene „Folge uns"-Social-Spalte via `snippets/ft-social-buttons.liquid`, runde Buttons aus settings.social_* + Footer-Setting WhatsApp), Newsletter aus, Mission-Text + custom Copyright unten unter der EINEN originalen Trennlinie. Ankündigungsleiste & Sprache deutsch.
- Hero `custom-warm-hero` ist Split (Text links, Bild rechts); ohne Bild markenfarbener Salbei-Platzhalter mit Pfote. Katalog: `collection.json` image_ratio `square` für einheitliche Kartengröße.
