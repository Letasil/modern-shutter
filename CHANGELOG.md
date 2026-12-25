# Changelog

## Modern Shutter 3.3.0

**Dauerhaft einschalten** · Bei aktiven Fahrzeiten oder aktiver Beschattung und ausgeschalteter Automation erscheint die Schaltfläche im gelben Hinweis. Ein Klick aktiviert die zugehörige Automation und setzt ihren Startwert auf `initial_state: true`. Damit startet sie auch nach einem Neustart von Home Assistant oder einem Neuladen der Automation eingeschaltet. Das Dashboard kann geschlossen bleiben.

Die Karte prüft die Zuordnung und den gespeicherten Stand vor dem Schreiben. Nur der Startwert ändert sich. Ist er bereits aktiv, genügt der Einschaltbefehl. Zeitpläne, Sensoren, Beschattung, Fensterkontakte, Zuordnungen und Gestaltung bleiben erhalten. Die Funktion benötigt ein Administratorkonto.

**Nach dem Update** das Dashboard neu laden. Frühere Einschaltungen mit 3.2.0 werden nicht rückwirkend geändert. Wenn der Hinweis wieder erscheint, einmal „Dauerhaft einschalten“ wählen. Ein späteres manuelles Ausschalten über den Home-Assistant-Schalter gilt bei festem Startwert nur bis zum nächsten Neuladen oder Neustart. Für dauerhaft manuellen Betrieb Fahrzeiten und Beschattung auf der Karte deaktivieren und speichern.

**Aktive Beschattungsregeln können sofort eine Fahrt auslösen.** Verpasste Fahrzeiten werden nicht nachgeholt.

## Modern Shutter 3.2.0

**Automation einschalten** · Bei aktiven Fahrzeiten oder aktiver Beschattung und ausgeschalteter Automation erscheint die Schaltfläche direkt im gelben Hinweis. Ein Klick schaltet nur die zugehörige Automation über `automation.turn_on` ein. Die Karte wartet auf den Status „Ein“ von Home Assistant und verhindert Doppelklicks. Bei einem Fehler oder nach zehn Sekunden ohne Bestätigung erscheint ein Hinweis und ein erneuter Versuch ist möglich.

Die Schaltfläche benötigt ein Administratorkonto und erscheint im regulären Dashboard. Beim Einschalten bleiben Regeln, Startzustand, Zuordnungen und Karteneinstellungen unverändert. Ein gespeicherter Startwert `initial_state: false` kann die Automation beim nächsten Neustart oder Neuladen wieder ausschalten. **Aktive Beschattungsregeln können sofort eine Fahrt auslösen.** Verpasste Fahrzeiten werden nicht nachgeholt.

## Modern Shutter 3.1.0

**Hinweis direkt am Rollo** · Wenn Fahrzeiten oder Beschattung aktiviert sind und die zugehörige Automation in Home Assistant ausgeschaltet ist, erscheint ein gelber Hinweis. Er verschwindet beim Einschalten. Die Karte schaltet die Automation nicht selbst ein. Die Prüfung benötigt ein Administratorkonto zum Lesen der gespeicherten Regeln. Bei fehlendem oder unbekanntem Automationszustand erscheint keine Warnung.

**Automatisches Regelupdate** · Nach dem Update das Dashboard einmal als Administrator mit einer regulären Modern-Shutter-Karte laden. Die Karte prüft die in Home Assistant registrierten Modern-Shutter-Automationen aller Räume. Die Vorschau und der Kartenkatalog starten keine Aktualisierung.

Die Karte erzeugt die Fahrlogik aus den vorhandenen Einstellungen und schreibt nur geänderte Automationen. Zeitpläne, Sensoren, Beschattungswerte, Fensterkontakt, Gestaltung, Namen und Zuordnungen bleiben erhalten. Ein ausgeschaltetes Programm bleibt aus. Weicht der aktuelle Schalter vom erzeugten Startwert ab, übernimmt die Automation den Schalterzustand als Startwert und sichert den früheren Wert in `msc_previous_initial_state`.

Bei einem Konflikt erscheint ein Hinweis mit den betroffenen Entitäten. Nach dem Ende einer laufenden Aktion oder nach Behebung des Konflikts das Dashboard neu laden. Bei einer aktiven Beschattung kann das Neuladen der Automation sofort eine Fahrt auslösen.

## Modern Shutter 3.0.6

