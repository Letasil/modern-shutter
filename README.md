# Modern Shutter

## Modern Shutter 3.3.0

**Dauerhaft einschalten** · Bei aktiven Fahrzeiten oder aktiver Beschattung und ausgeschalteter Automation erscheint die Schaltfläche im gelben Hinweis. Ein Klick aktiviert die zugehörige Automation und setzt ihren Startwert auf `initial_state: true`. Damit startet sie auch nach einem Neustart von Home Assistant oder einem Neuladen der Automation eingeschaltet. Das Dashboard kann geschlossen bleiben.

Die Karte prüft die Zuordnung und den gespeicherten Stand vor dem Schreiben. Nur der Startwert ändert sich. Ist er bereits aktiv, genügt der Einschaltbefehl. Zeitpläne, Sensoren, Beschattung, Fensterkontakte, Zuordnungen und Gestaltung bleiben erhalten. Die Funktion benötigt ein Administratorkonto.

**Nach dem Update** das Dashboard neu laden. Frühere Einschaltungen mit 3.2.0 werden nicht rückwirkend geändert. Wenn der Hinweis wieder erscheint, einmal „Dauerhaft einschalten“ wählen. Ein späteres manuelles Ausschalten über den Home-Assistant-Schalter gilt bei festem Startwert nur bis zum nächsten Neuladen oder Neustart. Für dauerhaft manuellen Betrieb Fahrzeiten und Beschattung auf der Karte deaktivieren und speichern.

**Aktive Beschattungsregeln können sofort eine Fahrt auslösen.** Verpasste Fahrzeiten werden nicht nachgeholt.

<img src="docs/screenshots/conflict.png" width="340" alt="Büro mit gelbem Hinweis und Schaltfläche Dauerhaft einschalten">

Zum Ausprobieren die heruntergeladene `vorschau.html` öffnen und `#conflict` an die Adresse anhängen. Die Vorschau simuliert die Rückmeldung ohne Verbindung zu echten Geräten.

**Automatisches Regelupdate** · Nach dem Update das Dashboard einmal als Administrator mit einer regulären Modern-Shutter-Karte laden. Die Karte prüft die in Home Assistant registrierten Modern-Shutter-Automationen aller Räume. Die Vorschau und der Kartenkatalog starten keine Aktualisierung.

Die Karte erzeugt die Fahrlogik aus den vorhandenen Einstellungen und schreibt nur geänderte Automationen. Zeitpläne, Sensoren, Beschattungswerte, Fensterkontakt, Gestaltung, Namen und Zuordnungen bleiben erhalten. Ein ausgeschaltetes Programm bleibt aus. Weicht der aktuelle Schalter vom erzeugten Startwert ab, übernimmt die Automation den Schalterzustand als Startwert und sichert den früheren Wert in `msc_previous_initial_state`.

Bei einem Konflikt erscheint ein Hinweis mit den betroffenen Entitäten. Nach dem Ende einer laufenden Aktion oder nach Behebung des Konflikts das Dashboard neu laden. Bei einer aktiven Beschattung kann das Neuladen der Automation sofort eine Fahrt auslösen.

### Wann läuft ein Programm?

Die Uhr öffnet **Automatik aktiviert** für Fahrzeiten, das Zahnrad **Beschattung aktiviert**. Beide Schalter sind unabhängig. Beim Einrichten die gewünschten Regeln einmal speichern. Die zugehörige Automation in Home Assistant muss eingeschaltet sein. Das Einschalten einer leeren Automation erstellt keine Fahrzeiten.

Zeitprogramme reagieren an den gewählten Tagen zur konfigurierten Zeit. Eine verpasste Uhrzeit wird beim Einschalten nicht nachgeholt. Sonnen- und Sensorregeln reagieren auf ihre Ereignisse und Grenzübertritte. Die Beschattung prüft zusätzlich beim Start von Home Assistant, beim Neuladen und beim Aktivieren die aktuellen Werte. Gespeicherte Fahrregeln laufen auch bei geschlossenem Dashboard.

[Prüfbericht zur Beschattung](docs/tests-3.0.6.md) · [Änderungen](CHANGELOG.md)

Die Entitätsauswahl übernimmt Eingaben beim Feldwechsel. Öffne die Liste über den Pfeil, wähle mit ↑ oder ↓ und bestätige mit der Eingabetaste. Escape schließt die Liste. Im Dashboard-Editor kannst du wieder zur zuerst gewählten Entität zurückkehren. Bestehende Einstellungen aus 3.0.4 bleiben erhalten.

