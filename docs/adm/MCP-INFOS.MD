---
name: MCP-INFOS.MD
description: MCP capability catalog and operational usage guide. Records current MCP availability and always includes the standard MCP stack, setup steps, representative commands, and pointers to deeper command discovery.
beschreibung: MCP-Fähigkeitskatalog und operative Nutzungsanleitung. Dokumentiert den aktuellen MCP-Verfügbarkeitsstatus und enthält den Standard-MCP-Stack mit Setup-Schritten und typischen Befehlen.
---

# MCP-INFOS.MD — Museums-PASS Dreiländereck

## ZWECK UND BESCHREIBUNG DIESER DATEI

MCP-Katalog und Betriebsstatus. Referenz für alle MCP-Server im Projekt.

---

## STATUS

Tatsächlich verfügbar in Claude Code auf aihomelab1 (Prüfung: `claude mcp list`):

| MCP-Server | Status | Zweck |
|------------|--------|-------|
| context7 | ✅ Aktiv (Plugin) | Framework-/Library-Dokumentation |
| playwright | ✅ Aktiv (Plugin) | Browser-Automation, UI-Checks der Seite |
| notebooklm-mcp | ⚪ nicht registriert — CLI `nlm` installiert, Nutzung über Skill `notebooklm-research` | Notebook-basierte Recherche/Q&A |
| firecrawl | ⚪ nicht eingerichtet | Web-Scraping, Mapping, Crawl |
| github | ⚪ nicht eingerichtet — GitHub über `gh` | GitHub Issues, PRs, Repos |
| postgres | ⚪ nicht eingerichtet | PostgreSQL-Zugriff |
| sequential-thinking | ⚪ nicht eingerichtet | Strukturierte Problemanalyse |
| sharp | ⚪ nicht eingerichtet | Bildverarbeitung |
| tavily | ⚪ nicht eingerichtet | Websuche/Extraktion |

Der Katalog unten dient als Referenz für die Einrichtung. Einrichten nur nach Freigabe des Users.

---

## STANDARD-MCP-KATALOG

### notebooklm-mcp
- **Kurzbeschreibung:** NotebookLM-Zugriff für notebook-basierte Recherche und Q&A (35+ Tools).
- **Installiert:** via pipx (`jacob-bd/notebooklm-mcp-cli`), CLI `nlm`
- **Installation:**
  ```bash
  pipx install notebooklm-mcp-cli
  claude mcp add notebooklm ~/.local/bin/notebooklm-mcp
  nlm login
  ```
- **Auth:** Cookie-basiert — bei Ablauf `nlm login` erneut ausführen.

### context7
- **Kurzbeschreibung:** Aktuelle Framework-/Library-Dokumentation mit konkreten API-Beispielen.
- **Einrichtung:** als Claude-Code-Plugin `context7`
- **Alternativ:**
  ```bash
  claude mcp add context7 -s user -- npx -y @upstash/context7-mcp
  ```

### firecrawl
- **Kurzbeschreibung:** Websuche, Scraping, Mapping und Crawl für strukturierte Webrecherche.
- **Installation:**
  ```bash
  FIRECRAWL_API_KEY=<KEY> claude mcp add firecrawl -s user -- npx -y firecrawl-mcp
  ```
- **Secret:** API-Key in 1Password

### github
- **Kurzbeschreibung:** GitHub-Operationen (Issues, PRs, Repos, Dateien) direkt per MCP.
- **Installation:**
  ```bash
  GITHUB_PERSONAL_ACCESS_TOKEN=<TOKEN> claude mcp add github -s user -- npx -y @modelcontextprotocol/server-github
  ```
- **Token-Scope:** `repo`, `read:org`, `workflow`
- **Secret:** Token in 1Password

### playwright
- **Kurzbeschreibung:** Browser-Automation für UI-Checks, Navigation, Formtests und Screenshots.
- **Einrichtung:** als Claude-Code-Plugin `playwright`; `file://` ist gesperrt, lokal per `python3 -m http.server` testen
- **Alternativ:**
  ```bash
  claude mcp add playwright -s user -- npx -y @playwright/mcp --browser chromium
  ```

### postgres
- **Kurzbeschreibung:** Direkter Zugriff auf PostgreSQL per MCP-Tools.
- **Installation:**
  ```bash
  claude mcp add postgres -s user -- npx -y @modelcontextprotocol/server-postgres postgresql://<user>:<pass>@<host>:<port>/<db>
  ```

### sequential-thinking
- **Kurzbeschreibung:** Strukturierte, schrittweise Problemanalyse für komplexe Entscheidungen.
- **Installation:**
  ```bash
  claude mcp add sequential-thinking -s user -- npx -y @modelcontextprotocol/server-sequential-thinking
  ```

### sharp
- **Kurzbeschreibung:** Bildverarbeitung (Resize, Crop, Kompression, Varianten, Metadaten).
- **Installation:**
  ```bash
  claude mcp add sharp -s user -- npx -y sharp-mcp
  ```

### tavily
- **Kurzbeschreibung:** Websuche/Extraktion/Research mit Fokus auf aktuelle Webquellen.
- **Installation:**
  ```bash
  TAVILY_API_KEY=<KEY> claude mcp add tavily -s user -- npx -y tavily-mcp
  ```
- **Secret:** API-Key in 1Password

---

## SCHNELLCHECKS

```bash
claude mcp list                  # Alle registrierten MCPs anzeigen
nlm --version                    # NotebookLM-CLI vorhanden?
```

Bei Auth-Diensten (NotebookLM, ggf. GitHub, Tavily, Firecrawl): Token/Login prüfen, dann erneut testen.
