---
name: MEMORY.MD
description: Entry point of the project: goal, issue tracking, routing to the entry documents, core rules and pass data.
beschreibung: Einstieg des Projekts: Zielbild, Issue-Tracking, Verweise auf die Einstiegsdokumente, Kernregeln und Pass-Daten.
---

# MEMORY.MD — Museums-PASS Dreiländereck Logbuch

> **PFLICHTLEKTÜRE:** bei Sessionstart. Vor Commit/Push: Checkliste im Regelwerk `~/Projects/werkzeugkiste/REGELWERK.MD` (Abschnitt 5) plus Projektzusatz in `AGENTS.md`.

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

| Wofür | Datei |
|-------|-------|
| Code-Konventionen, Projektzusatz Commit-Checkliste | `AGENTS.md` |
| Neuer Besuch, neues Museum (Pflege) | `docs/usr/ADMIN-BEREICH.MD` |
| Rechenregeln, Pässe, Reisende | `DATABASE.MD` |
| Alle weiteren Dateien, Zuständigkeiten, Update-Matrix | `DOKU-ARCHITEKTUR.MD` |

---

## KERNREGELN

1. **Sprache:** Deutsch für Ausgaben und Doku; Code-Bezeichner englisch.
2. **Datenschutz:** Öffentliches Repo. Keine echten Namen, nur Anon 1, Anon 2, Kind 1, Kind 2; keine Wohnadresse, keine Geburtsdaten.
3. **Secrets:** Keine Zugangsdaten im Repo; Quelle 1Password (`~/Projects/werkzeugkiste/docs/1PASSWORD-ZUGRIFF.MD`).
4. **Eine Seite:** Die App ist `index.html` (CSS + JS inline) plus lokal ausgelieferte Schriften und Leaflet in `vendor/` — kein Build, kein Framework, keine Inhalte von Google oder anderen CDNs (DSGVO).
5. **Datenquelle:** Einzige Quelle sind die Arrays `MUSEUMS` und `VISITS` in `index.html`; alle Kennzahlen, Listen, Thermometer und Pins berechnet die Seite. Nie von Hand pflegen.
6. **Prüfung:** Nach jeder Änderung `node tools/check-consistency.mjs` (muss grün sein).

---

## PROJEKT-DETAILS

| Feld | Wert |
|------|------|
| Pässe | 2 (Anon 1, Anon 2) à 129 € = 258 € (Break-Even-Schwelle) |
| Gültigkeit | 07.03.2026 – 07.03.2027 |
| Reisende | Anon 1, Anon 2, Kind 1 (älter), Kind 2 (jünger) |
| Bezugspunkt Distanzen | Rheinfelden (Baden), Ortsmitte |
| Live-URL | https://museum.hertenbw.de (CNAME → GitHub Pages) |
| GitHub Pages | https://selfishlars.github.io/museumcarddreilaendereck/ |

Aktuelle Bilanz: Live-Seite (berechnet aus `VISITS`). Neuer Besuch: `docs/usr/ADMIN-BEREICH.MD`.

---

## MCP, WERKZEUGE UND NEXTCLOUD

- MCP-Server: `docs/adm/INFRASTRUKTUR.MD`. GitHub über `gh`, keine projektspezifischen SSH-Verbindungen.
- Regelwerk und Werkzeuge: `~/Projects/werkzeugkiste/README.MD`
- Nextcloud-Zugriff der KI: `~/Projects/werkzeugkiste/docs/NEXTCLOUD-ZUGRIFF.MD`
