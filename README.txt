MEIN INVENTAR – INSTALLATION

Enthalten:
- index.html: Inventar-App
- manifest.webmanifest und sw.js: PWA-Grundlage
- Produktfotos werden verkleinert und lokal in IndexedDB gespeichert.
- Barcode-Scan nutzt ZXing aus einem CDN; Internet ist zum Laden der Scanner-Bibliothek nötig.
- EAN-Produktsuche fragt Open Food Facts ab und füllt Produktname sowie Marke/Hersteller soweit verfügbar automatisch aus.
- Export/Import erstellt eine JSON-Sicherung inklusive Fotos.

WICHTIG:
1. Lade alle drei Dateien unverändert auf einen Webhost mit HTTPS hoch.
2. Öffne die HTTPS-Adresse in Safari auf dem iPhone.
3. Tippe auf Teilen > Zum Home-Bildschirm.
4. Erlaube den Kamerazugriff beim ersten Scannen.
5. Die Kamera und PWA-Installation benötigen HTTPS. Lokale Daten liegen nur auf diesem Gerät und Browserprofil.
6. Für die EAN-Produktsuche ist Internet erforderlich; die Datenbank Open Food Facts deckt vor allem Lebensmittel ab. Nicht gelistete Produkte müssen manuell ergänzt werden.
7. Exportiere regelmäßig eine Sicherung. Browserdaten löschen kann lokale Daten entfernen.

Auf iOS: Produktfoto-Aufnahme öffnet die iPhone-Kamera bzw. Fotoauswahl. Der Live-Barcode-Scanner benötigt Internetzugriff auf die ZXing-Bibliothek.
