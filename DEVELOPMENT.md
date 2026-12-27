# Trainingslog entwickeln und veröffentlichen

[Zurück zur Projektübersicht](README.md) · [Änderungsverlauf](CHANGELOG.md)

## Lokal starten

Die App besteht aus statischen Dateien. Es gibt keinen Build-Schritt und keine Paketabhängigkeiten. Starte zum Beispiel mit Python 3 im Repository einen lokalen HTTP-Server.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Öffne [localhost:8000](http://localhost:8000/). Unter Windows funktioniert je nach Installation auch `py` anstelle von `python`. Mit Strg+C beendest du den Server.

Der Service Worker benötigt HTTPS oder eine lokale Entwicklungsadresse wie `localhost`. Beim direkten Öffnen der HTML-Datei über `file://` lässt sich der Offline-Betrieb nicht testen.

## Dateien

| Pfad | Aufgabe |
| --- | --- |
| `index.html` | Oberfläche, Styles, Trainingslogik, lokaler Zustand, Import und Export |
| `manifest.webmanifest` | App-Name, Startadresse, Anzeigemodus und Icons |
| `sw.js` | Offline-Cache und Aktualisierung der App-Dateien |
| `fonts/` | Barlow Latin (400, 600, 700, 800) von [Fontsource 5.2.6](https://www.npmjs.com/package/@fontsource/barlow/v/5.2.6), [SIL Open Font License](fonts/OFL.txt) |
| `icons/` | App-Icons für verschiedene Bildschirmgrössen |
| `docs/screenshots/` | Bilder für das README mit fiktiven Trainingsdaten |
| `.nojekyll` | Statische Veröffentlichung ohne Jekyll-Verarbeitung |

## Daten und Kompatibilität

Der Schlüssel in LocalStorage besteht aus `trainingslog-pwa-v1:` und dem Verzeichnispfad der App. Browserprofil, Ursprung und Pfad beeinflussen, auf welchen Datenbestand die App zugreift. Vor einer Änderung des Schlüssels oder der Adresse eine Migration vorsehen. Das lokale Testprofil hat keinen Zugriff auf die Daten der veröffentlichten App.

- Übungsvarianten werden über den normalisierten Namen und das Gerät unterschieden. Bewahre die IDs und Verweise in Trainings, Vorlagen und Plänen.
- Für neue Zustandsfelder Standardwerte beim Laden alter Daten und beim JSON-Import vorsehen. Prüfe die Validierung in `readBackup` und verwende für Tests ausschliesslich erfundene Einträge.
- Beim CSV-Import dienen Satz-IDs der Duplikaterkennung. Kurzhantelgewichte werden je Hantel gespeichert. Für «Anderes» bleiben frühere Gewichtsangaben in alten Datensätzen erhalten.
- Eine Planwoche leitet ihren Fortschritt aus den gespeicherten Einheiten ab. Das Löschen eines Eintrags kann eine Woche wieder öffnen.

**Keine privaten Backups veröffentlichen.** CSV-Dateien sind in `.gitignore` erfasst. JSON-Backups ausserhalb des Repositorys speichern. Vor jedem Commit die Dateiliste und den Diff prüfen.

## Vor einer Veröffentlichung prüfen

1. Auf einem schmalen Bildschirm ein Training starten, Sätze erfassen, die App neu laden und das Training fortsetzen.
2. Training abschliessen, einen Eintrag bearbeiten und Verlauf, Rekorde und Gerätezusätze prüfen.
3. Einen Plan mit mehreren Übungen teilweise abschliessen und die verbleibenden Übungen fortsetzen.
4. Im Testprofil ein JSON-Backup wiederherstellen. Dieselbe CSV zweimal importieren und die Satzanzahl vergleichen.
5. Nach «Offline bereit» das Netzwerk deaktivieren und die App neu laden. Anschliessend wieder online gehen und die Updateprüfung testen.

## Releases und GitHub Pages

Bei diesem Projekt veröffentlicht GitHub Pages den Branch `main` aus dem Wurzelverzeichnis. Die Konfiguration liegt unter **Settings → Pages → Build and deployment**. Für ein eigenes Deployment siehe die [Anleitung von GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

Bei Änderungen an der App die Versionsnummer im Meta-Element `app-version` in `index.html` und im Cache-Namen `CACHE` in `sw.js` gemeinsam erhöhen. Neue offline benötigte Dateien in `CORE` aufnehmen. Versionsbadge im README und Changelog aktualisieren. Reine Dokumentationsänderungen benötigen keine neue App-Version.

Der Service Worker lädt bei Navigation zuerst die aktuelle HTML-Datei aus dem Netz und verwendet bei einem Ausfall die lokale Kopie. Er löscht beim Aktivieren alte App-Caches desselben Geltungsbereichs. Trainingsdaten liegen separat in LocalStorage. Die manuelle Updateprüfung vergleicht die lokale Versionsangabe mit der veröffentlichten HTML-Datei und fragt vor dem Neuladen nach.
