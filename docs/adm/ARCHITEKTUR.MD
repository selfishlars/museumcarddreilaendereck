---
name: ARCHITEKTUR.MD
description: Technical architecture and data model reference for implementation work. Contains schemas, service boundaries, workflow logic, core hooks/APIs, and major technical constraints for safe and consistent changes.
beschreibung: Technische Architektur- und Datenmodell-Referenz für die Implementierung. Enthält Schemata, Workflow-Logik, zentrale Hooks/APIs und wesentliche technische Randbedingungen.
---

# ARCHITEKTUR.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Technische Referenz für die Implementierung der `index.html`. Enthält Aufbau, CSS-System, JS-Logik und Datenmodell.

---

## AKTUELLER STAND

Single-File App, kein Build-System, kein Framework. Leaflet.js via CDN für interaktive Karte.

---

## TECH-STACK

| Komponente | Detail |
|------------|--------|
| App-Datei | `index.html` (CSS + JS inline, Leaflet extern) |
| Hosting | GitHub Pages (CNAME: museum.hertenbw.de) |
| Schriftarten | Google Fonts (Playfair Display, Crimson Text, Special Elite) per `@import` im `<style>`-Block |
| Karte | Leaflet.js 1.9.4 via unpkg CDN + CartoDB Voyager Tiles (kein API-Key) |
| Framework | keines |
| Build | keines |
| Externe Dependencies | Leaflet CSS + JS (unpkg.com), Google Fonts |
| Prüfskript | `tools/check-consistency.mjs` (Node, ohne Abhängigkeiten) |

---

## SEITEN-AUFBAU (Reihenfolge)

Alles liegt in `.page-wrapper` (Hintergrund: Kompassrosen-Muster als SVG-data-URI im CSS).

1. `<header class="page-header">` — Titel, `.header-meta` (Expeditionsbeginn, Letzte Expedition `#hdr-last`, Gültig bis, Expediteure, Entdeckte Museen/Ausflugsziele `#hdr-count`), zwei Kompassrosen als Inline-`<svg>`
2. Sektion „Expeditions-Pässe“ — `.pass-holders` mit zwei `.pass-card` (Anon 1, Anon 2)
3. Sektion „Expeditions-Bilanz“, enthält drei Blöcke:
   - `.stats-grid` — 6 `.stat-card` (Bisher gespart, Break-Even, Netto-Ersparnis, Museen besucht = verschiedene Museen mit Besuchszahl in der Unterzeile, Verbleibende Tage, Ø Ersparnis/Besuch)
   - `.map-section` mit `#expedition-map` — Leaflet-Karte
   - `.thermo-section` — Break-Even-Thermometer (0–2.500 €) mit Skala, Röhre, Bulb und Info-Panel
4. Sektion „Expeditions-Tagebuch“ — `.visit-log` mit `.visit-card.swiss|.france|.germany` (neueste zuerst); letzte Karte ist der Expeditionsstart (Kommentar `<!-- EINTRAG START: Museumspässe erworben -->`, kein Besuch)
5. `.info-grid` — 4 `.info-card` (Was ist inbegriffen, Nicht inbegriffen, Wichtige Regeln, Preise)
6. Sektion „Alle Museums-PASS Museen“ — `.museum-grid` mit Untersektionen Besucht, Schweiz, Deutschland, Frankreich
7. `#top20-section` — Top 20 nächste Ziele (`#top20-list`, JS-generiert aus dem DOM)
8. `<footer class="page-footer">` — Gültigkeitszeitraum, „Zuletzt aktualisiert“ (`#footer-updated`)
9. `<script>` (inline) — Datenquelle und Logik (siehe JAVASCRIPT-FUNKTIONEN)
10. `<script src="leaflet.js">` + `<script>` mit Leaflet-IIFE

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

## MUSEUM-KARTEN-DATENMODELL

```html
<div class="museum-item [visited|uninteressant]">
  <div class="museum-name"><span class="museum-flag">🇨🇭</span>Name</div>
  <div class="museum-city">Ort</div>
  <div class="museum-meta"><span class="museum-price">CHF 52 · 57 €</span><span class="museum-dist">📍 13km</span><a class="museum-web" href="URL" target="_blank" rel="noopener">🌐 website.ch</a></div>
</div>
```

- `.visited` = grüner Rahmen + Badge „✓ Besucht“; diese Karten erzeugt nur `renderVisitedList()` aus `VISITS`
- `.uninteressant` = ausgegraut + Badge „— Uninteressant“; schließt `.visited` aus
- `.museum-city` = nur Ortsname (ohne Land); `buildTop20()` vergleicht ihn für die Basel-Begrenzung mit `'Basel'`
- `.museum-price` = Preis für 2 Erw. + 2 Kinder. Formate: `CHF XX · YY €` (CH, umgerechnet × 1,10), `💶 XX €` (recherchiert), `💶 ~XX €*` (ca.-Wert), sonst Freitext (`kostenlos`, `💶 frei`, `💶 keine Infos` …)
- `.museum-dist` = gerundete Straßendistanz von der ausdrücklich als Dummy markierten Referenzadresse in Rheinfelden (Baden); private Koordinaten werden nicht dokumentiert

