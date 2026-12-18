---
name: ARCHITEKTUR.MD
description: Technical architecture and data model reference for implementation work. Contains schemas, service boundaries, workflow logic, core hooks/APIs, and major technical constraints for safe and consistent changes.
beschreibung: Architektur- und Datenmodell-Referenz der index.html mit Seitenaufbau aus Nutzersicht, Schemata, Berechnungslogik und technischen Randbedingungen.
---

# ARCHITEKTUR.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Referenz für die `index.html`: Seitenaufbau (auch aus Nutzersicht), CSS-System, JS-Logik, Datenmodell, Thermometer, Karte.

---

## AKTUELLER STAND

Eine Seite (`index.html`) plus lokale Schriften und Leaflet in `vendor/`; kein Build-System, kein Framework. Extern geladen werden nur die OSM-Kartenkacheln.

---

## TECH-STACK

| Komponente | Detail |
|------------|--------|
| App-Datei | `index.html` (CSS + JS inline; Leaflet und Schriften aus `vendor/`) |
| Hosting | GitHub Pages (CNAME: museum.hertenbw.de) |
| Schriftarten | Playfair Display, Crimson Text, Special Elite lokal (`vendor/fonts/fonts.css`, woff2, latin + latin-ext) |
| Karte | Leaflet.js 1.9.4 lokal (`vendor/leaflet/`) + OpenStreetMap-Kacheln (kein API-Key) |
| Framework | keines |
| Build | keines |
| Externe Abhängigkeit | nur OSM-Kacheln (`tile.openstreetmap.org`) |
| Suchmaschinen | `<meta name="robots" content="noindex, nofollow">` |
| Prüfskript | `tools/check-consistency.mjs` (Node, ohne Abhängigkeiten) |

---

## SEITEN-AUFBAU (Reihenfolge)

Alles liegt in `.page-wrapper` (Hintergrund: Kompassrosen-Muster als SVG-data-URI im CSS).

1. `<header class="page-header">` — Titel, `.header-meta` (Expeditionsbeginn, Letzte Expedition `#hdr-last`, Gültig bis, Expediteure, Entdeckte Museen/Ausflugsziele `#hdr-count`), zwei Kompassrosen als Inline-`<svg>`
2. Sektion „Expeditions-Pässe“ — `.pass-holders` mit zwei `.pass-card` (Anon 1, Anon 2)
3. Sektion „Expeditions-Bilanz“, enthält drei Blöcke:
   - `.stats-grid` — 6 `.stat-card` (Bisher gespart, Break-Even, Netto-Ersparnis, Museen besucht = verschiedene Museen mit Besuchszahl in der Unterzeile, Verbleibende Tage, Ø Ersparnis/Besuch)
   - `.map-section` mit `#expedition-map` — Leaflet-Karte
   - `.thermo-section` — Break-Even-Thermometer (0–600 €, wächst mit) mit Skala, Röhre, Bulb und Info-Panel
4. Sektion „Expeditions-Tagebuch“ — `#visit-log` (leer im HTML, `visitLogHtml()` füllt: eine Karte je Besuch, neueste zuerst; zuletzt die Startkarte)
5. `.info-grid` — 4 `.info-card` (Was ist inbegriffen, Nicht inbegriffen, Wichtige Regeln, Preise)
6. Sektion „Alle Museums-PASS Museen“ — `#museum-grid` (leer im HTML, `renderMuseumGrid()` füllt: Besucht, Schweiz, Deutschland, Frankreich)
7. `#top20-section` — Top 20 nächste Ziele (`#top20-list`, JS-generiert aus `MUSEUMS`)
8. `<footer class="page-footer">` — Gültigkeitszeitraum, „Zuletzt aktualisiert“ (`#footer-updated`)
9. `<script>` (inline) — Datenquelle und Logik (siehe JAVASCRIPT-FUNKTIONEN)
10. `<script src="leaflet.js">` + `<script>` mit Leaflet-IIFE

---

## NUTZERSICHT

