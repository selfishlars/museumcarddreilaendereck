---
name: MEMORY.MD
description: Central orchestration and routing hub for the entire project documentation. Defines the active issue-tracking method (GitHub Issues), project goal, document-routing entry points, and mandatory operating rules for AI sessions.
beschreibung: Zentrale Orchestrierungs- und Routing-Datei der gesamten Projektdokumentation. Definiert das aktive Issue-Tracking-Verfahren (GitHub Issues), das Projekt-Zielbild, Doku-Routing-Einstiegspunkte und verbindliche Betriebsregeln für KI-Sessions.
---

# MEMORY.MD — Museums-PASS Dreiländereck Logbuch

> **PFLICHTLEKTÜRE:** Bei Initialisierung, vor/nach größeren Änderungen, vor Commit/Push und wiederholt während längerer Umsetzungsphasen.
> **Konsolidierte Regel:** Vor jedem Commit/Push die Checkliste in `~/Projects/werkzeugkiste/REGELWERK.MD` (Abschnitt 5) abarbeiten.

---

## PROJEKT-ZIELBILD

Persönliches Logbuch zur Verfolgung der Museums-PASS Musées Nutzung. Zwei anonyme Erwachsene mit zwei Kindern tracken Besuche, Ersparnisse und den Break-Even ihres Museums-PASS. Technisch: eine einzelne statische `index.html`, gehostet via GitHub Pages.

---

## ISSUE-TRACKING

| Feld | Wert |
|------|------|
| Verfahren | GitHub Issues — Regeln: `~/Projects/werkzeugkiste/REGELWERK.MD` (Abschnitt 4) |
| ISSUE_PREFIX | `MUSEUM` |
| Tracking-ID-Schema | `MUSEUM-ISSUE-0001`, `MUSEUM-ISSUE-0002`, … |
| GitHub Repo | https://github.com/selfishlars/museumcarddreilaendereck |
| Labels | status:offen, status:in_bearbeitung, status:blockiert, ergebnis:erledigt, ergebnis:verworfen, prio:P0–P3, type:bug/feature/refactor/chore |

---

## DOKU-ROUTING

| Datei | Zweck |
|-------|-------|
| `MEMORY.MD` | Diese Datei — Orchestrierung, Routing, Kernregeln |
| `DOKU-ARCHITEKTUR.MD` | Übersicht aller Doku-Dateien und deren Zusammenspiel |
| `AGENTS.md` | Coding-Conventions und Agent-Ausführungsregeln |
| `docs/adm/ARCHITEKTUR.MD` | Technische Architektur der index.html |
| `docs/adm/INFRASTRUKTUR.MD` | Infrastruktur, Deployment, MCP-Setup |
| `docs/adm/MCP-INFOS.MD` | MCP-Fähigkeitskatalog und Status |
| `docs/usr/APP-NAVIGATION.MD` | Nutzerorientierte Navigation und Seitenaufbau |
| `docs/usr/ADMIN-BEREICH.MD` | Admin-Aktionen und Pflegeanleitung |
| `DATABASE.MD` | Strukturierte Datenbasis (Pässe, Besuche, Bilanz, Konventionen); Museumsdaten nur in `index.html` |
| `PERSOENLICHE-NOTIZEN.MD` | Tagebuch-Gedächtnis: persönliche Erlebnisse, Highlights und Erinnerungen je Museumsbesuch |
| `tools/check-consistency.mjs` | Konsistenzprüfung `index.html` ↔ Doku (`node tools/check-consistency.mjs`) — vor jedem Commit |

---

## KERNREGELN

1. **Sprache:** IMMER Deutsch für Ausgaben und Erklärungen. Code-Bezeichner bleiben englisch.
2. **Datenschutz:** Keine echten Namen. Nur: Anon 1, Anon 2, Kind 1, Kind 2.
3. **Secrets:** Keine Credentials in versionierten Dateien. Zugangsdaten aus 1Password (`~/Projects/werkzeugkiste/docs/1PASSWORD-ZUGRIFF.MD`).
4. **Dateiformat:** Standard-Dateinamen in GROSSSCHREIBUNG (`DOKU-FORMAT.MD` der Werkzeugkiste).
5. **Single File:** Die gesamte App ist `index.html` — kein Build, kein Framework.
6. **Datenquelle:** Einzige Quelle sind die Arrays `MUSEUMS` (ein Datensatz je Museum) und `VISITS` (Besuche, verweisen per `museumId`) in `index.html` — Stat-Karten, Thermometer, Header, Museumsliste (Ländersektionen, Zähler, Sortierung, „Bereits besucht“), Top 20 und Pins werden daraus berechnet (nicht von Hand pflegen). Nach jeder Änderung `node tools/check-consistency.mjs` ausführen.
7. **Thermometer-Skala:** `THERMO_MAX = 600` € (realistisches Jahresziel); Skala, Teilstriche und Break-Even-Marker erzeugt `updateThermometer()` — keine festen Prozentwerte im CSS/HTML.

