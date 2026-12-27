# Trainingslog — Progressive Web App

Statische, mobile Web-App. Kein Servercode, keine Datenbank, keine Anmeldung oder externe Bibliotheken. Die Trainingsdaten werden im lokalen Speicher des Browsers gespeichert. Sie werden nicht an GitHub oder einen anderen Server gesendet.

## GitHub Pages veröffentlichen

1. ZIP entpacken. Die Dateien direkt im Wurzelordner eines neuen GitHub-Repositories ablegen (inkl. `icons/`, `.nojekyll`, `manifest.webmanifest`, `sw.js` und `index.html`). Bei GitHub Free muss das Repository für Pages öffentlich sein.
2. Im Repository **Settings → Pages** öffnen.
3. **Build and deployment → Source → Deploy from a branch** auswählen.
4. Branch `main`, Ordner `/ (root)` wählen und speichern.
5. Nach dem Deployment die HTTPS-Adresse öffnen, z. B. `https://BENUTZERNAME.github.io/trainingslog/`.

**Datenschutz:** Nur den Inhalt dieses ZIP ins Repository laden. Private CSV-Trainingsdaten niemals mit hochladen oder committen. In der öffentlichen App befinden sich keine persönlichen Einträge. Die CSV wird auf dem Gerät importiert.

## Auf dem Smartphone

- iPhone: in Safari öffnen, Teilen → Zum Home-Bildschirm → Als Web-App öffnen (falls angezeigt).
- Android: in Chrome öffnen, Browser-Menü → App installieren oder Zum Startbildschirm hinzufügen.
- Anschliessend die Web-App über das neue Symbol starten. Unter **Einstellungen → CSV importieren** eine private CSV auswählen. Falls bereits Trainings in der alten HTML-Version hinzugekommen sind, diese zuerst dort exportieren und dann die aktuelle CSV importieren.
- Unter Einstellungen prüfen, ob «Offline bereit» angezeigt wird. Danach funktioniert der App-Kern auch ohne Internet, solange der Browser den lokalen Speicher und Cache behält.

## Updates und Backups

Bei einer neuen Version die Dateien direkt ersetzen und auf dieselbe Branch pushen. URL und LocalStorage-Schlüssel beibehalten. Bei Änderungen an gecachten Ressourcen zusätzlich den `CACHE`-Versionssuffix in `sw.js` erhöhen. Die Web-App lädt die HTML-Version bei Online-Navigation aktuell; kein erzwungener Reload während eines Trainings. Die Daten bleiben auf demselben Browser/Profil/Gerät und derselben Adresse gespeichert. Geräte synchronisieren sich nicht miteinander. CSV regelmässig exportieren und sicher aufbewahren; beim Löschen der Browserdaten oder der Web-App können Daten verloren gehen. CSV umfasst abgeschlossene Trainings/Einzeleinträge, nicht ein noch aktives Training oder unbenutzte Übungen.

## Backup und Wiederherstellung

Unter **Einstellungen → Backup erstellen → JSON** die JSON-Datei herunterladen und ausserhalb der App aufbewahren. Sie enthält auch laufende Trainings, Vorlagen, Gerätevarianten, Notizen und die Bildauswahl. Ein Import ersetzt nach Bestätigung die lokalen Daten. Vorher den aktuellen Stand sichern. CSV ergänzt dagegen abgeschlossene Einträge anhand der Satz-IDs. Bereits vorhandene Sätze werden beim CSV-Import nicht überschrieben.

Die Erinnerung erscheint in der App nach einem Kalendermonat ab dem ersten Start dieser Funktion oder dem letzten JSON-Export. Die App kann den Start eines Downloads erkennen, aber nicht, ob die Datei anschliessend aufbewahrt wurde.

## Training

Unter **Training → Meine Vorlagen → Neue Vorlage** Übungen in der gewünschten Reihenfolge auswählen und die Vorlage benennen. Dafür muss kein Training gestartet werden.

Im laufenden Training lassen sich Karten über **Reihenfolge** am Griff ziehen oder mit den Pfeilen versetzen. **Als Vorlage speichern** übernimmt die aktuelle Übungsreihenfolge. Das geht auch im aufgeklappten Verlauf. Beim Start einer Vorlage werden die letzten Satzwerte der jeweiligen Übung vorgeschlagen.

