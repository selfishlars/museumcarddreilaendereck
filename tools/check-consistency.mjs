#!/usr/bin/env node
// Konsistenzprüfung: index.html (MUSEUMS + VISITS = Wahrheitsquelle) gegen Doku und Seitenstruktur.
// Aufruf: node tools/check-consistency.mjs   (Exit-Code 1 bei Abweichungen)
// Keine Abhängigkeiten. Pflicht vor Commit (AGENTS.md, Projektzusatz).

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
const start = html.indexOf('const PASS_COUNT');
const end = html.indexOf('function renderStats');
if (start < 0 || end < 0) {
  console.error('FEHLER: Datenquelle (const PASS_COUNT … function renderStats) in index.html nicht gefunden.');
  process.exit(1);
}
const { PASS_COUNT, PASS_COST, COUNTRIES, MUSEUMS, VISITS, computeStats, visitLogHtml } = vm.runInNewContext(
  `${html.slice(start, end)}\n({ PASS_COUNT, PASS_COST, COUNTRIES, MUSEUMS, VISITS, computeStats, visitLogHtml })`,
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
const badCalc = VISITS.filter((v) => typeof v.amount !== 'number' ||
  !(v.currency === 'EUR' ? v.amount === v.savings : v.currency === 'CHF' && Math.round(v.amount * 1.1) === v.savings));
check(badCalc.length === 0, 'VISITS: savings = amount (EUR) bzw. amount × 1,10 gerundet (CHF)', `VISITS: Ersparnis passt nicht zu amount/currency: ${badCalc.map((v) => v.date + ' ' + v.museumId).join(', ')}`);
const str = (x) => typeof x === 'string' && x.trim() !== '';
const badVisit = VISITS.filter((v) => !str(v.travelers) || !str(v.regular) || !Array.isArray(v.highlights) || !v.highlights.length ||
  !v.highlights.every(str) || (v.ticket != null && !str(v.ticket)) || (v.calc != null && !str(v.calc)));
check(badVisit.length === 0, 'VISITS: Kartenfelder (travelers, regular, highlights, ggf. ticket/calc)', `VISITS: Kartenfelder fehlen oder leer: ${badVisit.map((v) => v.date + ' ' + v.museumId).join(', ')}`);
const okCount = (c) => (Number.isInteger(c) && c > 0) || (Array.isArray(c) && c.length === 2 && c.every(Number.isInteger) && c[0] < c[1]);
const badCard = [...new Set(VISITS.map((v) => v.museumId))].map((id) => byId.get(id)).filter((m) => m && (
  !str(m.emoji) || !str(m.address) || !str(m.region) || !str(m.about) || !Number.isInteger(m.dist) ||
  !m.visitors || !okCount(m.visitors.count) || (m.visitors.year != null && !Number.isInteger(m.visitors.year))));
check(badCard.length === 0, 'Besuchte Museen: Kartenfelder (emoji, address, region, about, dist, visitors)', `Besuchte Museen: Kartenfelder fehlen: ${badCard.map((m) => m.id).join(', ')}`);

// ── 2. index.html: keine hartkodierten Kennzahlen, Struktur ─────────────────
check(!/const savings\s*=\s*\d+/.test(html), 'index.html: kein hartkodiertes `const savings`', 'index.html: hartkodiertes `const savings = <Zahl>` gefunden');
const placeholders = ['hdr-count', 'stat-total', 'stat-net', 'stat-count', 'stat-avg', 'thermo-pct'];
check(
  placeholders.every((id) => new RegExp(`id="${id}">—<`).test(html)),
  'index.html: Kennzahlen-Elemente sind Platzhalter (werden aus VISITS gefüllt)',
  'index.html: Kennzahlen-Element mit festem Wert statt Platzhalter „—“ gefunden',
);
check(
  !/fonts\.googleapis|fonts\.gstatic|unpkg\.com|cdn\.jsdelivr|cdnjs/.test(html),
  'index.html: keine Schriften/Bibliotheken von Google oder CDNs (lokal aus vendor/)',
  'index.html: externe Schrift- oder CDN-Quelle gefunden — lokal aus vendor/ ausliefern (DSGVO)',
);
check(
  /src="vendor\/leaflet\/leaflet\.js"/.test(html) && /href="vendor\/fonts\/fonts\.css"/.test(html) && /name="robots" content="noindex/.test(html),
  'index.html: Leaflet und Schriften lokal, noindex gesetzt',
  'index.html: Leaflet/Schriften nicht lokal eingebunden oder noindex fehlt',
);
check(
  !/\d{2}\.\d{2}\.20\d{2}/.test(html.slice(html.indexOf('<div class="pass-holders">'), html.indexOf('<div class="stats-grid">'))),
  'index.html: Pass-Karten ohne feste Daten (aus PASS_START/PASS_END)',
  'index.html: festes Datum in den Pass-Karten — Platzhalter data-pass nutzen',
);
check(/leaflet\.js"\s+integrity="sha256-/.test(html) && /leaflet\.css"\s+integrity="sha256-/.test(html), 'index.html: Leaflet mit SRI', 'index.html: Leaflet ohne SRI-Hash');
check(
  !/<div class="museum-item[ "]/.test(html.slice(0, html.indexOf('<script>'))),
  'index.html: keine handgeschriebenen Museumskarten (Museumsliste aus MUSEUMS)',
  'index.html: handgeschriebene `museum-item`-Karte im HTML — Museum in MUSEUMS eintragen',
);

