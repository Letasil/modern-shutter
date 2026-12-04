# Modern Shutter Lab · lokale Testkarte

Die lokale Testfassung basiert auf Modern Shutter 2.2.0 von Letasil. Das JavaScript registriert einen eigenen Kartentyp und eigene Editor-Elemente. Die Glasoberfläche orientiert sich an Modern Thermostat. [SmartSphere](https://www.smart-sphere.eu/)

## Optik direkt ausprobieren

`vorschau.html` lokal im Browser öffnen. Die Vorschau enthält eine bedienbare Beispielkarte mit simuliertem Rollladen. Uhr und Zahnrad öffnen die Formulare. Gespeicherte Testwerte gelten bis zum Neuladen der Vorschau. Die Fotomotive laden Bilder von images.unsplash.com; ein eigenes Bild in HA kann unter `/local/` liegen.

## Karte neben der installierten Karte laden

1. Aus dem Installationspaket `www/modern-shutter-lab.js` nach `/config/www/modern-shutter-lab.js` kopieren.
2. Unter **Einstellungen → Dashboards → Ressourcen** die URL `/local/modern-shutter-lab.js` als **JavaScript-Modul** ergänzen. Das Dashboard neu laden.
3. Im Kartenkatalog **Modern Shutter Lab** auswählen, einen Rollladen zuweisen und die Kachel auf dem Dashboard speichern. Der Kartenkatalog vergibt automatisch eine zufällige `lab_id`. Bei manuellem YAML oder beim Kopieren einer Karte pro Kachel eine eigene ID verwenden.

```yaml
type: custom:modern-shutter-lab
lab_id: buero-fenster-test-01
entity: cover.buero
window_background: weather
weather_entity: weather.zuhause
animate_background: true
show_buttons: true
```

Der JavaScript-Download genügt für die Darstellung im Dashboard und direkte Fahrbefehle. In Home Assistant wirken die Fahrbuttons auf die ausgewählte echte Entität. Für den ersten optischen Vergleich eignet sich die HTML-Vorschau.

## Fahrregeln in Home Assistant testen

1. Zusätzlich den Ordner `custom_components/modern_shutter_lab/` aus dem Installationspaket nach `/config/custom_components/modern_shutter_lab/` kopieren.
2. In `configuration.yaml` auf oberster Ebene die Zeile `modern_shutter_lab:` ergänzen. Konfiguration prüfen und Home Assistant neu starten.
3. Die gespeicherte Testkarte als Administrator öffnen. In der **Uhr** die Fahrzeiten und im **Zahnrad** die Beschattung unabhängig aktivieren und jeweils speichern. Für den Automatiktest am gleichen Rollladen gegebenenfalls bestehende Fahrregeln deaktivieren, damit beide Installationen keine zeitgleichen Befehle senden.

**Uhr.** Oben auf einen Wochentag tippen. Öffnungs- und Schließmodus, Zeiten und Bedingungen gelten für diesen Tag. Ab Dienstag kann „Wie am Vortag“ auch verkettet werden. Der Rahmen markiert den betrachteten Tag. Farbe zeigt Tage mit eingeschalteter Fahrzeit und mindestens einer Öffnungs- oder Schließregel. „Tag aktivieren“ schaltet den ausgewählten Tag um. Die Tooltips nennen die Tage ausgeschrieben. Bei Zeit + Sonnenposition beziehungsweise Zeit + Sonnenhöhe begrenzen zwei Zeitgriffe das zulässige Zeitfenster; es liegt innerhalb desselben Tages. Ein ausdrücklich zugewiesener input_datetime-Helfer liefert stattdessen die Startzeit.

**Feiertage.** Durch Auswahl eines binären Sensors wird die Prüfung aktiv. „Auswertung umkehren“ wertet bei einem Werktagssensor `off` an Montag bis Freitag als Feiertag aus. Bei der Option Wochenende gilt der erste aktivierte Wochenendtag (Samstag vor Sonntag). Eigene Feiertagszeiten und Beschattung lassen sich separat einstellen.

**Zahnrad.** „Sonnenposition, Sonnenhöhe und Außentemperatur“ kombiniert die verwendbaren Quellen mit UND. Azimut und Elevation haben je einen begrenzten, blau markierten Bereich. Die Außentemperatur muss den einzelnen Grenzwert überschreiten. Unbelegte oder vorübergehend ungültige Quellen werden übersprungen; mindestens ein gültiger Messwert ist erforderlich. Das Ende eines aktiven Beschattungsvorgangs löst wahlweise eine einmalige Endfahrt aus. Fahrpausen und manuelle Pausenauslöser entfallen.

**Darstellung.** Hintergrund und Lichtanimation liegen im Fensterausschnitt. Bei reduzierter Bewegung im Betriebssystem ruht die Animation. Uhr und Zahnrad liegen oben rechts auf Höhe des Rollosymbols. Ein gemeinsames Farbmenü bestimmt die Rollofarbe. Vier optionale Favoriten bieten jeweils einen Namen, einen Sichtbarkeitsschalter und einen Positionsregler von 0 bis 100 %. Mit sichtbaren Favoriten stehen die Fahrbuttons als Symbole links vom Rollo und die Favoriten darunter. Wird nur eine der beiden Gruppen angezeigt, steht sie unter dem Rollo.

## Eigentum und Aufräumen

Der lokale Begleiter speichert Fahrregeln unter Dashboard, `lab_id` und Cover. Er registriert die Auslöser in Home Assistant und sendet Fahrbefehle auch bei geschlossenem Browser. Für diese Testkarte entstehen keine zusätzlichen `automation.*`- oder `input_boolean.*`-Entitäten. Die Daten der installierten Modern-Shutter-Karte werden getrennt geführt.

Beim gespeicherten Entfernen der Kachel vergleicht der Begleiter die Dashboardkonfiguration, meldet die Auslöser ab und entfernt die zugehörigen Regeln. Ein weiterer Abgleich läuft alle zwei Minuten und beim HA-Start. Das bloße Schließen des Dashboards lässt die Fahrregeln bestehen. Erkennt der Begleiter doppelte Kachel-IDs für dasselbe Cover, setzt er die betreffenden Regeln bis zur Klärung aus.

Zum vollständigen Ausbau zuerst die Testkachel im Dashboard löschen und den Abgleich bei laufender Integration abwarten. Danach lassen sich die Testressource, der zusätzliche Konfigurationseintrag und der Begleiter entfernen.

## Prüfstand

Lokale Node-Tests prüfen die Quellenkombinationen, Zeitfenster, Vererbung, getrennten Schalter, invertierte Feiertage, Range-Grenzen, neun Sprachkataloge und die parallele Registrierung der Karte. Python-Vertragstests mit simulierten HA-Schnittstellen prüfen Eigentum, Löschung, Konflikte, fehlgeschlagene Registrierung und die einmalige Endfahrt. Der Live-Test mit deiner HA-Version und die visuelle Abnahme im Dashboard stehen aus.

**Wetter und Fotomotive.** Im Zahnrad oder Karteneditor „Wetter“ und die gewünschte Wetterentität wählen. Das Fensterbild folgt dem aktuellen Zustand. Bei fehlendem Wetterzustand bleibt das Fenster neutral. Regen fällt, Schnee rieselt und Sterne funkeln. Die Systemeinstellung für reduzierte Bewegung wird berücksichtigt.
