---
name: INFRASTRUKTUR.MD
description: Hosting, deployment flow, CI check, external CDN dependencies and MCP servers used by the project.
beschreibung: Hosting, Deploy-Ablauf, CI-Prüfung, externe CDN-Abhängigkeiten und genutzte MCP-Server des Projekts.
---

# INFRASTRUKTUR.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Betriebsdokumentation: Hosting, Deployment, CI, externe Dienste, MCP-Server. Einzige Quelle für den Deploy-Ablauf.

---

## AKTUELLER STAND

Statische Seite auf GitHub Pages mit eigener Domain (`CNAME`); Deploy per `git push`.

---

## HOSTING & DEPLOYMENT

| Feld | Wert |
|------|------|
| Hosting | GitHub Pages |
| Repo | selfishlars/museumcarddreilaendereck |
| Live-URL | https://museum.hertenbw.de |
| Fallback-URL | https://selfishlars.github.io/museumcarddreilaendereck/ |
| CNAME-Datei | `/CNAME` im Repo |
| DNS-Problem? | Repo → Settings → Pages → Custom Domain prüfen |

**Deploy-Fluss:**
```bash
node tools/check-consistency.mjs
git add index.html DATABASE.MD PERSOENLICHE-NOTIZEN.MD   # je nach Änderung
git commit -m "feat: Besuch N — Museum XY (MUSEUM-ISSUE-00NN, #NN)"
git pull --rebase && git push
# → GitHub Pages deployt automatisch (~60 s)
```

Commit und Push nur auf Anweisung; vorher Checkliste (Regelwerk Abschnitt 5 + Projektzusatz in `AGENTS.md`).

**CI:** GitHub Action `.github/workflows/check.yml` führt `node tools/check-consistency.mjs` bei jedem Push und Pull Request aus. Ein roter Lauf blockiert das Pages-Deployment nicht, zeigt aber den inkonsistenten Stand im Repo an; dann sofort beheben.

---

## EXTERNE CDN-ABHÄNGIGKEITEN

| Ressource | CDN | Zweck | Fallback |
|-----------|-----|-------|---------|
| Leaflet CSS | unpkg.com/leaflet@1.9.4 | Karten-Stylesheet | Karte unsichtbar, Rest der Seite funktioniert |
| Leaflet JS | unpkg.com/leaflet@1.9.4 | Karten-Logik | Karte leer, Rest der Seite funktioniert |
| OSM Tiles | tile.openstreetmap.org | Kartenkacheln | Karte grau/leer |
| Google Fonts | fonts.googleapis.com | Schriftarten | Browser-Fallback (serif bzw. monospace, teils Georgia) |

---

## RISIKEN & MITIGATIONEN

| Risiko | Mitigation |
|--------|-----------|
| GitHub Pages DNS-Problem | Repo → Settings → Pages → Custom Domain prüfen |
| unpkg.com CDN-Ausfall | Leaflet-Karte nicht sichtbar — Rest der Seite intakt |
| OSM-Tile-Server-Ausfall | Karte lädt, aber Tiles bleiben grau — Pins noch sichtbar |

---

## MCP-SERVER

Weitere Server einrichten nur nach Freigabe des Users. Prüfung: `claude mcp list`.

| MCP-Server | Einrichtung | Zweck |
|------------|-------------|-------|
| playwright | Claude-Code-Plugin `playwright` | Darstellung prüfen, Screenshots; `file://` ist gesperrt, lokal per `python3 -m http.server 8000` |
| context7 | Claude-Code-Plugin `context7` | Aktuelle Doku zu Bibliotheken (z. B. Leaflet) |

GitHub läuft über `gh`, nicht über MCP. Recherche mit NotebookLM: Skill `notebooklm-research` der Werkzeugkiste.
