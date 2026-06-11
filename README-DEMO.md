# Ferdinand the Staff e.V. — Demo-Setup

Warmer, ruhiger, übersichtlicher Tier-Geschenke-Shop auf Basis von **Dawn**
(Shopify Online Store 2.0). Diese Demo zeigt Startseite, Collection, Produktseite,
Warenkorb und eine Social-Landingpage. Es werden **keine kostenpflichtigen Apps**
und **keine externen Scripts** benötigt.

> **Wichtig:** Produkte, Bilder, Preise und Collections kommen aus dem Shopify
> Admin – nichts ist im Theme hartkodiert. Wenn Metafields fehlen, bleibt die
> Oberfläche trotzdem sauber.

---

## 1. Shop-Name & Logo (Header)

Der Header zeigt automatisch den **Shop-Namen als Textlogo**, solange kein
Bild-Logo hochgeladen ist.

1. **Einstellungen → Shop-Details → Shopname**: `Ferdinand the Staff e.V.`
2. Später echtes Logo unter **Theme-Editor → Header → Logo** hochladen – der
   Text wird dann automatisch durch das Bild ersetzt. Kein Code nötig.

---

## 2. Empfohlene Demo-Produkte

Lege **8–12 Produkte** an, mit jeweils mindestens **1 Bild**, Titel und Preis.
Beispiele (Titel + Tierart):

| Produkt                         | Tierart | Anlass        | Hinweis            |
|---------------------------------|---------|---------------|--------------------|
| Hunde-Schnüffelteppich          | Hund    | Alltag        | Geschenkidee       |
| Personalisierte Hundemarke      | Hund    | Geburtstag    | Hilft Tieren       |
| Katzen-Spielmaus 3er-Set        | Katze   | Alltag        |                    |
| Katzen-Kuscheldecke             | Katze   | Weihnachten   | Geschenkidee       |
| Pferde-Leckerli „Apfel & Möhre“ | Pferd   | Alltag        |                    |
| Putzbox für den Stall           | Pferd   | Alltag        |                    |
| Emaille-Tasse „Tierliebe“       | –       | Geschenk      | Geschenkidee       |
| Stofftasche „Adoptiere mich“    | –       | Geschenk      | Hilft Tieren       |
| Weihnachts-Adventskalender Hund | Hund    | Weihnachten   | Saison             |
| Grußkarten-Set Tiere            | –       | Geschenk      | Geschenkidee       |

Mindestens 1–2 Produkte auf **„nicht verfügbar“** setzen und 1–2 mit
**Vergleichspreis** (Sale) anlegen, damit Badges in der Demo sichtbar werden.

---

## 3. Empfohlene Collections

Erstelle diese Collections (am besten **automatisiert per Tag/Bedingung**) und
hinterlege je ein hübsches **Collection-Bild** (für die Kategorie-Karten):

| Collection-Handle      | Titel                  | Befüllen über            |
|------------------------|------------------------|--------------------------|
| `hund`                 | Hund                   | Tierart = Hund           |
| `katze`                | Katze                  | Tierart = Katze          |
| `pferd-hof`            | Pferd & Hof            | Tierart = Pferd          |
| `geschenkideen`        | Geschenkideen          | Tag `geschenkidee`       |
| `weihnachten-saison`   | Weihnachten & Saison   | Tag `weihnachten`        |
| `social-lieblinge`     | Social-Lieblinge       | manuell ausgewählt       |

**Verknüpfung im Theme-Editor** (nichts davon ist hartkodiert):

- **Startseite → Kategorie-Karten**: pro Karte Bild + Link auf die Collection setzen.
- **Startseite → Social Produkte**: Collection `social-lieblinge` auswählen.
- **Hauptmenü** (Einstellungen → Navigation): Links auf die Collections legen,
  damit die Navigation klar und einfach bleibt.

---

## 4. Produkt-Metafields (alle optional)

Unter **Einstellungen → Benutzerdefinierte Daten → Produkte** anlegen.
Namespace ist überall `custom`. Fehlt ein Feld, wird es einfach ausgeblendet.

