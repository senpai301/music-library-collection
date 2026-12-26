#!/usr/bin/env node
// Verifie la structure du depot : JSON valides, CSV non vides, colonnes, compte des lignes.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

const ARTISTS = ['vano-baby', 'kizz-daniel', 'first-king', 'slm', 'ricos-campos', 'bebi-philip', 'kerozen-dj', 'toofan', 'tazeboy'];
const REQUIRED = [
  'README.md', 'LICENSE', '.gitignore',
  'catalog/all-artists.json', 'catalog/all-songs.csv', 'catalog/all-official-videos.csv',
  'catalog/albums.csv', 'catalog/collaborations.csv', 'catalog/sources.csv',
  'research/research-methodology.md', 'research/verification-report.md', 'research/missing-tracks.md',
  'reports/progress.md', 'reports/final-report.md'
];
for (const a of ARTISTS) {
  REQUIRED.push('artists/' + a + '/discography.json');
  REQUIRED.push('artists/' + a + '/songs.csv');
  REQUIRED.push('artists/' + a + '/official-videos.csv');
  if (a === 'slm' || a === 'bebi-philip' || a === 'kerozen-dj') REQUIRED.push('artists/' + a + '/artist-identity.json');
}

let errors = 0;
for (const rel of REQUIRED) {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p) || fs.statSync(p).size === 0) {
    errors++;
    console.log('MANQUANT | ' + rel);
  }
}
for (const rel of REQUIRED.filter(r => r.endsWith('.json'))) {
  try { JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8')); }
  catch (e) { errors++; console.log('JSON INVALIDE | ' + rel + ' | ' + e.message); }
}
for (const rel of REQUIRED.filter(r => r.endsWith('.csv'))) {
  const lines = fs.readFileSync(path.join(ROOT, rel), 'utf8').trim().split('\n');
  if (lines.length < 2) { errors++; console.log('CSV VIDE | ' + rel); }
  const cols = lines[0].split(',').length;
  console.log('CSV | ' + rel + ' | lignes=' + (lines.length - 1) + ' | colonnes=' + cols);
}
const vid = fs.readFileSync(path.join(ROOT, 'catalog', 'all-official-videos.csv'), 'utf8').trim().split('\n').length - 1;
const songs = fs.readFileSync(path.join(ROOT, 'catalog', 'all-songs.csv'), 'utf8').trim().split('\n').length - 1;
console.log('VERIFY_DONE erreurs=' + errors + ' chansons=' + songs + ' clips=' + vid);
if (errors > 0) process.exitCode = 1;