1. **Überblick:** Header und Stat-Karten zeigen den aktuellen Stand
2. **Fortschritt:** Thermometer — Kugel unten = 0 €, rote Füllung unter Break-Even (258 €), grüne ab Break-Even, grüne Linie mit 🎯 = Break-Even
3. **Karte:** Pins der besuchten Museen; Popup mit Datum, Ersparnis und ggf. Wiederholungsbesuch
4. **Vergangene Besuche:** Tagebuch mit einer Karte je Besuch (Farbe nach Land, neueste oben)
5. **Planung:** Museumsliste je Land (Top 5 nach Preis, Rest nach Distanz) und Top 20 nach Distanz
   - Preis = was 2 Erw. + 2 Kinder ohne Pass zahlen würden; `CHF XX · YY €` umgerechnet mit 1 CHF = 1,10 €; `~XX €*` = ca.-Wert (vor Besuch prüfen)
   - Besuchte Museen nur unter „Bereits besucht“ (grüner Rahmen, „✓ Besucht“); bewusst ausgeschlossene ausgegraut („— Uninteressant“)

---

## CSS DESIGN-SYSTEM (`:root` Custom Properties)

```css
--parchment: #f4e8c1    /* Haupthintergrund */
--parchment-dark: #e8d5a3
--ink: #2c1810          /* Text */
--ink-light: #4a2c1a
--gold: #b8860b         /* Akzente */
--gold-light: #daa520
--rust: #8b3a2a         /* Warnung/Negativ */
--forest: #2d4a2d       /* Positiv/Gewinn */
--forest-light: #3d6b3d
--leather: #6b3a2a      /* Sekundär */
--shadow: rgba(44, 24, 16, 0.3)
```

Kommentar-Separatoren im CSS:
```css
/* ═══════════════════════════════════
   SECTION NAME
   ═══════════════════════════════════ */
```

---

## DATENMODELL MUSEEN

**`MUSEUMS`** — ein Datensatz je Museum, einzige Quelle der Museumsdaten (Reihenfolge im Array beliebig):

| Feld | Pflicht | Bedeutung |
|------|---------|-----------|
| `id` | ✅ | `CH-NNN`, `DE-NNN`, `FR-NNN`; Präfix = Land (`COUNTRIES`) |
| `flag` | ✅ | Flagge, muss zum Land passen |
| `name` | ✅ | eindeutig |
| `city` | ✅ | nur Ortsname, ohne Land; `buildTop20()` begrenzt Einträge mit `'Basel'` |
| `dist` | — | gerundete Straßendistanz in km vom Bezugspunkt (Methode: `DATABASE.MD`); ohne `dist` nicht in Top 20 |
| `url`, `web` | — | Website; `web` = abweichender Linktext (sonst Domain aus `url`) |
| `price` | — | `{ amount, currency: 'CHF'\|'EUR', eur, approx, basis, source, asOf }` für 2 Erw. + 2 Kinder; EUR: `amount = eur`, CHF: `eur ≈ amount × 1,10` |
| `free` | — | `true` = kostenlos (statt `price`) |
| `priceNote` | — | Freitext statt Preis (`keine Infos`, `je Ausstellung` …) |
| `status` | — | nur `'uninteressant'`; „besucht“ ergibt sich aus `VISITS` |
| `lat`, `lng` | für besuchte | WGS84 für den Karten-Pin |
| `mapName` | — | kürzerer Name im Karten-Popup |
| `emoji`, `address`, `region`, `about` | für besuchte | Tagebuch-Karte: Symbole vor dem Namen, Adresse, Region, Beschreibung |
| `visitors` | für besuchte | `{ count, year, approx, note, source }`; `count` Zahl oder `[von, bis]`; ohne `year` Anzeige „/Jahr“ |
| `stamp` | — | Ort im Stempel, wenn abweichend von `city` |

**`COUNTRIES`** — Code, Flagge, Name, CSS-Klasse (`cls`) und Preis-Hinweis je Land in Anzeigereihenfolge.

**Erzeugtes Markup** (`museumItemHtml()`):

```html
<div class="museum-item [visited|uninteressant]">
  <div class="museum-name"><span class="museum-flag">🇨🇭</span>Name</div>
  <div class="museum-city">Ort</div>   <!-- besucht: „Ort, Land“ -->
  <div class="museum-meta"><span class="museum-price">CHF 52 · 57 €</span><span class="museum-dist">📍 18km</span><a class="museum-web" href="URL" target="_blank" rel="noopener">🌐 website.ch</a></div>
</div>
```

