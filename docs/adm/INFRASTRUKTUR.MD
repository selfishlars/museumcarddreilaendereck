---
name: INFRASTRUKTUR.MD
description: Infrastructure and operations runbook for deployment, hosting, networking, and service operations. Documents deployment flow, health checks, operational commands, and recovery procedures without exposing secrets.
beschreibung: Infrastruktur- und Betriebs-Runbook für Deployment, Hosting, Netzwerk und Service-Betrieb. Dokumentiert Deploy-Fluss, Health-Checks, operative Befehle und Recovery-Abläufe ohne sensible Zugangsdaten.
---

# INFRASTRUKTUR.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Betriebsdokumentation für Deployment, Hosting und externe Dienste. MCP-Server: `MCP-INFOS.MD`.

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
git add index.html DATABASE.MD   # (+ ggf. weitere)
git commit -m "feat: ... (MUSEUM-ISSUE-00NN, #NN)"
git pull --rebase && git push
# → GitHub Pages deployt automatisch (~60 s)
```

Commit und Push nur auf Anweisung; vorher Checkliste (Regelwerk Abschnitt 5 + Projektzusatz in `AGENTS.md`).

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

