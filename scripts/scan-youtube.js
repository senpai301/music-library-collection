#!/usr/bin/env node
// Controle les URL et identifiants des clips officiels.
// Usage : node scripts/scan-youtube.js [--live]
//   --live : verifie chaque video via l'API oEmbed de YouTube (titre + chaine).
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

async function main() {
  const live = process.argv.includes('--live');
  const rows = readCsv(path.join(ROOT, 'catalog', 'all-official-videos.csv'));
  let ok = 0, bad = 0;
  for (const r of rows) {
    const [artist, title, year, , url, id] = r;
    const valid = /^[A-Za-z0-9_-]{11}$/.test(id) && url === 'https://www.youtube.com/watch?v=' + id;
    if (!valid) {
      bad++;
      console.log('ID INVALIDE | ' + artist + ' | ' + title + ' | ' + url);
      continue;
    }
    if (live) {
      try {
        const res = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(url));
        if (!res.ok) { bad++; console.log('INDISPONIBLE | ' + artist + ' | ' + title + ' | ' + url); continue; }
        const data = await res.json();
        if (!data.author_name) { bad++; console.log('SANS CHAINE | ' + title + ' | ' + url); continue; }
      } catch (e) {
        bad++;
        console.log('ERREUR RESEAU | ' + title + ' | ' + url + ' | ' + e.message);
        continue;
      }
    }
    ok++;
  }
  console.log('SCAN_DONE total=' + rows.length + ' ok=' + ok + ' problemes=' + bad + ' live=' + live);
  if (bad > 0) process.exitCode = 1;
}
main();