- Preisanzeige (`priceLabel()`): `CHF XX · YY €`, `💶 XX €`, `💶 ~XX €*` (`approx`), `kostenlos`, `💶 <priceNote>`; fehlende Teile (Preis, Distanz, Website) entfallen
- `.visited` = grüner Rahmen + Badge „✓ Besucht“, nur unter „Bereits besucht“
- `.uninteressant` = ausgegraut + Badge „— Uninteressant“

---

## LÄNDER-ABSCHNITTE

`renderMuseumGrid()` erzeugt je Land direkt in `#museum-grid`:

```html
<div class="museum-section-header">🇨🇭 Schweiz <span class="museum-count">36 gelistet</span></div>
<div class="museum-price-note">* Regelpreise ohne Museums-PASS · 2 Erw. + 2 Kinder … · Angaben ca.</div>
<!-- .museum-item Karten -->
```

Eine Sektion enthält alle nicht besuchten Museen des Landes; der Zähler ist deren Anzahl.

**Sortierung (`countryMuseums()`):**
1. Top 5 → die 5 höchsten Preise in € absteigend (ohne Preis = 0)
2. Restliche Museen → aufsteigend nach Distanz
Bei Gleichstand entscheidet die Reihenfolge im Array.

---

## JAVASCRIPT-FUNKTIONEN

| Funktion/Block | Zweck |
|----------------|-------|
| `MUSEUMS`, `VISITS`, `COUNTRIES` (+ `PASS_COUNT`, `PASS_COST`, `PASS_START`, `PASS_END`, `THERMO_MAX`, `THERMO_STEP`, `thermoScaleMax()`) | **Einzige Wahrheitsquelle** (Abschnitt DATENQUELLE); `VISITS` chronologisch aufsteigend, neuer Besuch = Eintrag am Ende |
| `escHtml()`, `fmtDate()`, `fmtDateLong()`, `fmtPct()`, `fmtNum()` | Hilfsfunktionen: HTML-Escape, Datum `TT.MM.JJJJ`, Datum lang („15. November 2026“), Prozent mit Komma, Betrag (ganzzahlig oder 2 Nachkommastellen) |
| `museumById()`, `countryOf()`, `visitedIds()`, `museumEur()`, `priceLabel()` | Datenzugriff: Museum zur ID, Land eines Museums, IDs besuchter Museen, Preis in €, Preisanzeige |
| `countryMuseums()` | Nicht besuchte Museen eines Landes in Anzeigereihenfolge |
| `computeStats()` | Summe, Anzahl Besuche, Anzahl verschiedener Museen (`museums`), Netto, Rest bis Break-Even, Ø, Break-Even-Prozent und -Besuch, letzter Besuch |
| `fmtThousands()`, `richText()`, `visitorsLabel()`, `savingsLabel()` | Tagebuch-Hilfen: Tausenderpunkt, escapter Text mit `**fett**`, Besucherzahl, Ersparnis-Betrag |
| `cardHtml()`, `visitCardHtml()`, `startCardHtml()`, `visitLogHtml()` | Tagebuch-Karten aus `VISITS`/`MUSEUMS` erzeugen (rein, ohne DOM; vom Prüfskript mitgetestet) |
| `renderStats()` | Header, Stat-Karten, Thermometer-Beschriftung, Info-Panel, Legende und Footer aus `computeStats()` füllen |
| `museumItemHtml()`, `renderMuseumGrid()` | `#museum-grid` füllen: „Bereits besucht“ (Erstbesuche, neueste zuerst) + Ländersektionen |
| `buildTop20()` | Nicht besuchte, nicht uninteressante Museen mit Distanz aus `MUSEUMS` sortieren und begrenzen |
| `renderTop20()` | Top-20-Liste in `#top20-list` schreiben |
| `updateThermometer()` | Skala (`#thermo-scale`), Teilstriche (`#thermo-ticks`), Break-Even-Marker, Skalenende-Anzeige, Füllhöhe und Farbverlauf setzen |
| `renderPassDates()` | Pass-Daten aus `PASS_START`, `PASS_END`, `PASS_COST` in alle `[data-pass]`-Platzhalter schreiben (`start`, `end`, `start-long`, `end-long`, `year`, `price` je Pass = `PASS_COST / PASS_COUNT`) |
| `updateCountdown()` | Verbleibende Tage einschließlich heute und letztem Gültigkeitstag (`#days-remaining`) |
| Leaflet-IIFE | Karte initialisieren, Pins aus `VISITS` setzen |

