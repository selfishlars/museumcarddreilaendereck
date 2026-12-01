---
name: INFRASTRUKTUR.MD
description: Infrastructure and operations runbook for deployment, hosting, networking, and service operations. Documents deployment flow, health checks, operational commands, and recovery procedures without exposing secrets.
beschreibung: Infrastruktur- und Betriebs-Runbook für Deployment, Hosting, Netzwerk und Service-Betrieb. Dokumentiert Deploy-Fluss, Health-Checks, operative Befehle und Recovery-Abläufe ohne sensible Zugangsdaten.
---

# INFRASTRUKTUR.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

Betriebsdokumentation für Deployment, Hosting und externe Dienste.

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
git add index.html MEMORY.MD   # (+ ggf. weitere)
git commit -m "feat: ... (MUSEUM-ISSUE-00NN, #NN)"
git pull --rebase && git push
# → GitHub Pages deployt automatisch (~30–90 Sekunden)
```

Commit und Push nur auf Anweisung; vorher Checkliste in `AGENTS.md`.

---

## NOTEBOOKLM (CLI)

→ Status und weitere Dienste: [MCP-INFOS.MD](./MCP-INFOS.MD)

| Eigenschaft | Detail |
|-------------|--------|
| Implementierung | `jacob-bd/notebooklm-mcp-cli` (Paket `notebooklm-mcp-cli`) |
| Installiert | via pipx; Befehle `nlm` und `notebooklm-mcp` in `~/.local/bin` |
| Nutzung | CLI `nlm` (Skill `notebooklm-research`); als MCP-Server in Claude Code nicht registriert |

**Auth-Wartung:**
```bash
nlm login          # Login erneuern falls Cookies abgelaufen
```
Cookies laufen typischerweise nach einigen Wochen ab.

**Rückbau falls nötig:**
```bash
pipx uninstall notebooklm-mcp-cli
```

---

## GOOGLE-KONTO FÜR AUTOMATION

Zweck: Dediziertes Konto für KI-Automation & MCP-Dienste (NotebookLM).
→ Zugangsdaten in 1Password (`~/Projects/werkzeugkiste/docs/1PASSWORD-ZUGRIFF.MD`).

---

## EXTERNE CDN-ABHÄNGIGKEITEN

| Ressource | CDN | Zweck | Fallback |
|-----------|-----|-------|---------|
| Leaflet CSS | unpkg.com/leaflet@1.9.4 | Karten-Stylesheet | Karte unsichtbar, Rest der Seite funktioniert |
| Leaflet JS | unpkg.com/leaflet@1.9.4 | Karten-Logik | Karte leer, Rest der Seite funktioniert |
| CartoDB Tiles | basemaps.cartocdn.com | Kartenkacheln | Karte grau/leer |
| Google Fonts | fonts.googleapis.com | Schriftarten | Browser-Fallback (serif bzw. monospace, teils Georgia) |

---

## RISIKEN & MITIGATIONEN

| Risiko | Mitigation |
|--------|-----------|
| Google bricht NotebookLM-API | Repo beobachten, ggf. `pipx install notebooklm-mcp-cli --force` |
| NotebookLM-Cookies ablaufen | `nlm login` erneut ausführen |
| Account-Sperrung | Dediziertes Konto (bereits so) |
| GitHub Pages DNS-Problem | Repo → Settings → Pages → Custom Domain prüfen |
| unpkg.com CDN-Ausfall | Leaflet-Karte nicht sichtbar — Rest der Seite intakt |
| CartoDB Tile-Server-Ausfall | Karte lädt, aber Tiles bleiben grau — Pins noch sichtbar |

---

## GEPLANTE ERWEITERUNGEN

Aktuell keine offenen Erweiterungen.