// Tagebuch: Karten nur aus VISITS erzeugt
check(
  /<div class="visit-log" id="visit-log"><\/div>/.test(html) && !/<div class="visit-card[ "]/.test(html.slice(0, html.indexOf('<script>'))),
  'index.html: Tagebuch-Karten werden aus VISITS erzeugt (keine handgeschriebenen Karten)',
  'index.html: handgeschriebene `visit-card` im HTML oder Container #visit-log fehlt — Besuch in VISITS eintragen',
);
const log = visitLogHtml();
const cardCount = (log.match(/<div class="visit-card /g) || []).length;
check(cardCount === n + 1, `Tagebuch: ${n} Besuchskarten + Startkarte erzeugt`, `Tagebuch: ${cardCount} Karten erzeugt, erwartet ${n + 1}`);
check(!/undefined|NaN|null|\[object/.test(log), 'Tagebuch: keine leeren Werte (undefined/NaN/null) in den Karten', 'Tagebuch: undefined/NaN/null in erzeugten Karten — Pflichtfeld fehlt');
check((log.match(/Break-Even geschafft/g) || []).length === (st.beVisit ? 1 : 0), 'Tagebuch: Break-Even-Hinweis genau beim erreichenden Besuch', 'Tagebuch: Break-Even-Hinweis fehlt oder doppelt');

// ── 3. DATABASE.MD ───────────────────────────────────────────────────────────
const db = read('DATABASE.MD');
check(!/## TABELLE: visits|Recherche-Notizen/.test(db), 'DATABASE.MD: keine Besuchstabelle und keine Recherche-Notizen (Daten in VISITS/MUSEUMS)', 'DATABASE.MD: Besuchstabelle oder Recherche-Notizen gefunden — gehören nach VISITS/MUSEUMS');
check(!/^### Besucht|^\|\s*(CH|DE|FR)-\d+\s*\|\s*[^|]*\|\s*[^|]*\|\s*(CH|DE|FR)\s*\|/m.test(db), 'DATABASE.MD: keine Museumstabellen (Museumsdaten nur in MUSEUMS)', 'DATABASE.MD: Museumstabelle gefunden — Museumsdaten gehören nach MUSEUMS in index.html');
check(!/savings_summary|Gesamtersparnis:|Datenstand Besuche/.test(db), 'DATABASE.MD: keine abgeleiteten Summen (Kennzahlen nur aus VISITS)', 'DATABASE.MD: abgeleitete Summe gefunden (savings_summary/Gesamtersparnis/Datenstand) — Kennzahlen nur aus VISITS');

// ── 4. MEMORY.MD: Einstieg ohne Bilanz, Passkosten = PASS_COST ────────────
const mem = read('MEMORY.MD');
check(
  !/^#{2,4} .*Besuch \d+|Bisher gespart|Netto-Ersparnis|Gesamtersparnis/m.test(mem),
  'MEMORY.MD: keine Bilanz und kein Besuchsprotokoll',
  'MEMORY.MD: Bilanzzahlen oder Besuchsprotokoll gefunden — gehören nicht in den Einstieg',
);
const memCost = (mem.match(/(\d+) € = (\d+) €/) || []).slice(1).map(Number);
check(memCost[0] * PASS_COUNT === PASS_COST && memCost[1] === PASS_COST, `MEMORY.MD: Passkosten ${PASS_COST} € = PASS_COST`, `MEMORY.MD: Passkosten „${memCost.join(' → ')}“ passen nicht zu PASS_COST ${PASS_COST}`);

// ── 5. Doku ohne veraltbare Kennzahlen ───────────────────────────────────────
for (const file of ['MEMORY.MD', 'docs/adm/ARCHITEKTUR.MD', 'docs/usr/ADMIN-BEREICH.MD']) {
  const txt = read(file);
  check(!/const savings\s*=\s*\d+/.test(txt) && !/aktueller Wert:\s*\d+/.test(txt), `${file}: keine festen Kennzahlen`, `${file}: feste Kennzahl (const savings / aktueller Wert) gefunden — auf VISITS verweisen`);
}

// ── Ergebnis ─────────────────────────────────────────────────────────────────
passes.forEach((m) => console.log(`  ✓ ${m}`));
errors.forEach((m) => console.error(`  ✗ ${m}`));
console.log(`\n${passes.length} OK, ${errors.length} Fehler — ${n} Besuche, ${st.total} € gespart, Netto ${st.net} €, ${de(st.bePct, 1)} %`);
process.exit(errors.length ? 1 : 0);
