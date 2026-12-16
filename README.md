# Girocode und Bezahlcode mit Javascript generieren

Codes:

- [Girocode (EPC069-12)](https://de.wikipedia.org/wiki/EPC-QR-Code)
- [Bezahlcode](http://web.archive.org/web/20190628073102/http://www.bezahlcode.de/funktionsweise/)

Ein einfacher One-pager, mit dem sich die beiden Codes aus IBAN und BIC generieren lassen. Ohne Gewähr! Bezahlcode konnte ich nicht testen. Wenn jemand Verbesserungsvorschläge mit konkretem Code hat, gerne.

Benutzt den QR-Code Javascript-Code von [davidshimjs](https://github.com/davidshimjs/qrcodejs).

Wünsche für die Zukunft:

- Codes einfacher downloadbar machen, zB. indem das SVG als `<img>` eingebunden wird (Anmerkung: Es gibt jetzt einen Download-Button!)
- Bessere Validierung der Eingabe
- BIC automatisch aus der IBAN extrahieren?
- Schöneres Design

## Dieser Fork

Fork von [oelna/javascript-girocode-bezahlcode](https://github.com/oelna/javascript-girocode-bezahlcode). Ergänzt sind
`noindex`, `robots.txt`, eine Fußzeile mit Quellen, Impressum und Datenschutz sowie ein Hinweis, dass die Eingaben nach
„Generieren“ in der Adresse hinter `#` stehen.

Das Ursprungsprojekt enthält keine Lizenzdatei. Die QR-Code-Bibliothek `qrcode.js` von
[davidshimjs](https://github.com/davidshimjs/qrcodejs) steht unter der MIT-Lizenz.

```bash
node scripts/pruefen.mjs
```

prüft `noindex`, die Links zu Impressum und Datenschutz, Ladevorgänge von fremden Servern, Netzwerk- und
Speicherzugriffe im JavaScript sowie `robots.txt`. Der Workflow `.github/workflows/veroeffentlichen.yml` führt die
Prüfung bei jedem Push und Pull Request aus und veröffentlicht den Stand auf `main` per GitHub Actions auf GitHub Pages,
nur mit den Dateien der Seite.