- Alle ausgewählten Messquellen müssen gültig sein. Ein ausgefallener Temperatursensor kann die Beschattung auch bei passendem Azimut nicht mehr freigeben. °F wird in °C umgerechnet. Eine unbekannte Einheit sperrt den Start.
- Home Assistant prüft die Messwerte bei der Ausführung erneut. Eine aktive Beschattung bleibt bei Sensorausfall erhalten. „Position beibehalten“ löst am Ende keine Fahrt aus.
- Die Automation überspringt Positionsbefehle bei erreichtem Ziel, laufender Fahrt und ausdrücklich fehlender Positionsunterstützung.

**Update** · In HACS die Dashboard-Karte aktualisieren oder `modern-shutter.js` manuell ersetzen. Dashboard neu laden. Dann als Administrator bei jedem Rollladen mit Beschattung im Zahnrad einmal **Regeln in Home Assistant speichern**. Dabei kann die Automation bei erfüllten Bedingungen sofort fahren. Die interaktive `vorschau.html` arbeitet mit Beispieldaten.

## Modern Shutter 3.0.5

- Beim Wechsel zwischen Entitätsfeldern wird die Eingabe übernommen und die vorherige Liste geschlossen. Auch nach dem Leeren eines Felds bleibt der nächste Klick wirksam.
- Nach dem Öffnen über den Pfeil kannst du mit den Pfeiltasten auswählen, mit Eingabe bestätigen und mit Escape die Liste schließen.
- Die Modusauswahl behält ihren Tastaturfokus. Der Dashboard-Editor übernimmt auch die Rückkehr zur ursprünglich ausgewählten Entität.

Das Update übernimmt bestehende Karten, Zuordnungen und Fahrregeln aus 3.0.4. In HACS die Dashboard-Karte aktualisieren und die Ansicht neu laden. Bei manueller Installation die bisherige Datei durch `modern-shutter.js` ersetzen. Die interaktive `vorschau.html` verwendet Beispieldaten.

