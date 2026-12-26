#!/usr/bin/env node
// Cherche les doublons de clips (meme identifiant video) et de chansons (meme artiste + titre normalise).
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
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

const videos = readCsv(path.join(ROOT, 'catalog', 'all-official-videos.csv'));
const seenV = new Map();
let dv = 0;
for (const r of videos) {
  const id = r[5];
  if (seenV.has(id)) { dv++; console.log('CLIP EN DOUBLE | ' + id + ' | ' + seenV.get(id) + ' | ' + r[1]); }
  else seenV.set(id, r[0] + ' | ' + r[1]);
}

const songs = readCsv(path.join(ROOT, 'catalog', 'all-songs.csv'));
const seenS = new Map();
let ds = 0;
for (const r of songs) {
  const k = norm(r[0]) + '::' + norm(r[1]);
  if (seenS.has(k)) { ds++; console.log('CHANSON EN DOUBLE | ' + r[0] + ' | ' + r[1] + ' | ' + seenS.get(k) + ' | ' + r[4]); }
  else seenS.set(k, r[4] || r[3]);
}
console.log('DUPLICATES_DONE clips_doublons=' + dv + ' chansons_doublons=' + ds + ' clips=' + videos.length + ' chansons=' + songs.length);
