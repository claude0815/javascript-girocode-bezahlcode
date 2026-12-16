# CLAUDE.md – Girocode- und Bezahlcode-Generator

Fork von `oelna/javascript-girocode-bezahlcode`: eine einzelne Seite (`index.html`, `main.css`, `script.js`,
`qrcode.js`), kein Build, keine Abhängigkeiten. Prüfen mit `node scripts/pruefen.mjs`.

- Die Eingaben (Empfänger, IBAN, BIC, Betrag, Verwendungszweck) werden nur im Browser verarbeitet. Nach „Generieren“
  stehen sie in der Adresse hinter `#`. Ändert sich das, den Hinweis über dem Formular und den Eintrag `datenschutz`
  in `projekte.json` (Repo `startseite`) anpassen.
- Das Ursprungsprojekt hat keine Lizenzdatei. Quellen (Ursprungsprojekt, qrcodejs mit MIT-Lizenz) bleiben in der
  Fußzeile sichtbar.

## Veröffentlichung, Impressum und Datenschutz

Diese Seite läuft unter einer eigenen Subdomain von svscoding.de. Impressum und Datenschutzhinweis liegen zentral im
Repo `startseite`. Bei jeder Änderung gilt:

- Jede HTML-Seite hat im `<head>`: `<meta name="robots" content="noindex, nofollow">`
- `robots.txt` im Wurzelordner der ausgelieferten Seite ist eine Kopie von `src/robots.txt` aus `startseite`:
  Suchmaschinen dürfen abrufen (nur so sehen sie das `noindex`), KI-Trainings-Crawler sind ausgesperrt.
  Nie `Disallow: /` für alle.
- Pfade bleiben relativ, die Seite muss unter jeder Adresse laufen.
- Links „Impressum“ (`https://svscoding.de/impressum/`) und „Datenschutz“ (`https://svscoding.de/datenschutz/`)
  sind von jeder Ansicht aus in höchstens zwei Klicks erreichbar. Kein eigenes Impressum, keine eigene
  Datenschutzseite.
- Keine Anfragen an fremde Server zur Laufzeit: keine CDNs, keine Google Fonts, keine eingebetteten Videos, keine
  Statistik, keine Cookies. Normale Links nach außen sind erlaubt.
- Name, Anschrift und E-Mail-Adresse der verantwortlichen Person stehen nie im Repo, auch nicht in Commits, Issues,
  Pull Requests, Testdaten oder Screenshots.
- Die Adresse der Seite nicht in README, Repo-Beschreibung oder Website-Feld eintragen.
- Speichert die App etwas Neues auf dem Gerät oder nutzt sie neu Kamera, USB, Bluetooth o. Ä., muss der Eintrag
  `datenschutz` in `projekte.json` im Repo `startseite` angepasst werden.