---

## MCP UND ZUGÄNGE

- MCP-Server und Status: [docs/adm/MCP-INFOS.MD](./docs/adm/MCP-INFOS.MD)
- Keine projektspezifischen SSH-Verbindungen. GitHub-Zugriff über `gh`.

---

## PROJEKT-DETAILS

### Pass-Daten

| Feld | Wert |
|------|------|
| Kaufdatum | 07.03.2026 |
| Gültig bis | 07.03.2027 |
| Anzahl Pässe | 2 (Anon 1 + Anon 2) |
| Preis/Pass | 129 € |
| Gesamtinvestition | 258 € |
| Break-Even | 258 € Gesamtersparnis |
| Reisende | Anon 1, Anon 2, Kind 1 (älter), Kind 2 (jünger) |
| Heimatbasis | Rheinfelden (Baden), Deutschland |
| GitHub Repo | https://github.com/selfishlars/museumcarddreilaendereck |
| Live-URL | https://museum.hertenbw.de (CNAME → GitHub Pages) |
| GitHub Pages | https://selfishlars.github.io/museumcarddreilaendereck/ |

**Datenschutz:** Echte Namen entfernt. Nie echte Namen in den Code.

---

### Aktuelle Bilanz

| | Wert |
|--|------|
| Bisher gespart | ~477 € |
| Château HK | 28 € (2×14€, Kinder unter 18 frei) |
| Château HK (erneut, 15.11.2026) | 14 € (1×14€, nur Anon 2) |
| Cité du Train Mulhouse | 48 € (Pass Famille 2 Erw. + 2 Kinder) |
| Papiermühle Basel | 56 CHF ≈ 62 € (1 CHF = 1,10 EUR) |
| Museum.BL Liestal | 16 CHF ≈ 18 € (1 CHF = 1,10 EUR) |
| Antikenmuseum Basel | 24 CHF ≈ 26 € (1 CHF = 1,10 EUR) |
| Schloss Lenzburg | 35 CHF ≈ 39 € (Familienticket A, 1 CHF = 1,10 EUR) |
| MUKS Riehen | 28 CHF ≈ 31 € (2×14 CHF, Kinder bis 16 frei) |
| Fondation Beyeler | 50 CHF ≈ 55 € (2×25 CHF, unter 25 J. frei) |
| Zoo Mulhouse | 66 € (Tribu-Ticket für 2 Erw. + 2 Kinder unter 16) |
| Écomusée d'Alsace | 50 € (Familienticket 2 Erw. + 2 Kinder) |
| Museum Tinguely | 36 CHF ≈ 40 € (2×18 CHF, Kinder unter 16 frei) |
| Noch bis Break-Even | **0 € — BREAK-EVEN ERREICHT am 19.07.2026! (477 € > 258 €)** |
| Netto-Ersparnis | ~219 € (477 € Gesamtersparnis − 258 € Passkosten) |
| Besuche | 12 |
| Ø Ersparnis/Besuch | ~40 € |
| Thermometer-Skala | 0–600 € (wächst bei Überschreitung in 100-€-Schritten mit) |

**⚠️ WICHTIG: Thermometer-Berechnung nach JEDEM Besuch überprüfen!**

**Währungsumrechnung:** 1 CHF = 1,10 EUR / 1 EUR = ~0,91 CHF

**Thermometer-Aufbau:**
- Kugel (Bulb) = Basis (0 €) — wird via JS dynamisch mit eingefärbt (rot/grün, passend zum Quecksilber)
- Röhrchen (Tube) = 500px Höhe (mobil 360px), Skala 0 € (unten) bis Skalenende (oben), Beschriftung alle 100 €
- Skalenende = `thermoScaleMax(total)` = max(600 €, Ersparnis auf 100 € aufgerundet)
- Break-Even-Marker = 258 € / Skalenende (bei 600 €: 43%), von JS gesetzt

