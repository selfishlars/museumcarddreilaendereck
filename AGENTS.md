---
name: AGENTS.md
description: Project execution rules for AI agents, including coding standards, validation gates, operational constraints, and project-specific implementation behavior.
beschreibung: Verbindliche Ausführungsregeln für KI-Agenten im Projekt, inklusive Coding-Standards, Validierungsgates, operativer Einschränkungen und projektspezifischem Umsetzungsverhalten.
---

# AGENTS.md

**WICHTIG: LIES ZUERST [MEMORY.MD](./MEMORY.MD)!**

MEMORY.MD ist der Einstieg dieses Projekts: Kernregeln, Issue-Tracking, Doku-Routing, Pass-Daten.

---

## Projekt-Übersicht

- **Eine Seite:** `index.html` plus `vendor/` (Schriften, Leaflet) — kein Build, kein Framework, kein npm
- **Live:** https://museum.hertenbw.de (CNAME → GitHub Pages)
- **GitHub Pages:** https://selfishlars.github.io/museumcarddreilaendereck/
- **Deploy:** `git push` → GitHub Pages (~60 s Verzögerung)
- **Sprache:** Deutsch für UI/Labels, Englisch für Code

---

## Build / Lint / Test Commands

**Es gibt KEIN Build-System und KEIN npm.** Einzige Automatisierung: das abhängigkeitsfreie Prüfskript `tools/check-consistency.mjs`.

```bash
# Lokal testen (Server im Projektordner, dann http://localhost:8000)
python3 -m http.server 8000

# Konsistenz prüfen (Pflicht vor Commit)
node tools/check-consistency.mjs
```

- Keine Linting-Regeln konfiguriert
- Konsistenzprüfung: `node tools/check-consistency.mjs` (vor jedem Commit, Exit-Code 1 bei Abweichung)
- Darstellung im Browser testen (lokaler Server, `file://` ist im Playwright-MCP gesperrt)

---

## Code Style Guidelines

### Allgemein

- **Kein Framework** — reines HTML/CSS/JS in einer Datei
- **CSS inline** im `<style>` Block
- **JavaScript inline** im ersten `<script>` Block: Datenquelle `MUSEUMS` + `VISITS` und alle Funktionen (Übersicht: `docs/adm/ARCHITEKTUR.MD`)
- **Leaflet.js 1.9.4** lokal aus `vendor/leaflet/` (mit SRI) — `<script src>` am Ende, danach eigener `<script>` mit IIFE für die Karten-Init
- **OpenStreetMap-Standardkacheln** (`tile.openstreetmap.org`, kein API-Key)
- **Schriften** lokal aus `vendor/fonts/fonts.css`; nie von Google oder anderen CDNs laden (DSGVO)
- **Pass-Daten** nur über `PASS_START`, `PASS_END`, `PASS_COST`; im HTML Platzhalter `<span data-pass="…">`, gefüllt von `renderPassDates()`

### CSS Konventionen

**Variablen (`:root`):**
```css
:root {
  --parchment: #f4e8c1;
  --parchment-dark: #e8d5a3;
  --ink: #2c1810;
  --gold: #b8860b;
  --rust: #8b3a2a;
  --forest: #2d4a2d;
  --leather: #6b3a2a;
  /* vollständige Liste: docs/adm/ARCHITEKTUR.MD */
}
```

**Kommentar-Separatoren:**
```css
/* ═══════════════════════════════════
   SECTION NAME
   ═══════════════════════════════════ */
```

**BEM-artige Klassen:**
- `.section`, `.section-title`, `.section-title .icon`
- `.museum-item`, `.museum-grid`, `.museum-name`, `.museum-price`, `.museum-section-header`, `.museum-count`
- `.visit-card`, `.visit-card.swiss`, `.visit-card.france`, `.visit-card.germany`
- `.stats-grid`, `.stat-card`, `.stat-value`, `.stat-label`, `.stat-sub`

### HTML Konventionen

**Museumsdaten:** Keine handgeschriebenen `museum-item`-Karten. Jedes Museum ist ein Datensatz im Array `MUSEUMS` (Schema: `docs/adm/ARCHITEKTUR.MD`); `renderMuseumGrid()` erzeugt daraus „Bereits besucht“ und die Ländersektionen mit Zähler und Sortierung. Das Prüfskript schlägt fehl, wenn `museum-item`-Karten im HTML stehen.

