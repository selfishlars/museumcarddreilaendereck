---
name: MCP-INFOS.MD
description: MCP servers actually used in this project, with purpose, setup and quick checks.
beschreibung: Im Projekt genutzte MCP-Server mit Zweck, Einrichtung und Schnellcheck.
---

# MCP-INFOS.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Genutzte MCP-Server des Projekts. Weitere Server einrichten nur nach Freigabe des Users.

---

## GENUTZTE MCP-SERVER

| MCP-Server | Einrichtung | Zweck |
|------------|-------------|-------|
| playwright | Claude-Code-Plugin `playwright` | Darstellung der Seite prüfen, Screenshots; `file://` ist gesperrt, lokal per `python3 -m http.server 8000` |
| context7 | Claude-Code-Plugin `context7` | Aktuelle Doku zu Bibliotheken (z. B. Leaflet) |

GitHub läuft über `gh`, nicht über MCP. Recherche mit NotebookLM: Skill `notebooklm-research` der Werkzeugkiste.

---

## SCHNELLCHECK

```bash
claude mcp list
```