<img src="docs/screenshots/dropdown.png" width="420" alt="Geöffnete Azimutquelle mit zwei Sensoren und der Sonnenentität">

[Browser- und Regressionstests](docs/tests-3.0.5.md)

Die Entitätsauswahl bleibt in den Kartenmenüs sichtbar und lässt sich mit Touch, Maus oder Tastatur bedienen. Wettereffekte laufen auch bei blockierten Bildquellen. Karten außerhalb des sichtbaren Bereichs pausieren ihre Wetteranimationen.

Die Beschattung fährt beim Auslösen einmal in die Beschattungsposition. Bis zum Ende der Beschattung bleibt eine anschließend von Hand gewählte Position erhalten. Beim Verlassen des Azimutbereichs oder spätestens bei Sonnenuntergang fährt der Rollladen einmal in die konfigurierte Endposition. Danach bleibt auch eine neue manuelle Position erhalten.

Das Foto im Fenster steht still. Transparente Wolken ziehen im Himmel, Schneeflocken fallen in zwei Ebenen, Regentropfen fallen vor dem Motiv und Sterne funkeln bei klarer Nacht. Eigene Fotos und Landschaftsmotive ohne Wettereffekt bleiben ruhig. Bei ausgeschalteter Hintergrundanimation oder reduzierter Bewegung bleibt die Wetterszene statisch.

Im Modus **Wetter** bestimmt der aktuelle Zustand der ausgewählten HA-Wetterentität das Motiv. Schauer, Starkregen, Schnee, Schneeregen, Hagel, Nebel, bewölkter Himmel, Sonne und klare Nacht werden passend dargestellt.

**Installation:** Das HACS-Modul registriert ausschließlich `custom:modern-shutter`. Das Release enthält das Kartenmodul und seine interaktive Vorschau. Bestehende reguläre Karten behalten ihre Konfiguration. Wer noch eine separate Lab-Kachel nutzt, richtet eine reguläre Karte für dieselbe Cover-Entität ein und überträgt die gewünschten Fahrregeln. Vor dem Aktivieren der neuen Fahrregeln die alten Lab-Fahrregeln deaktivieren. Eine manuell installierte Lab-Ressource und ihr Begleiter werden durch ein HACS-Update nicht deinstalliert.


<img src="docs/screenshots/weather-rainy.gif" alt="Modern Shutter im mobilen Layout mit fallendem Regen" width="340">
<img src="docs/screenshots/weather-snowy.gif" alt="Modern Shutter im mobilen Layout mit fallendem Schnee" width="340">