```javascript
{ id: 'CH-004', flag: '🇨🇭', name: 'Kunstmuseum Basel', city: 'Basel', dist: 18, url: 'https://www.kunstmuseumbasel.ch',
  price: { amount: 52, currency: 'CHF', eur: 57 } }   // optional im Preis: approx, basis, source, asOf
```

- `city` = nur Ortsname (ohne Land); die Top-20-Liste begrenzt Einträge mit Ort `Basel`
- Status „besucht“ ergibt sich aus `VISITS` (`museumId`), nie im Datensatz setzen
- `status: 'uninteressant'` = bewusst ausgeschlossen (ausgegraut, nicht in Top 20); nie bei besuchten Museen

**Darstellung (erzeugt):**

| Klasse | Badge | Bedeutung |
|--------|-------|-----------|
| *(keine)* | — | Nicht besucht, noch nicht bewertet |
| `visited` | `✓ Besucht` (grün) | Besucht — nur unter „Bereits besucht“ |
| `uninteressant` | `— Uninteressant` (grau) | `status: 'uninteressant'` |

**Tagebuch-Karten:** Keine handgeschriebenen `visit-card`-Karten. `visitLogHtml()` erzeugt sie aus `VISITS` und `MUSEUMS` (Felder: `docs/adm/ARCHITEKTUR.MD`, „DATENMODELL BESUCHE“). Freitexte laufen durch `escHtml()`; Hervorhebung nur per `**…**`.

**Länder-Abschnitte:** erzeugt aus `COUNTRIES` (Code, Flagge, Name, Preis-Hinweis) — Reihenfolge Schweiz, Deutschland, Frankreich.

### JavaScript Konventionen

**Funktionen:**
- camelCase für Funktionsnamen: `function buildTop20()`, `function updateCountdown()`
- Funktionsdeklarationen im globalen Scope, Arrow-Functions nur innerhalb von Funktionen (Callbacks)
- Leaflet-IIFE in ES5-Stil (`var`, `function`)
- `const` für unveränderliche Werte, `let` für mutable

**Strings:**
- HTML-Generierung per Template Literal oder String-Verkettung; Freitexte immer durch `escHtml()`
- Einfache Quotes für Strings: `'text'`

**DOM-Zugriff:**
- `document.getElementById()` für einzelne Elemente
- `document.querySelectorAll()` für Listen
- Immer auf `null` prüfen: `if (el) { ... }`

**Escape-Funktion** (global, für alle aus Daten erzeugten HTML-Teile):
```javascript
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
```

### Datenschutz

- **KEINE echten Namen** im Code
- Anonymisierte Bezeichner: `Anon 1`, `Anon 2`, `Kind 1`, `Kind 2`
- Keine Adressen, Telefonnummern oder persönliche Daten

---

## Typische Änderungen

- **Neuer Besuch, neues Museum, Preis ändern, „uninteressant“ markieren:** `docs/usr/ADMIN-BEREICH.MD`
- **Preis- und Ersparnis-Regeln** (Familienticket, Kinder frei, CHF-Kurs, `approx: true`): `DATABASE.MD` (Abschnitt „Konventionen“)
- **Technische Randbedingungen** (externe Abhängigkeiten, Kompassrosen, Thermometer, Karte): `docs/adm/ARCHITEKTUR.MD`
- **Datei-Inventar und Update-Matrix:** `DOKU-ARCHITEKTUR.MD`

---

## Vor Commit/Push (Projektzusatz)

Zuerst die Checkliste im Regelwerk `~/Projects/werkzeugkiste/REGELWERK.MD` (Abschnitt 5), dann:

- [ ] `git fetch` und `git status -sb` — nicht hinter `origin/main` (sonst `git pull --ff-only`)
- [ ] `node tools/check-consistency.mjs` läuft grün
- [ ] Betroffene Dateien laut Update-Matrix (`DOKU-ARCHITEKTUR.MD`) nachgezogen
- [ ] Issue mit Ergebnis kommentiert, `ergebnis:erledigt` gesetzt, geschlossen
