# Funktionsinventar und Abgleich

Grundlage ist der veröffentlichte Commit `43812c8` von Letasil/modern-shutter (2.1.0). Die frühere Adresse Letasil/Modern-Shutter-Card liefert beim Abruf 404. Verglichen wurden das Kartenmodul von sharonoren1/modern-shutter-card (Blob `91eb42e`, 1.9.4), die Glasgestaltung von Modern Thermostat und dessen neun Sprachkataloge. Das kleine Symbol im Kartenkopf mit dem zentrierten Prozentfeld entspricht Letasils Darstellung in 1.9.6.

| Anforderung / vorhandene Funktion | Befund vor der Änderung | Nachweis bzw. erforderliche Korrektur |
|---|---|---|
| Auswahlvorschau, kompakte Gruppen und Sections-Größe | Bereits vorhanden | Stub mit und ohne nutzbare Entität, getGridOptions und Gruppen mit eigenen Karten |
| Rollladen, Stoffrollo, Jalousie, Doppelvorhang, links/rechts öffnende Vorhänge | Bereits vorhanden | Gerätetyp oder manuelle Auswahl, vertikales bzw. horizontales Ziehen, optionale Lamellenneigung |
| Einzel- und Gruppenfahrt, Inversion, Presets, Fensterkontakt | Teilweise vorhanden | Presets per Drag oder Tastatur sortierbar, Fensterkontakt sperrt Schließbefehle. Sichtbare Offenmeldung am Fenster und Iconmodus für Gruppen ergänzen |
| Haptik und Sprache | Bereits vorhanden | Haptisches Ereignis bei Bedienung, HA-Sprache, RTL. Keine entsprechenden Auswahlfelder |
| Prozentfeld unter dem kleinen Icon, zentriert und beim Ziehen größer | Fehlerhaft umgesetzt | Feld befindet sich in 2.1.0 in der großen Grafikbühne. An den ursprünglichen Ort zurücksetzen und Mittelpunkt beim Vergrößern messen |
| Rolloform, Maus, Touch, Tastatur, einmalige Positionsfahrt | Bereits vorhanden | Pointer Capture und gemeinsame Prozentrechnung, Vorschau während der Bewegung und Senden beim Loslassen |
| Öffnen und Schließen nach Uhrzeit, Sonnenereignis, Sonnenhöhe, Lux, Sonnenbereich oder Kombination | Bereits vorhanden | Unabhängige Modi für beide Richtungen, Zeitversatz, optionale Zeit- und Schwellwerthelfer |
| Filter und Übersteuerung | Bereits vorhanden | Wochentage, Anwesenheit, Ferien, Feiertag, einstellbare Pause und gespeicherte Mitternachtspause |
| Beschattung mit Azimut, Elevation, Temperatur einzeln oder kombiniert | Bereits vorhanden | Unabhängiger Modus wertet jede konfigurierte Quelle einzeln aus. Ältere UND-Regeln und Luxregeln bleiben lesbar |
| Einmaliges Beschattungsende oder Position halten | Bereits vorhanden | Gespeicherter Aktivmarker, erste gültige Endbedingung, Marker zurücksetzen, kein Nachführen |
| Bereichsgrenzen und reine Sliderbedienung | Bereits vorhanden | Zwei native Regler für jede Achse und Temperatur, Eingabeprüfung und Norddurchgang. Einzelregler für numerische Einstellungen |
| Feiertag am Werktag und Fahrzeitenmenü | Bereits vorhanden | Werktag, Wochenende, eigene Zeiten/Beschattungsfreigabe sowie bisheriges Aussetzen. Speichertext im Katalog |
| Fotomotive, Wetter, Animation und eigenes Bild | Teilweise vorhanden | Wetterbilder, sanfte Bewegung, lokale Bild-URL, reduzierte Bewegung. Automatische Morgen-/Abendphase unterscheiden |
| Neutraler Glasstil bei ausgeschaltetem Bild | Bereits vorhanden | HA-Theme, transparente Flächen, Lichtkante, Blur, Schatten, Hover und Übergänge |
| Fahrbuttons, Einstellungen, optionale Beschriftung | Teilweise vorhanden | Alle Buttons bleiben sichtbar, unterschiedliche Höhen von Fahr- und Menütasten. Gleiche Geometrie und Trennung herstellen |
| Fahrzustand | Bereits vorhanden | Öffnen am oberen Anschlag, Schließen am unteren Anschlag und Stopp im Stillstand deaktiviert. Gegenrichtung bleibt für die nächste Fahrt bedienbar |
| Tooltips | Teilweise vorhanden | Fahr- und Menübuttons und Bereichsgriffe übersetzt. Direkte Titel an Einzelreglern, Wochentagen, Speichern und Schließen ergänzen |
| Farben nach Behangteil und Theme | Bereits vorhanden | Rahmen-, Lamellen- und Stofffarbe mit hellen und dunklen Überschreibungen |
| Neun Sprachen, Meldungen, Menüs und Einheiten | Teilweise vorhanden | Gleiche Katalogschlüssel. Einheiten der Bereichsregler und fehlende Statusmeldung auslagern |
| GitHub-Vorschau und README | Teilweise vorhanden | Fünf Browser-Screenshots, SmartSphere-Verweis. Neue 1280 × 640-Vorschau mit aktuellen Karten und korrigierter Anzeige erforderlich |
| TypeScript und Rollup | Teilweise vorhanden | Typdeklarationen werden geprüft, das Auslieferungsmodul wird mit Node gebaut. TypeScript-Emission und echten Rollup-Bau samt Ausführung ergänzen |
| ESLint, HACS, HA Core | Bereits vorhanden | CI lintet, vergleicht Manifest und Modul und führt simulierte Geräte mit HA Core aus |
| Desktop, Tablet, Mobil, beide Themes und neue Funktionen | Teilweise vorhanden | Desktop/Mobil und Screenshots vorhanden. Explizite Tablet-, Geometrie-, Hintergrund- und Tooltip-Prüfungen ergänzen |
| Release und Installation | Bereits vorhanden | SemVer, versionsgleiches Manifest, Tag, Release-Anhang und bytegenauer Rückdownload |

