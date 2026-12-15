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

Kanonische Checkliste. Alle Kennzahlen entstehen aus `MUSEUMS` und `VISITS` in `index.html`.

0. **Arbeitsstand:** `git fetch` und mit `origin/main` vergleichen (ggf. `git pull --ff-only`)
1. **Museum in `MUSEUMS`** (Abschnitt „DATENQUELLE“) suchen oder anlegen; Pflicht für Besuche: `lat`/`lng` (offizielle Adresse); Preis prüfen; optional `mapName` (kürzerer Name im Karten-Popup)
2. **`VISITS`-Eintrag am Ende:** `date`, `museumId`, `savings` (ganzzahlig in €; Rechenregeln: `DATABASE.MD`, Abschnitt „Konventionen“). Daraus entstehen automatisch Stat-Karten, Thermometer, Header, Footer-Datum, „Bereits besucht“, Karten-Pin und Break-Even-Datum. **Wiederholungsbesuch:** gleiche `museumId` plus `repeat: true` (zählt in Ersparnis und Besuche, nicht in „Entdeckte Museen“, „Bereits besucht“ und Pins; das Popup des Erstbesuchs zeigt ihn mit)
3. **Besuchskarte:** neues `<div class="visit-card swiss|france|germany">` als erstes Kind in `.visit-log`; Datum, Ersparnis-Badge und `📊 Besucher/Jahr` (Pflichtfeld, recherchieren)
4. **Doku:** `DATABASE.MD` (`visits` mit `museum_id`, `savings_summary`, Zeile „Datenstand Besuche“), `PERSOENLICHE-NOTIZEN.MD`
5. **`node tools/check-consistency.mjs`** — muss grün sein
6. **Issue** mit `ergebnis:erledigt` schließen

---

## MUSEUM ALS UNINTERESSANT MARKIEREN

Wenn ein Museum nach Recherche oder Besuch bewusst als uninteressant eingestuft wird:

1. Im Datensatz in `MUSEUMS` `status: 'uninteressant'` setzen
2. Darstellung: ausgegraut + Badge "— Uninteressant" oben rechts; erscheint nicht in den Top 20
3. Signalisiert: bewertet, kein weiterer Handlungsbedarf

> Hinweis: Besuchte Museen nie als uninteressant markieren (Prüfskript schlägt fehl).

---

## NEUES MUSEUM HINZUFÜGEN

1. Datensatz in `MUSEUMS` ergänzen: freie `id` (`CH-|DE-|FR-NNN`), `flag`, `name`, `city` (nur Ort), `dist` (Methode: `DATABASE.MD`), `url`
2. Preis für 2 Erw. + 2 Kinder: `price { amount, currency, eur, approx, basis, source, asOf }`, sonst `free: true` oder `priceNote`
3. Zähler und Sortierung berechnet die Seite
4. `node tools/check-consistency.mjs` ausführen

---

## DEPLOYMENT

Commit und Push nur auf Anweisung, vorher Checkliste (Regelwerk Abschnitt 5 + Projektzusatz in `AGENTS.md`).

```bash
node tools/check-consistency.mjs
git add index.html DATABASE.MD PERSOENLICHE-NOTIZEN.MD   # je nach Änderung
git commit -m "feat: Besuch N — Museum XY (MUSEUM-ISSUE-00NN, #NN)"
git pull --rebase && git push
```
→ GitHub Pages deployt automatisch (~60 s)
