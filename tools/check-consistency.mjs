#!/usr/bin/env node
// Konsistenzprüfung: index.html (MUSEUMS + VISITS = Wahrheitsquelle) gegen Doku und Seitenstruktur.
// Aufruf: node tools/check-consistency.mjs   (Exit-Code 1 bei Abweichungen)
// Keine Abhängigkeiten. Siehe AGENTS.md (Pre-Commit-Checkliste).

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(join(ROOT, file), 'utf8');

const errors = [];
const passes = [];
const check = (ok, okMsg, errMsg) => (ok ? passes.push(okMsg) : errors.push(errMsg));

// ── Datenquelle aus index.html laden (gleiche Logik wie die Seite) ──────────
const html = read('index.html');
const start = html.indexOf('const PASS_COST');
const end = html.indexOf('function renderStats');
if (start < 0 || end < 0) {
  console.error('FEHLER: Datenquelle (const PASS_COST … function renderStats) in index.html nicht gefunden.');
  process.exit(1);
}
const { PASS_COST, THERMO_MAX, COUNTRIES, MUSEUMS, VISITS, computeStats, fmtDateLong } = vm.runInNewContext(
  `${html.slice(start, end)}\n({ PASS_COST, THERMO_MAX, COUNTRIES, MUSEUMS, VISITS, computeStats, fmtDateLong })`,
);
const byId = new Map(MUSEUMS.map((m) => [m.id, m]));
const museumOf = (v) => byId.get(v.museumId) || {};
const st = computeStats(VISITS);
const n = VISITS.length;

