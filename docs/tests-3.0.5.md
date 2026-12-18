# Modern Shutter 3.0.5 – Prüfung der Dropdowns

## Reproduktion mit dem veröffentlichten Modul 3.0.4

Die heruntergeladene Datei stimmte bytegenau mit dem Tag v3.0.4 überein. Im Vergleich zu 3.0.3 ersetzte 3.0.4 die Entitätsauswahl im modalen Dialog durch eine eigene Liste. Der normale Home-Assistant-Editor kann weiterhin den HA-Picker verwenden. Die Listen für feste Werte sind native Select-Felder.

1. Im Zahnrad-Menü die Azimutquelle von `sensor.azimuth` auf `sun.sun` tippen und direkt die nächste Entitätsliste öffnen. In Chrome blieben zwei Listen offen. Im Eingabefeld stand der neue Wert, im Regelmodell der alte. Beim direkten Speichern meldete die Vorschau Erfolg, obwohl der alte Wert gespeichert wurde.
2. Über den Pfeil öffnen und mit Pfeiltasten und Eingabe auswählen. Der Fokus lag auf der Schaltfläche, der Tastaturhandler erwartete das Textfeld. Reproduziert in Chrome, Edge und Firefox.
3. Das Ändern eines Modus ersetzte auch das fokussierte Select-Feld. Beim Wechsel der Beschattungsart war danach kein Feld mehr fokussiert.
4. Im simulierten HA-Picker die ursprüngliche Entität A auf B und zurück auf A ändern. Der Editor blieb bei B. Dieser Vergleich mit dem ursprünglichen Wert bestand bereits in 3.0.3.

Die genaue Browser- und Gerätekombination der ursprünglichen Meldung ist unbekannt. Die Tests belegen diese konkreten Fehler. Für eine allgemeine Blockade durch CSS, Schattenebenen oder einen zweiten Dialog gab es im Test keinen Nachweis.

## Änderung

Die Karte registriert das Fokusereignis mit `addEventListener`. Beim Klicken auf den Pfeil bleibt der Fokus bis zum Klick erhalten. Pfeiltasten funktionieren auch vom Schalter aus. Beim Ändern einer Entität werden nur ihre abhängigen Felder aktualisiert. Ein vollständiger Neuaufbau an dieser Stelle würde das nächste angeklickte Element zwischen Drücken und Loslassen entfernen. Nach einem Moduswechsel erhält das neue Select-Feld den Fokus. Der HA-Picker vergleicht mit dem zuletzt übernommenen Wert.

Keine Änderungen an Fahrlogik, Speicherformat, vorhandenen Schlüsseln, CSS oder Sprachkatalogen. Ein Wechsel der Ressourcen-URL ist für 3.0.4 nicht nötig.

## Erfolgreiche Vorabprüfungen

| Umgebung | Geprüft |
| --- | --- |
| Google Chrome for Testing 159.0.8154.59 und Microsoft Edge 159.0.4402.55 auf macOS | Desktop, Pixel-7- und Galaxy-Tab-S4-Profile. Öffnen und Schließen, Auswahl per Maus, emuliertem Touch und Tastatur, Leeren, Wechsel, Farbe, Wetter, Sonnen- und Feiertagsregeln, Speichern und Wiederöffnen. |
| Firefox 162 auf macOS | Desktop-Firefox mit 1280, 820 und 500 Pixeln Inhaltsbreite. WebDriver-Klicks und Tastatur in der Entitätsauswahl, Wertewechsel, Speichern und Wiederöffnen mit der Vorschau. Die kleinste tatsächliche Breite war 500 Pixel. |
| Apple Safari 27.2 auf macOS 15 im GitHub-Runner | SafariDriver mit 1280, 820 und 390 Pixeln Inhaltsbreite. Auswahl, Pfeiltasten, Escape, Wechsel, Speichern, Wiederöffnen und Feiertagsliste. |
| Playwright WebKit unter Linux | Emulierte iPhone-16- und iPad-Profile mit Touch. Die lokale WebKit-Installation unterstützt macOS 13 nicht. Der Test lief in GitHub Actions. |
| Browserübergreifende Auswahlprüfung | In Chrome, Edge und WebKit wurden alle Optionen für Farbe, Hintergrund, Beschattungsart, Endposition, Öffnen und Schließen, Sonnenachsen, Feiertagsverhalten und Rollladentyp per Select-API durchlaufen. Firefox und Safari setzen die festen Einstellungen im Test per DOM und Änderungsereignis. Native Betriebssystem-Popups wurden nicht für jede Option manuell geprüft. |
| Regression | 61 Node-Tests, ESLint, TypeScript, Rollup, beide JavaScript-Builds, HACS-Dateistruktur, HA Core 2025.1.0 mit Konfigurations- und Laufzeittest, Öffnen, Stoppen, Schließen, Position, Favoriten, Fensterkontakt, Beschattung, Zeitregeln, neun Wetterzustände und Animationspause. |
| Darstellung | Neun Sprachkataloge, Karten nebeneinander mit und ohne Entität bei 390, 580 und 1050 Pixeln, Katalogvorschau, helle und dunkle Screenshots, Bildmaße und README-Pfade. |
| HACS | Isolierter Test mit HACS-Plugin-Installer 79c9f2a, lokalen Release-Dateien und simulierter Ressourcenverwaltung. Auswahl des JS-Anhangs, Installation, Gzip, Aktualisierung des Versionsparameters und genau eine Dashboard-Ressource. |

Die Tests verwenden simulierte Geräte und für den Browser eine Testverbindung. Es gab keinen Eingriff in eine produktive Installation. Physische Mobilgeräte, eine vollständige produktive Lovelace-Sitzung, die HACS-Oberfläche eines Kunden und alle Kombinationen von Betriebssystemen wurden nicht direkt geprüft. Ein erster Versuch mit der Ende-Taste im nativen Popup änderte in der kopflosen macOS-Sitzung den Wert nicht. Die Tastaturauswahl über den Anfangsbuchstaben am fokussierten Feld funktionierte in beiden Chromium-Browsern.

[Vorabprüfung auf GitHub](https://github.com/Letasil/modern-shutter/actions/runs/50343848650)

## Wiederholen

Im Projektordner `npm run build`, `npm test` und `node scripts/preview.mjs` ausführen. Die genauen Abhängigkeiten und Befehle für Chromium, WebKit, Safari und Home Assistant stehen im [Release-Workflow](../.github/workflows/release.yml). Für Edge kann `CHROME_BIN` auf die Edge-Programmdatei zeigen. Der Safari-Test verwendet den lokalen SafariDriver des isolierten macOS-Runners. Vor der Veröffentlichung müssen beide Prüfaufträge erfolgreich sein.
