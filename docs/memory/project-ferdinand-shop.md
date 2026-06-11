---
name: project-ferdinand-shop
description: "Goals, constraints and conventions for the Ferdinand the Staff e.V. Shopify shop"
metadata: 
  node_type: memory
  type: project
  originSessionId: 9215127d-9ed6-4e0f-8cc1-7cc80c936fc2
---

Neuer Shopify-Shop für **Ferdinand the Staff e.V.** (Tier-Goodies/Geschenke, sozialer Verein). Dawn-Theme, Online Store 2.0, kein Headless, Standard-Checkout/Payment unverändert.

**Harte Constraints:**
- Go-Live: **01.10.2026**. Shopify **Basic**.
- Laufende Kosten ~50–80 €/Monat → **keine kostenpflichtigen Apps**, keine externen Tracking-/Marketing-Scripts, keine unnötigen Libraries.
- Zielgruppe inkl. ältere Nutzer:innen → Barrierefreiheit: große Schrift/Buttons, klare Navigation, sichtbare Fokuszustände, mobile-first, ruhig & nicht überladen.

**Design (Stand: markentreues 10/10-Redesign):** Palette ist **grün-geführt, abgestimmt auf die Vereinsseite ferdithestaff.at** (Markenfarbe Salbei `#6D8D79`). NICHT mehr Terracotta/Creme (das war der häufigste AI-„Premium-Consumer-Tell" laut taste-skill). Aktuell: Bone `#F1F0E8` (Papier), Waldgrün `#2E4633` (Buttons/dunkle Panels), Salbei `#6D8D79`/`#41614C`, **Honig-Amber `#C8893C` = einziger warmer Akzent**, Text `#23291F`. Dawn-Schemes: 1 Bone, 2 Karten near-white, 3 Waldgrün, 5 Salbei-Akzent. **Schrift markentreu: Catamaran** (Body n4, Headlines ExtraBold n8) – News Cycle löste Shopify-seitig fälschlich zu Roboto Condensed auf, daher Catamaran-Einfamilien-System. Abgerundete Cards/Buttons, dezente Fade-ups (`animations_reveal_on_scroll`). Header zeigt Shopnamen als Textlogo (echtes Logo später per Upload). Eigene Erzähl-Sektionen: `custom-ferdinand-story` („Warum Ferdinand?"), `custom-hofbewohner`. Vereins-Bezug (Link zu ferdithestaff.at) in der Trust-Section-Fußnote. Reference-Markenstimme: warm, bodenständig, leicht humorvoll (Hunde-/Pferdetraining).

**Konventionen, die ich etabliert habe:**
- Eigene Sections heißen `custom-*.liquid`, eigene Snippets/CSS-Klassen `ft-*`. Warmes Re-Skin global über `config/settings_data.json` (Farbschemata + Rundungen) + `assets/ferdinand.css` (in theme.liquid nach base.css geladen) statt base.css zu editieren.
- 6 optionale Produkt-Metafields, Namespace `custom`: `tierart, anlass, material, pflegehinweis, geschenkidee (boolean), impact_hinweis`. **Müssen optional bleiben** — fehlen sie, darf die UI nicht kaputtgehen (defensive Liquid).
- Filter = echte Shopify `collection.filters` (Search & Discovery), keine Fake-Filter.
- Setup/Hand-off dokumentiert in `README-DEMO.md` im Repo-Root.

`shopify theme check` läuft fehlerfrei (verbleibende Warnungen sind Standard-Dawn in unveränderten Dateien).