const decode = (s) => String(s ?? '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
const norm = (s) => decode(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const de = (x, digits) => x.toFixed(digits);

// ── 1. MUSEUMS ───────────────────────────────────────────────────────────────
const codes = new Map(COUNTRIES.map((c) => [c.code, c]));
check(byId.size === MUSEUMS.length, `MUSEUMS: ${MUSEUMS.length} IDs eindeutig`, 'MUSEUMS: doppelte IDs');
check(new Set(MUSEUMS.map((m) => norm(m.name))).size === MUSEUMS.length, 'MUSEUMS: Namen eindeutig', 'MUSEUMS: doppelte Namen');
const badId = MUSEUMS.filter((m) => !/^(CH|DE|FR)-\d{3}$/.test(m.id) || !codes.has(m.id.slice(0, 2)) || codes.get(m.id.slice(0, 2)).flag !== m.flag);
check(badId.length === 0, 'MUSEUMS: ID-Format und Flagge passen zum Land', `MUSEUMS: ID/Flagge falsch: ${badId.map((m) => m.id).join(', ')}`);
const badBasics = MUSEUMS.filter((m) => !m.name || !m.city || /,/.test(m.city) || (m.dist != null && !Number.isInteger(m.dist)) || (m.url && !/^https?:\/\//.test(m.url)));
check(badBasics.length === 0, 'MUSEUMS: Pflichtfelder (name, city ohne Land, dist ganzzahlig, url)', `MUSEUMS: Pflichtfelder fehlerhaft: ${badBasics.map((m) => m.id).join(', ')}`);
const badPrice = MUSEUMS.filter((m) => {
  const kinds = [m.price, m.free, m.priceNote].filter((x) => x != null).length;
  if (kinds > 1) return true;
  if (!m.price) return false;
  const p = m.price;
  if (typeof p.eur !== 'number' || typeof p.amount !== 'number') return true;
  if (p.currency === 'EUR') return p.amount !== p.eur;
  if (p.currency === 'CHF') return Math.abs(p.amount * 1.1 - p.eur) > 1;
  return true;
});
check(badPrice.length === 0, 'MUSEUMS: Preise plausibel (EUR: amount = eur, CHF: eur ≈ amount × 1,10)', `MUSEUMS: Preis unplausibel: ${badPrice.map((m) => m.id).join(', ')}`);
const badStatus = MUSEUMS.filter((m) => m.status != null && m.status !== 'uninteressant');
check(badStatus.length === 0, 'MUSEUMS: status nur „uninteressant“', `MUSEUMS: unbekannter status: ${badStatus.map((m) => m.id).join(', ')}`);

// ── 1b. VISITS ───────────────────────────────────────────────────────────────
check(
  VISITS.every((v, i) => i === 0 || VISITS[i - 1].date <= v.date),
  'VISITS chronologisch aufsteigend',
  'VISITS nicht chronologisch aufsteigend sortiert (neuer Besuch gehört ans ENDE)',
);
check(VISITS.every((v) => byId.has(v.museumId)), 'VISITS: jede museumId existiert in MUSEUMS', `VISITS: unbekannte museumId: ${VISITS.filter((v) => !byId.has(v.museumId)).map((v) => v.museumId).join(', ')}`);
const firstVisits = VISITS.filter((v) => !v.repeat);
const museums = firstVisits.length;
check(
  new Set(firstVisits.map((v) => v.museumId)).size === museums,
  'VISITS: je Museum ein Erstbesuch (Wiederholungsbesuche mit repeat: true)',
  'VISITS: Museum mehrfach ohne `repeat: true`',
);
check(
  VISITS.every((v, i) => !v.repeat || VISITS.slice(0, i).some((p) => !p.repeat && p.museumId === v.museumId)),
  'VISITS: Wiederholungsbesuche verweisen auf früheren Erstbesuch',
  'VISITS: Eintrag mit `repeat: true` ohne früheren Erstbesuch',
);
check(st.museums === museums, `computeStats: ${museums} verschiedene Museen`, `computeStats: museums ${st.museums} ≠ ${museums}`);
check(
  firstVisits.map(museumOf).every((m) => m.lat > 46 && m.lat < 49.5 && m.lng > 6 && m.lng < 9),
  'Besuchte Museen: Koordinaten vorhanden und plausibel (Dreiländereck)',
  'Besuchte Museen: lat/lng fehlen oder liegen außerhalb des Dreiländerecks',
);
check(
  firstVisits.map(museumOf).every((m) => m.status !== 'uninteressant'),
  'Besuchte Museen: nicht als uninteressant markiert',
  'Besuchtes Museum ist als uninteressant markiert',
);
check(
  VISITS.every((v) => Number.isInteger(v.savings) && v.savings >= 0),
  'VISITS: Ersparnis je Besuch ganzzahlig in €',
  'VISITS: Ersparnis muss ganzzahlig (€, CHF × 1,10 gerundet) sein',
);

// ── 2. index.html: keine hartkodierten Kennzahlen, Struktur ─────────────────
check(!/const savings\s*=\s*\d+/.test(html), 'index.html: kein hartkodiertes `const savings`', 'index.html: hartkodiertes `const savings = <Zahl>` gefunden');
const placeholders = ['hdr-count', 'stat-total', 'stat-net', 'stat-count', 'stat-avg', 'thermo-pct'];
check(
  placeholders.every((id) => new RegExp(`id="${id}">—<`).test(html)),
  'index.html: Kennzahlen-Elemente sind Platzhalter (werden aus VISITS gefüllt)',
  'index.html: Kennzahlen-Element mit festem Wert statt Platzhalter „—“ gefunden',
);
check(/leaflet\.js"\s+integrity="sha256-/.test(html) && /leaflet\.css"\s+integrity="sha256-/.test(html), 'index.html: Leaflet mit SRI', 'index.html: Leaflet ohne SRI-Hash');
check(
  !/<div class="museum-item[ "]/.test(html.slice(0, html.indexOf('<script>'))),
  'index.html: keine handgeschriebenen Museumskarten (Museumsliste aus MUSEUMS)',
  'index.html: handgeschriebene `museum-item`-Karte im HTML — Museum in MUSEUMS eintragen',
);

// Tagebuch-Karten (ohne Expeditionsstart-Karte): Anzahl, Datum, Ersparnis
const diary = html.slice(html.indexOf('<div class="visit-log">'), html.indexOf('EINTRAG START'));
const cardChunks = diary.split(/<div class="visit-card (?:swiss|france|germany)">/).slice(1);
check(cardChunks.length === n, `Tagebuch: ${n} Karten = ${n} Besuche`, `Tagebuch: ${cardChunks.length} Karten, aber ${n} Besuche in VISITS`);
const reversed = VISITS.slice().reverse();
cardChunks.forEach((chunk, i) => {
  const v = reversed[i];
  if (!v) return;
  const date = ((chunk.match(/📅<\/span>\s*<span>(\d{1,2}\. \S+ \d{4})/) || [])[1] || '').replace(/^0/, '');
  check(date === fmtDateLong(v.date), `Tagebuch-Karte ${i + 1}: Datum ${date}`, `Tagebuch-Karte ${i + 1} (${museumOf(v).name}): Datum „${date}“ ≠ VISITS „${fmtDateLong(v.date)}“`);
  const badge = (chunk.match(/visit-badge[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '';
  const eur = (badge.match(/(\d+)\s*€\s*gespart/) || [])[1];
  check(Number(eur) === v.savings, `Tagebuch-Karte ${i + 1}: Ersparnis ${eur} €`, `Tagebuch-Karte ${i + 1} (${museumOf(v).name}): Badge ${eur} € ≠ VISITS ${v.savings} €`);
});

// ── 3. DATABASE.MD ───────────────────────────────────────────────────────────
const db = read('DATABASE.MD');
const dbVisits = db.slice(db.indexOf('## TABELLE: visits'), db.indexOf('## TABELLE: museums'));
const dbRows = dbVisits.split('\n').filter((l) => /^\|\s*\d+\s*\|/.test(l)).map((l) => l.split('|').map((c) => c.trim()));
check(dbRows.length === n, `DATABASE.MD visits: ${n} Zeilen`, `DATABASE.MD visits: ${dbRows.length} Zeilen ≠ ${n} Besuche`);
const dbSum = dbRows.reduce((sum, r) => sum + Number(r[7]), 0);
check(dbSum === st.total, `DATABASE.MD visits: Summe ${dbSum} € = ${st.total} €`, `DATABASE.MD visits: Summe ${dbSum} € ≠ VISITS ${st.total} €`);
const dbDates = dbRows.map((r) => r[3]).sort().join();
check(dbDates === VISITS.map((v) => v.date).sort().join(), 'DATABASE.MD visits: Daten stimmen', 'DATABASE.MD visits: Daten weichen von VISITS ab');
const summary = Object.fromEntries(
  db.slice(db.indexOf('## TABELLE: savings_summary')).split('\n').filter((l) => /^\|\s*[a-z_]+\s*\|/.test(l)).map((l) => {
    const c = l.split('|').map((x) => x.trim());
    return [c[1], c[2]];
  }),
);
const expectSummary = {
  total_savings: de(st.total, 2),
  pass_cost: de(PASS_COST, 2),
  net_savings: de(st.net, 2),
  visits_count: String(n),
  avg_savings_per_visit: de(st.avg, 2),
  thermometer_pct: de((st.total / THERMO_MAX) * 100, 2),
  break_even_pct: de(st.bePct, 2),
};
for (const [key, want] of Object.entries(expectSummary)) {
  check(summary[key] === want, `DATABASE.MD savings_summary.${key} = ${want}`, `DATABASE.MD savings_summary.${key}: „${summary[key]}“ ≠ erwartet „${want}“`);
}
// Besucht-Tabelle (museums): Koordinaten, Preis und Datum je Besuch = VISITS
const dbMuseums = db.slice(db.indexOf('### Besucht'), db.indexOf('\n---\n', db.indexOf('### Besucht')))
  .split('\n').filter((l) => /^\|\s*[A-Z]{2}-\d+/.test(l)).map((l) => l.split('|').map((c) => c.trim()));
for (const fv of firstVisits) {
  const v = { ...museumOf(fv), ...fv };
  const row = dbMuseums.find((r) => norm(r[2]) === norm(v.name));
  if (!row) { errors.push(`DATABASE.MD „Besucht“-Tabelle: „${v.name}“ fehlt`); continue; }
  const same = Number(row[5]) === v.lat && Number(row[6]) === v.lng && Number(row[9]) === v.savings && row[11] === v.date;
  check(same, `DATABASE.MD Besucht: ${v.name} (Koordinaten/Preis/Datum)`, `DATABASE.MD Besucht: „${v.name}“ weicht ab (DB: ${row[5]}/${row[6]}, ${row[9]} €, ${row[11]} — index.html: ${v.lat}/${v.lng}, ${v.savings} €, ${v.date})`);
}
check(new RegExp(`Datenstand Besuche: ${n} `).test(db), 'DATABASE.MD: Datenstand-Zähler', `DATABASE.MD: „Datenstand Besuche“ ≠ ${n}`);

// ── 4. MEMORY.MD ─────────────────────────────────────────────────────────────
const mem = read('MEMORY.MD');
const memCell = (label) => (mem.match(new RegExp(`\\|\\s*${label}\\s*\\|\\s*([^|]+?)\\s*\\|`)) || [])[1] || '';
check(memCell('Bisher gespart') === `~${st.total} €`, 'MEMORY.MD: Bisher gespart', `MEMORY.MD: „Bisher gespart“ = „${memCell('Bisher gespart')}“ ≠ ~${st.total} €`);
check(memCell('Netto-Ersparnis').startsWith(`~${st.net} €`), 'MEMORY.MD: Netto-Ersparnis', `MEMORY.MD: Netto-Ersparnis „${memCell('Netto-Ersparnis')}“ ≠ ~${st.net} €`);
check(memCell('Besuche') === String(n), 'MEMORY.MD: Besuche', `MEMORY.MD: Besuche „${memCell('Besuche')}“ ≠ ${n}`);
check(memCell('Ø Ersparnis/Besuch') === `~${Math.round(st.avg)} €`, 'MEMORY.MD: Ø/Besuch', `MEMORY.MD: Ø/Besuch „${memCell('Ø Ersparnis/Besuch')}“ ≠ ~${Math.round(st.avg)} €`);
const memHeads = (mem.match(/^#### Besuch \d+:/gm) || []).length;
check(memHeads === n, `MEMORY.MD: ${n} Besuchsprotokolle`, `MEMORY.MD: ${memHeads} Besuchsprotokolle ≠ ${n}`);
check(new RegExp(`\\+ ${museums} besucht`).test(mem), 'MEMORY.MD: Museum-Liste „+ N besucht“ (verschiedene Museen)', `MEMORY.MD: „+ ${museums} besucht“ in der Museum-Liste fehlt`);

// ── 5. PERSOENLICHE-NOTIZEN.MD ───────────────────────────────────────────────
const notes = read('PERSOENLICHE-NOTIZEN.MD');
const noteHeads = (notes.match(/^## Besuch \d+:/gm) || []).length;
check(noteHeads === n, `PERSOENLICHE-NOTIZEN.MD: ${n} Einträge`, `PERSOENLICHE-NOTIZEN.MD: ${noteHeads} Einträge ≠ ${n}`);

// ── 6. Doku ohne veraltbare Kennzahlen ───────────────────────────────────────
for (const file of ['docs/adm/ARCHITEKTUR.MD', 'docs/usr/ADMIN-BEREICH.MD']) {
  const txt = read(file);
  check(!/const savings\s*=\s*\d+/.test(txt) && !/aktueller Wert:\s*\d+/.test(txt), `${file}: keine festen Kennzahlen`, `${file}: feste Kennzahl (const savings / aktueller Wert) gefunden — auf VISITS verweisen`);
}

// ── Ergebnis ─────────────────────────────────────────────────────────────────
passes.forEach((m) => console.log(`  ✓ ${m}`));
errors.forEach((m) => console.error(`  ✗ ${m}`));
console.log(`\n${passes.length} OK, ${errors.length} Fehler — ${n} Besuche, ${st.total} € gespart, Netto ${st.net} €, ${de(st.bePct, 1)} %`);
process.exit(errors.length ? 1 : 0);