**Füllstandsberechnung:**
- `mercury height %` = `Gesamtersparnis / Skalenende * 100` (z.B. 477/600 = 79,5%)
- Break-Even-Fortschritt (Header) = `Gesamtersparnis / 258 * 100` (z.B. 477/258 = 184,88%)
- Netto-Ersparnis = `max(0, Gesamtersparnis - 258)` (z.B. 477 - 258 = 219 €)

**Farbverlauf (dynamisch via JavaScript, Bulb + Quecksilber):**
- Unter Break-Even: Bulb dunkelrot; Quecksilber dunkelrot (unten) → orange → hellrot (oben)
- Über Break-Even: Bulb dunkelgrün; Quecksilber dunkelgrün (unten) → hellgrün (oben)
- **Regel:** Quecksilber-Farbe bei 0% == Bulb-Grundton → Bulb und Säule wirken als ein Flüssigkeitskörper

---

### Besuchsprotokoll

Neueste zuerst.

#### Besuch 12: Cité du Train — Patrimoine SNCF
- **Datum:** 13.12.2026
- **Ort:** Cité du Train, 2 rue Alfred de Glehn, 68200 Mulhouse, Haut-Rhin, Elsass, Frankreich
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2
- **Regulärer Eintritt (2026):** Pass Famille (max. 2 Erw. + Kinder 4–17 J., 4 Personen) 48 € (einzeln: Erw. 16 €, Kind 12 € = 56 €)
- **Ersparnis:** **48 €** (günstigste reguläre Variante)
- **Besucherzahl:** 123.242 im Jahr 2025 (Mulhouse Alsace Agglomération)
- **Highlights:** Große Dampflokomotiven; Miniatur- bzw. Modelleisenbahn; Erste-Klasse-Speisewagen
- **Homepage:** https://www.citedutrain.com

#### Besuch 11: Château du Haut-Kœnigsbourg (Wiederholungsbesuch)
- **Datum:** 15.11.2026
- **Ort:** Château du Haut-Kœnigsbourg, 67600 Orschwiller, Elsass, Frankreich
- **Besucher:** Anon 2
- **Regulärer Eintritt:** 14 € / Erw. (unverändert)
- **Ersparnis:** **14 €**
- **Highlights:** Wunderschönes Wetter, dazu passend tolle, weite Aussicht über das Elsass
- **Homepage:** https://www.haut-koenigsbourg.fr

#### Besuch 10: Museum Tinguely
- **Datum:** 27.09.2026
- **Ort:** Museum Tinguely, Paul Sacher-Anlage 2, 4002 Basel, Kanton Basel-Stadt, Schweiz
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2
- **Regulärer Eintritt:** 2 Erw. = 36 CHF (2×18 CHF), Kinder unter 16 frei
- **Ersparnis:** **36 CHF ≈ 40 €**
- **Highlights:** Brunnen vor dem Museum; Kind 2: große begehbare Maschine mit Treppen und Leitern; Anon 1: sonniges Rheinufer (Füße ins Wasser)
- **Homepage:** https://www.tinguely.ch