Die Referenzoptionen für manuelle Sprache, Haptikschalter und das vollständige Ausblenden der Fahrbuttons widersprechen dem ausdrücklichen Auftrag. Die Karte bezieht ihre Sprache von HA, gibt Bedienfeedback und lässt die Fahrbuttons sichtbar. Der Abschnitt „Qualitätsprüfung“ in den Release Notes verlinkt den zugehörigen Prüflauf.

## Abnahme nach den 16 Punkten des Auftrags

| Punkt | Verhalten und Prüfung |
|---|---|
| 1 · Konfiguration | Keine Sprach- oder Haptikauswahl. Der Chromium-Test übergibt absichtlich widersprüchliche alte Kartenwerte und prüft die von HA vorgegebene Sprache sowie das Haptikereignis. |
| 2 · Beschattung | Alle acht Teilmengen der drei Sensoren im Compiler getestet. HA Core prüft Eintritt, überlappende Bereiche, ausgefallenen Sensor und genau eine Endfahrt je Beschattungszyklus. |
| 3 · Optionale Entitäten | Leere Achsen erzeugen keine Auslöser. Getrennte Azimut-, Elevations-, Temperatur- und Feiertagsquellen sind einstellbar. Ohne verfügbare Sonnen- oder Wetterquelle bleibt der automatische Fotohintergrund aus. |
| 4 · Slider | Chromium prüft zwei getrennte Griffe pro Bereich, sichtbare Werte, Tooltips und ungültige Temperaturen. Zeit, Positionsziel, Schwellwerte und Pausendauer nutzen Einzelregler. |
| 5 · Positionsverhalten | Pointer-Ereignisse für Maus und Touch. Keine Übertragung beim Ziehen, ein Positionsbefehl beim Loslassen. Geometrievergleich des Prozentfelds unter dem kleinen Icon vor, während und nach dem Ziehen. |
| 6 · Hintergründe | Zehn Fotoadressen lieferten Bilddaten. Getrennte Morgen- und Abendphase. Im Browser wurden Wetterwechsel, abgeschaltete Motive und die Bewegungseinschränkung des Betriebssystems geprüft. |
| 7 · Design | Echte Bildschirmaufnahmen der Glasoberfläche in Hell und Dunkel, neutraler Hintergrund und Akzentfarbe des Themes. Der charakteristische Rahmen, die Kassette und die Lamellen bleiben erhalten. |
| 8 · Buttons | Drei Fahrbuttons und zwei separate Menüicons. Gleiche Höhe von 46 px auf dem Tablet gemessen. Gruppenfahrbuttons berücksichtigen die Beschriftungsoption. |
| 9 · Status | Öffnen am oberen Anschlag, Schließen am unteren Anschlag und Stopp im Stillstand deaktiviert. Sichtbarkeit bleibt erhalten. Der Fensterschutz gilt auch für Gruppenfahrten. |
| 10 · Manuelle Pause | Ein Schalter und bei Aktivierung ein Minutenregler. Der Browser prüft, dass „bis Mitternacht“ bei einer alten Regel erhalten bleibt, auf 47 Minuten geändert und ausgeschaltet werden kann. |
| 11 · Tooltips | Lokalisierte Hinweise für Menü-, Fahr- und Wochentagsbuttons, Einzel- und Bereichsregler, Dialog schließen und Regeln speichern. |
| 12 · Feiertage | HA Core rendert die generierten Bedingungen für einen festen Donnerstag mit aktivem und inaktivem Feiertagssensor. Werktag, Wochenende, eigene Regeln und die bestehende Feiertagssperre sind getrennte Testfälle. |
| 13 · Übersetzungen | Externe Kataloge für DE, EN, ES, FR, NL, PL, RU, TR und AR. Der Build verlangt identische Schlüssel. Die Fenstermeldung und Bereichseinheiten nutzen ebenfalls die Kataloge. |
| 14 · Speichertext | Der deutsche Katalog enthält „Regeln in Home Assistant speichern“. Der Browsertest speichert über dieses Formular und liest die Regel im Editor wieder. |
| 15 · Farben | Eigene Werte für Stoff, Lamellen und Rahmen je Theme. Chromium prüft den dunklen Lamellenwert. Die README zeigt beide Themes. |
| 16 · Qualität und Release | 40 Node-Tests, Typprüfung, TypeScript-Emission, Rollup, ESLint, HACS-Dateistruktur, HA-Konfigurations- und Laufzeittest. Chromium führt dieselben Bedienprüfungen sowohl mit dem Auslieferungsmodul als auch mit dem Rollup-Ergebnis durch. |

Die Prüfungen verwenden simulierte Geräte. Die Fotomotive werden bei Verwendung von Unsplash geladen. Die neue Vorschaugrafik ist ein ungestreckter Chromium-Screenshot mit 1.280 × 640 Pixeln und 204.282 Bytes. Sie zeigt zwei echte Karteninstanzen mit Prozentfeld, Lamellenneigung, Favoriten und Fensterkontakt.