**Datenquelle (nach jedem Besuch einen Eintrag am Ende von `VISITS` ergänzen; Felder: „DATENMODELL BESUCHE“):**
```javascript
{ date: 'YYYY-MM-DD', museumId: 'CH-017', savings: 55, amount: 50, currency: 'CHF', calc: '2 × CHF 25',
  travelers: 'Anon 1, Anon 2, Kind 1 & Kind 2', regular: 'CHF 25 / Erw. · unter 25 J. frei',
  highlights: ['**Highlight:** …', '…'] }
```

- `museumId` verweist auf `MUSEUMS`; das Museum braucht `lat`/`lng` und die Kartenfelder (`emoji`, `address`, `region`, `about`, `visitors`)
- `repeat: true` — Wiederholungsbesuch (gleiche `museumId` wie ein früherer Erstbesuch). Zählt in Ersparnis und Besuche, nicht in „Entdeckte Museen“, „Bereits besucht“ und Karten-Pins; das Popup des Erstbesuchs listet ihn mit

Alle Kennzahlen (Summe, Netto, Ø, Prozent, Zähler, Break-Even-Datum) werden zur Laufzeit daraus berechnet — nirgends von Hand pflegen. Aktuelle Werte: die Seite selbst. Konsistenz mit der Doku prüft `node tools/check-consistency.mjs`.

**Berechnungslogik:**
- Skalenende: `thermoScaleMax(total)` = max(`THERMO_MAX` 600 €, `total` auf `THERMO_STEP` 100 € aufgerundet)
- Füllhöhe: `total / Skalenende * 100` %
- Netto-Ersparnis: `max(0, total - PASS_COST)`
- Farbverlauf: rot (unter 258 €) / grün (ab 258 €) — `updateThermometer()` färbt Quecksilber und Bulb
- **Farbregel:** Quecksilber-Gradient bei 0 % (unten) == Bulb-Grundton, damit Bulb + Säule als ein Flüssigkeitskörper wirken
- Weicher Umschlag: `transition: background 0.6s ease` auf `.thermo-bulb` und `.thermo-mercury`
- Röhre: 500px hoch (mobil 360px, Skala bleibt senkrecht links daneben)
- Break-Even-Marker: `bottom = PASS_COST / Skalenende * 100` %, von JS gesetzt

**Top-20-Logik (`buildTop20()`):**
- Kandidaten: nicht besucht, nicht `uninteressant`, mit `dist`
- Ersparnis: `price.eur`, `free` → 0, sonst unbekannt
- Sortierung: Distanz aufsteigend, bei Gleichstand Ersparnis absteigend
- Höchstens 10 Einträge mit Ort `Basel`, insgesamt 20

---

## LEAFLET-KARTE

**Implementierung:**
```html
<!-- Im <head> -->
<link rel="stylesheet" href="vendor/leaflet/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>

<!-- Im <body> (map-section) -->
<div id="expedition-map" style="height:420px;border-radius:4px;border:2px solid var(--leather);overflow:hidden;"></div>

<!-- Nach inline <script>, vor </body> -->
<script src="vendor/leaflet/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script>
(function () {
  if (typeof L === 'undefined') { /* Fallback-Hinweis in #expedition-map */ return; }
  var map = L.map('expedition-map', { center: [47.95, 7.45], zoom: 8, scrollWheelZoom: false });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { ... }).addTo(map);
  // Pins: VISITS.forEach (ohne repeat) → museumById(v.museumId) → L.marker([m.lat, m.lng], { icon: pinIcon }).bindPopup(...)
})();
</script>
```

**Tile-Layer:** OpenStreetMap-Standardkacheln — kein API-Key, Attribution „© OpenStreetMap-Mitwirkende“ Pflicht (Tile Usage Policy).
**Marker-Typen:**
- Rote Kreise (`border-radius:50%`, `background:#c0392b`) = besuchte Museen
- Goldene Raute (`transform:rotate(45deg)`, `background:#b8860b`) = Heimatbasis Rheinfelden

**Popup je Pin:** Flagge, `mapName`/`name`, Ort (`city`), Datum, Ersparnis; beim Break-Even-Besuch „Break-Even erreicht!“; Wiederholungsbesuche als Zusatzzeile „erneut TT.MM.JJJJ · XX € gespart“.