#### Besuch 9: Écomusée d'Alsace
- **Datum:** 20.09.2026
- **Ort:** Écomusée d'Alsace, Chemin du Grosswald, 68190 Ungersheim, Haut-Rhin, Elsass, Frankreich
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2
- **Regulärer Eintritt (Saison 2026):** Familienticket 2 Erw. + 2 Kinder = 50 € (einzeln: Erw. 16,50 €, Kind 4–17 J. 11 € = 55 €)
- **Ersparnis:** **50 €** (günstigste reguläre Variante)
- **Besucherzahl:** 190.858 im Jahr 2024 (L'Alsace)
- **Highlights:** Leckere Picknick-Pause; Burgturm (Kind 2 und das Plumpsklo); botanische Gestaltung der Anlage; Tierhaltung
- **Homepage:** https://www.ecomusee.alsace

#### Besuch 8: Parc Zoologique & Botanique de Mulhouse
- **Datum:** 08.08.2026
- **Ort:** 111 avenue de la 1ère Division Blindée, 68100 Mulhouse, Elsass, Frankreich
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2; zusätzliche Begleitung: Oma und Opa
- **Regulärer Eintritt:** Tribu-Ticket für 2 Erwachsene + 2 Kinder unter 16 = 66 €; Begleitung nicht in die Ersparnis eingerechnet
- **Ersparnis:** **66 €**
- **Besucherzahl:** 326.560 im Jahr 2025 (Mulhouse Alsace Agglomération)
- **Highlights:** Tolles gemeinsames Picknick mit Oma und Opa; Streichelzoo für die Kinder; die beiden Wölfe aus nächster Nähe für Anon 1 und Anon 2
- **Homepage:** https://www.zoo-mulhouse.com

#### Besuch 7: Fondation Beyeler 🏆 BREAK-EVEN
- **Datum:** 19.07.2026 (2. Museum am selben Tag, direkt nach dem MUKS)
- **Ort:** Fondation Beyeler, Baselstrasse 101, 4125 Riehen, Kanton Basel-Stadt, Schweiz
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2
- **Regulärer Eintritt:** 2 Erw. = 50 CHF (25 CHF/Erw.), unter 25 J. frei
- **Ersparnis:** **50 CHF ≈ 55 €**
- **Highlight:** Vorgarten, Monet-Bilder, moderne Kunstinstallationen (Kinder!), die hohen ästhetischen Räume
- **Meilenstein:** 🏆 **Break-Even erreicht — 259 € Gesamtersparnis übersteigt die 258 € Pass-Investition!**
- **Homepage:** https://www.fondationbeyeler.ch

#### Besuch 6: MUKS — Museum Kultur & Spiel Riehen
- **Datum:** 19.07.2026
- **Ort:** MUKS, Baselstrasse 34, 4125 Riehen, Kanton Basel-Stadt, Schweiz
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2
- **Regulärer Eintritt:** 2 Erw. = 28 CHF (14 CHF/Erw.), Kinder bis 16 frei — Preis vor Ort bestätigt (recherchierte museums.ch-Angabe von 10 CHF war veraltet)
- **Ersparnis:** **28 CHF ≈ 31 €**
- **Highlight:** Kamelreiten mit wechselndem Hintergrund, Schatten-Theater-Installation
- **Einschätzung:** Klein aber fein, sehr interaktiv; schattiger Innenhof ideal für Picknick
- **Homepage:** https://www.muks.ch

#### Besuch 5: Schloss Lenzburg
- **Datum:** 21.06.2026
- **Ort:** Schloss Lenzburg, 5600 Lenzburg, Kanton Aargau, Schweiz
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2 + 2 Gastkinder (befreundete Familie, gratis dank Pässen)
- **Regulärer Eintritt:** Erw. CHF 14, Kind (4–16 J.) CHF 8, Familienticket A (2 Erw. + max. 5 Kinder) CHF 35
- **Ersparnis:** **35 CHF ≈ 39 €** (nur eigene Familie gerechnet, Familienticket A)
- **Highlight:** Wunderschöner Ausblick, tolle Schlossanlage, interaktive Anlage
- **Einschätzung:** Sehr familienfreundlich; Ärgernis: penible Mitarbeiterin verbot Wasserspritzpistolen am superheißen Sommertag
- **Homepage:** https://www.schloss-lenzburg.ch

#### Besuch 4: Antikenmuseum Basel und Sammlung Ludwig
- **Datum:** 26.04.2026
- **Ort:** St. Alban-Graben 5, 4051 Basel, Kanton Basel-Stadt, Schweiz
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2
- **Regulärer Eintritt:** 2 Erw. = 24 CHF, Kinder unter 13 frei
- **Ersparnis:** **24 CHF ≈ 26 €**
- **Highlight:** Ägypten-Ausstellung (Mumien, Sarkophage)
- **Einschätzung:** Wenig kindergerecht, kaum Interaktivität — eher für Erwachsene
- **Homepage:** https://www.antikenmuseumbasel.ch

#### Besuch 3: Museum.BL
- **Datum:** 12.04.2026
- **Ort:** Museum.BL, Zeughausplatz 28, 4410 Liestal, Schweiz
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2
- **Regulärer Eintritt:** 2 Erw. = 16 CHF, Kinder frei
- **Ersparnis:** **16 CHF ≈ 18 €**
- **Homepage:** https://museum.bl.ch

#### Besuch 2: Basler Papiermühle
- **Datum:** 22.03.2026
- **Ort:** Basler Papiermühle, St. Alban-Tal 37, 4052 Basel, Schweiz
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2
- **Regulärer Eintritt:** 2 Erw. + 2 Kinder = 56 CHF ≈ 62 € (1 CHF = 1,10 EUR)
- **Ersparnis:** **56 CHF ≈ 62 €**
- **Homepage:** https://www.papiermuseum.ch

#### Besuch 1: Château du Haut-Kœnigsbourg
- **Datum:** 07.03.2026
- **Ort:** Château du Haut-Kœnigsbourg, 67600 Orschwiller, Elsass, Frankreich
- **Besucher:** Anon 1, Anon 2, Kind 1, Kind 2
- **Regulärer Eintritt:** 14 € / Erw., Kinder unter 18 frei
- **Ersparnis:** 2 × 14 € = **28 €**
- **Homepage:** https://www.haut-koenigsbourg.fr

---

### Museum-Liste

- Alle Museumsdaten stehen im Array `MUSEUMS` in `index.html` (Aufbau: `docs/adm/ARCHITEKTUR.MD`); Zähler, Sortierung und Status „besucht“ berechnet die Seite
- **Sortierung je Land:** Top 5 nach Preis (absteigend), Rest nach Distanz (aufsteigend)
- **Neues Museum:** Datensatz in `MUSEUMS` ergänzen (freie ID `CH-|DE-|FR-NNN`), Preis mit `basis`, `source`, `asOf`
- **Uninteressant:** `status: 'uninteressant'` im Datensatz

---

### Neuen Besuch hinzufügen (Checkliste)

0. **Arbeitsstand prüfen:** `git fetch` und mit `origin/main` vergleichen (ggf. `git pull --ff-only`), bevor irgendetwas geändert wird
1. **Museum in `MUSEUMS`** (`index.html`, Abschnitt „DATENQUELLE"): Datensatz suchen oder neu anlegen; für Besuche Pflicht: `lat`/`lng` (offizielle Adresse), Preis prüfen; optional `mapName` für einen kürzeren Namen im Karten-Popup
2. **`VISITS`-Eintrag** am **Ende** des Arrays: `date`, `museumId`, `savings` (ganzzahlig €, CHF × 1,10 gerundet). **Wiederholungsbesuch:** gleiche `museumId` plus `repeat: true` — zählt in Ersparnis und Besuche, aber nicht in „Entdeckte Museen“, „Bereits besucht“ und Karten-Pins (Popup des Erstbesuchs zeigt ihn mit). Daraus werden **automatisch** erzeugt: die Stat-Karten (außer „Verbleibende Tage“, die aus dem Ablaufdatum berechnet wird), Thermometer (Füllhöhe, Bulb-Label, Info-Panel inkl. Besuche, Prozent, Fußzeile), Header („Letzte Expedition", „Entdeckte Museen"), Footer-Datum, „Bereits besucht"-Eintrag (Museum verschwindet aus seiner Ländersektion), Leaflet-Pin
3. Neues `<div class="visit-card swiss|france|germany">` als **erstes** Kind in `.visit-log` (neueste Einträge oben)
4. **`📊 Besucher/Jahr` recherchieren** und im visit-detail eintragen (Pflichtfeld!)
5. **Thermometer** passt sich selbst an (Skala, Marker) — nichts von Hand setzen
6. MEMORY.MD (Bilanz-Tabelle, Besuchsprotokoll), DATABASE.MD (visits-Tabelle mit `museum_id`, `savings_summary`-Tabelle und Zeile „Datenstand Besuche“!) und PERSOENLICHE-NOTIZEN.MD aktualisieren
7. **`node tools/check-consistency.mjs` ausführen — muss grün sein**
8. GitHub Issue mit `ergebnis:erledigt` schließen

## WERKZEUGE UND NEXTCLOUD

- Regelwerk und Werkzeuge: `~/Projects/werkzeugkiste/README.MD` (Regelwerk `REGELWERK.MD`; Befehle `nc-task`, `nc-wiki`, `nc-deck`)
- Nextcloud-Zugriff der KI (Spiegel `~/Nextcloud` nur auf aihomelab1 als `aiuser`, Regeln, temporäre Dateien in `LKLS/temp`): `~/Projects/werkzeugkiste/docs/NEXTCLOUD-ZUGRIFF.MD`