---

## LÄNDER-ABSCHNITTE

Die Abschnitte stehen ohne eigenen Wrapper direkt in `.museum-grid`, getrennt durch Kommentar-Marker (das Prüfskript nutzt diese Marker):

```html
<!-- ══ SCHWEIZ ══ -->
<div class="museum-section-header">🇨🇭 Schweiz <span class="museum-count">36 gelistet</span></div>
<div class="museum-price-note">* Regelpreise ohne Museums-PASS · 2 Erw. + 2 Kinder … · Angaben ca.</div>
<!-- .museum-item Karten -->
```

Marker: `<!-- ══ BESUCHT ══ -->` (Kopf `#visited-header`, Einträge aus `VISITS`), `<!-- ══ SCHWEIZ ══ -->`, `<!-- ══ DEUTSCHLAND ══ -->`, `<!-- ══ FRANKREICH ══ -->`. Der Zähler in `.museum-count` muss der Anzahl der `.museum-item` des Abschnitts entsprechen.

**Sortierung innerhalb jedes Landes:**
1. Top 5 → absteigend nach Preis (die 5 teuersten)
2. Restliche Museen → aufsteigend nach Distanz

---

## JAVASCRIPT-FUNKTIONEN

| Funktion/Block | Zweck |
|----------------|-------|
| `VISITS` (+ `PASS_COST`, `THERMO_MAX`) | **Einzige Wahrheitsquelle** aller Kennzahlen (Abschnitt DATENQUELLE); chronologisch aufsteigend, neuer Besuch = Eintrag am Ende |
| `escHtml()`, `fmtDate()`, `fmtDateLong()`, `fmtPct()` | Hilfsfunktionen: HTML-Escape, Datum `TT.MM.JJJJ`, Datum lang („15. November 2026“), Prozent mit Komma |
| `computeStats()` | Summe, Anzahl Besuche, Anzahl verschiedener Museen (`museums`), Netto, Rest bis Break-Even, Ø, Break-Even-Prozent und -Besuch, letzter Besuch |
| `renderStats()` | Header, Stat-Karten, Thermometer-Beschriftung, Info-Panel, Legende und Footer aus `computeStats()` füllen |
| `renderVisitedList()` | „Bereits besucht“-Einträge aus `VISITS` (ohne `repeat`) nach `#visited-header` einfügen, neueste zuerst |
| `buildTop20()` | Alle `.museum-item:not(.visited):not(.uninteressant)` aus dem DOM lesen, Preis in € parsen, sortieren, begrenzen |
| `renderTop20()` | Top-20-Liste in `#top20-list` schreiben |
| `updateThermometer()` | Füllhöhe + Farbverlauf von Quecksilber und Bulb setzen |
| `updateCountdown()` | Verbleibende Tage bis Pass-Ablauf (`#days-remaining`) |
| Leaflet-IIFE | Karte initialisieren, Pins aus `VISITS` setzen |

**Datenquelle (nach jedem Besuch einen Eintrag am Ende von `VISITS` ergänzen):**
```javascript
{ date: 'YYYY-MM-DD', flag: '🇫🇷', name: '…', place: '…', cityLabel: '…', savings: 50,
  priceLabel: '💶 50 €', dist: 42, url: 'https://…', lat: 47.85, lng: 7.28 }
```

Optionale Felder:
- `mapName` — kürzerer Name für das Karten-Popup (sonst `name`)
- `repeat: true` — Wiederholungsbesuch; gleicher `name` und gleiche `lat`/`lng` wie der Erstbesuch. Zählt in Ersparnis und Besuche, nicht in „Entdeckte Museen“, „Bereits besucht“ und Karten-Pins; das Popup des Erstbesuchs listet ihn mit

Alle Kennzahlen (Summe, Netto, Ø, Prozent, Zähler, Break-Even-Datum) werden zur Laufzeit daraus berechnet — nirgends von Hand pflegen. Aktuelle Werte: siehe `DATABASE.MD` (`savings_summary`) bzw. die Seite selbst. Konsistenz mit der Doku prüft `node tools/check-consistency.mjs`.

