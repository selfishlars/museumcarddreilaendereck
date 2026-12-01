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

Pflege erfolgt direkt in `index.html` (`VISITS`-Array und Ländersektionen) plus Doku-Abgleich per `tools/check-consistency.mjs`.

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

1. **`VISITS`-Eintrag** am **Ende** des Arrays in `index.html` ergänzen (Abschnitt „DATENQUELLE"): `date`, `flag`, `name`, `place`, `cityLabel`, `savings` (ganzzahlig in €; CHF × 1,10 gerundet), `priceLabel`, `dist`, `url`, `lat`/`lng` (offizielle Adresse/GPS prüfen). Daraus entstehen **automatisch**: alle 6 Stat-Karten, Thermometer (Füllhöhe, Bulb, Info-Panel, Prozent, Fußzeile), Header („Letzte Expedition", „Entdeckte Museen"), Footer-Datum, „Bereits besucht"-Eintrag, Leaflet-Pin, Break-Even-Datum. Wiederholungsbesuch eines schon besuchten Museums: gleicher `name` und gleiche `lat`/`lng` wie beim Erstbesuch plus `repeat: true` (zählt in Ersparnis und Besuche, nicht in „Entdeckte Museen“, „Bereits besucht“ und Pins; das Popup des Erstbesuchs zeigt ihn mit; Ländersektion und DATABASE.MD-Tabelle „Besucht“ bleiben unverändert). Optional `mapName` für einen kürzeren Namen im Karten-Popup.
2. Neues `<div class="visit-card swiss|france|germany">` als **erstes Kind** in `.visit-log` (neueste oben); Datum, Ersparnis-Badge und **`📊 Besucher/Jahr`** (Pflichtfeld, recherchieren) eintragen
3. Museum aus der Ländersektion (🇨🇭/🇩🇪/🇫🇷) **vollständig entfernen** + Zähler in `.museum-count` −1 (falls dort gelistet)
4. Eintrittspreise: Familienticket vorziehen wenn verfügbar, Kinder-Freieintritte prüfen (siehe EINTRITTSPREISE-LOGIK)
5. MEMORY.MD (Bilanz + Besuchsprotokoll + Museum-Liste-Zähler), DATABASE.MD (visits-Tabelle, „Besucht“-Tabelle, `savings_summary`, Zeile „Datenstand Besuche“), PERSOENLICHE-NOTIZEN.MD aktualisieren
6. **`node tools/check-consistency.mjs` ausführen — muss grün sein** (prüft `VISITS`, Tagebuch-Karten, Zähler und Sortierung der Ländersektionen, Doppelungen, DATABASE.MD, MEMORY.MD, PERSOENLICHE-NOTIZEN.MD)
7. Break-Even-Marker bleibt bei `bottom: 10,32%` (nie ändern!)
8. GitHub Issue mit `ergebnis:erledigt` schließen

---

## MUSEUM ALS UNINTERESSANT MARKIEREN

Wenn ein Museum nach Recherche oder Besuch bewusst als uninteressant eingestuft wird:

1. `class="museum-item"` → `class="museum-item uninteressant"` setzen
2. Darstellung: ausgegraut + Badge "— Uninteressant" oben rechts
3. Signalisiert: bewertet, kein weiterer Handlungsbedarf

> Hinweis: `visited` und `uninteressant` schließen sich aus — nie kombinieren.

---

## NEUES MUSEUM HINZUFÜGEN

1. In `index.html` im richtigen Länder-Abschnitt einfügen
2. Struktur: `<div class="museum-item">` mit Name, Ort, Preis, Distanz, Web (Vorlage: `docs/adm/ARCHITEKTUR.MD`)
3. Sortierung beachten: Top 5 nach Preis, Rest nach Distanz
4. Zähler in `.museum-count` im `.museum-section-header` anpassen
5. MEMORY.MD Museum-Liste-Zähler aktualisieren
6. DATABASE.MD ergänzen
7. `node tools/check-consistency.mjs` ausführen (prüft Zähler und Sortierung)

---

## DEPLOYMENT

Commit und Push nur auf Anweisung, vorher Checkliste in `AGENTS.md` (Pre-Commit/Pre-Push).

```bash
node tools/check-consistency.mjs
git add index.html MEMORY.MD DATABASE.MD PERSOENLICHE-NOTIZEN.MD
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
- ca.-Werte mit `~XX €*` markieren

---

## WICHTIGE KONSTANTEN (nie ändern ohne Prüfung; `258`/`2500` als `PASS_COST`/`THERMO_MAX` in `index.html`)

| Wert | Bedeutung |
|------|-----------|
| `258` | Gesamtinvestition in € (Break-Even-Schwelle) |
| `2500` | Thermometer-Maximum in € |
| `10,32%` | Break-Even-Marker CSS-Position (258/2500*100) |
