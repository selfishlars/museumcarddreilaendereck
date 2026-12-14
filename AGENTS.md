---
name: AGENTS.md
description: Project execution rules for AI agents, including coding standards, validation gates, operational constraints, and project-specific implementation behavior.
beschreibung: Verbindliche Ausführungsregeln für KI-Agenten im Projekt, inklusive Coding-Standards, Validierungsgates, operativer Einschränkungen und projektspezifischem Umsetzungsverhalten.
---

# AGENTS.md

**WICHTIG: LIES ZUERST [MEMORY.MD](./MEMORY.MD)!**

MEMORY.MD ist der Orchestrierungs-Hub dieses Projekts. Dort findest du: Kernregeln, Issue-Tracking-Verfahren, Doku-Routing, Pass-Daten und Thermometer-Berechnung.

---

## Projekt-Übersicht

- **Single File:** `index.html` — kein Build, kein Framework, keine Dependencies
- **Live:** https://museum.hertenbw.de (CNAME → GitHub Pages)
- **GitHub Pages:** https://selfishlars.github.io/museumcarddreilaendereck/
- **Deploy:** `git push` → GitHub Pages (~60s Verzögerung)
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
- **Leaflet.js 1.9.4** via unpkg CDN — `<script src>` am Ende, danach eigener `<script>` mit IIFE für die Karten-Init
- **OpenStreetMap-Standardkacheln** (`tile.openstreetmap.org`, kein API-Key; CARTO Voyager verlangt inzwischen einen Key, #34)
- **Google Fonts** via `@import` in CSS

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

**Besuchs-Karten:**
```html
<div class="visit-card swiss|france|germany">
  <!-- visit content -->
</div>
```

**Länder-Abschnitte:** erzeugt aus `COUNTRIES` (Code, Flagge, Name, Preis-Hinweis) — Reihenfolge Schweiz, Deutschland, Frankreich.

### JavaScript Konventionen

**Funktionen:**
- camelCase für Funktionsnamen: `function buildTop20()`, `function updateCountdown()`
- Funktionsdeklarationen im globalen Scope, Arrow-Functions nur innerhalb von Funktionen (Callbacks)
- Leaflet-IIFE in ES5-Stil (`var`, `function`)
- `const` für unveränderliche Werte, `let` für mutable

**Strings:**
- Template Literals für HTML-Generierung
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

### Neuen Besuch hinzufügen

Vollständige Checkliste: [MEMORY.MD](./MEMORY.MD). Kurzform:

1. Museum in `MUSEUMS` prüfen bzw. anlegen (`lat`/`lng` Pflicht für Besuche)
2. Eintrag am **Ende** von `VISITS` (`date`, `museumId`, `savings`) — Kennzahlen, Pins, Header, „Bereits besucht“ und Ländersektionen werden daraus berechnet
3. `<div class="visit-card …">` als erstes Kind in `.visit-log`
4. Doku aktualisieren (MEMORY.MD, DATABASE.MD, PERSOENLICHE-NOTIZEN.MD)
5. `node tools/check-consistency.mjs` muss grün sein

### Neues Museum / Preis ändern

Nur den Datensatz in `MUSEUMS` ändern (Preis mit `basis`, `source`, `asOf`), dann `node tools/check-consistency.mjs`.

### Preise

- Kinder unter 18 oft frei (CH, FR)
- Währungsumrechnung: **1 CHF = 1,10 EUR** / **1 EUR = ~0,91 CHF**
- ca.-Werte mit `~XX €*` markieren
- Ersparnis = was ohne Pass bezahlt worden wäre

---

## Dateien

| Datei | Zweck | In git? |
|-------|-------|---------|
| `index.html` | Die gesamte App | ✅ |
| `MEMORY.MD` | KI-Dokumentation | ✅ |
| `DATABASE.MD` | Pässe, Besuche, Bilanz, Konventionen (keine Museumsdaten) | ✅ |
| `CLAUDE.md` / `GEMINI.md` | Pointer auf MEMORY.MD (KI-Einstieg) | ✅ |
| `PERSOENLICHE-NOTIZEN.MD` | Erlebnisse je Besuch | ✅ |
| `tools/check-consistency.mjs` | Konsistenzprüfung index.html ↔ Doku | ✅ |
| `.doku-check` | Ausnahmen für `doku-check` | ✅ |
| `.claude/` | Claude Code Config | ❌ (gitignored) |

---

## Gotchas

- **Keine ES Modules** — alles inline (außer Leaflet via CDN)
- **Google Fonts** können offline fehlen (Design-Approximation nötig)
- **Leaflet-Karte** benötigt Internetzugang (CDN + Tile-Server) — offline nicht verfügbar
- **Kompassrosen:** im Header als Inline-`<svg>`, im Seitenhintergrund (`.page-wrapper`) als SVG-data-URI im CSS
- **Thermometer-Skala**: `THERMO_MAX = 600`, Skala/Marker erzeugt `updateThermometer()` — keine festen Prozentwerte setzen
- **CHF-Wechselkurs**: 1 CHF = 1,10 EUR (einheitlich, in MEMORY.MD und DATABASE.MD dokumentiert)
- **Neue Besuche in Leaflet-Karte**: Pins entstehen automatisch aus `lat`/`lng` des Museums in `MUSEUMS`

## PFLEGE-REGELN DES PROJEKTS

Allgemeine Regeln (Pflichtlektüre, Vor-Commit-Prüfung) stehen im Regelwerk `~/Projects/werkzeugkiste/REGELWERK.MD`; hier bleibt das Projektspezifische (Update-Matrix, Inventar, Besonderheiten).
---

## DATEI-INVENTAR MIT UPDATEPFLICHTEN

| Datei | Update-Pflicht | Trigger |
|-------|---------------|---------|
| `MEMORY.MD` | IMMER bei größeren Änderungen | Neuer Besuch, Bilanz-Update, Issue-Tracking-Änderung |
| `AGENTS.md` | Bei Änderung von Coding-Konventionen | Tech-Stack-Änderung, neue Regeln |
| `docs/adm/ARCHITEKTUR.MD` | Bei Architektur-Änderungen | Neue Sektionen in index.html, JS-Änderungen |
| `docs/adm/INFRASTRUKTUR.MD` | Bei Infra-/MCP-Änderungen | Neuer MCP-Server, Deploy-Änderung |
| `docs/adm/MCP-INFOS.MD` | Bei MCP-Status-Änderungen | Install/Remove/Update eines MCP |
| `docs/usr/APP-NAVIGATION.MD` | Bei UI-Änderungen | Neue Sektion, Layout-Änderung |
| `docs/usr/ADMIN-BEREICH.MD` | Bei Pflege-Prozess-Änderungen | Neue Checklisten-Schritte |
| `DATABASE.MD` | Bei neuem Besuch | visits, `savings_summary`, Datenstand |
| `DOKU-ARCHITEKTUR.MD` | Bei Struktur-Änderungen | Neue Dateien hinzugefügt |
| `tools/check-consistency.mjs` | Bei neuen Kennzahlen/Doku-Feldern/Datenfeldern | Neues Feld in `MUSEUMS`/`VISITS`, neue Tabelle/Kennzahl |

---

## UPDATE-MATRIX

| Wenn X geändert wird… | …dann diese Dateien aktualisieren |
|-----------------------|----------------------------------|
| Neuer Museum-Besuch | index.html (`MUSEUMS`, `VISITS`, Tagebuch-Karte), MEMORY.MD (Bilanz, Protokoll), DATABASE.MD (visits + `savings_summary`), PERSOENLICHE-NOTIZEN.MD |
| Neues Museum / Preis | index.html (`MUSEUMS`) |
| Kennzahlen/Thermometer | `VISITS` + `MUSEUMS` in index.html (einzige Quelle), MEMORY.MD (Bilanz), DATABASE.MD (`savings_summary`) — Abgleich per `tools/check-consistency.mjs` |
| MCP-Server | docs/adm/INFRASTRUKTUR.MD, docs/adm/MCP-INFOS.MD |
| Neue Doku-Datei | DOKU-ARCHITEKTUR.MD, MEMORY.MD (Routing-Tabelle) |
| Issue-Tracking-Wechsel | MEMORY.MD, `~/Projects/werkzeugkiste/REGELWERK.MD`, DOKU-ARCHITEKTUR.MD |

---

## PRE-COMMIT/PRE-PUSH CHECKLISTE

Vor jedem `git commit` bzw. `git push`:

- [ ] `git fetch` — Arbeitsstand ist nicht hinter `origin/main`
- [ ] `node tools/check-consistency.mjs` läuft grün
- [ ] MEMORY.MD ist aktuell (Bilanz, Routing, Kernregeln)
- [ ] Keine echten Namen in geänderten Dateien
- [ ] Keine Secrets / Credentials in versionierten Dateien
- [ ] Zugangsdaten nur in 1Password, nie im Repo
- [ ] Geänderte Doku-Dateien sind in DOKU-ARCHITEKTUR.MD referenziert
- [ ] Issue in GitHub mit `ergebnis:erledigt` geschlossen

---

## GROSSE vs. KLEINE ÄNDERUNG

**Groß** (Issue-Tracking-Verfahren, Pflichtstruktur, Sicherheitsregeln, Infra-Prozess ändern sich):
→ MEMORY.MD + `~/Projects/werkzeugkiste/REGELWERK.MD` lesen, danach alle betroffenen Dateien updaten.

**Klein** (einzelner Besuch, Preis, Museum):
→ Index-Checkliste in MEMORY.MD abarbeiten reicht.


## ARBEITSSTAND

**Schritt 0:** `git fetch` und den lokalen Stand mit `origin/main` vergleichen (`git status -sb`); bei Rückstand zuerst `git pull --ff-only`.
Vor jedem Commit: `node tools/check-consistency.mjs` (muss grün sein).
