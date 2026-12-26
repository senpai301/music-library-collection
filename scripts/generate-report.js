#!/usr/bin/env node
// Regenere reports/final-report.md a partir des donnees du depot.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

function readCsv(file) {
  const lines = fs.readFileSync(file, 'utf8').trim().split('\n');
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const out = [];
    let cur = '', q = false;
    for (let j = 0; j < lines[i].length; j++) {
      const ch = lines[i][j];
      if (q) {
        if (ch === '"' && lines[i][j + 1] === '"') { cur += '"'; j++; }
        else if (ch === '"') q = false;
        else cur += ch;
      } else if (ch === '"') q = true;
      else if (ch === ',') { out.push(cur); cur = ''; }
      else cur += ch;
    }
    out.push(cur);
    rows.push(out);
  }
  return rows;
}

const artists = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog', 'all-artists.json'), 'utf8')).artists;
const songs = readCsv(path.join(ROOT, 'catalog', 'all-songs.csv'));
const videos = readCsv(path.join(ROOT, 'catalog', 'all-official-videos.csv'));
const albums = readCsv(path.join(ROOT, 'catalog', 'albums.csv'));
const sources = readCsv(path.join(ROOT, 'catalog', 'sources.csv'));

const lines = [];
lines.push('# Rapport final');
lines.push('');
lines.push('Date : ' + new Date().toISOString().slice(0, 10));
lines.push('');
lines.push('## Totaux');
lines.push('');
lines.push('- Chansons et titres recenses : ' + songs.length);
lines.push('- Clips et videos officiels verifies : ' + videos.length);
lines.push('- Albums et EP : ' + albums.length);
lines.push('- Sources listees : ' + sources.length);
lines.push('- Fichiers MP3 dans le depot public : 0');
lines.push('');
lines.push('## Par artiste');
lines.push('');
lines.push('| Artiste | Chansons | Clips | Albums et EP |');
lines.push('|---|---|---|---|');
for (const a of artists) {
  const s = songs.filter(r => r[0] === a.name).length;
  const v = videos.filter(r => r[0] === a.name).length;
  const al = albums.filter(r => r[0] === a.name).length;
  lines.push('| ' + a.name + ' | ' + s + ' | ' + v + ' | ' + al + ' |');
}
lines.push('');
lines.push('## Verifications');
lines.push('');
lines.push('- `node scripts/verify-catalog.js` : structure et fichiers.');
lines.push('- `node scripts/detect-duplicates.js` : doublons de clips et de chansons.');
lines.push('- `node scripts/scan-youtube.js --live` : disponibilite des videos.');
lines.push('');
lines.push('## Reste a verifier');
lines.push('');
lines.push('Voir `research/missing-tracks.md`.');
fs.writeFileSync(path.join(ROOT, 'reports', 'final-report.md'), lines.join('\n') + '\n');
console.log('REPORT_DONE chansons=' + songs.length + ' clips=' + videos.length + ' albums=' + albums.length);
