---
name: DOKU-ARCHITEKTUR.MD
description: Human-readable overview of the documentation architecture, ownership boundaries, and routing model. Explains how all documentation files interact, which file is the canonical source for each topic, and how the system remains consistent across project evolution.
beschreibung: Menschenlesbare Gesamtübersicht der Dokumentationsarchitektur, Zuständigkeitsgrenzen und des Routing-Modells. Erklärt das Zusammenspiel aller Doku-Dateien, welche Datei je Thema die kanonische Quelle ist und wie das System konsistent bleibt.
---

# DOKU-ARCHITEKTUR.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Datei-Inventar mit Update-Pflichten und Update-Matrix. Einstieg und Kernregeln: `MEMORY.MD`; allgemeine Regeln: `~/Projects/werkzeugkiste/REGELWERK.MD`.

---

## KANONISCHE QUELLEN

Je Thema genau eine Datei; alle anderen verweisen.

| Thema | Kanonische Quelle |
|-------|-------------------|
| Museums- und Besuchsdaten inkl. Highlights und Besucherzahlen, alle Kennzahlen, Tagebuch-Karten | `MUSEUMS`, `VISITS` in `index.html` |
| Preis-/Ersparnis-/Distanz-Regeln, CHF-Kurs, Pässe, Reisende | `DATABASE.MD` |
| Freie Erinnerungen (Tagebuch ohne Abgleich) | `PERSOENLICHE-NOTIZEN.MD` |
| Checkliste neuer Besuch, neues Museum | `docs/usr/ADMIN-BEREICH.MD` |
| Thermometer-Logik, Datenmodell, technische Randbedingungen | `docs/adm/ARCHITEKTUR.MD` |
| Commit-Checkliste | Regelwerk Abschnitt 5, Projektzusatz in `AGENTS.md` |
| Deploy-Ablauf, MCP-Server | `docs/adm/INFRASTRUKTUR.MD` |

---

## DATEI-INVENTAR MIT UPDATE-PFLICHTEN

Alle Dateien sind in git (außer `.claude/`, gitignored).

| Datei | Zweck | Update bei |
|-------|-------|-----------|
| `MEMORY.MD` | Einstieg, Routing, Kernregeln, Pass-Daten | Neue Doku-Datei, Regel- oder Tracking-Änderung |
| `AGENTS.md` | Coding-Konventionen, Projektzusatz Commit-Checkliste | Tech-Stack- oder Konventions-Änderung |
| `CLAUDE.md`, `GEMINI.md` | Verweise auf `MEMORY.MD` und Regelwerk | — |
| `DOKU-ARCHITEKTUR.MD` | Diese Datei | Neue Datei, geänderte Zuständigkeit |
| `DATABASE.MD` | Pässe, Reisende, Bezugspunkt, Konventionen | Neuer Pass, geänderte Rechenregel |
| `PERSOENLICHE-NOTIZEN.MD` | Freie Erinnerungen je Besuch | Optional |
| `index.html` | Gesamte App (CSS + JS inline) | Jede inhaltliche Änderung |
| `CNAME` | Custom Domain für GitHub Pages | Domain-Wechsel |
| `tools/check-consistency.mjs` | Prüft `MUSEUMS`/`VISITS` (Schema, Verweise) und `index.html` ↔ Doku | Neues Datenfeld, neue Kennzahl oder Doku-Tabelle |
| `.doku-check` | Ausnahmen für `doku-check` (Eigennamen, Datentabellen) | Neue Ausnahme |
| `docs/adm/ARCHITEKTUR.MD` | Seitenaufbau (auch Nutzersicht), Datenmodell, Logik | Neue Sektion, UI- oder JS-Änderung |
| `docs/adm/INFRASTRUKTUR.MD` | Hosting, Deploy-Ablauf, CI, externe Abhängigkeiten, MCP-Server | Deploy-, Abhängigkeits- oder MCP-Änderung |
| `vendor/` | Lokale Schriften (`fonts/`) und Leaflet (`leaflet/`), unverändert vom Original | Versionswechsel |
| `.github/workflows/check.yml` | CI: Prüfskript bei Push und PR | Prüfaufruf ändert sich |
| `docs/usr/ADMIN-BEREICH.MD` | Pflege-Abläufe | Neuer oder geänderter Pflegeschritt |

---

## UPDATE-MATRIX

| Wenn X geändert wird… | …dann diese Dateien aktualisieren |
|-----------------------|----------------------------------|
| Neuer Besuch | `index.html` (`VISITS`; beim ersten Besuch Kartenfelder in `MUSEUMS`), optional `PERSOENLICHE-NOTIZEN.MD` |
| Neues Museum / Preis | `index.html` (`MUSEUMS`) |
| Rechenregel / Thermometer | `index.html`, `docs/adm/ARCHITEKTUR.MD`, ggf. `DATABASE.MD` und Prüfskript |
| MCP-Server, Deployment | `docs/adm/INFRASTRUKTUR.MD` |
| Neue Doku-Datei | `DOKU-ARCHITEKTUR.MD`, `MEMORY.MD` (Routing) |
| Issue-Tracking-Verfahren | `MEMORY.MD` |
