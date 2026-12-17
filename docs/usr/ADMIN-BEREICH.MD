---
name: ADMIN-BEREICH.MD
description: Maintenance guide for the site: adding visits and museums, marking museums as uninteresting, access roles.
beschreibung: Pflegeanleitung der Seite: neuer Besuch, neues Museum, Museum als uninteressant markieren, Zugriffsrollen.
---

# ADMIN-BEREICH.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Pflegeanleitung der Seite: wer darf was, wie werden Daten aktualisiert. Deployment: `docs/adm/INFRASTRUKTUR.MD`.

---

## AKTUELLER STAND

Pflege erfolgt direkt in `index.html` (Arrays `MUSEUMS` und `VISITS`); Tagebuch-Karten und alle Kennzahlen erzeugt die Seite. Prüfung per `tools/check-consistency.mjs`.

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
1. **Museum in `MUSEUMS`** (Abschnitt „DATENQUELLE“) suchen oder anlegen; Preis prüfen. Beim ersten Besuch zusätzlich Pflicht: `lat`/`lng` (offizielle Adresse), `emoji`, `address`, `region`, `about` und `visitors` (Besucherzahl recherchieren, mit `year` und `source`); optional `mapName`, `stamp`
2. **`VISITS`-Eintrag am Ende:** `date`, `museumId`, `savings` (ganzzahlig in €), `amount` + `currency`, `travelers`, `regular`, `highlights`, optional `ticket`, `calc` (Felder: `docs/adm/ARCHITEKTUR.MD`; Rechenregeln: `DATABASE.MD`, Abschnitt „Konventionen“). Daraus entstehen automatisch Tagebuch-Karte, Stat-Karten, Thermometer, Header, Footer-Datum, „Bereits besucht“, Karten-Pin und Break-Even-Datum. **Wiederholungsbesuch:** gleiche `museumId` plus `repeat: true` (zählt in Ersparnis und Besuche, nicht in „Entdeckte Museen“, „Bereits besucht“ und Pins; das Popup des Erstbesuchs zeigt ihn mit)
3. **Optional:** freie Erinnerungen in `PERSOENLICHE-NOTIZEN.MD` (Tagebuch, kein Abgleich)
4. **`node tools/check-consistency.mjs`** — muss grün sein
5. **Commit und Push** nach `docs/adm/INFRASTRUKTUR.MD` (nur auf Anweisung), dann Issue mit `ergebnis:erledigt` schließen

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
