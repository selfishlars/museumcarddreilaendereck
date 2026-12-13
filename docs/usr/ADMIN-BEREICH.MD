---
name: ADMIN-BEREICH.MD
description: User-facing administration guide documenting access control, operational admin actions, permission behavior, and constraints relevant to administrative workflows.
beschreibung: Nutzerorientierter Admin-Leitfaden mit Pflegeanleitung, administrativen Arbeitsabläufen und Einschränkungen für den sicheren Betrieb.
---

# ADMIN-BEREICH.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Pflegeanleitung für den Betrieb der Seite. Wer darf was, wie werden Daten aktualisiert.

---

## AKTUELLER STAND

Pflege erfolgt direkt in `index.html` (Arrays `MUSEUMS` und `VISITS`, Tagebuch-Karten) plus Doku-Abgleich per `tools/check-consistency.mjs`.

---

## ZUGRIFF & BERECHTIGUNGEN

| Rolle | Zugriff | Methode |
|-------|---------|---------|
| Inhaber | Vollzugriff | GitHub-Account selfishlars |
| KI-Agent | Lesen frei; Ändern, Commit und Push nur auf Anweisung | git + gh CLI |

---

## NEUEN BESUCH HINZUFÜGEN

Kanonische Checkliste: `MEMORY.MD` (Abschnitt „Neuen Besuch hinzufügen“). Alle Kennzahlen werden aus **einer** Datenquelle berechnet:

0. `git fetch` und mit `origin/main` vergleichen (ggf. `git pull --ff-only`)

1. **Museum in `MUSEUMS`** (Abschnitt „DATENQUELLE“) suchen oder anlegen; für Besuche Pflicht: `lat`/`lng` (offizielle Adresse/GPS prüfen); optional `mapName` für einen kürzeren Namen im Karten-Popup
2. **`VISITS`-Eintrag** am **Ende** ergänzen: `date`, `museumId`, `savings` (ganzzahlig in €; CHF × 1,10 gerundet). Daraus entstehen **automatisch**: Stat-Karten, Thermometer, Header, Footer-Datum, „Bereits besucht“-Eintrag (das Museum verschwindet aus seiner Ländersektion), Leaflet-Pin, Break-Even-Datum. Wiederholungsbesuch: gleiche `museumId` plus `repeat: true` (zählt in Ersparnis und Besuche, nicht in „Entdeckte Museen“, „Bereits besucht“ und Pins; das Popup des Erstbesuchs zeigt ihn mit).
3. Neues `<div class="visit-card swiss|france|germany">` als **erstes Kind** in `.visit-log` (neueste oben); Datum, Ersparnis-Badge und **`📊 Besucher/Jahr`** (Pflichtfeld, recherchieren) eintragen
4. Eintrittspreise: Familienticket vorziehen wenn verfügbar, Kinder-Freieintritte prüfen (siehe EINTRITTSPREISE-LOGIK)
5. MEMORY.MD (Bilanz + Besuchsprotokoll), DATABASE.MD (visits-Tabelle mit `museum_id`, `savings_summary`, Zeile „Datenstand Besuche“), PERSOENLICHE-NOTIZEN.MD aktualisieren
6. **`node tools/check-consistency.mjs` ausführen — muss grün sein** (prüft `MUSEUMS` (Schema, IDs, Preise), `VISITS` (Verweise, Reihenfolge), Tagebuch-Karten, DATABASE.MD, MEMORY.MD, PERSOENLICHE-NOTIZEN.MD)
7. Thermometer passt Skala und Break-Even-Marker selbst an — nichts von Hand setzen
8. GitHub Issue mit `ergebnis:erledigt` schließen

---

## MUSEUM ALS UNINTERESSANT MARKIEREN

Wenn ein Museum nach Recherche oder Besuch bewusst als uninteressant eingestuft wird:

1. Im Datensatz in `MUSEUMS` `status: 'uninteressant'` setzen
2. Darstellung: ausgegraut + Badge "— Uninteressant" oben rechts; erscheint nicht in den Top 20
3. Signalisiert: bewertet, kein weiterer Handlungsbedarf

> Hinweis: Besuchte Museen nie als uninteressant markieren (Prüfskript schlägt fehl).

---

## NEUES MUSEUM HINZUFÜGEN

1. Datensatz in `MUSEUMS` ergänzen: freie `id` (`CH-|DE-|FR-NNN`), `flag`, `name`, `city` (nur Ort), `dist`, `url`
2. Preis für 2 Erw. + 2 Kinder: `price { amount, currency, eur, approx, basis, source, asOf }`, sonst `free: true` oder `priceNote`
3. Zähler und Sortierung berechnet die Seite
4. `node tools/check-consistency.mjs` ausführen

---

## DEPLOYMENT

Commit und Push nur auf Anweisung, vorher Checkliste in `AGENTS.md` (Pre-Commit/Pre-Push).

```bash
node tools/check-consistency.mjs
git add index.html MEMORY.MD DATABASE.MD PERSOENLICHE-NOTIZEN.MD   # je nach Änderung
git commit -m "feat: Besuch N — Museum XY (MUSEUM-ISSUE-00NN, #NN)"
git pull --rebase && git push
```
→ GitHub Pages deployt automatisch (~60 Sekunden)

---

## EINTRITTSPREISE-LOGIK

- Kinder unter 18 oft frei (CH, FR) — vor Eintrag prüfen
- Familienticket wenn verfügbar vorziehen
- CHF → EUR: Betrag × 1,10 (Kurs: 1 CHF = 1,10 EUR / 1 EUR = 0,91 CHF)
- Ersparnis = was ohne Pass bezahlt worden wäre
- ca.-Werte: `approx: true` (Anzeige `~XX €*`)

---

## WICHTIGE KONSTANTEN (nie ändern ohne Prüfung; `258`/`600` als `PASS_COST`/`THERMO_MAX` in `index.html`)

| Wert | Bedeutung |
|------|-----------|
| `258` | Gesamtinvestition in € (Break-Even-Schwelle) |
| `600` | Thermometer-Skalenende in € (Mindestwert; `thermoScaleMax()` erweitert in 100-€-Schritten) |