**Sicherheit/Robustheit:** Leaflet-CSS/JS mit SRI-Hash (`integrity`, `crossorigin`). Lädt Leaflet nicht, zeigt `#expedition-map` einen Fallback-Hinweis statt einer leeren Fläche.

**Koordinaten der Pins (WGS84):** stehen in `MUSEUMS` (`lat`/`lng`, Quelle: offizielle Adresse/GPS-Angabe des Museums). Heimatbasis: Bezugspunkt aus `DATABASE.MD` (`home_base`, Ortsmitte Rheinfelden, keine Wohnadresse).

**`scrollWheelZoom: false`** — verhindert, dass die Karte beim Seiten-Scrollen den Zoom übernimmt.

---

## DATENMODELL BESUCHE (`VISITS`)

| Feld | Pflicht | Bedeutung |
|------|---------|-----------|
| `date` | ✅ | ISO-Datum; Array chronologisch aufsteigend |
| `museumId` | ✅ | ID aus `MUSEUMS` |
| `savings` | ✅ | Ersparnis in ganzen € (Grundlage aller Kennzahlen) |
| `amount`, `currency` | ✅ | Ersparnis in Landeswährung (`EUR`/`CHF`); EUR: `amount = savings`, CHF: `savings = round(amount × 1,10)` |
| `travelers` | ✅ | Anwesende (nur Aliasse), ggf. Begleitung |
| `regular` | ✅ | Regulärer Eintritt (Text nach „Regulärer Eintritt:“) |
| `highlights` | ✅ | Liste persönlicher Highlights; `**…**` wird fett |
| `ticket` | — | Ticketart, erscheint als „Ersparnis mit Pass (…)“ |
| `calc` | — | Rechenweg vor dem Betrag, z. B. `2 × CHF 25` |
| `repeat` | — | `true` = Wiederholungsbesuch |

## TAGEBUCH-KARTEN (erzeugt)

`visitLogHtml()` füllt `#visit-log`: eine Karte je Besuch (neueste oben, bei gleichem Datum der spätere Eintrag oben), danach die Startkarte. Handgeschriebene Karten im HTML lässt das Prüfskript fehlschlagen.

| Kartenteil | Quelle |
|------------|--------|
| Farbe, Badge-Farbe, Flagge | Land (`COUNTRIES.cls`) |
| Titel, Adresse, Region, Distanz, Besucherzahl, Beschreibung, Web-Link | `MUSEUMS` (`emoji`, `name`, `address`, `region`, `dist`, `visitors`, `about`, `url`/`web`) |
| Datum, Reisende, Badge-Betrag, Eintritt/Ersparnis, Highlights | `VISITS` |
| Stempel | `BESUCHT`/`ERNEUT` (nach `repeat`) + `stamp` oder `city` + Flagge |
| Zusätze | automatisch: „Expeditionsstart“ (Besuch am `PASS_START`), „N. Museum am selben Tag“, „Wiederholungsbesuch“ mit Verweis auf den Erstbesuch, 🏆-Zeile beim Break-Even-Besuch (`computeStats().beVisit`) |
| Startkarte | `PASS_START`, `PASS_COUNT`, `PASS_COST` und Museum des ersten Besuchs |

Markup je Karte: `.visit-card.<land>` › `.visit-card-header` (`.visit-museum-name`, `.visit-subtitle`, `.visit-badge`) › `.visit-details` › `.visit-info` › `.personal-highlights` › `.visit-savings-row` › `.visit-stamp`.

---

## TECHNISCHE CONSTRAINTS

- Keine ES Modules — alles inline (außer Leaflet und Schriften aus `vendor/`)
- `vendor/` nur mit geprüften Original-Dateien (Leaflet: SRI-Hash muss passen); Update = Dateien ersetzen, Hash in `index.html` anpassen
- Kompassrosen: im Header als Inline-`<svg>`, im Seitenhintergrund (`.page-wrapper`) als SVG-data-URI im CSS
- **OSM-Kacheln** brauchen Internetzugang; ohne sie bleibt die Karte grau, Pins bleiben sichtbar
- **Preis- und Ersparnis-Regeln, CHF-Kurs:** `DATABASE.MD` (Abschnitt „Konventionen“)
