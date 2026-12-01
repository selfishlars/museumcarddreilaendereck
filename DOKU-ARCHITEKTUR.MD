---
name: DOKU-ARCHITEKTUR.MD
description: Human-readable overview of the documentation architecture, ownership boundaries, and routing model. Explains how all documentation files interact, which file is the canonical source for each topic, and how the system remains consistent across project evolution.
beschreibung: Menschenlesbare Gesamtübersicht der Dokumentationsarchitektur, Zuständigkeitsgrenzen und des Routing-Modells. Erklärt das Zusammenspiel aller Doku-Dateien, welche Datei je Thema die kanonische Quelle ist und wie das System konsistent bleibt.
---

# DOKU-ARCHITEKTUR.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Übersicht der gesamten Dokumentationsarchitektur. Zeigt welche Datei wofür zuständig ist und wie sie zusammenhängen.

---

## ARCHITEKTURPRINZIP

- **GitHub Issues:** Aktives Issue-Tracking via GitHub Issues. `MEMORY.MD` ist die kanonische Routing-Zentrale.
- **Routing:** Jedes Thema hat genau eine zuständige Datei. Querverweise statt Duplizierung.
- **Sicherheit:** Secrets niemals in git-versionierten Dateien.

---

## DATEI-INVENTAR

### Root-Ebene (Pflicht)

| Datei | Typ | Zweck | In git |
|-------|-----|-------|--------|
| `MEMORY.MD` | Routing-Hub | Orchestrierung, Routing, Kernregeln, Projektdaten | ✅ |
| `DOKU-ARCHITEKTUR.MD` | Doku | Diese Datei — Doku-Überblick | ✅ |
| `AGENTS.md` | Doku | Coding-Conventions, Agent-Regeln | ✅ |
| `CLAUDE.md` | Pointer | Verweist auf MEMORY.MD etc. | ✅ |
| `GEMINI.md` | Pointer | Verweist auf MEMORY.MD etc. | ✅ |
| `DATABASE.MD` | Daten | Pässe, Besuche, Bilanz, Konventionen (Museumsdaten: `MUSEUMS` in `index.html`) | ✅ |
| `PERSOENLICHE-NOTIZEN.MD` | Tagebuch | Persönliche Erlebnisse/Highlights je Besuch | ✅ |

### Root-Ebene (App)

| Datei | Typ | Zweck | In git |
|-------|-----|-------|--------|
| `index.html` | App | Gesamte Anwendung (CSS + JS inline) | ✅ |
| `CNAME` | Config | Custom Domain für GitHub Pages | ✅ |
| `tools/check-consistency.mjs` | Skript | Konsistenzprüfung `MUSEUMS`/`VISITS` (Schema, Verweise) und index.html ↔ Doku (Node, ohne Abhängigkeiten) | ✅ |
| `.doku-check` | Config | Ausnahmen für `doku-check` (Eigennamen, Datentabellen) | ✅ |

### docs/adm/ (Administration)

| Datei | Typ | Zweck | In git |
|-------|-----|-------|--------|
| `ARCHITEKTUR.MD` | Doku | Technische Architektur der App | ✅ |
| `INFRASTRUKTUR.MD` | Doku | Deployment, Hosting, MCP-Setup | ✅ |
| `MCP-INFOS.MD` | Doku | MCP-Katalog und Betriebsstatus | ✅ |

### docs/usr/ (Nutzer)

| Datei | Typ | Zweck | In git |
|-------|-----|-------|--------|
| `APP-NAVIGATION.MD` | Doku | Seitenaufbau, Nutzer-Journey | ✅ |
| `ADMIN-BEREICH.MD` | Doku | Pflege-Anleitung, Admin-Aktionen | ✅ |

---

## ABHÄNGIGKEITS-/ROUTING-ÜBERSICHT

```
MEMORY.MD (Zentrale)
├── ~/Projects/werkzeugkiste/REGELWERK.MD → Regeln, Issues, Commit-Checkliste
├── AGENTS.md           → Wie Code schreiben
├── DATABASE.MD         → Besuche, Bilanz, Konventionen
├── PERSOENLICHE-NOTIZEN.MD → Erlebnisse je Besuch
├── tools/check-consistency.mjs → Prüft MUSEUMS/VISITS ↔ Doku (vor Commit)
├── docs/adm/
│   ├── ARCHITEKTUR.MD  → Was ist wie gebaut
│   ├── INFRASTRUKTUR.MD→ Wie deployen / MCP-Setup
│   └── MCP-INFOS.MD    → MCP-Katalog
└── docs/usr/
    ├── APP-NAVIGATION.MD → Wie die Seite aufgebaut ist
    └── ADMIN-BEREICH.MD  → Wie Daten pflegen
```

---

## SICHERHEITS- UND PFLEGEGRUNDSÄTZE

- Zugangsdaten nur in 1Password, nie im Repo
- Keine echten Namen in versionierten Dateien
- Bei jeder größeren Änderung: `~/Projects/werkzeugkiste/REGELWERK.MD` lesen
- Querverweise statt Inhaltsduplizierung
