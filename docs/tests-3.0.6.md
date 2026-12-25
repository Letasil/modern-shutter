# Modern Shutter 3.0.6 – Prüfung der Beschattungsautomatik

## Befund

Der ausgelieferte Generator in `src/daily-automation.js` behandelte den Ausdruck „ungültig oder über dem Grenzwert“ als erfüllte Teilregel. Ein gültiger Azimut konnte genügen, wenn die konfigurierte Temperatur fehlte. Das betraf auch die Sonnenhöhe und die Lux-Regel. Bei einer unbekannten Temperatureinheit verglich die Karte den Rohwert wie Celsius.

Vergleich der von 3.0.5 und 3.0.6 erzeugten Startvorlagen in Home Assistant Core 2025.1.0 bei Tageslicht, 180° Azimut und 24 °C Grenze. Die Prüfung verwendet einen freien Beschattungsmerker und keine Feiertagssperre.

| Temperatur | 3.0.5 | 3.0.6 |
| --- | --- | --- |
| 10 °C | gesperrt | gesperrt |
| 24 °C | gesperrt | gesperrt |
| unavailable | freigegeben | gesperrt |
| unknown | freigegeben | gesperrt |
| 25 °C | freigegeben | freigegeben |

Die Korrektur schließt den reproduzierten Ausfallpfad. Ein durchgehend gültiger Messwert von 10 °C löste in diesem Vergleich keine Beschattung aus. Zur eindeutigen Zuordnung einer realen Fahrt wären der damalige Automations-Trace, die Quellwerte samt Einheiten und eventuell konkurrierende Fahrbefehle erforderlich.

## Umsetzung und Kompatibilität

- `src/daily-automation.js` erzeugt pro Rollladen die Start- und Endausdrücke. Bei `combined` müssen alle ausgewählten Achsen und die verwendete Temperatur gleichzeitig passen. Winkelgrenzen sind inklusive. Die Bereiche der aktuellen Oberfläche sind aufsteigend. Bei `legacy` zählen Sonnenhöhe und die konfigurierten Lux- und Temperaturquellen mit strikter Überschreitung. Unbelegte optionale Felder bleiben frei. Die gemeinsame Wetterquelle gilt bei fehlendem separatem Temperatursensor. °F wird einmal nach °C umgerechnet.
- Home Assistant prüft vor der Aktion erneut dieselbe Regel. Ein dynamisch ausgewertetes Zeitintervall von null Sekunden lässt unmittelbar aufeinanderfolgende Ereignisse im selben Durchlauf zusammenfallen. Bei späteren echten Überschreitungen reagiert die Automation sofort. Es gibt keine zusätzliche Mindestdauer oder Hysterese. Start, Neuladen und erneutes Aktivieren prüfen auch bereits erfüllte Bedingungen.
- `src/native-storage.js` verwendet weiterhin eine native Automation und einen persistenten Schalterhelfer pro Cover. Die allgemeinen Bedingungen in 3.0.5 ließen den Endzweig bereits zu. Seine Messwerte wurden beim Abarbeiten der Warteschlange jedoch nicht erneut geprüft. Die Endregel berücksichtigt jetzt auch dann die aktuellen Werte. Der Endzweig läuft unabhängig von der Startschwelle. Nur ein gültiger Azimut außerhalb des Bereichs oder Sonnenuntergang beendet einen aktiven Zyklus. Bei `hold` wird nur der Merker gelöscht, bei `position` gilt die eingestellte Endposition. Ausfälle allein lösen keine Fahrt aus.
- Ziel erreicht, Antrieb in Bewegung oder explizit fehlende Positionssteuerung verhindern den Positionsbefehl. Bei unbekannter Position kann der Antrieb einmal angesteuert werden. Der Fensterschutz bleibt wirksam. Eine aktive Beschattung löst nach manueller Korrektur keine erneute Startfahrt aus. Bewegungen, die der Antrieb gar nicht zurückmeldet, kann die Karte nicht erkennen.
- Der Builder verwendet die beiden Modi der aktuellen Oberfläche. Die ältere Quelle `src/automation.js` erhält ebenfalls eine Einheitenprüfung und prüft die Verfügbarkeit der Sonne. Ihre früheren Varianten `azimuth` und `independent` bleiben in den Kompatibilitätstests einschließlich Norddurchgang und unabhängiger Auslöser enthalten. Das bisherige Einlesen alter Einstellungen durch das aktuelle Kartenmodell bleibt unverändert.
- Beim Speichern aktualisiert die Karte die Beschattungsrevision von 1 auf 2. Die Automation-ID und die Zuordnungen bleiben erhalten. Mehrere Trigger einer Regel erhalten eigene stabile Kennungen. Das Update verändert keine laufende Installation von selbst.

