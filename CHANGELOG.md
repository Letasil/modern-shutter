# Changelog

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
