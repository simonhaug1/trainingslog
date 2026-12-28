# Änderungsverlauf

[Trainingslog](README.md) · [Entwicklung](DEVELOPMENT.md)

Die Einträge folgen den Commits auf `main`. Zwischenstände, die gemeinsam veröffentlicht wurden, stehen unter der jeweiligen App-Version.

## 1.15.0 · 28. Dezember 2026

- Im aktiven Training horizontal zwischen Übungen wischen oder die bisherigen Reiter verwenden.
- Pro Satz optional die verbleibenden Wiederholungen (RIR) angeben. JSON und CSV enthalten die Angaben auch nach dem Export.
- Ausserhalb von Plänen nach zwei gleichen Einheiten den nächsten Gewichtsschritt für offene Sätze vorschlagen. Bei Langhanteln werden die verfügbaren Scheiben berücksichtigt.
- In der Verlaufstabelle steht das Gerätesymbol neben der Minikurve. Der Gerätename bleibt für Screenreader erhalten.

## 1.14.0 · 28. Dezember 2026

- Ausgefüllte Gerätesymbole ersetzen die manuelle Bildauswahl. Neue und bestehende Übungen erhalten das Symbol ihres Geräts automatisch. Ältere Backups mit Bildauswahl bleiben lesbar.

## 1.13.0 · 28. Dezember 2026

- Die Verlaufstabelle zeigt pro Übung eine Minikurve für bis zu zehn Einheiten und einen Vergleich mit dem letzten Training. Der Zeitraum lässt sich auf vier Wochen, drei Monate oder ein Jahr begrenzen.
- Gewicht, Kraft und Volumen stehen in Tabelle und Kurven in derselben Reihenfolge. Die Kurve im Verlauf übernimmt die gewählte Kennzahl.

## 1.12.0 · 28. Dezember 2026

- In den Übungsdetails und im Verlauf zwischen geschätzter Maximalkraft, Höchstgewicht und Trainingsvolumen wechseln. Datenpunkte und Rekorde pro Wiederholungszahl öffnen die zugehörige Einheit in der Kurve.
- Für neue Planübungen wird die höchste Brzycki-Schätzung aus eigenen Sätzen mit 1 bis 12 Wiederholungen vorgeschlagen. Gespeicherte Maximalwerte bleiben erhalten.

## 1.11.0 · 27. Dezember 2026

- Der Planassistent führt durch Systemwahl, Wochenplanung und Vorschau. Trainings sind nummeriert und können optional einen Wochentag erhalten.
- Übungen können mehrmals pro Woche vorkommen. Maximalgewicht und Progression gelten für alle Termine derselben Übung im Plan.
- Die Vorschau zeigt die Vorgaben pro Woche. Einzelne Übungen können einem eigenen System folgen.

## 1.10.0 · 27. Dezember 2026

- Verfügbare Hantelscheiben unter Einstellungen → Training auswählen. Scheiben von 5 bis 20 kg haben denselben Durchmesser und unterschiedliche Dicken. Die Beladung verwendet möglichst wenige Scheiben pro Seite.
- In der Übungsliste den letzten Eintrag und den Rekord direkt vergleichen. Über das Plus einen Wert nachtragen.
- Die Zurück-Taste schliesst offene Dialoge und führt aus Übungsdetails und Trainingsplänen eine Ebene zurück. Suche, Filter und Scrollposition der Übungsliste bleiben erhalten.

## 1.9.0 · 27. Dezember 2026

- Kompakte Satzzeilen mit Gewichtseinheit und gemeinsamer Aktionsleiste für neue Sätze und den Trainingsabschluss.
- Satznummer gedrückt halten oder das Trainingsmenü öffnen, um einen Satz zu entfernen. Notizen sind direkt über das Symbol im Training erreichbar.
- Neue Scheibendarstellung, übersichtlichere Übungsliste, lokal eingebundene Schrift Barlow und neue Dateinamen für die blauen App-Icons.

## 1.8.0 · 27. Dezember 2026