| Metafield (Namespace.Key)   | Typ                      | Wird angezeigt als                         |
|-----------------------------|--------------------------|--------------------------------------------|
| `custom.tierart`            | Einzeiliger Text         | Accordion „Für welches Tier?“ (Produktseite)|
| `custom.anlass`             | Einzeiliger Text         | Accordion „Passender Anlass“               |
| `custom.material`           | Einzeiliger Text         | Accordion „Material“                       |
| `custom.pflegehinweis`      | Mehrzeiliger Text        | Accordion „Pflegehinweis“                  |
| `custom.geschenkidee`       | Wahrheitswert (true/false)| Badge „Geschenkidee“ auf der Produktkarte  |
| `custom.impact_hinweis`     | Mehrzeiliger Text        | Hervorgehobener Hinweis + Badge „Hilft Tieren“ |

> Ohne `custom.impact_hinweis` zeigt die Produktseite trotzdem den Standardsatz
> *„Mit deinem Kauf unterstützt du unsere Tiere und Projekte.“* (im Theme-Editor
> der Section **„Produkt-Details & Impact“** änderbar).

**Tipp für das Team:** Diese 6 Felder reichen völlig. Bewusst klein gehalten,
damit das Einstellen von Produkten einfach und schnell bleibt.

---

## 5. Filter — Shopify „Search & Discovery“

Die Collection-Seite nutzt **echte Shopify-Storefront-Filter**
(`collection.filters`) – keine Fake-Filter. Aktivierung kostenlos über die App
**Search & Discovery** (offizielle Shopify-App, gratis):

1. App **Search & Discovery** installieren (kostenlos).
2. **Filters** öffnen und folgende Filter aktivieren:
   - **Verfügbarkeit** (Availability)
   - **Preis** (Price)
   - **Produkttyp** (Product type)
   - Metafeld **`custom.tierart`** → Anzeige „Tierart“
   - Metafeld **`custom.anlass`** → Anzeige „Anlass“
   - Metafeld **`custom.material`** → Anzeige „Material“
3. Reihenfolge der Filter sinnvoll sortieren (Tierart zuerst).

> Damit Metafelder als Filter wählbar sind, müssen sie als „Für Filterung
> verfügbar“ markiert sein (in der Metafeld-Definition aktivieren).

Auf dem Desktop sind die Filter klar sichtbar, auf dem Smartphone öffnen sie sich
als einfacher Drawer. Aktive Filter sind sichtbar und einzeln entfernbar; die
Sortierung bleibt erhalten (alles bereits in Dawn enthalten und warm gestylt).

---

## 6. Social-Landingpage einrichten

1. **Seiten → Seite hinzufügen**, Titel z. B. „Von Instagram gesehen?“.
2. Rechts unter **Theme-Vorlage** die Vorlage **`page.social`** auswählen.
3. Im **Theme-Editor** die Section „Social Produkte“ mit der Collection
   `social-lieblinge` verbinden.
4. Link zur Seite in den Social-Media-Profilen verwenden (z. B. Link in Bio).

---

## 6b. Persönliche Inhalts-Sektionen & echte Fotos

Damit der Shop warm und ehrlich statt „mainstream" wirkt, gibt es neue Erzähl-Sektionen.
Alle funktionieren auch **ohne** Bild (Platzhalter), sehen mit echten Fotos aber am besten aus:

| Sektion (Theme-Editor) | Was ergänzen | Empfohlenes Bild |
|---|---|---|
| **Warm Hero** (Startseite oben) | optionales Hintergrundbild | warmes Hof-/Tierfoto, quer, ~2000px |
| **Warum Ferdinand?** | rundes Porträt von Ferdinand | quadratisch, ~400px |
| **Unsere Hofbewohner** | echte Namen + Fotos der Tiere | quadratisch, ~300px je Tier |
| **Kategorie-Karten** | optional eigenes Bild je Karte | sonst automatisch erstes Produktbild der Collection |
| **Impact Banner** | optionales Foto vom Hof | quer, ~1200px |

