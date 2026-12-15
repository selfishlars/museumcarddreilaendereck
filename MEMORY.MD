---
name: MEMORY.MD
description: Central orchestration and routing hub for the entire project documentation. Defines the active issue-tracking method (GitHub Issues), project goal, document-routing entry points, and mandatory operating rules for AI sessions.
beschreibung: Zentrale Orchestrierungs- und Routing-Datei der gesamten Projektdokumentation. Definiert das aktive Issue-Tracking-Verfahren (GitHub Issues), das Projekt-Zielbild, Doku-Routing-Einstiegspunkte und verbindliche Betriebsregeln für KI-Sessions.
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

Inventar mit Update-Pflichten: `DOKU-ARCHITEKTUR.MD`.

| Datei | Zweck |
|-------|-------|
| `MEMORY.MD` | Diese Datei — Einstieg, Routing, Kernregeln |
| `AGENTS.md` | Coding-Konventionen, Projektzusatz zur Commit-Checkliste |
| `DOKU-ARCHITEKTUR.MD` | Datei-Inventar, Update-Matrix |
| `DATABASE.MD` | Pässe, Besuche, Bilanz, Preis- und Distanz-Konventionen |
| `PERSOENLICHE-NOTIZEN.MD` | Erlebnisse und Highlights je Besuch |
| `docs/adm/ARCHITEKTUR.MD` | Aufbau der `index.html`, Datenmodell, Thermometer-Logik, Karte |
| `docs/adm/INFRASTRUKTUR.MD` | Hosting, Deployment, externe Dienste |
| `docs/adm/MCP-INFOS.MD` | Genutzte MCP-Server |
| `docs/usr/APP-NAVIGATION.MD` | Seitenaufbau aus Nutzersicht |
| `docs/usr/ADMIN-BEREICH.MD` | Pflege: neuer Besuch, neues Museum, Deployment |
| `tools/check-consistency.mjs` | Konsistenzprüfung `index.html` ↔ Doku |

---

## KERNREGELN

1. **Sprache:** Deutsch für Ausgaben und Doku; Code-Bezeichner englisch.
2. **Datenschutz:** Öffentliches Repo. Keine echten Namen, nur Anon 1, Anon 2, Kind 1, Kind 2; keine Wohnadresse, keine Geburtsdaten.
3. **Secrets:** Keine Zugangsdaten im Repo; Quelle 1Password (`~/Projects/werkzeugkiste/docs/1PASSWORD-ZUGRIFF.MD`).
4. **Single File:** Die gesamte App ist `index.html` — kein Build, kein Framework.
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

Aktuelle Bilanz und Besuche: `DATABASE.MD`. Neuer Besuch: `docs/usr/ADMIN-BEREICH.MD`.

---

## MCP, WERKZEUGE UND NEXTCLOUD

- MCP-Server: `docs/adm/MCP-INFOS.MD`. GitHub über `gh`, keine projektspezifischen SSH-Verbindungen.
- Regelwerk und Werkzeuge: `~/Projects/werkzeugkiste/README.MD`
- Nextcloud-Zugriff der KI: `~/Projects/werkzeugkiste/docs/NEXTCLOUD-ZUGRIFF.MD`