**Berechnungslogik:**
- Füllhöhe: `total / THERMO_MAX * 100` %
- Netto-Ersparnis: `max(0, total - PASS_COST)`
- Farbverlauf: rot (unter 258 €) / grün (ab 258 €) — `updateThermometer()` färbt Quecksilber und Bulb
- **Farbregel:** Quecksilber-Gradient bei 0 % (unten) == Bulb-Grundton, damit Bulb + Säule als ein Flüssigkeitskörper wirken
- Weicher Umschlag: `transition: background 0.6s ease` auf `.thermo-bulb` und `.thermo-mercury`
- Röhre: 500px hoch (mobil 360px)
- Break-Even-Marker: `bottom: 10,32%` (fest, 258/2500*100)

**Top-20-Logik (`buildTop20()`):**
- Distanz aus `.museum-dist` (Einträge ohne Distanz entfallen)
- Ersparnis aus `.museum-price`: `CHF XX · YY €` → YY, `💶 XX` → XX, `kostenlos` → 0, sonst unbekannt
- Sortierung: Distanz aufsteigend, bei Gleichstand Ersparnis absteigend
- Höchstens 10 Einträge mit Ort `Basel`, insgesamt 20

---

## LEAFLET-KARTE

**Implementierung:**
```html
<!-- Im <head> -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>

<!-- Im <body> (map-section) -->
<div id="expedition-map" style="height:420px;border-radius:4px;border:2px solid var(--leather);overflow:hidden;"></div>

<!-- Nach inline <script>, vor </body> -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script>
(function () {
  if (typeof L === 'undefined') { /* Fallback-Hinweis in #expedition-map */ return; }
  var map = L.map('expedition-map', { center: [47.95, 7.45], zoom: 8, scrollWheelZoom: false });
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { ... }).addTo(map);
  // Pins: VISITS.forEach (ohne repeat) → L.marker([lat, lng], { icon: pinIcon }).bindPopup(...)
})();
</script>
```

**Tile-Layer:** CartoDB Voyager — kein API-Key, kostenlos für nicht-kommerzielle Nutzung.
**Marker-Typen:**
- Rote Kreise (`border-radius:50%`, `background:#c0392b`) = besuchte Museen
- Goldene Raute (`transform:rotate(45deg)`, `background:#b8860b`) = Heimatbasis Rheinfelden

**Popup je Pin:** Flagge, `mapName`/`name`, Ort, Datum, Ersparnis; beim Break-Even-Besuch „Break-Even erreicht!“; Wiederholungsbesuche als Zusatzzeile „erneut TT.MM.JJJJ · XX € gespart“.

**Sicherheit/Robustheit:** Leaflet-CSS/JS mit SRI-Hash (`integrity`, `crossorigin`). Lädt Leaflet nicht, zeigt `#expedition-map` einen Fallback-Hinweis statt einer leeren Fläche.

**Koordinaten der Pins (WGS84):** stehen in `VISITS` (`lat`/`lng`, Quelle: offizielle Adresse/GPS-Angabe des Museums). Heimatbasis: Dummy-Pin Rheinfelden (DE) 47.5597 / 7.7959 (bewusst ungenau, Datenschutz).

**`scrollWheelZoom: false`** — verhindert, dass die Karte beim Seiten-Scrollen den Zoom übernimmt.

---

## BESUCHS-KARTEN-DATENMODELL

```html
<!-- EINTRAG: Museumsname -->
<div class="visit-card swiss|france|germany">
  <div class="visit-card-header">
    <div><div class="visit-museum-name">…</div><div>Adresse — Land</div></div>
    <div class="visit-badge france-badge">🇫🇷 &nbsp;14 € gespart</div>
  </div>
  <div class="visit-details">
    <!-- .visit-detail: 📅 Datum (lang), 👥 Besucher, 🗺️ Region, 📍 Distanz, 📊 Besucher/Jahr -->
  </div>
  <div class="visit-info"><!-- .vi-row mit .vi-label / .vi-desc, Web-Link --></div>
  <div class="personal-highlights"><div class="ph-title">✦ Persönliche Highlights</div><ul>…</ul></div>
  <div class="visit-savings-row"><!-- Regulärer Eintritt, Ersparnis --></div>
  <div class="visit-stamp"><div class="visit-stamp-text">…</div></div>
</div>
```

Das Prüfskript liest je Karte das Datum aus `📅` (Format wie `fmtDateLong()`) und die Ersparnis aus `.visit-badge` („XX € gespart“) und vergleicht beides mit `VISITS`.

---

## TECHNISCHE CONSTRAINTS

- Keine ES Modules — alles inline (außer Leaflet)
- Google Fonts können offline fehlen (Design-Approximation)
- Kompassrosen: im Header als Inline-`<svg>`, im Seitenhintergrund (`.page-wrapper`) als SVG-data-URI im CSS
- **Leaflet.js + CartoDB Tiles**: Karte benötigt Internetzugang — offline nicht verfügbar
- **CHF → EUR:** Einheitlich `Betrag × 1,10` (1 CHF = 1,10 EUR) überall im Projekt
