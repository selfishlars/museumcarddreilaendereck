---
name: DATABASE.MD
description: Project data base with passes, travelers, home base, visit table and calculation conventions; museum records and all key figures live in index.html.
beschreibung: Datenbasis des Projekts mit Pässen, Reisenden, Bezugspunkt, Besuchstabelle und Berechnungskonventionen; Museumsdaten und alle Kennzahlen liegen in index.html.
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

## TABELLE: visits

| id | museum_id | date       | travelers             | savings_local | currency | savings_eur | notes                                |
|----|-----------|------------|-----------------------|---------------|----------|-------------|--------------------------------------|
| 1  | FR-001    | 2026-03-07 | Anon1, Anon2, K1, K2  | 28.00         | EUR      | 28.00       | Kinder unter 18 frei                 |
| 2  | CH-001    | 2026-03-22 | Anon1, Anon2, K1, K2  | 56.00         | CHF      | 62.00       | 56 CHF × 1,10 ≈ 62 € (Kurs 1:1,10)  |
| 3  | CH-008    | 2026-04-12 | Anon1, Anon2, K1, K2  | 16.00         | CHF      | 18.00       | 16 CHF × 1,10 ≈ 18 €, Kinder frei   |
| 4  | CH-044    | 2026-04-26 | Anon1, Anon2, K1, K2  | 24.00         | CHF      | 26.00       | 24 CHF × 1,10 ≈ 26 €, Ki unter 13 f.|
| 5  | CH-060    | 2026-06-21 | Anon1, Anon2, K1, K2 (+2 Gastkinder gratis) | 35.00 | CHF | 39.00 | Familienticket A; 35 CHF × 1,10 ≈ 39 €; Gastkinder nicht in Ersparnis |
| 6  | CH-065    | 2026-07-19 | Anon1, Anon2, K1, K2  | 28.00         | CHF      | 31.00       | 2×14 CHF, Kinder bis 16 frei; 28 CHF × 1,10 ≈ 31 €; Preis vor Ort bestätigt |
| 7  | CH-017    | 2026-07-19 | Anon1, Anon2, K1, K2  | 50.00         | CHF      | 55.00       | 2×25 CHF, unter 25 J. frei; 50 CHF × 1,10 = 55 €; 🏆 BREAK-EVEN erreicht |
| 8  | FR-011    | 2026-08-08 | Anon1, Anon2, K1, K2 | 66.00 | EUR | 66.00 | Begleitung: Oma + Opa, nicht in Ersparnis eingerechnet; Picknick, Streichelzoo und Wölfe aus nächster Nähe |
| 9  | FR-015    | 2026-09-20 | Anon1, Anon2, K1, K2  | 50.00         | EUR      | 50.00       | Familienticket 2 Erw. + 2 Ki. (einzeln 2×16,50 + 2×11 = 55 €); Picknick, Burgturm-Anekdote, botanische Gestaltung, Tierhaltung |
| 10 | CH-005    | 2026-09-27 | Anon1, Anon2, K1, K2  | 36.00         | CHF      | 40.00       | 2×18 CHF, Kinder unter 16 frei; 36 CHF × 1,10 ≈ 40 € |
| 11 | FR-001    | 2026-11-15 | Anon2                 | 14.00         | EUR      | 14.00       | Wiederholungsbesuch (repeat); 1×14 €; schönes Wetter, weite Aussicht über das Elsass |
| 12 | FR-003    | 2026-12-13 | Anon1, Anon2, K1, K2  | 48.00         | EUR      | 48.00       | Pass Famille (einzeln 2×16 + 2×12 = 56 €); Dampflokomotiven, Modelleisenbahn, Erste-Klasse-Speisewagen |

**Wiederholungsbesuche:** eigene Zeile in `visits` mit derselben `museum_id`.

---

## MUSEEN

Die Museumsdaten (ID, Name, Ort, Distanz, Website, Preis mit Basis/Quelle/Stand, Status, Koordinaten) stehen ausschließlich im Array `MUSEUMS` in `index.html`. Die Spalte `museum_id` der Tabelle `visits` verweist auf diese IDs.

### Recherche-Notizen

**Cité du Train — Recherche (13.12.2026):** Preise laut offizieller Tarifseite citedutrain.com (2026): Erw. 16 €, Kind 4–17 J. 12 €, Pass Famille 48 € (4 Personen, max. 2 Erw.). Besucher: 123.242 im Jahr 2025 (Beschluss Mulhouse Alsace Agglomération, 22.06.2026). Koordinaten laut Wikipedia (47°45'02"N 7°17'38"E).

**Écomusée d'Alsace — Recherche (20.09.2026):** Preise laut offizieller Ticketseite ecomusee.alsace (Saison 2026): Erw. 16,50 €, Kind 4–17 J. 11 €, Familienpass 50 €. Besucher: 190.858 im Jahr 2024 (L'Alsace, 07.02.2025). Koordinaten laut offizieller Zufahrtsseite (47°51'7,4"N 7°17'6"E).

**Besucherzahlen Schloss Lenzburg (Recherche 16.07.2026):** Keine aktuellen Einzelzahlen publiziert. Historisch: 2007 ~48'700, 2008 56'000 Museumseintritte (~61'000 inkl. Schlossanlage); 2018 ca. −10% wegen Sanierung. Museum Aargau gesamt (10 Standorte): 2023 303'220 / 2024 302'019 / 2025 ~293'600. Schätzung Lenzburg: ~50'000–60'000/Jahr.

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
- Werte gerundet auf ganze km; Besuchskarten „~XX km von Rheinfelden“ übernehmen denselben Wert
- Neue Museen nach derselben Methode

### Ersparnis-Berechnung
- Netto-Ersparnis = `max(0, Gesamtersparnis − Passkosten)`; vor dem Break-Even immer 0 €
- CHF → EUR: Betrag × 1,10
- Ersparnis = regulärer Preis für die tatsächlich anwesenden Familienmitglieder am Besuchstag; freie Kinder zählen 0 €; Begleitpersonen außerhalb der Familie zählen nicht
