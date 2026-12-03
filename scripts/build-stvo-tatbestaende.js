#!/usr/bin/env node
// Erzeugt src/gesetze/stvo_tatbestaende.json: Tatbestandsnummern (TBNR) und Regelsätze zu den Paragraphen der StVO.
// Quelle: Bundeseinheitlicher Tatbestandskatalog des Kraftfahrt-Bundesamts (Datenbankdatei, Textformat, Trennzeichen ^).
//   Seite: https://www.kba.de/DE/Themen/ZentraleRegister/FAER/BT_KAT_OWI/btkat_node.html  (Datei „bet_datenbank_<Datum>_txt.txt“)
// Aufruf:  node scripts/build-stvo-tatbestaende.js <URL-oder-Pfad-der-Datei> <Stand TT.MM.JJJJ>
//   z. B.  node scripts/build-stvo-tatbestaende.js "https://www.kba.de/DE/Themen/ZentraleRegister/FAER/BT_KAT_OWI/bet_datenbank_08102026_txt.txt?__blob=publicationFile&v=9" 08.10.2026
// Der Katalog enthält jeden Tatbestand in mehreren Fassungen (gültig von/bis); übernommen wird die heute gültige.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const [src, stand] = process.argv.slice(2);
if (!src || !stand) { console.error('Aufruf: build-stvo-tatbestaende.js <URL-oder-Pfad> <Stand TT.MM.JJJJ>'); process.exit(1); }

let file = src;
if (/^https?:/.test(src)) {
  // curl statt fetch: läuft zuverlässig auch hinter einem Proxy
  file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'kba-')), 'bet.txt');
  execFileSync('curl', ['-sSL', '--fail', '--retry', '4', '--retry-delay', '3', '--retry-all-errors', '-m', '180', '-A', 'Mozilla/5.0', '-o', file, src]);
}
const today = new Date().toISOString().slice(0, 10);
const lines = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').split('\n').filter((l) => l.trim());

// Spalten (0-basiert): 0 TBNR · 1–5 Tatbestandstext · 6–7 Rechtsgrundlage · 9 Punkte · 10 Regelsatz in Euro · 17 Fahrverbot
// 12 Bemerkung (Fahrzeugart) · 15 gültig bis · 16 gültig ab · 21/22 Bereichsgrenzen (Geschwindigkeits-Tabellen: km/h über der Grenze)
const legal = (c) => [c[6], c[7]].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();

function cleanText(c) {
  let t = c.slice(1, 6).filter(Boolean).join(' ').replace(/\s+/g, ' ');
  const lo = Number(c[21]) || 0;
  const hi = Number(c[22]) || 0;
  if (t.includes('#D#')) {   // Geschwindigkeit: die Stufe steht in den Bereichsgrenzen
    const range = lo === 0 ? `bis zu ${hi} km/h` : hi >= 999999 ? `mehr als ${lo - 1} km/h` : `${lo} bis ${hi} km/h`;
    t = t.replace('#D# km/h', range);
  }
  // Abstand: Geschwindigkeit ab dem Bereich der Tabelle; gemessene Werte (Platzhalter) entfallen
  t = t.replace(/bei einer Geschwindigkeit von #G# km\/h den erforderlichen Abstand von #Z#+ m/, lo > 1 ? `bei einer Geschwindigkeit von ${lo} km/h oder mehr den erforderlichen Abstand` : 'den erforderlichen Abstand');
  t = t.replace(/Ihr Abstand betrug #G#+ m und damit weniger als/, 'Der Abstand betrug weniger als');
  // Übrige Platzhalter (gemessene Werte): im ersten Satz durch „…“ ersetzen, weitere Sätze damit weglassen
  const sentences = t.split(/(?<=\.)\s+/).filter((x, i) => i === 0 || !/#/.test(x));
  t = sentences.join(' ').replace(/#[A-Z]+#*/g, '…');
  t = t.replace(/<([^<>]*)>/g, '$1').replace(/\s*[+*]\)/g, '').replace(/\s+/g, ' ').replace(/\s+([.,])/g, '$1').trim();
  return c[12] ? `${t} ${c[12].trim()}` : t;   // Bemerkung des Katalogs, z. B. „(Lkw usw.)“ bei Geschwindigkeits-Tabellen
}

const items = {};
let count = 0;
const left = [];
for (const line of lines) {
  const c = line.split('^');
  if (c.length < 23 || !(c[16] <= today && today <= c[15])) continue;
  const rg = legal(c);
  const first = rg.split(';')[0];
  if (!/StVO\s*$/.test(first)) continue;                           // nur Tatbestände der StVO (nicht StVZO, FZV, StVG …)
  const m = /^§\s*(\d+[a-z]?)/.exec(first);                        // Paragraph, gegen den verstoßen wurde (erste Nennung)
  if (!m) continue;
  const text = cleanText(c);
  if (/#/.test(text)) left.push(`${c[0]}: ${text}`);
  const norm = first.replace(/\s*StVO\s*$/, '').split(/,\s*(?=§)/)[0].trim();
  const bkat = (/(\d+[a-z]?(?:\.\d+)*)\s+BKat\b/.exec(rg) || [])[1] || '';
  (items[m[1]] = items[m[1]] || []).push([c[0], text, Number(c[10]), Number(c[9]) || 0, (c[17] || '').trim(), norm, bkat]);
  count += 1;
}
for (const k of Object.keys(items)) items[k].sort((a, b) => a[0].localeCompare(b[0]));
if (left.length) console.warn(`Platzhalter nicht aufgelöst (${left.length}):\n${left.slice(0, 5).join('\n')}`);

const out = {
  source: 'https://www.kba.de/DE/Themen/ZentraleRegister/FAER/BT_KAT_OWI/btkat_node.html',
  title: 'Bundeseinheitlicher Tatbestandskatalog (Kraftfahrt-Bundesamt)',
  stand,
  columns: ['tbnr', 'text', 'euro', 'punkte', 'fahrverbot', 'norm', 'bkat'],
  items,
};
const target = path.join(__dirname, '..', 'src', 'gesetze', 'stvo_tatbestaende.json');
fs.writeFileSync(target, JSON.stringify(out));
console.log(`${count} Tatbestände zu ${Object.keys(items).length} Paragraphen → ${target} (${Math.round(fs.statSync(target).size / 1024)} KB)`);
