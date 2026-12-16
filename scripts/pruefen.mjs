// Prüft die Seite vor dem Veröffentlichen. Ohne Abhängigkeiten: node scripts/pruefen.mjs
//
// - index.html hat <meta name="robots" content="noindex, nofollow"> im <head>
// - Links zu Impressum und Datenschutz sind vorhanden
// - Skripte, Stile, Bilder und Schriften kommen nur von hier, nicht von fremden Servern
// - kein Netzwerkzugriff und keine Speicherung auf dem Gerät aus dem JavaScript
//   (sonst muss der Datenschutzhinweis im Repo startseite angepasst werden)
// - robots.txt lässt Suchmaschinen zu und sperrt KI-Trainings-Crawler aus

import { existsSync, readFileSync } from 'node:fs';

const IMPRESSUM = 'https://svscoding.de/impressum/';
const DATENSCHUTZ = 'https://svscoding.de/datenschutz/';
const SEITE = 'index.html';
const STILE = ['main.css'];
const SKRIPTE = ['script.js', 'qrcode.js'];
const FREMD = /^(https?:)?\/\//i;

const fehler = [];
const melde = (datei, text) => fehler.push(`${datei}: ${text}`);

const html = readFileSync(SEITE, 'utf8');
const kopf = html.split(/<\/head>/i)[0];
if (!/<meta\s+name="robots"\s+content="noindex, nofollow"\s*\/?>/i.test(kopf)) melde(SEITE, 'noindex fehlt im <head>');
if (!html.includes(`href="${IMPRESSUM}"`)) melde(SEITE, 'Link zum Impressum fehlt');
if (!html.includes(`href="${DATENSCHUTZ}"`)) melde(SEITE, 'Link zum Datenschutzhinweis fehlt');

// Alles, was der Browser beim Laden selbst holt, muss von hier kommen. Normale Links (<a href>) sind erlaubt.
for (const m of html.matchAll(/<(script|img|iframe|source|video|audio|embed|object|link)\b[^>]*>/gi)) {
  for (const a of m[0].matchAll(/\b(src|href|data|poster|srcset)\s*=\s*"([^"]*)"/gi)) {
    if (FREMD.test(a[2].trim())) melde(SEITE, `<${m[1]}> lädt von einem fremden Server: ${a[2]}`);
  }
}

for (const datei of STILE) {
  const css = readFileSync(datei, 'utf8');
  for (const m of css.matchAll(/url\(\s*["']?([^"')]+)|@import\s+["']([^"']+)/gi)) {
    const ziel = (m[1] ?? m[2]).trim();
    if (FREMD.test(ziel)) melde(datei, `lädt von einem fremden Server: ${ziel}`);
  }
}

for (const datei of SKRIPTE) {
  const js = readFileSync(datei, 'utf8');
  const netz = js.match(/\b(fetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts|import\s*\()/);
  if (netz) melde(datei, `Netzwerkzugriff (${netz[1].trim()}): Datenschutzhinweis prüfen`);
  const speicher = js.match(/\b(localStorage|sessionStorage|indexedDB|document\.cookie|caches\.open|serviceWorker)\b/);
  if (speicher) melde(datei, `nutzt ${speicher[1]}: Eintrag „datenschutz“ in projekte.json (Repo startseite) anpassen`);
}

// robots.txt: Gruppen aus User-agent-Zeilen und den Regeln danach
if (!existsSync('robots.txt')) {
  melde('robots.txt', 'fehlt');
} else {
  const gruppen = [];
  let aktuell = null;
  for (const roh of readFileSync('robots.txt', 'utf8').split(/\r?\n/)) {
    const zeile = roh.replace(/#.*/, '').trim();
    const m = zeile.match(/^([a-z-]+)\s*:\s*(.*)$/i);
    if (!m) continue;
    const [, feld, wert] = m;
    if (feld.toLowerCase() === 'user-agent') {
      if (!aktuell || aktuell.regeln.length > 0) gruppen.push((aktuell = { agents: [], regeln: [] }));
      aktuell.agents.push(wert);
    } else if (aktuell) {
      aktuell.regeln.push(`${feld.toLowerCase()}:${wert}`);
    }
  }
  const alle = gruppen.find((g) => g.agents.includes('*'));
  if (!alle || alle.regeln.includes('disallow:/') || !alle.regeln.includes('allow:/')) {
    melde('robots.txt', 'Suchmaschinen müssen abrufen dürfen (User-agent: * / Allow: /), sonst sehen sie das noindex nicht');
  }
  for (const bot of ['GPTBot', 'ClaudeBot', 'CCBot', 'Google-Extended']) {
    const g = gruppen.find((x) => x.agents.includes(bot));
    if (!g || !g.regeln.includes('disallow:/')) melde('robots.txt', `${bot} ist nicht ausgesperrt`);
  }
}

if (fehler.length > 0) {
  console.error(`${fehler.length} Fehler:\n- ${fehler.join('\n- ')}`);
  process.exit(1);
}
console.log('OK: index.html, Stile, Skripte und robots.txt geprüft.');