[Prüfbericht](https://github.com/Letasil/modern-shutter/blob/v3.0.5/docs/tests-3.0.5.md) · [SmartSphere](https://www.smart-sphere.eu/)

## Modern Shutter 3.0.4

- Die Entitätsauswahl in modalen Kartenmenüs lässt sich wieder mit Touch, Maus und Tastatur bedienen.
- Wettereffekte bleiben bei blockierten Bildquellen sichtbar und pausieren bei Karten außerhalb des sichtbaren Bereichs.
- Die Release-Prüfung testet Editor, Rollladensteuerung und Wettervorschau in Desktop-, Android-, iPhone- und iPad-Browserprofilen.
- Beim Upgrade von 3.0.3 werden die vorhandene Karte und ihre gespeicherten Regeln direkt weiterverwendet.

## Modern Shutter 3.0.3

Fehlerbehebung in der Animation.

## Modern Shutter 3.0.2

- Die Beschattung fährt pro Aktivierung einmal in die Beschattungsposition und merkt sich die Aktivierung auch bei **Position beibehalten**.
- Die Beschattung endet beim Verlassen des Azimutbereichs oder bei Sonnenuntergang. Eine gewählte Endposition wird einmal angefahren. Manuelle Positionen bleiben zwischen diesen Ereignissen erhalten.
- Die Einstellung **Hintergrund animieren** im Dashboard hat Vorrang vor älteren gespeicherten Darstellungsregeln. Reduzierte Bewegung wird weiterhin berücksichtigt.
- Die README zeigt erstmals separate animierte Wetteraufnahmen für Regen und Schnee im mobilen Layout.
- Nach dem Update bestehende Beschattungsregeln einmal in Home Assistant speichern.

## Modern Shutter 3.0.1

- Die Wetterentität wird nur noch an einer Stelle in der Kartenkonfiguration ausgewählt und für Wetterhintergrund sowie wetterbasierte Beschattung gemeinsam verwendet.
- Separate Temperatursensoren bleiben verfügbar und haben bei der Beschattung Vorrang vor der gemeinsamen Wetterentität.
- Alte Wetterauswahlen aus dem Temperaturfeld und den Beschattungsregeln werden in die gemeinsame Wetterauswahl übernommen.
- Nach einer Änderung der gemeinsamen Wetterentität die Beschattungsregeln einmal in Home Assistant speichern, damit die laufende Serverregel dieselbe Auswahl verwendet.

## Modern Shutter 3.0.0

Das Foto im Fenster steht still. Transparente Wolken ziehen im Himmel, Schneeflocken fallen in zwei Ebenen, Regentropfen fallen vor dem Motiv und Sterne funkeln bei klarer Nacht. Eigene Fotos und Landschaftsmotive ohne Wettereffekt bleiben ruhig. Bei ausgeschalteter Hintergrundanimation oder reduzierter Bewegung bleibt die Wetterszene statisch.

Im Modus **Wetter** bestimmt der aktuelle Zustand der ausgewählten HA-Wetterentität das Motiv. Schauer, Starkregen, Schnee, Schneeregen, Hagel, Nebel, bewölkter Himmel, Sonne und klare Nacht werden passend dargestellt.

**Installation:** Das HACS-Modul registriert ausschließlich `custom:modern-shutter`. Das Release enthält das Kartenmodul und seine interaktive Vorschau. Bestehende reguläre Karten behalten ihre Konfiguration. Wer noch eine separate Lab-Kachel nutzt, richtet eine reguläre Karte für dieselbe Cover-Entität ein und überträgt die gewünschten Fahrregeln. Vor dem Aktivieren der neuen Fahrregeln die alten Lab-Fahrregeln deaktivieren. Eine manuell installierte Lab-Ressource und ihr Begleiter werden durch ein HACS-Update nicht deinstalliert.


## Modern Shutter 2.3.2

Rollofarbe, Fenstermotiv und eigene Bild-URL lassen sich im Zahnrad-Menü auswählen. Die Auswahl erscheint in der Karte und wird mit „Regeln in Home Assistant speichern“ übernommen. Die Kartenvorschau passt sich dem verfügbaren Platz an und ist maximal 340 Pixel breit. Bei aktivierter Hintergrundanimation bewegen sich auch die Fotos im festen Fensterausschnitt. Regen fällt, Schnee rieselt und zwei getrennte Sterngruppen funkeln.

Der konfigurierte Fensterkontakt schützt jetzt auch Zeitpläne, Beschattung und Endfahrten. Bei aktiviertem Schutz gibt nur ein ausdrücklich geschlossener Kontakt Abwärtsfahrten frei. Für Positionsbefehle wird die aktuelle HA-Behangposition geprüft. Bei unbekannter Höhe bleiben Öffnen, Stopp und das Ziel 100 % verfügbar. Meldet der Antrieb eine laufende Schließfahrt und unterstützt Stopp, kann die aktive Serverregel beim Öffnen des Kontakts einen Stoppbefehl senden.

Im visuellen Karteneditor unter **Einstellungen** den **Fenstersensor** wählen und **Schließen bei offenem Fenster sperren** aktivieren. Nach dem Update die Karte als Administrator öffnen und die Regeln für jeden betroffenen Rollladen einmal in Home Assistant speichern. Danach wirkt die Prüfung für diese Regeln bei geschlossenem Dashboard. Bei der separaten Lab-Installation auch den Begleiter aus dem Release aktualisieren und Home Assistant neu starten.

Andere Automationen, direkte HA-Dienstaufrufe und physische Schalter haben eigene Befehlswege. Die Karte kann einen Motor ohne Zustandsrückmeldung oder Stopp-Unterstützung nicht zuverlässig während der Fahrt anhalten.


## Modern Shutter 2.3.1

Die reguläre HACS-Karte `custom:modern-shutter` verwendet dieselbe Oberfläche wie die Simulation. Uhr und Zahnrad liegen oben rechts, bei sichtbaren Favoriten stehen die Fahrbuttons links und die vier Favoriten unter dem Fenster. Im Wettermodus folgt der Fensterausschnitt der aktuellen Wetterentität. Explizit deaktivierte Favoriten und Hintergründe bleiben deaktiviert.

Bestehende Dashboard-Karten übernehmen das Layout beim Aktualisieren der HACS-Ressource und Neuladen des Dashboards. Der bisherige Kartentyp, die Cover-Entität und die ID der nativen HA-Automation bleiben erhalten. Die reguläre Karte speichert weiterhin über Home Assistant. Die separate Lab-Installation kann ihren Begleiter weiterverwenden.

Die Standalone-Vorschau der regulären Karte lädt den veröffentlichten JavaScript-Code mit simulierten Entitäten. Die Browserprüfung vergleicht die Darstellung beider Kartentypen.


## Modern Shutter 2.3.0

- Der Fensterhintergrund im Modus „Wetter“ folgt dem aktuellen Zustand der gewählten Wetterentität und wechselt bei Zustandsänderungen. Bei fehlenden Wetterdaten bleibt das Fenster neutral.
- Regen, Schnee, Sterne, Wolken und Gewässer erhalten passende Animationen im Fensterausschnitt. Weitere Fotos und eigene Bilder erhalten einen sanften Lichteffekt. Reduzierte Bewegung wird berücksichtigt.
- Der Abschnitt „Bedingungen und Fahrpause“ entfällt einschließlich Anwesenheit, Feriensperre und manueller Pause. Bereits in Home Assistant gespeicherte Regeln einmal öffnen und speichern, damit auch die laufende Regel aktualisiert wird.
- Das HACS-Modul enthält außerdem Modern Shutter Lab mit Wochentagsplänen, vier Favoriten und kombinierter Beschattung. Bestehende Karten behalten ihren Kartentyp. Für serverseitige Regeln der Lab-Karte den Begleiter aus Modern-Shutter-Lab.zip installieren. Eine zuvor manuell eingetragene Lab-JavaScript-Ressource beim Wechsel zum HACS-Modul entfernen, damit der Browser die neue Implementierung lädt.


## Modern Shutter 2.2.0

- Die Prozentanzeige sitzt wieder zentriert unter dem kleinen Icon im Kartenkopf. Beim Ziehen wächst sie um ihren Mittelpunkt. Ein Loslassen sendet einen Positionsbefehl und setzt die Anzeige auf Normalgröße zurück.
- Einheitliche Fahr- und Menütasten. Auch die Gruppensteuerung unterstützt reine Icons. Ein konfigurierter Fensterkontakt meldet ein offenes Fenster direkt auf der Karte.
- Wetterhintergründe unterscheiden Morgen- und Abenddämmerung. Ohne verwertbare Sonnen- und Wetterdaten bleibt die neutrale Glasfläche sichtbar.
- Die manuelle Fahrpause hat einen Schalter und einen Minutenregler. Gespeicherte Mitternachtsregeln gelten bis zur Änderung weiter.
- Ergänzte Tooltips und Übersetzungen in neun Sprachen, neue Browser-Screenshots und eine 1280 × 640 Pixel große GitHub-Vorschaugrafik.
- Unabhängige Beschattung, Zeitpläne, Feiertagsregeln, einmalige Endposition und vorhandene Kartenkonfigurationen bleiben verfügbar.

### Prüfung

Der [Abgleich aller 16 Auftragspunkte](https://github.com/Letasil/modern-shutter/blob/v2.2.0/docs/anforderungsabgleich.md) dokumentiert den Ausgangsstand und die Prüfmethode. Die [Funktionsprüfung](https://github.com/Letasil/modern-shutter/actions/runs/47161193833) umfasst 40 Node-Tests, ESLint, TypeScript, Rollup, HACS-Dateistruktur, HA Core 2025.1.0 mit simulierten Geräten sowie Bedienung in Chromium bei Mobil-, Tablet- und Desktopgröße. Die [Fotoprüfung](https://github.com/Letasil/modern-shutter/actions/runs/47160951846) bestätigte den Abruf aller zehn Bildquellen.

### Installation

HACS-Dashboard-Repository **Letasil/modern-shutter**, Kartentyp **custom:modern-shutter**, Release-Datei **modern-shutter.js**. Die öffentliche Kartenkennung und die IDs der gespeicherten Regeln bleiben gleich.


## Modern Shutter 2.1.0

- Unabhängige Beschattung nach Azimut, Elevation oder Außentemperatur. Alle drei Quellen sind optional und besitzen eigene Bereichsregler. Ein aktiver Vorgang kann beim Verlassen eines Bereichs eine einmalige Endfahrt auslösen.
- Feiertage auf Werktagen unterstützen reguläre Wochentage, Wochenendverhalten und eigene Fahrzeiten mit eigener Beschattungsfreigabe. Die bisherige Feiertagssperre bleibt verfügbar.
- Einstellbare Fahrpause bis 1.440 Minuten. Ältere Regeln einschließlich der Pause bis Mitternacht bleiben verwendbar.
- Gruppen, Vorhänge, Rollos und Jalousien, horizontales Ziehen für Vorhänge, Lamellenneigung, umgekehrte Position, Fenstersperre und sortierbare Positionsfavoriten.
- Neutrale Glasoptik, helle und dunkle Farbprofile, Fotohintergründe mit optionaler Bewegung, sichtbare Fahrbuttons mit Zustandsanzeige und optionalen Beschriftungen. Der Prozentwert unter dem Behang wächst während der Bedienung.
- Konfigurationsdokumentation, öffentliche Typen, neun Übersetzungskataloge und fünf Browser-Screenshots aktualisiert.

### Installation

In HACS das Dashboard-Repository **Letasil/modern-shutter** verwenden. Der installierbare Anhang heißt **modern-shutter.js**. Kartenkennung und bestehende Automations-IDs bleiben erhalten.

### Qualitätsprüfung

40 Node-Tests, reproduzierbarer Modulbau, ESLint, TypeScript-Typprüfung, Chromium auf Mobil- und Desktopgröße sowie Home Assistant Core 2025.1.0 mit simulierten Sensoren und Fahrdiensten. Geprüft wurden unter anderem Auswahlvorschau, Maus und Touch, Gruppenbefehle mit Fenstersperre, Temperatur ohne Sonnensensor und einmalige Endfahrt bei überlappenden Bereichen. Die README enthält Aufnahmen des hellen und dunklen Themes.

Beim Testen gefundene und behobene Fehler: Der Wechsel von mobiler zu Desktop-Emulation lud das Testdokument neu. Der Browsertest initialisiert die Karte danach erneut. Ein unvollständiger Entitätseintrag konnte die Suche nach der Kartenautomation abbrechen. Die Suche überspringt solche Einträge. Getestet wurde mit simulierten Geräten.


## 2.0.0

- Neuer HACS-Eintrag **Modern Shutter** unter `Letasil/modern-shutter`.
- Eigenständige Ressource `modern-shutter.js` und Kartentyp `custom:modern-shutter`. Bestehende Letasil-Fahrregeln behalten ihre IDs.
- Die Uhr für Fahrzeiten und das Zahnrad für Einstellungen erscheinen als reine Symbolbuttons.

## 1.9.6

- Uhr und Zahnrad erscheinen unten rechts als reine Symbolbuttons mit übersetzten Tooltips und zugänglichen Namen.

## 1.9.5

- Prozentanzeige für die Rollladenposition steht direkt unter dem Karten-Icon.
- Neuer Rollladenkasten mit schmalen Führungsschienen, Glasbuttons und optionalem Hintergrundbild pro Karte.
- Sichtbar beschriftete Menüs für Fahrzeiten und Einstellungen auf der Karte und im visuellen Editor.
- Spaltenabhängige Bedienleiste, automatische Zeilenhöhe und beschriftete Beispielvorschau ohne zugeordneten Antrieb.
- Automatisches haptisches Feedback für Menüs und Fahrbefehle auf unterstützten Geräten. Die Sprache folgt dem Home-Assistant-Profil.

## 1.2.0

- Größere zentrale Rollografik mit Vorschau beim Ziehen, Maus-, Touch- und Tastaturbedienung. Positionsbefehle beim Loslassen. Die Fahrtasten schließen die Karte ab.
- Fahrzeiten über die Uhr, Einstellungen und verfügbare Messwerte über das Zahnrad. Versionsanzeige und Status „Offen“ entfallen.
- Sonnenbereiche für Öffnen, Schließen, Hybridzeit und Beschattung. Azimut und Elevation einzeln oder kombiniert, Grenzen inklusive, fehlende Koordinaten sperren auch die Endfahrt.
- Zahlen und Zeiten per Slider, Sonnenbereiche mit zwei Griffen. Bestehende Regeln, Zeit-/Grenzwerthelfer und Beschattungszyklen bleiben kompatibel.
- Neun Sprachkataloge, TypeScript-Typdefinitionen, aktualisierte README und Screenshots.

## 1.1.1

- SmartSphere als Projektanbieter in der README verlinkt.
- Glasoptik, Lux-Grenzwerte und Unterschiede zwischen den Beschattungsmodi dokumentiert.

## 1.1.0

- Beschattung nach Azimutbereich und Außentemperatur, auch über Norden hinweg.
- Wahlweise aktuelle Position halten oder nach einer ausgelösten Beschattung eine feste Endposition anfahren. Ein Home-Assistant-Helfer speichert den aktiven Zyklus.
- Sonnenaufgang und Sonnenuntergang sind für beide Fahrtrichtungen auswählbar.
- Bestehende Regeln mit Lux und Sonnenhöhe bleiben erhalten.

## 1.0.0

- Erste eigenständige Version für HACS und manuelle Installation.
- Glasoberfläche, direkte Cover-Steuerung und optionale Messwertanzeige.
- Serverseitige Öffnungs-, Schließ- und Beschattungsregeln, Kalender- und Anwesenheitsfilter sowie Pausen nach manueller Bedienung.
- Deutscher und englischer visueller Editor mit demselben Regelformular wie auf der Karte.
