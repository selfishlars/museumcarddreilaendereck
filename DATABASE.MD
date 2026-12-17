---
name: DATABASE.MD
description: Project data base with passes, travelers, home base and calculation conventions; museum records, visits and all key figures live in index.html.
beschreibung: Datenbasis des Projekts mit Pässen, Reisenden, Bezugspunkt und Berechnungskonventionen; Museumsdaten, Besuche und alle Kennzahlen liegen in index.html.
---

# DATABASE.MD — Museums-PASS Dreiländereck

Datenbasis und Rechenregeln. Alle Kennzahlen (Summe, Netto, Ø, Break-Even) berechnet die Seite aus `VISITS`; hier stehen keine Summen. Daten-Tabellen nutzen ISO-Datum (`JJJJ-MM-TT`) wie `VISITS`.

---

## TABELLE: passes

| id | holder    | purchase_date | expiry_date | price_eur |
|----|-----------|---------------|-------------|-----------|
| 1  | Anon 1    | 2026-03-07    | 2027-03-07  | 129.00    |
| 2  | Anon 2    | 2026-03-07    | 2027-03-07  | 129.00    |

---

## TABELLE: travelers

| id | alias  | type  | notes         |
|----|--------|-------|---------------|
| 1  | Anon 1 | adult | Pass-Inhaber  |
| 2  | Anon 2 | adult | Pass-Inhaber  |
| 3  | Kind 1 | child | älteres Kind  |
| 4  | Kind 2 | child | jüngeres Kind |

---

## TABELLE: home_base

Rechnerischer Bezugspunkt für Distanzen und Heimat-Pin der Karte; bewusst Ortsmitte, keine Wohnadresse.

| field   | value                       |
|---------|-----------------------------|
| name    | Ortsmitte Rheinfelden (Baden) |
| country | Deutschland                 |
| lat     | 47.5606                     |
| lng     | 7.7871                      |

---

## MUSEEN UND BESUCHE

Museums- und Besuchsdaten stehen ausschließlich in `index.html`:

- `MUSEUMS`: ID, Name, Ort, Distanz, Website, Preis (mit Basis, Quelle, Stand), Status, Koordinaten; für besuchte Museen zusätzlich Adresse, Region, Beschreibung und Besucherzahl mit Quelle
- `VISITS`: Datum, Museum, Ersparnis (€ und Landeswährung), Reisende, regulärer Eintritt, Ticketart, Highlights; Wiederholungsbesuch als eigener Eintrag mit `repeat: true`

Die Tagebuch-Karten erzeugt die Seite daraus.

---

## TABELLE: currency_rates

| from | to  | rate   | notes                        |
|------|-----|--------|------------------------------|
| CHF  | EUR | × 1.10 | 1 CHF = 1,10 EUR (Projektkonvention) |

*Für alle Berechnungen gilt einheitlich CHF × 1,10.*

---

## Konventionen & Berechnungsregeln

### Preis-Ermittlung
- **Günstigste reguläre Variante** zählt (Familienticket, wenn es alle abdeckt)
- Kinder unter 18 oft frei (Schweiz, Frankreich)
- Kinder unter 12 oft frei (Deutschland)
- ca.-Werte: `approx: true` im Preis (Anzeige `~XX €*`)
- Herkunft je Preis: `basis`, `source`, `asOf` im Datensatz in `MUSEUMS`

### Distanz-Berechnung
- Straßendistanz (nicht Luftlinie), schnellste Route per OSRM (`router.project-osrm.org`, Profil Auto)
- Startpunkt: Bezugspunkt aus `home_base` (Ortsmitte, keine Wohnadresse)
- Zielkoordinaten: vorhandene `lat`/`lng`, sonst Geocoding (Nominatim) nach Museumsname + Ort, ersatzweise nur Ort
- Werte gerundet auf ganze km (Feld `dist`; auch Anzeige auf der Tagebuch-Karte)
- Neue Museen nach derselben Methode

### Ersparnis-Berechnung
- Netto-Ersparnis = `max(0, Gesamtersparnis − Passkosten)`; vor dem Break-Even immer 0 €
- CHF → EUR: Betrag × 1,10, auf ganze € gerundet (`amount` → `savings` in `VISITS`)
- Ersparnis = regulärer Preis für die tatsächlich anwesenden Familienmitglieder am Besuchstag; freie Kinder zählen 0 €; Begleitpersonen außerhalb der Familie zählen nicht