> Die Demo-Texte (z. B. „Pony, liebt Möhren") sind Platzhalter mit Augenzwinkern –
> bitte durch eure echten Tiere/Geschichten ersetzen.

**Schrift:** **Catamaran** (markentreu zur Vereinsseite ferdithestaff.at) – Headlines
in Catamaran ExtraBold, Fließtext in Catamaran Regular. Über **Theme-Editor →
Theme-Einstellungen → Typografie** austauschbar.

**Sprache:** Deutsch ist die Standardsprache (Admin → Einstellungen → Sprachen).
Alle sichtbaren Theme-Texte liegen deutsch vor; weitere Sprachen können später ergänzt werden.

---

## 7. Farben, Lesbarkeit & Barrierefreiheit

Bereits im Theme voreingestellt (anpassbar unter **Theme-Editor →
Theme-Einstellungen**):

- **Markentreue grüne Palette** (abgestimmt auf ferdithestaff.at): Bone `#F1F0E8`
  als Papier, Waldgrün `#2E4633` (Buttons/dunkle Panels), Salbei `#6D8D79`/`#41614C`,
  **Honig-Amber `#C8893C` als einziger warmer Akzent** (Badges, Hinweise, Linien).
- Text in warmem Fast-Schwarz `#23291F`; alle Kombinationen ≥ WCAG AA geprüft.
- Abgerundete Cards und Buttons, dezente Schatten, sanfte Fade-ups beim Scrollen
  (respektiert „Bewegung reduzieren").
- Größere Schrift (110 %) und große Klickflächen; sichtbare Fokuszustände.

Feinschliff der Farben über die 5 **Farbschemata** in den Theme-Einstellungen
(scheme-1 Bone, scheme-2 Karten, scheme-3 Waldgrün, scheme-5 Salbei-Akzent).

---

## 8. Nächste Schritte bis Go-Live (01.10.2026)

**Bereits erledigt (in der Demo angelegt):**
- [x] 10 Demo-Produkte + 6 Collections + Metafelder (via Admin API).
- [x] Deutsche Navigation: Header-Menü (`main-menu`) + 3 Footer-Menüs.
- [x] Info-/Rechts-Seiten angelegt (Kontakt, Versand, Zahlung, Rückgabe, FAQ, Mission, Über Ferdinand, Impressum, Datenschutz, AGB).
- [x] Search & Discovery Filter aktiviert.
- [x] Deutsch als Standardsprache; Ankündigungsleiste & Footer auf Deutsch.

**Noch zu tun:**
- [ ] **Rechtstexte einfügen:** Impressum, Datenschutz, AGB, Rückgabe/Widerruf sind aktuell **Platzhalter** – bitte von fachkundiger Stelle befüllen lassen (`/admin` → Seiten).
- [ ] Versand-/Zahlungs-Seiten mit echten Infos füllen (Platzhalter vorhanden).
- [ ] Shopname final prüfen; später echtes Logo hochladen (ersetzt Textlogo automatisch).
- [ ] **Echte Fotos** hochladen: Hero, Ferdinand-Porträt, Hofbewohner, Collection-Bilder (Platzhalter sind bereit).
- [ ] Social-URLs in **Theme-Einstellungen → Social Media** auf echte Profile setzen (aktuell Platzhalter), optional WhatsApp im Footer-Bereich.
- [ ] Versandzonen, Steuern und Zahlungsarten in den Shopify-Einstellungen einrichten.
- [ ] Testbestellung durchführen (Checkout bleibt der Shopify-Standard-Checkout).
- [ ] Auf Smartphone, Tablet und Desktop gegenlesen (Lesbarkeit, große Buttons).

---

## Hinweis zu Qualität

- `shopify theme check` läuft **ohne Fehler** durch (verbleibende Hinweise sind
  Standard-Dawn-Warnungen in unveränderten Theme-Dateien).
- Es wurden **keine** App-Abhängigkeiten, Tracking- oder Marketing-Scripts ergänzt.
- Der Checkout und der Payment-Flow von Shopify bleiben unverändert.