[![Home Assistant ab 2025.1](https://img.shields.io/badge/Home%20Assistant-2025.1%2B-18BCF2)](https://www.home-assistant.io/) [![GitHub Releases](https://img.shields.io/badge/GitHub-Releases-355E50)](https://github.com/Letasil/modern-shutter/releases)

Die Modern Shutter ist eine Lovelace-Karte von [SmartSphere](https://www.smart-sphere.eu/). Damit bedienst du einen Rollladen und legst in den Kartenmenüs seine Fahrzeiten und Beschattungsregeln fest. Home Assistant führt die gespeicherten Regeln auch bei geschlossenem Dashboard aus.

## Funktionen

- Öffnen, stoppen, schließen und eine Zielposition durch Ziehen in der großen Rollografik anfahren.
- Öffnen und Schließen unabhängig nach Uhrzeit, Sonnenereignis, Sonnenhöhe oder Helligkeit steuern. Im Hybridmodus müssen Uhrzeit und Sonnenhöhe gemeinsam passen.
- Wochentage auswählen, Feiertage berücksichtigen.
- Nach Azimutbereich und Außentemperatur beschatten und am Bereichsende eine optionale Endposition anfahren.
- Messwerte und Automatikstatus einblenden. Die Glasoberfläche folgt dem hellen oder dunklen Dashboard-Theme. Karte und Editor folgen der HA-Sprache (Deutsch, Englisch, Spanisch, Französisch, Niederländisch, Polnisch, Russisch, Türkisch und Arabisch).

Die Glasoptik ist standardmäßig aktiv. Halbtransparente Flächen lassen den Dashboard-Hintergrund durchscheinen. Ein Hintergrundfilter mit 14 px Weichzeichnung, eine feine innere Lichtkante und ein weicher Schatten geben der Karte Tiefe. Auf einem einfarbigen Hintergrund fällt die Weichzeichnung entsprechend dezent aus.

## Kombinierte Beschattung

Die Beschattung beginnt tagsüber, wenn alle ausgewählten Quellen gleichzeitig gültige Messwerte im vorgegebenen Bereich liefern. Azimut und Sonnenhöhe schließen beide Grenzen ein. Ohne ausgewählte Quelle bleibt die kombinierte Beschattung inaktiv. Die ältere Lux-Regel verlangt die Sonnenhöhe und prüft zusätzlich die konfigurierten Lux- und Temperaturquellen. Die Schwellwerte müssen jeweils überschritten werden.

Bei einem Grenzwert von 24 °C reichen 24 °C noch nicht aus. Ein eigener Temperatursensor hat Vorrang vor der gemeinsam genutzten Wetterentität. Der Sensor benötigt `unit_of_measurement`, die Wetterentität `temperature_unit` und `temperature`. Unterstützt werden °C und °F. Fehlende oder unbekannte Einheiten, ungültige Messwerte und nicht verfügbare Quellen sperren den Start. Bei Rückkehr eines gültigen Werts wird die Regel erneut ausgewertet.

Die Karte prüft vor der Positionsfahrt die Rückmeldung des Antriebs. Ist er bereits am Ziel, fährt gerade oder meldet ausdrücklich keine Positionsunterstützung, entfällt der Befehl. Fehlt nur die Positionsrückmeldung, bleibt die einmalige Fahrt möglich. Beim Start von Home Assistant und beim Aktivieren oder Neuladen der Automation wird die Regel ebenfalls geprüft.

Ein HA-Schalterhelfer speichert die aktive Beschattung auch bei **Position beibehalten**. Dadurch lösen Änderungen von Temperatur, Sonnenhöhe oder Rollladenposition keine zweite Fahrt aus. Ein gültiger Azimutwert außerhalb des Bereichs beendet die Beschattung. Sonnenuntergang beendet sie auch ohne Azimutquelle und bei einem ausgefallenen Azimutsensor. Mit **Position beibehalten** bleibt die aktuelle Position beim Ende erhalten.

## Feiertage

Unter der Uhr lassen sich für einen Feiertagssensor (`on` bedeutet Feiertag) vier Verhaltensweisen wählen. **Aussetzen** erhält die bisherige Feiertagssperre. **Wie Werktag** verwendet den heutigen Wochentag. **Wie Wochenende** erlaubt die Regel, wenn Samstag oder Sonntag ausgewählt ist. **Eigene Regeln** bietet eine Öffnungszeit, eine Schließzeit und einen Schalter für die Beschattung. Diese drei Alternativen ändern die Behandlung von Feiertagen, die auf Montag bis Freitag fallen.

## Behangtypen, Gruppen und Darstellung

Im Karteneditor lassen sich Fahrbutton-Beschriftungen, Hintergrund, Favoriten, Farben und Behangtyp einstellen. Ein Farbmenü bestimmt die Rollofarbe. Bestehende YAML-Farben je Theme bleiben verwendbar. Der Prozentwert sitzt zentriert unter dem kleinen Icon im Kartenkopf. Beim Ziehen wächst die Anzeige um ihren Mittelpunkt. Beim Loslassen erhält sie sofort wieder ihre normale Größe. Erst das Loslassen sendet einen Fahrbefehl. Die Sprache folgt Home Assistant.

```yaml
type: custom:modern-shutter
title: Wohnzimmer
entities:
  - entity: cover.fenster
    window_sensor: binary_sensor.fenster
    block_close_if_open: true
  - entity: cover.terrasse
    cover_type: curtain_left
compact: true
labels: false
show_group_controls: true
show_presets: true
presets:
  - {position: 25, label: "25 %"}
  - {position: 75, label: "75 %"}
```

| Einstellung | Verhalten |
| --- | --- |
| `cover_type` | `auto`, `shutter`, `roller`, `venetian`, `curtain`, `curtain_left` oder `curtain_right`. Vorhänge werden horizontal gezogen. |
| `show_tilt` | Bei unterstützten Geräten erscheint der Neigungsregler. `false` blendet ihn aus. |
| `invert_position` | Kehrt Position und Fahrtrichtung der Kartensteuerung um. Serverregeln verwenden HA-Positionen. |
| `block_close_if_open` | Sperrt Schließen und abwärts gerichtete Positionsbefehle der Karte und ihrer gespeicherten Regeln bei offenem Fenster, auch im Gruppenbetrieb. Für unabhängige HA-Automationen gelten deren eigene Regeln. |
| `buttons_position`, `show_window_grid`, `show_percentage` | Fahrbuttons seitlich oder im Standardlayout platzieren, Fensterstreben und Prozentanzeige einstellen. Mit `show_buttons: false` werden die Fahrbuttons ausgeblendet. |
| `slats_color`, `fabric_color`, `frame_color` | CSS-Farben. Mit `_light` und `_dark` je Theme überschreibbar. |
| `window_background` | Standard `weather`. Fotomotive für Sonne, Wolken, Regen, Schnee, Abend, Berge, Meer und Nacht. `weather` folgt der Wetterentität, `auto` dem Sonnenstand. Eingebaute Fotos werden bei Verwendung von images.unsplash.com geladen. |
| `weather_entity`, `animate_background` | Wetterquelle und Bewegung der Wettereffekte. Ein ausdrücklich im Dashboard gesetztes `animate_background` gilt auch bei abweichenden alten Einstellungen in den gespeicherten Regeln. Die Systemoption **Bewegung reduzieren** wird berücksichtigt. |
| `backgroundImage` | Eigenes Bild, z. B. `/local/bilder/fenster.jpg`. Wird ohne ausgewähltes Motiv verwendet. |

## So sieht die Karte aus

![Rollladen und Jalousie mit Prozentanzeige unter dem jeweiligen Icon, Positionsfavoriten und Fensterkontakt](docs/screenshots/github-preview.png)

Die Browser-Screenshots zeigen die Karte und ihren Editor mit Beispieldaten. Im Wohnzimmer ist der Rollladen zu 65 % geöffnet. Die Entitätsfelder nutzen in dieser Vorschau die integrierte Listenansicht. In Home Assistant können Auswahlfelder und Farben je nach Frontend und Theme anders aussehen.

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/dashboard-light.png" alt="Helle Wohnzimmerkarte mit 65 % Öffnung, Rollografik und Fahrtasten"></td>
    <td width="50%" valign="top"><img src="docs/screenshots/dashboard-dark.png" alt="Dieselbe Wohnzimmerkarte im dunklen Theme"></td>
  </tr>
  <tr><td align="center"><strong>Dashboard · hell</strong></td><td align="center"><strong>Dashboard · dunkel</strong></td></tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/automation.png" alt="Regelausschnitt mit Sonnenaufgang plus 15 Minuten, Sonnenuntergang minus 10 Minuten und fünf ausgewählten Wochentagen"></td>
    <td width="50%" valign="top"><img src="docs/screenshots/editor.png" alt="Visueller Editor mit Rollladen, Anzeigename, Symbol und optionalen Sensoren"></td>
  </tr>
  <tr><td align="center"><strong>Automatik · Sonnenzeiten und Wochentage</strong></td><td align="center"><strong>Visueller Karteneditor</strong></td></tr>
</table>

![Zwei schmale Karten nebeneinander mit Wohnzimmer-Rollladen und gekennzeichneter Beispielvorschau](docs/screenshots/columns-preview.png)

## Wechsel zur neuen HACS-Adresse

Für dieses Projekt das benutzerdefinierte Repository **Letasil/modern-shutter** als Typ **Dashboard** hinzufügen und **Modern Shutter** installieren. Die Dashboard-Ressource heißt `/hacsfiles/modern-shutter/modern-shutter.js`. Beim Wechsel von Letasils Modern Shutter Card in der vorhandenen Kartenkonfiguration nur `type: custom:modern-shutter-card` durch `type: custom:modern-shutter` ersetzen. Die bisherigen Entitäten und die auf Home Assistant gespeicherten Fahrregeln von Letasil werden weiterverwendet.

## Installation

### Manuell aus dem Projektstand

1. [modern-shutter.js](dist/modern-shutter.js) über **Download raw file** herunterladen.
2. Die Datei nach `/config/www/modern-shutter.js` kopieren.
3. In den Dashboard-Ressourcen `/local/modern-shutter.js` als **JavaScript-Modul** hinzufügen und das Dashboard neu laden.
4. Im Kartenkatalog **Modern Shutter** wählen und die gewünschte `cover`-Entität auswählen.

### HACS

Die Karte lässt sich als benutzerdefiniertes Dashboard-Repository in HACS installieren.

[![Repository in HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Letasil&repository=modern-shutter&category=plugin)

1. In HACS das Menü **Benutzerdefinierte Repositories** öffnen.
2. `https://github.com/Letasil/modern-shutter` als Typ **Dashboard** hinzufügen und **Modern Shutter** herunterladen.
3. Dashboard neu laden und im Kartenkatalog **Modern Shutter** auswählen. Falls der Katalogeintrag fehlt, unter Dashboard-Ressourcen den Eintrag `/hacsfiles/modern-shutter/modern-shutter.js` vom Typ **JavaScript-Modul** prüfen.
4. Einen Rollladen auswählen. Anzeigename, MDI-Icon, Sonnenstand oder Einstrahlung, Temperatur, Lux und Automatikstatus sind optional.

### Kompatibilität

Voraussetzung ist Home Assistant ab 2025.1 mit Lovelace und einer `cover`-Entität. Für die Fahrregeln müssen die Automationsintegration und die von der HA-Oberfläche verwaltete Datei `automations.yaml` eingebunden sein (Standardinstallation).

## Konfiguration

Für die Einrichtung genügt der visuelle Editor. Wer das Dashboard in YAML pflegt, kann mit zwei Zeilen beginnen. Die Entitätsnamen in den Beispielen durch eigene IDs ersetzen.

```yaml
type: custom:modern-shutter
entity: cover.wohnzimmer
```

Mit zusätzlichen Messwerten sieht die Konfiguration so aus:

```yaml
type: custom:modern-shutter
entity: cover.wohnzimmer
name: Wohnzimmer
icon: mdi:window-shutter
sunEntity: sun.sun
temperature: sensor.aussentemperatur
illuminance: sensor.helligkeit
showAuto: true
```

| Option | Standard | Verwendung |
| --- | --- | --- |
| `entity` | erforderlich | Rollladen (`cover.*`) |
| `name`, `icon` | Entitätsname und -symbol | Eigene Beschriftung und eigenes MDI-Symbol |
| `sunEntity` | leer | Sonnenhöhe aus `sun.sun` oder Messwert eines Einstrahlungssensors |
| `temperature` | leer | Temperatur aus `sensor.*` oder `weather.*` |
| `illuminance` | leer | Messwert eines Helligkeitssensors |
| `backgroundImage` | leer | Eigenes Fensterbild als Bild-URL, z. B. `/local/bilder/wohnzimmer.jpg` |
| `showAuto` | `true` | Automatikstatus im Einstellungsdialog einblenden |

## Bedienung

**Eigenes Hintergrundbild:** Im Dashboard den visuellen Karteneditor öffnen, **Einstellungen → Hintergrundbild** wählen, die Bildadresse eingeben und das Dashboard speichern. Eine Datei unter `/config/www/bilder/wohnzimmer.jpg` ist über `/local/bilder/wohnzimmer.jpg` erreichbar. Das Bild erscheint im Fensterausschnitt. Das Leeren des Feldes stellt den Standardhintergrund wieder her.

Im Kartenkatalog verwendet die Vorschau bevorzugt einen verfügbaren Antrieb mit Positionswert. Ohne ausgewählte Entität erscheint eine gekennzeichnete Beispielansicht. Die Bedienelemente passen sich der Breite ihrer jeweiligen Karte an. Die Uhr oben rechts öffnet **Fahrzeiten**, das Zahnrad daneben die **Einstellungen**. Beide Menüs sind auch im visuellen Karteneditor erreichbar. Die Oberfläche folgt der Home-Assistant-Sprache. Bei Fahrbefehlen und beim Öffnen der Menüs sendet die Karte automatisch haptisches Feedback an unterstützte Companion-Geräte.

Die Grafik in der Mitte zeigt die Öffnung des Rollladens. Per Maus oder Finger den Behang nach oben oder unten ziehen. Während des Ziehens zeigt das Prozentfeld unter dem kleinen Icon den Zielwert. Erst beim Loslassen sendet sie einen Positionsbefehl. **0 % ist geschlossen, 100 % ist vollständig geöffnet.** Mit der Tastatur ändern Pfeil hoch/runter den Wert um einen Prozentpunkt, Bild hoch/runter um zehn. Pos1 und Ende wählen die Endlagen.

Uhr und Zahnrad liegen nebeneinander oben rechts. Die **Uhr** öffnet Fahrzeiten, Öffnungs- und Schließregeln sowie Wochentage und Feiertage. Das **Zahnrad** öffnet Darstellung und Beschattung. Beide Dialoge bieten getrennte Automatikschalter und speichern über **Regeln in Home Assistant speichern**. Dafür sind Administratorrechte erforderlich. Im visuellen Dashboard-Editor bleiben Entitäten, Name, Icon und das vollständige Regelformular erreichbar.

Alle numerischen Einstellungen verwenden Slider. Fahrzeiten werden minutengenau angezeigt. Vorhandene Zeit- und Zahlenhelfer haben weiter Vorrang. Für **Sonnenposition**, **Zeit + Sonnenposition** und die positionsabhängige Beschattung sind **Nur Azimut**, **Nur Elevation** und **Azimut und Elevation** auswählbar. Jeder Bereich hat zwei einzeln fokussierbare Griffe mit sichtbaren Grenzwerten. Die neuen Winkelbereiche verwenden aufsteigende Grenzen. Beispiel: 180°–240° und 15°–45° erfordert gleichzeitig beide Bereiche einschließlich ihrer Grenzen. Bei Zeitplanregeln müssen die ausgewählten Sonnenkoordinaten verfügbar sein.

Pro Cover wird genau eine Automation mit der ID `msc_v1_<Objekt-ID>` angelegt. Mehrere Karten für denselben Rollladen verwenden dieselben Regeln. Nach dem Schließen des Browsers läuft die Automation auf Home Assistant weiter. Das Entfernen einer Karte beendet die Automation nicht. Bei Austausch oder Umbenennung der Cover-Entität die bisherigen Regeln deaktivieren oder die alte Automation in Home Assistant löschen.

## Fahrregeln

| Modus | Auslöser |
| --- | --- |
| Uhrzeit | Angegebene lokale Uhrzeit oder ein reiner Uhrzeithelfer |
| Sonnenaufgang / Sonnenuntergang | HA-Sonnenereignis mit −120 bis +120 Minuten Versatz |
| Sonnenhöhe | Beim Erreichen oder Überschreiten der Öffnungshöhe bzw. Unterschreiten oder Erreichen der Schließhöhe |
| Lux | Entsprechender Grenzübertritt eines Helligkeitssensors |
| Zeit + Sonnenstand | Uhrzeit erreicht und HA-Sonnenhöhe auf der passenden Seite der Schwelle. Sowohl Uhrzeit als auch Grenzübertritt können die Fahrt auslösen. |
| Sonnenposition / Zeit + Sonnenposition | Eintritt in den gewählten Bereich, optional frühestens zur eingestellten Zeit |
| Aus | Keine Fahrt in dieser Richtung |

Zeithelfer (`input_datetime`, nur Uhrzeit) und Grenzwerthelfer (`input_number`) ersetzen den jeweiligen festen Wert. Solarregeln verwenden `sun.sun`. Ein optionaler Einstrahlungssensor im Einstellungsdialog dient der Anzeige.

Wochentage und Feiertagssensor werden bei jeder automatischen Fahrt geprüft.

### Wie die Karte Helligkeit auswertet

Im Einstellungsdialog zeigt **Beleuchtungsstärke** den Zustand und die Einheit der gewählten Entität an. Für jede Lux-Fahrregel wählst du den Sensor separat aus. Du kannst dafür denselben Außensensor verwenden. Der Sensor sollte seinen Zahlenwert in **Lux (lx)** liefern. Die Regel übernimmt den Messwert direkt, ohne Einheitenumrechnung, Mittelwertbildung oder Mindestdauer.

| Fahrregel | Wann sie auslöst |
| --- | --- |
| Öffnen nach Lux | Sobald der Wert die Öffnungsschwelle erreicht oder überschreitet. Beim Standardwert von 150 lx genügt ein Wechsel von 149 auf 150 lx. |
| Schließen nach Lux | Sobald der Wert die Schließschwelle erreicht oder unterschreitet. Beim Standardwert von 30 lx genügt ein Wechsel von 31 auf 30 lx. |
| Beschattung nach Lux, Sonnenhöhe und Außentemperatur | Sobald alle drei Werte gleichzeitig **über** ihren Schwellen liegen. Bei den Standardwerten sind das mehr als 10.000 lx, mehr als 20° Sonnenhöhe und mehr als 26 °C. |
| Beschattung nach Azimut und Außentemperatur | Für diese Regel zählen der Azimutbereich und die Temperatur. Die gemessene Helligkeit hat keinen Einfluss. |

Home Assistant reagiert auf den Wechsel der jeweiligen Bedingung von falsch auf wahr. Weitere Messungen auf derselben Seite der Schwelle lösen keine weitere Fahrt aus. Nichtnumerische Zustände wie `unknown` oder `unavailable` erfüllen die Luxbedingung nicht. Kehrt ein gültiger Wert zurück, kann er die Bedingung erneut erfüllen. Für die Fahrt gelten zusätzlich die konfigurierten Zeitplanfilter.

### Beispiel für eine Südfassade

Im Zahnrad als Azimutquelle `sun.sun` und als Temperaturquelle den Außensensor wählen. Azimut auf 140° bis 240°, Temperatur auf 26 °C und Behangposition auf 65 % stellen. Die Beschattung beginnt, wenn die gültigen Bedingungen gleichzeitig erfüllt sind. Für das Ende „Position beibehalten“ oder eine Endposition wählen. Bei 65 % bleiben 65 % des Fensters offen. Nach dem Verlassen von 140° bis 240° oder bei Sonnenuntergang wird die gewählte Endposition einmal angefahren.

Für eine tägliche Fahrt um 07:00 Uhr und eine Schließfahrt 30 Minuten nach Sonnenuntergang **Öffnen nach → Uhrzeit → 07:00** und **Schließen nach → Sonnenuntergang → +30** einstellen. Sonnenaufgang und Sonnenuntergang stehen für beide Fahrtrichtungen zur Verfügung.


## Entwicklung und Releases

Keine Laufzeit- oder Build-Abhängigkeiten außer Node.js 22+ zum Bauen. `src/`, `editor/` und `translations/` enthalten die gemeinsame Oberfläche, Einstellfelder und neun Kartenkataloge. `src/native-storage.js` verbindet die reguläre Karte mit den bestehenden HA-Automationen. Das Repository enthält außerdem die historischen Quellen und die übernommenen Originalkataloge von Modern Thermostat unter `translations/thermostat/` (MIT). Der Builder bündelt sie in ein einzelnes Modul. Schema 1 ist explizit versioniert. Neue Optionen erhalten Standardwerte, unbekannte Schema-Versionen werden vor dem Überschreiben abgewiesen.

```sh
npm run build
npm test
```

Vor der Freigabe den Build, die HACS-Installation und das Upgrade mit einer bestehenden Karte prüfen. Zum Regressionstest gehören der visuelle Editor, YAML, Live-Vorschau, Auswahllisten, Rollladensteuerung und Wetterdarstellung auf Desktop, Smartphone und Tablet. Die Release-Prüfung umfasst Chromium, WebKit, Apple Safari und Home Assistant Core. Bei einem gemeldeten Gerätefehler gehört die Nachprüfung auf dem betroffenen Gerät zur Freigabe.

Nach bestandenen Prüfungen die Versionsnummer und die Release-Notizen aktualisieren. Ein geprüfter Merge nach `main` mit Commit-Titel beginnend mit `[release] ` veröffentlicht die Paketversion. Alternativ löst ein passender Versionstag den Release-Workflow aus. Der npm-Versionshook aktualisiert Manifest und Bundle. Der Workflow prüft Tag, Build und Tests und hängt `modern-shutter.js` an das GitHub-Release an. HACS liest die Version aus dem veröffentlichten Release-Tag.

## English quick start

Add this repository to HACS as a **Dashboard** repository, download it and reload the dashboard. Add **Modern Shutter**, select a cover and use the clock for schedules or the gear for shading and general rules. Choose schedules, weekdays, holiday policies or shading thresholds. An administrator must select **Save rules to Home Assistant** to deploy the native automation. After updating, load one regular card as an administrator to check all managed automations. Disabled programs stay off. Schedules continue to run with all dashboards closed. The visual editor shares the same server-side rule form. Position means percent open. Removing a card leaves the server automation in place.

Die Versionshistorie steht im [Changelog](CHANGELOG.md). Das Projekt verwendet die [MIT-Lizenz](LICENSE).