## Prüfungen

- `tests/daily-rules.test.js` und `tests/native-storage.test.js` prüfen Sensorkombinationen, Moduswahl, Trigger und Aktionszweige, Mehrfachspeicherung, Übernahme von 3.0.5 mit Fensterkontakt und Kalender sowie den Schutz gegen fremde Automationen. Insgesamt 63 Node-Tests.
- `scripts/check-ha.mjs` erzeugt die Testkonfiguration. `tests/ha_runtime.py` führt sie mit Home Assistant Core 2025.1.0, 2026.12.2 und 2026.12.0b7 aus. Der native Konfigurationscheck und drei zusätzliche Laufzeitdurchläufe unter 2025.1.0 waren erfolgreich. Geprüft wurden mehrere unabhängige Antriebe, das Büro-Beispiel, ungültige Werte, fehlende Attribute, °C und °F, wechselnde Messwerte, Start und Reaktivierung, Zielpositionen, Endfahrten, manuelle Eingriffe, Fensterkontakt, Feiertage und die vorhandenen Zeit- und Sonnenregeln.
- Anfangs erwartete der ältere Test eine redundante Fahrt von 100 auf 100 Prozent. Die aktualisierte Prüfung verlangt deren Unterdrückung und prüft eine echte Endfahrt separat. Eine Startprüfung erfasste anfangs auch den späteren Sonnenuntergang und wurde an den Start verschoben. Ein Wiederholungstest deckte ein zusätzlich gespeichertes leeres Darstellungsobjekt auf. Ein Test mit unmittelbar aufeinanderfolgenden Werten deckte einen vorzeitigen Fahrbefehl in Core 2026.12.2 auf. Nach den Korrekturen liefen die Prüfungen erfolgreich.
- Chrome und Edge mit Desktop-, Pixel-7- und Galaxy-Tab-S4-Profilen, Firefox mit 1280, 820 und 500 Pixeln Inhaltsbreite. `scripts/preview.mjs` enthält die Temperatureinheit der Testquelle. Das Glasdesign, die neun Übersetzungen und die Bedienelemente blieben unverändert. Die vorhandenen README-Bilder zeigen diese Oberfläche. Pfade und Maße wurden geprüft.
- Der isolierte HACS-Installer aktualisierte das Dashboard-Modul von 3.0.5 auf 3.0.6. Paketinhalt, Gzip-Datei und die einzelne Dashboard-Ressource wurden mit simuliertem Download und Ressourcenverwaltung geprüft. Der Katalogtest umfasste alle neun Sprachen und zwei Karten nebeneinander mit und ohne Entität. Der neue Screenshot der Azimutliste stimmt bytegenau mit dem vorhandenen README-Bild überein.
- [GitHub-Vorabprüfung](https://github.com/Letasil/modern-shutter/actions/runs/51805097318) für Build, ESLint, TypeScript, Rollup, Chromium, Apple Safari, WebKit mit emuliertem iPhone und iPad sowie Home Assistant. Die Release-Dateien sind `dist/modern-shutter.js` und die generierte `dist/vorschau.html`. Versionsangaben und Hinweise stehen in `package.json`, `hacs.json`, `README.md`, `CHANGELOG.md` und `docs/releases/3.0.6.md`.

Die Gerätedaten und Cover-Dienste wurden simuliert. Die Prüfung erfolgte ohne Zugriff auf produktive Rollläden oder physische Mobilgeräte. Bei der Aktualisierung die Karte neu laden und pro betroffenem Rollladen einmal die Regeln in Home Assistant speichern. Eine bereits erfüllte Bedingung kann sofort eine Fahrt auslösen.