Einträge lassen sich im Verlauf und in der Übungsansicht bearbeiten. Eine Datumsänderung gilt für die ganze Einheit. Die Notiz gehört zur Übung in dieser Einheit. Bilder in der Übungsansicht wechseln oder entfernen. Die Piktogramme sind offline verfügbar.

## Trainingspläne

Unter **Training → Meine Trainingspläne → Neuer Trainingsplan** einen Namen und ein System wählen. «So funktioniert’s» erklärt die Vorgaben. Übungen in gewünschter Reihenfolge hinzufügen. Pro Übung sind das Maximalgewicht für eine Wiederholung (1RM) und ein Rundungsschritt einstellbar. Bei Kurzhanteln gilt der Wert pro Hantel. «Anderes» übernimmt nur Sätze und Wiederholungen.

Die lineare Vorlage und das wöchentliche 5×5 sind anpassbare Beispiele. Die [5/3/1-Vorlage nach Jim Wendler](https://t-nation.com/t/5-3-1-how-to-build-pure-strength/281694) enthält die Hauptsätze einschliesslich der leichteren vierten Woche. Grundlage sind 90 % des 1RM. Plus-Sätze starten mit der Mindestanzahl, die tatsächliche Wiederholungszahl lässt sich im Training ändern.

Jede Woche ist eine gemeinsame Vorgabe für die ausgewählten Übungen. Beim Start lädt die App die noch offenen Übungen. Eine Übung zählt als absolviert, sobald mindestens ein Satz gespeichert wurde. Nach Abschluss aller Übungen springt die Ansicht zur nächsten offenen Woche. Die Zuordnung hängt an den gespeicherten Einträgen. Ein gelöschter Eintrag kann daher eine Woche wieder öffnen. «Neuer Zyklus» kopiert den abgeschlossenen Plan mit neuer Kennung. Pläne, Vorgaben und Fortschritt sind im vollständigen JSON-Backup enthalten.

## Verlauf und Geräte

Im Verlauf bleiben Übung und aktueller Wert beim seitlichen Scrollen sichtbar. Langes Drücken auf einen Übungsnamen schaltet den Favoritenstatus um. Die markierten Übungen erscheinen oben mit einem grünen Strich. Antippen öffnet die Kurve mit einer weiteren Möglichkeit zum Markieren. Einzelne Werte lassen sich durch Antippen bearbeiten.

Die Übungsübersicht und Details fassen aufeinanderfolgende identische Sätze als Gewicht mit (Sätze × Wiederholungen) zusammen. Bei Langhanteln ist das eingegebene Gewicht inklusive 20 kg Stange. Die zusätzliche Last je Seite entspricht der Hälfte des restlichen Gewichts.

Im Verlauf zeigt die Übungsauswahl die letzten zehn Einheiten und die Veränderung gegenüber der vorherigen Einheit. Für Langhantel und Kettlebell zählt das höchste eingetragene Gewicht. Bei Kurzhanteln wird das Gewicht pro Hantel gespeichert und für den Vergleich verdoppelt. Auch der CSV-Export enthält weiterhin das Gewicht pro Hantel.

Bei «Anderes» werden nur Sätze und Wiederholungen eingegeben. Für die Kurve zählt die höchste Wiederholungszahl eines Satzes, bei Bereichen das obere Ende. Alte Gewichtsangaben bleiben in der Historie und im Backup erhalten.

## Versionen

Bei Releases die Versionsnummer in `meta[name="app-version"]` in `index.html` und im Cache-Namen in `sw.js` gemeinsam erhöhen. Die manuelle Prüfung in den Einstellungen vergleicht die lokale Version mit der veröffentlichten HTML-Datei.

## Lokale Entwicklung

Für die PWA einen HTTP-Entwicklungsserver auf `localhost` verwenden, nicht `file://`. Die Offline-Funktion benötigt HTTPS (oder localhost bei der Entwicklung). Ein Handy im lokalen Netzwerk braucht für die PWA ebenfalls HTTPS.

Weitere Hinweise: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
