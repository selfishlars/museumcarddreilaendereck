---
name: APP-NAVIGATION.MD
description: User-facing navigation and flow documentation. Explains how users move through the application, key journey paths, route-level responsibilities, and practical interaction logic from a product perspective.
beschreibung: Nutzerorientierte Dokumentation von Navigation und Anwendungsfluss. Erklärt Seitenaufbau, Kern-Journeys und Interaktionslogik aus Produktsicht.
---

# APP-NAVIGATION.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Nutzerorientierter Überblick: Wie ist die Seite aufgebaut, was sieht der Nutzer wo?

---

## AKTUELLER STAND

Single-Page App (`index.html`) mit Leaflet-Karte. Karte und Thermometer stehen in derselben Sektion wie das Bilanz-Dashboard.

---

## SEITENSTRUKTUR (von oben nach unten)

| Abschnitt | CSS-Klasse / ID | Was ist hier |
|-----------|----------------|--------------|
| Header | `.page-header` | Titel, Expeditionsbeginn, letzte Expedition, Gültigkeit, Expediteure, Anzahl entdeckter Museen, Kompassrosen |
| Pass-Karten | `.pass-holders` | Anon 1 & Anon 2 |
| Bilanz-Dashboard | `.stats-grid` | 6 Karten: Bisher gespart, Break-Even, Netto-Ersparnis, Museen besucht (verschiedene Museen, darunter Anzahl Besuche), Verbleibende Tage, Ø Ersparnis/Besuch |
| Karte | `.map-section` > `#expedition-map` | **Interaktive Leaflet/OSM-Karte** mit klickbaren Pins |
| Thermometer | `.thermo-section` | Break-Even-Fortschritts-Anzeige (0–600 €, wächst mit) mit Info-Panel |
| Besuchslogbuch | `.visit-log` | Karten je Besuch (Farbe nach Land, neueste oben), ganz unten der Expeditionsstart |
| Pass-Infos | `.info-grid` | 4 Info-Karten: Was ist inbegriffen, Nicht inbegriffen, Wichtige Regeln, Preise |
| Museum-Liste | `#museum-grid` | JS-generiert aus `MUSEUMS`: „Bereits besucht“, dann Ländersektionen Schweiz, Deutschland, Frankreich |
| Top 20 | `#top20-section` | JS-generiert: nicht besuchte, nicht als uninteressant markierte Ziele nach Distanz, höchstens 10 aus Basel |
| Footer | `.page-footer` | Gültigkeitszeitraum, Monat der letzten Aktualisierung |

---

## NUTZER-JOURNEY

1. **Überblick** → Header + Stats-Grid zeigt aktuellen Stand auf einen Blick
2. **Fortschritt** → Thermometer zeigt visuell wie weit bis Break-Even
3. **Vergangene Besuche** → Visit-Log mit Details je Besuch
4. **Planung** → Museum-Grid je Land (Top 5 nach Preis, Rest nach Distanz) und Top-20-Liste nach Distanz
5. **Karte** → Pins der besuchten Museen; Popup mit Datum, Ersparnis und ggf. Wiederholungsbesuch

---

## THERMOMETER-ANZEIGE

- Kugel unten = 0 € gespart
- Rote Füllung = unter Break-Even (258 €)
- Grüne Füllung = Break-Even erreicht
- Grüne Linie mit 🎯 = Break-Even (258 €), Position aus Skalenende berechnet

---

## MUSEUM-GRID NUTZER-LOGIK

- Besuchte Museen: grüner Rahmen mit Badge „✓ Besucht“ (`.visited`), nur unter „Bereits besucht“
- Bewusst ausgeschlossene Museen: ausgegraut mit Badge „— Uninteressant“ (`.uninteressant`)
- Preis = was 2 Erw. + 2 Kinder ohne Pass zahlen würden
- `CHF XX · YY €` = Schweizer Preis, umgerechnet mit 1 CHF = 1,10 €
- `~XX €*` = ca.-Wert (vor Besuch prüfen)
- Sortierung je Land: Top 5 teuerste zuerst, dann nach Distanz
