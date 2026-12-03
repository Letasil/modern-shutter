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