- Blaue Trainingsansicht mit Übungswechsel über Tabs und direkter Eingabe pro Satz.
- Beladung der Langhantel pro Seite für den ausgewählten Satz anzeigen. Bei Kurzhanteln zählt das Gewicht je Hantel, bei «Anderes» die Anzahl Wiederholungen.
- Hell und Dunkel direkt im Training wechseln. Die automatische Darstellung bleibt in den Einstellungen verfügbar.

## 1.7.0 · 27. Dezember 2026

- Helle oder dunkle Darstellung wählen oder dem Gerät folgen. Diagramme und Tabellen übernehmen den gewählten Modus.
- Trainingstage A bis G und eine eigene Progression je Übung auswählen. Die Startseite zeigt die nächste offene Einheit.
- Offene, teilweise absolvierte und abgeschlossene Einheiten unterscheiden. Fehlende Sätze nachholen oder Abweichungen bestätigen.
- Den nächsten Satz hervorheben und gelöschte Sätze im laufenden Training fünf Sekunden lang zurückholen.
- Favoriten in der Übungsauswahl bevorzugen, nach Geräten filtern und im Verlauf Trends vergleichen.
- Stangengewicht und Gewichtsschritte einstellen. Bei Speicherproblemen erscheint eine Warnung mit JSON-Export.

## [1.6.0](https://github.com/simonhaug1/trainingslog/commit/00ff840) · 27. Dezember 2026

- Mehrere Trainingspläne mit eigenen Übungen, Maximalgewichten und Rundungsschritten speichern.
- Zwischen linearer Progression, wöchentlichem 5×5, 5/3/1 und einem eigenen Plan wählen.
- Offene Übungen einer Woche fortsetzen und nach Abschluss einen neuen Zyklus beginnen. Das JSON-Backup enthält Pläne und Fortschritt.

## [1.5.1](https://github.com/simonhaug1/trainingslog/commit/82b0c23) · 27. Dezember 2026

- Sätze in abgeschlossenen Einheiten hinzufügen oder entfernen. Einzelne Übungseinträge nach Bestätigung löschen.

## [1.5.0](https://github.com/simonhaug1/trainingslog/commit/74024db) · 27. Dezember 2026

- Persönliche Rekorde in Tabelle und Kurve hervorheben. Die optionale Konfetti-Animation lässt sich in den Einstellungen deaktivieren.
- Letzten Satz übernehmen und wichtige Trainingsaktionen auf dem Smartphone unten rechts erreichen.

## [1.4.0](https://github.com/simonhaug1/trainingslog/commit/127078f) · 27. Dezember 2026

- Tabellenverlauf mit Datumsspalten, fixierten Spalten und Favoriten eingeführt.
- Gleiche Sätze auf Übungskarten zusammengefasst und die Last je Langhantelseite ergänzt.
- Trainingsvorlagen direkt erstellen und beim Backup zwischen JSON und CSV wählen.

## [1.3.0](https://github.com/simonhaug1/trainingslog/commit/efa0bea) · 26. Dezember 2026

- Kettlebell ergänzt, Kurzhantelsumme berechnet und die Eingabe für «Anderes» auf Sätze und Wiederholungen reduziert.
- Entwicklung je Übung als Kurve mit Vergleich zur vorherigen Einheit dargestellt.

## [1.2.1](https://github.com/simonhaug1/trainingslog/commit/021d7b9) · 26. Dezember 2026

- «Wert eintragen» auf dem Smartphone unten rechts platziert.

## [1.2.0](https://github.com/simonhaug1/trainingslog/commit/6eb04b0) · 26. Dezember 2026

- Vollständige JSON-Sicherung, monatliche Erinnerung und manuelle Updateprüfung eingeführt.
- Vorlagen, Übungsbilder, Notizen, Gewichtstasten und eine veränderbare Übungsreihenfolge ergänzt.

## Erste Fassungen · 26. Dezember 2026

- [Trainingskarten und Gerätevarianten](https://github.com/simonhaug1/trainingslog/commit/a44a993) mit Grundübungen und Wiederholungsauswahl.
- [Erste PWA](https://github.com/simonhaug1/trainingslog/commit/aef0daf) mit lokaler Speicherung, Offline-Funktion und CSV-Backup.
