// Modern Shutter v2.1.0 | MIT
(() => {
"use strict";
if (customElements.get("modern-shutter")) return;
const VERSION = "2.1.0";
const MESSAGES = {"de":{"0":"Aus","15":"15 Minuten","30":"30 Minuten","60":"1 Stunde","120":"2 Stunden","240":"4 Stunden","title":"Modern Shutter","description":"Rollläden bedienen und Fahrregeln direkt auf der Karte einstellen.","entity":"Rollladen","name":"Anzeigename","icon":"Symbol (mdi:…)","open":"Öffnen","stop":"Stopp","close":"Schließen","position":"Zielposition (%)","sunEntity":"Sonnenstand / Einstrahlung","temperature":"Temperatur","illuminance":"Beleuchtungsstärke","showAuto":"Automatikstatus anzeigen","configure":"Automatik konfigurieren","automatic":"Automatik","enabled":"Automatik aktiviert","active":"Aktiv","off":"Aus","time":"Zeit","angle":"Sonnenhöhe","lux":"Lux","hybrid":"Zeit + Sonnenstand","openMode":"Öffnen nach","closeMode":"Schließen nach","openModeSun":"Sonnenaufgang","closeModeSun":"Sonnenuntergang","days":"Wochentage","filters":"Bedingungen und Fahrpause","holiday":"Feiertagssensor verwenden","holidayEntity":"Feiertagssensor (ein = Feiertag)","presence":"Anwesenheit","always":"Immer","home":"Nur zuhause","away":"Nur abwesend","person":"Anwesenheitsentität","vacation":"Feriensperre (optional)","pause":"Pause nach manueller Fahrt (Minuten)","midnight":"Bis Mitternacht","shading":"Beschattung","shade":"Beschattung aktiviert","tempEntity":"Außentemperaturquelle","tempLimit":"Temperatur über (°C)","luxEntity":"Helligkeitssensor","luxLimit":"Beleuchtungsstärke über (lx)","altitude":"Sonnenhöhe über (°)","target":"Beschattungsposition (% offen)","admin":"Zum Bearbeiten der Fahrregeln sind Administratorrechte erforderlich.","apply":"Regeln in Home Assistant speichern","saved":"Regeln gespeichert.","loading":"Regeln werden geladen …","invalid":"Einstellung prüfen","schema":"Konfigurationsversion","conflict":"Konfiguration geändert oder inkompatibel. Karte neu laden und Regeln prüfen.","error":"Home Assistant konnte die Anfrage nicht abschließen.","managed":"Fahrregeln der Modern Shutter. In der Karte bearbeiten.","state_open":"Offen","state_closed":"Geschlossen","state_opening":"Öffnet","state_closing":"Schließt","state_unavailable":"Nicht verfügbar","state_unknown":"Unbekannt","day0":"Mo","day1":"Di","day2":"Mi","day3":"Do","day4":"Fr","day5":"Sa","day6":"So","openTime":"Uhrzeit","openClock":"Zeithelfer (optional, nur Uhrzeit)","openOffset":"Versatz (Minuten)","openSensor":"Luxsensor","openAngle":"Sonnenhöhe (°)","openLux":"Lux-Grenzwert","openAngleHelper":"Höhen-Grenzwerthelfer (optional)","openLuxHelper":"Lux-Grenzwerthelfer (optional)","closeTime":"Uhrzeit","closeClock":"Zeithelfer (optional, nur Uhrzeit)","closeOffset":"Versatz (Minuten)","closeSensor":"Luxsensor","closeAngle":"Sonnenhöhe (°)","closeLux":"Lux-Grenzwert","closeAngleHelper":"Höhen-Grenzwerthelfer (optional)","closeLuxHelper":"Lux-Grenzwerthelfer (optional)","shadeMode":"Beschattung nach","azimuth":"Sonnenposition und Außentemperatur","legacy":"Lux, Sonnenhöhe und Außentemperatur","azStart":"Azimut von (°)","azEnd":"Azimut bis einschließlich (°)","shadeExit":"Nach Verlassen des Sonnenbereichs","hold":"Position beibehalten","setExit":"Endposition anfahren","exitPosition":"Endposition (% offen)","markerConflict":"Statushelfer prüfen:","openModeReverseSun":"Sonnenuntergang","closeModeReverseSun":"Sonnenaufgang","schedule":"Fahrzeiten","settings":"Einstellungen","dismiss":"Fenster schließen","axes":"Sonnenkoordinaten","az":"Nur Azimut","el":"Nur Elevation","both":"Azimut und Elevation","elStart":"Minimale Elevation (°)","elEnd":"Maximale Elevation (°)","solar":"Sonnenposition","timeSolar":"Zeit + Sonnenposition","closeAxes":"Sonnenkoordinaten","openAxes":"Sonnenkoordinaten","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Hintergrundbild (Bild-URL oder /local/…)","previewLabel":"Vorschau","chooseCover":"Im Karteneditor einen Rollladen auswählen.","independent":"Unabhängige Auslöser","azEntity":"Azimutquelle","elEntity":"Elevationsquelle","tempStart":"Temperatur von","tempEnd":"Temperatur bis","holidayPolicy":"Verhalten bei Feiertag auf Werktag","skip":"Aussetzen","weekday":"Wie Werktag","weekend":"Wie Wochenende","custom":"Eigene Regeln","holidayOpenTime":"Feiertagsöffnung","holidayCloseTime":"Feiertagsschließung","holidayShade":"Beschattung an Feiertagen","pauseOn":"Fahrpause aktivieren","labels":"Beschriftungen anzeigen","slats_color":"Lamellenfarbe","fabric_color":"Behangfarbe","frame_color":"Rahmenfarbe","animate_background":"Hintergrund animieren","weather_entity":"Wetterquelle","window_background":"Fensterhintergrund","protect_window":"Schließen bei offenem Fenster sperren","window_sensor":"Fenstersensor","invert_position":"Position umkehren","tilt":"Lamellenneigung","presets":"Positionsfavoriten","group":"Gruppensteuerung","cover_type":"Behangtyp","shutter":"Rollladen","curtain":"Doppelvorhang","curtain_left":"Vorhang links","curtain_right":"Vorhang rechts","roller":"Rollo","venetian":"Jalousie","buttons_position":"Fahrbuttons","left":"Links","right":"Rechts","compact":"Kompaktansicht","show_window_grid":"Fensterstreben anzeigen","show_presets":"Favoriten anzeigen","show_percentage":"Prozentwert anzeigen","lightTheme":"Helles Design","darkTheme":"Dunkles Design","add":"Hinzufügen","remove":"Entfernen","weather":"Wetter","sunny":"Sonnig","cloudy":"Bewölkt","rainy":"Regen","snowy":"Schnee","sunset":"Abendstimmung","sky":"Himmel","sea":"Meer","mountains":"Berge","night":"Nacht","auto":"Automatisch","show_group_controls":"Gruppensteuerung","block_close_if_open":"Schließen bei offenem Fenster sperren","frame_color_light":"Rahmenfarbe · Helles Design","frame_color_dark":"Rahmenfarbe · Dunkles Design","slats_color_light":"Lamellenfarbe · Helles Design","slats_color_dark":"Lamellenfarbe · Dunkles Design","fabric_color_light":"Behangfarbe · Helles Design","fabric_color_dark":"Behangfarbe · Dunkles Design","windowOpen":"Fenster offen","angleUnit":"°","celsiusUnit":" °C"},"en":{"0":"Off","15":"15 minutes","30":"30 minutes","60":"1 hour","120":"2 hours","240":"4 hours","title":"Modern Shutter","description":"Control shutters and edit schedules directly on the card.","entity":"Shutter","name":"Display name","icon":"Icon (mdi:…)","open":"Open","stop":"Stop","close":"Close","position":"Target position (%)","sunEntity":"Sun elevation / irradiance","temperature":"Temperature","illuminance":"Illuminance","showAuto":"Show automation status","configure":"Configure automation","automatic":"Automation","enabled":"Automation enabled","active":"Active","off":"Off","time":"Time","angle":"Solar elevation","lux":"Lux","hybrid":"Time + solar elevation","openMode":"Open by","closeMode":"Close by","openModeSun":"Sunrise","closeModeSun":"Sunset","days":"Weekdays","filters":"Conditions and manual override","holiday":"Use holiday sensor","holidayEntity":"Holiday sensor (on = holiday)","presence":"Presence","always":"Always","home":"Only at home","away":"Only away","person":"Presence entity","vacation":"Vacation lockout (optional)","pause":"Manual pause (minutes)","midnight":"Until midnight","shading":"Shading","shade":"Shading enabled","tempEntity":"Outdoor temperature source","tempLimit":"Temperature above (°C)","luxEntity":"Illuminance sensor","luxLimit":"Illuminance above (lx)","altitude":"Elevation above (°)","target":"Shading position (% open)","admin":"Administrator access is required to edit schedules.","apply":"Save rules in Home Assistant","saved":"Rules saved.","loading":"Loading rules…","invalid":"Check setting","schema":"Configuration version","conflict":"Configuration changed or incompatible. Reload the card and review the rules.","error":"Home Assistant could not complete the request.","managed":"Schedules managed by Modern Shutter. Edit on the card.","state_open":"Open","state_closed":"Closed","state_opening":"Opening","state_closing":"Closing","state_unavailable":"Unavailable","state_unknown":"Unknown","day0":"Mo","day1":"Tu","day2":"We","day3":"Th","day4":"Fr","day5":"Sa","day6":"Su","openTime":"Time","openClock":"Time helper (optional, time only)","openOffset":"Offset (minutes)","openSensor":"Illuminance sensor","openAngle":"Solar elevation (°)","openLux":"Lux threshold","openAngleHelper":"Elevation threshold helper (optional)","openLuxHelper":"Lux threshold helper (optional)","closeTime":"Time","closeClock":"Time helper (optional, time only)","closeOffset":"Offset (minutes)","closeSensor":"Illuminance sensor","closeAngle":"Solar elevation (°)","closeLux":"Lux threshold","closeAngleHelper":"Elevation threshold helper (optional)","closeLuxHelper":"Lux threshold helper (optional)","shadeMode":"Shade by","azimuth":"Solar position and outdoor temperature","legacy":"Lux, solar elevation and outdoor temperature","azStart":"Starting azimuth (°)","azEnd":"Ending azimuth, inclusive (°)","shadeExit":"After leaving the solar range","hold":"Keep position","setExit":"Move to end position","exitPosition":"End position (% open)","markerConflict":"Check shading state helper:","openModeReverseSun":"Sunset","closeModeReverseSun":"Sunrise","schedule":"Schedules","settings":"Settings","dismiss":"Close dialog","axes":"Solar coordinates","az":"Azimuth only","el":"Elevation only","both":"Azimuth and elevation","elStart":"Minimum elevation (°)","elEnd":"Maximum elevation (°)","solar":"Solar position","timeSolar":"Time + solar position","closeAxes":"Solar coordinates","openAxes":"Solar coordinates","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Background image (image URL or /local/…)","previewLabel":"Preview","chooseCover":"Select a shutter in the card editor.","independent":"Independent triggers","azEntity":"Azimuth source","elEntity":"Elevation source","tempStart":"Minimum temperature","tempEnd":"Maximum temperature","holidayPolicy":"Weekday holiday behaviour","skip":"Skip","weekday":"As weekday","weekend":"As weekend","custom":"Custom rules","holidayOpenTime":"Holiday opening time","holidayCloseTime":"Holiday closing time","holidayShade":"Shade on holidays","pauseOn":"Enable manual pause","labels":"Show labels","slats_color":"Slat colour","fabric_color":"Fabric colour","frame_color":"Frame colour","animate_background":"Animate background","weather_entity":"Weather source","window_background":"Window background","protect_window":"Block closing with window open","window_sensor":"Window sensor","invert_position":"Invert position","tilt":"Tilt","presets":"Position presets","group":"Group controls","cover_type":"Cover type","shutter":"Shutter","curtain":"Double curtain","curtain_left":"Left curtain","curtain_right":"Right curtain","roller":"Roller shade","venetian":"Venetian blind","buttons_position":"Button position","left":"Left","right":"Right","compact":"Compact view","show_window_grid":"Window dividers","show_presets":"Show presets","show_percentage":"Show percentage","lightTheme":"Light theme","darkTheme":"Dark theme","add":"Add","remove":"Remove","weather":"Weather","sunny":"Sunny","cloudy":"Cloudy","rainy":"Rain","snowy":"Snow","sunset":"Sunset","sky":"Sky","sea":"Sea","mountains":"Mountains","night":"Night","auto":"Automatic","show_group_controls":"Group controls","block_close_if_open":"Block closing with window open","frame_color_light":"Frame colour · Light theme","frame_color_dark":"Frame colour · Dark theme","slats_color_light":"Slat colour · Light theme","slats_color_dark":"Slat colour · Dark theme","fabric_color_light":"Fabric colour · Light theme","fabric_color_dark":"Fabric colour · Dark theme","windowOpen":"Window open","angleUnit":"°","celsiusUnit":" °C"},"es":{"0":"Desactivado","15":"15 minutos","30":"30 minutos","60":"1 hora","120":"2 horas","240":"4 horas","description":"Controla las persianas y sus horarios desde la tarjeta.","entity":"Persiana","name":"Nombre visible","icon":"Icono","open":"Abrir","stop":"Parar","close":"Cerrar","position":"Posición deseada (%)","sunEntity":"Altura solar / irradiancia","temperature":"Temperatura","illuminance":"Iluminancia","showAuto":"Mostrar estado de automatización","configure":"Configurar automatización","automatic":"Automatización","enabled":"Automatización activada","active":"Activa","off":"Desactivado","time":"Hora","angle":"Altura solar","hybrid":"Hora + altura solar","openMode":"Criterio de apertura","closeMode":"Criterio de cierre","openModeSun":"Amanecer","closeModeSun":"Atardecer","days":"Días de la semana","filters":"Condiciones y pausa manual","holiday":"Usar sensor de festivos","holidayEntity":"Sensor de festivos (activo = festivo)","presence":"Presencia","always":"Siempre","home":"Solo en casa","away":"Solo fuera","person":"Entidad de presencia","vacation":"Bloqueo por vacaciones (opcional)","pause":"Pausa manual (minutos)","midnight":"Hasta medianoche","shading":"Protección solar","shade":"Protección solar activada","tempEntity":"Sensor de temperatura exterior","tempLimit":"Temperatura superior a (°C)","luxEntity":"Sensor de iluminancia","luxLimit":"Iluminancia superior a (lx)","altitude":"Altura solar superior a (°)","target":"Posición de sombra (% abierto)","admin":"Se necesitan permisos de administrador para editar las reglas.","apply":"Guardar reglas en Home Assistant","saved":"Reglas guardadas.","loading":"Cargando reglas…","invalid":"Revisa el ajuste","schema":"Versión de configuración","conflict":"La configuración ha cambiado. Recarga la tarjeta y revisa las reglas.","error":"Home Assistant no pudo completar la solicitud.","managed":"Reglas de Modern Shutter. Editar en la tarjeta.","state_open":"Abierta","state_closed":"Cerrada","state_opening":"Abriendo","state_closing":"Cerrando","state_unavailable":"No disponible","state_unknown":"Desconocido","openClock":"Ayudante de hora (opcional)","openOffset":"Desfase (minutos)","openAngle":"Altura solar (°)","openLux":"Umbral de lux","openAngleHelper":"Ayudante del umbral de altura (opcional)","openLuxHelper":"Ayudante del umbral de lux (opcional)","shadeMode":"Criterio de sombra","azimuth":"Posición solar + temperatura","legacy":"Lux, altura solar y temperatura","azStart":"Azimut inicial (°)","azEnd":"Azimut final (°)","shadeExit":"Al salir del rango solar","hold":"Mantener posición","setExit":"Ir a la posición final","exitPosition":"Posición final (% abierto)","markerConflict":"Comprueba el ayudante de estado","schedule":"Horarios","settings":"Ajustes","dismiss":"Cerrar ventana","axes":"Coordenadas solares","az":"Solo azimut","el":"Solo altura","both":"Azimut y altura","elStart":"Altura mínima (°)","elEnd":"Altura máxima (°)","solar":"Posición solar","timeSolar":"Hora + posición solar","title":"Modern Shutter","lux":"Lux","day0":"lun","day1":"mar","day2":"mié","day3":"jue","day4":"vie","day5":"sáb","day6":"dom","openTime":"Hora","openSensor":"Sensor de iluminancia","closeTime":"Hora","closeSensor":"Sensor de iluminancia","closeOffset":"Desfase (minutos)","closeLux":"Umbral de lux","closeClock":"Ayudante de hora (opcional)","closeAngle":"Altura solar (°)","closeAngleHelper":"Ayudante del umbral de altura (opcional)","closeLuxHelper":"Ayudante del umbral de lux (opcional)","openModeReverseSun":"Atardecer","closeModeReverseSun":"Amanecer","closeAxes":"Coordenadas solares","openAxes":"Coordenadas solares","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Imagen de fondo (URL o /local/…)","previewLabel":"Vista previa","chooseCover":"Selecciona una persiana en el editor.","independent":"Disparadores independientes","azEntity":"Fuente de acimut","elEntity":"Fuente de elevación","tempStart":"Temperatura mínima","tempEnd":"Temperatura máxima","holidayPolicy":"Festivo entre semana","skip":"Suspender","weekday":"Como día laborable","weekend":"Como fin de semana","custom":"Reglas propias","holidayOpenTime":"Apertura en festivos","holidayCloseTime":"Cierre en festivos","holidayShade":"Sombrear en festivos","pauseOn":"Activar pausa manual","labels":"Mostrar etiquetas","slats_color":"Color de lamas","fabric_color":"Color de tela","frame_color":"Color del marco","animate_background":"Animar fondo","weather_entity":"Fuente meteorológica","window_background":"Fondo de ventana","protect_window":"Bloquear cierre con ventana abierta","window_sensor":"Sensor de ventana","invert_position":"Invertir posición","tilt":"Inclinación","presets":"Posiciones favoritas","group":"Controles de grupo","cover_type":"Tipo de cubierta","shutter":"Persiana","curtain":"Cortina doble","curtain_left":"Cortina izquierda","curtain_right":"Cortina derecha","roller":"Estor","venetian":"Veneciana","buttons_position":"Posición de botones","left":"Izquierda","right":"Derecha","compact":"Vista compacta","show_window_grid":"Travesaños","show_presets":"Mostrar favoritos","show_percentage":"Mostrar porcentaje","lightTheme":"Tema claro","darkTheme":"Tema oscuro","add":"Añadir","remove":"Quitar","weather":"Tiempo","sunny":"Sol","cloudy":"Nubes","rainy":"Lluvia","snowy":"Nieve","sunset":"Atardecer","sky":"Cielo","sea":"Mar","mountains":"Montañas","night":"Noche","auto":"Automático","show_group_controls":"Controles de grupo","block_close_if_open":"Bloquear cierre con ventana abierta","frame_color_light":"Color del marco · Tema claro","frame_color_dark":"Color del marco · Tema oscuro","slats_color_light":"Color de lamas · Tema claro","slats_color_dark":"Color de lamas · Tema oscuro","fabric_color_light":"Color de tela · Tema claro","fabric_color_dark":"Color de tela · Tema oscuro","windowOpen":"Ventana abierta","angleUnit":"°","celsiusUnit":" °C"},"fr":{"0":"Désactivé","15":"15 minutes","30":"30 minutes","60":"1 heure","120":"2 heures","240":"4 heures","description":"Pilotez les volets et leurs horaires depuis la carte.","entity":"Volet","name":"Nom affiché","icon":"Icône","open":"Ouvrir","stop":"Arrêter","close":"Fermer","position":"Position cible (%)","sunEntity":"Hauteur solaire / éclairement énergétique","temperature":"Température","illuminance":"Éclairement","showAuto":"Afficher l’état de l’automatisation","configure":"Configurer l’automatisation","automatic":"Automatisation","enabled":"Automatisation activée","active":"Active","off":"Désactivé","time":"Heure","angle":"Hauteur solaire","hybrid":"Heure + hauteur solaire","openMode":"Critère d’ouverture","closeMode":"Critère de fermeture","openModeSun":"Lever du soleil","closeModeSun":"Coucher du soleil","days":"Jours de la semaine","filters":"Conditions et pause manuelle","holiday":"Utiliser le capteur de jour férié","holidayEntity":"Capteur de jour férié (actif = férié)","presence":"Présence","always":"Toujours","home":"Seulement à domicile","away":"Seulement en absence","person":"Entité de présence","vacation":"Blocage vacances (facultatif)","pause":"Pause manuelle (minutes)","midnight":"Jusqu’à minuit","shading":"Protection solaire","shade":"Protection solaire activée","tempEntity":"Source de température extérieure","tempLimit":"Température supérieure à (°C)","luxEntity":"Capteur d’éclairement","luxLimit":"Éclairement supérieur à (lx)","altitude":"Hauteur solaire supérieure à (°)","target":"Position de protection (% ouvert)","admin":"La modification des règles requiert un compte administrateur.","apply":"Enregistrer les règles dans Home Assistant","saved":"Règles enregistrées.","loading":"Chargement des règles…","invalid":"Vérifiez le réglage","schema":"Version de configuration","conflict":"La configuration a changé. Rechargez la carte et vérifiez les règles.","error":"Home Assistant n’a pas pu traiter la demande.","managed":"Règles de Modern Shutter. Modifier sur la carte.","state_open":"Ouvert","state_closed":"Fermé","state_opening":"Ouverture","state_closing":"Fermeture","state_unavailable":"Indisponible","state_unknown":"Inconnu","openClock":"Assistant horaire (facultatif)","openOffset":"Décalage (minutes)","openAngle":"Hauteur solaire (°)","openLux":"Seuil en lux","openAngleHelper":"Assistant de seuil de hauteur (facultatif)","openLuxHelper":"Assistant de seuil en lux (facultatif)","shadeMode":"Critère de protection","azimuth":"Position solaire + température","legacy":"Lux, hauteur solaire et température","azStart":"Azimut initial (°)","azEnd":"Azimut final (°)","shadeExit":"À la sortie de la plage solaire","hold":"Conserver la position","setExit":"Atteindre la position finale","exitPosition":"Position finale (% ouvert)","markerConflict":"Vérifiez l’assistant d’état","schedule":"Horaires","settings":"Réglages","dismiss":"Fermer la fenêtre","axes":"Coordonnées solaires","az":"Azimut seul","el":"Hauteur seule","both":"Azimut et hauteur","elStart":"Hauteur minimale (°)","elEnd":"Hauteur maximale (°)","solar":"Position solaire","timeSolar":"Heure + position solaire","title":"Modern Shutter","lux":"Lux","day0":"lun.","day1":"mar.","day2":"mer.","day3":"jeu.","day4":"ven.","day5":"sam.","day6":"dim.","openTime":"Heure","openSensor":"Capteur d’éclairement","closeTime":"Heure","closeSensor":"Capteur d’éclairement","closeOffset":"Décalage (minutes)","closeLux":"Seuil en lux","closeClock":"Assistant horaire (facultatif)","closeAngle":"Hauteur solaire (°)","closeAngleHelper":"Assistant de seuil de hauteur (facultatif)","closeLuxHelper":"Assistant de seuil en lux (facultatif)","openModeReverseSun":"Coucher du soleil","closeModeReverseSun":"Lever du soleil","closeAxes":"Coordonnées solaires","openAxes":"Coordonnées solaires","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Image de fond (URL ou /local/…)","previewLabel":"Aperçu","chooseCover":"Sélectionnez un volet dans l’éditeur.","independent":"Déclencheurs indépendants","azEntity":"Source d’azimut","elEntity":"Source d’élévation","tempStart":"Température minimale","tempEnd":"Température maximale","holidayPolicy":"Jour férié en semaine","skip":"Suspendre","weekday":"Comme en semaine","weekend":"Comme le week-end","custom":"Règles personnalisées","holidayOpenTime":"Ouverture les jours fériés","holidayCloseTime":"Fermeture les jours fériés","holidayShade":"Ombrager les jours fériés","pauseOn":"Activer la pause manuelle","labels":"Afficher les libellés","slats_color":"Couleur des lames","fabric_color":"Couleur du tissu","frame_color":"Couleur du cadre","animate_background":"Animer le fond","weather_entity":"Source météo","window_background":"Fond de fenêtre","protect_window":"Bloquer la fermeture si la fenêtre est ouverte","window_sensor":"Capteur de fenêtre","invert_position":"Inverser la position","tilt":"Inclinaison","presets":"Positions favorites","group":"Commandes de groupe","cover_type":"Type de store","shutter":"Volet roulant","curtain":"Rideau double","curtain_left":"Rideau gauche","curtain_right":"Rideau droit","roller":"Store enrouleur","venetian":"Store vénitien","buttons_position":"Position des boutons","left":"Gauche","right":"Droite","compact":"Vue compacte","show_window_grid":"Croisillons","show_presets":"Afficher les favoris","show_percentage":"Afficher le pourcentage","lightTheme":"Thème clair","darkTheme":"Thème sombre","add":"Ajouter","remove":"Supprimer","weather":"Météo","sunny":"Soleil","cloudy":"Nuages","rainy":"Pluie","snowy":"Neige","sunset":"Crépuscule","sky":"Ciel","sea":"Mer","mountains":"Montagnes","night":"Nuit","auto":"Automatique","show_group_controls":"Commandes de groupe","block_close_if_open":"Bloquer la fermeture si la fenêtre est ouverte","frame_color_light":"Couleur du cadre · Thème clair","frame_color_dark":"Couleur du cadre · Thème sombre","slats_color_light":"Couleur des lames · Thème clair","slats_color_dark":"Couleur des lames · Thème sombre","fabric_color_light":"Couleur du tissu · Thème clair","fabric_color_dark":"Couleur du tissu · Thème sombre","windowOpen":"Fenêtre ouverte","angleUnit":"°","celsiusUnit":" °C"},"nl":{"0":"Uit","15":"15 minuten","30":"30 minuten","60":"1 uur","120":"2 uur","240":"4 uur","description":"Bedien rolluiken en stel schema’s in op de kaart.","entity":"Rolluik","name":"Weergavenaam","icon":"Pictogram","open":"Openen","stop":"Stoppen","close":"Sluiten","position":"Doelpositie (%)","sunEntity":"Zonshoogte / instraling","temperature":"Temperatuur","illuminance":"Verlichtingssterkte","showAuto":"Automatiseringsstatus tonen","configure":"Automatisering instellen","automatic":"Automatisering","enabled":"Automatisering ingeschakeld","active":"Actief","off":"Uit","time":"Tijd","angle":"Zonshoogte","hybrid":"Tijd + zonshoogte","openMode":"Openen op basis van","closeMode":"Sluiten op basis van","openModeSun":"Zonsopgang","closeModeSun":"Zonsondergang","days":"Weekdagen","filters":"Voorwaarden en handmatige pauze","holiday":"Feestdagensensor gebruiken","holidayEntity":"Feestdagsensor (aan = feestdag)","presence":"Aanwezigheid","always":"Altijd","home":"Alleen thuis","away":"Alleen afwezig","person":"Aanwezigheidsentiteit","vacation":"Vakantieblokkering (optioneel)","pause":"Handmatige pauze (minuten)","midnight":"Tot middernacht","shading":"Zonwering","shade":"Zonwering ingeschakeld","tempEntity":"Bron buitentemperatuur","tempLimit":"Temperatuur boven (°C)","luxEntity":"Lichtsensor","luxLimit":"Verlichtingssterkte boven (lx)","altitude":"Zonshoogte boven (°)","target":"Zonweringsstand (% open)","admin":"Voor het wijzigen van regels zijn beheerdersrechten nodig.","apply":"Regels opslaan in Home Assistant","saved":"Regels opgeslagen.","loading":"Regels laden…","invalid":"Controleer de instelling","schema":"Configuratieversie","conflict":"Configuratie gewijzigd. Herlaad de kaart en controleer de regels.","error":"Home Assistant kon het verzoek niet uitvoeren.","managed":"Regels van Modern Shutter. Bewerk ze op de kaart.","state_open":"Open","state_closed":"Gesloten","state_opening":"Opent","state_closing":"Sluit","state_unavailable":"Niet beschikbaar","state_unknown":"Onbekend","openClock":"Tijdhelper (optioneel)","openOffset":"Verschuiving (minuten)","openAngle":"Zonshoogte (°)","openLux":"Luxdrempel","openAngleHelper":"Helper voor hoogte­drempel (optioneel)","openLuxHelper":"Helper voor luxdrempel (optioneel)","shadeMode":"Zonwering op basis van","azimuth":"Zonnestand + temperatuur","legacy":"Lux, zonshoogte en temperatuur","azStart":"Beginazimut (°)","azEnd":"Eindazimut (°)","shadeExit":"Bij verlaten zonnebereik","hold":"Positie behouden","setExit":"Naar eindpositie","exitPosition":"Eindpositie (% open)","markerConflict":"Controleer de statushelper","schedule":"Rijtijden","settings":"Instellingen","dismiss":"Venster sluiten","axes":"Zonnecoördinaten","az":"Alleen azimut","el":"Alleen hoogte","both":"Azimut en hoogte","elStart":"Minimumhoogte (°)","elEnd":"Maximumhoogte (°)","solar":"Zonnestand","timeSolar":"Tijd + zonnestand","title":"Modern Shutter","lux":"Lux","day0":"ma","day1":"di","day2":"wo","day3":"do","day4":"vr","day5":"za","day6":"zo","openTime":"Tijd","openSensor":"Lichtsensor","closeTime":"Tijd","closeSensor":"Lichtsensor","closeOffset":"Verschuiving (minuten)","closeLux":"Luxdrempel","closeClock":"Tijdhelper (optioneel)","closeAngle":"Zonshoogte (°)","closeAngleHelper":"Helper voor hoogte­drempel (optioneel)","closeLuxHelper":"Helper voor luxdrempel (optioneel)","openModeReverseSun":"Zonsondergang","closeModeReverseSun":"Zonsopgang","closeAxes":"Zonnecoördinaten","openAxes":"Zonnecoördinaten","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Achtergrondafbeelding (URL of /local/…)","previewLabel":"Voorbeeld","chooseCover":"Selecteer een rolluik in de kaarteditor.","independent":"Onafhankelijke triggers","azEntity":"Azimutbron","elEntity":"Hoogtebron","tempStart":"Minimumtemperatuur","tempEnd":"Maximumtemperatuur","holidayPolicy":"Feestdag op een werkdag","skip":"Overslaan","weekday":"Als werkdag","weekend":"Als weekend","custom":"Eigen regels","holidayOpenTime":"Openen op feestdag","holidayCloseTime":"Sluiten op feestdag","holidayShade":"Zonwering op feestdagen","pauseOn":"Handmatige pauze inschakelen","labels":"Labels tonen","slats_color":"Lamelkleur","fabric_color":"Doekkleur","frame_color":"Kozijnkleur","animate_background":"Achtergrond animeren","weather_entity":"Weerbron","window_background":"Raamachtergrond","protect_window":"Sluiten bij open raam blokkeren","window_sensor":"Raamsensor","invert_position":"Positie omkeren","tilt":"Kanteling","presets":"Favoriete posities","group":"Groepsbediening","cover_type":"Type bekleding","shutter":"Rolluik","curtain":"Dubbel gordijn","curtain_left":"Gordijn links","curtain_right":"Gordijn rechts","roller":"Rolgordijn","venetian":"Jaloezie","buttons_position":"Knoppositie","left":"Links","right":"Rechts","compact":"Compacte weergave","show_window_grid":"Raamverdeling","show_presets":"Favorieten tonen","show_percentage":"Percentage tonen","lightTheme":"Licht thema","darkTheme":"Donker thema","add":"Toevoegen","remove":"Verwijderen","weather":"Weer","sunny":"Zonnig","cloudy":"Bewolkt","rainy":"Regen","snowy":"Sneeuw","sunset":"Zonsondergang","sky":"Lucht","sea":"Zee","mountains":"Bergen","night":"Nacht","auto":"Automatisch","show_group_controls":"Groepsbediening","block_close_if_open":"Sluiten bij open raam blokkeren","frame_color_light":"Kozijnkleur · Licht thema","frame_color_dark":"Kozijnkleur · Donker thema","slats_color_light":"Lamelkleur · Licht thema","slats_color_dark":"Lamelkleur · Donker thema","fabric_color_light":"Doekkleur · Licht thema","fabric_color_dark":"Doekkleur · Donker thema","windowOpen":"Raam open","angleUnit":"°","celsiusUnit":" °C"},"pl":{"0":"Wyłączone","15":"15 minut","30":"30 minut","60":"1 godzina","120":"2 godziny","240":"4 godziny","description":"Steruj roletami i ustawiaj harmonogramy na karcie.","entity":"Roleta","name":"Wyświetlana nazwa","icon":"Ikona","open":"Otwórz","stop":"Zatrzymaj","close":"Zamknij","position":"Pozycja docelowa (%)","sunEntity":"Wysokość słońca / natężenie promieniowania","temperature":"Temperatura","illuminance":"Natężenie oświetlenia","showAuto":"Pokaż stan automatyki","configure":"Ustaw automatykę","automatic":"Automatyka","enabled":"Automatyka włączona","active":"Aktywna","off":"Wyłączone","time":"Czas","angle":"Wysokość słońca","hybrid":"Godzina + wysokość słońca","openMode":"Warunek otwierania","closeMode":"Warunek zamykania","openModeSun":"Wschód słońca","closeModeSun":"Zachód słońca","days":"Dni tygodnia","filters":"Warunki i pauza po ruchu ręcznym","holiday":"Użyj czujnika świąt","holidayEntity":"Czujnik święta (wł. = święto)","presence":"Obecność","always":"Zawsze","home":"Tylko w domu","away":"Tylko poza domem","person":"Encja obecności","vacation":"Blokada urlopowa (opcjonalna)","pause":"Pauza po ręcznym ruchu (minuty)","midnight":"Do północy","shading":"Zacienianie","shade":"Zacienianie włączone","tempEntity":"Źródło temperatury zewnętrznej","tempLimit":"Temperatura powyżej (°C)","luxEntity":"Czujnik natężenia oświetlenia","luxLimit":"Natężenie powyżej (lx)","altitude":"Wysokość słońca powyżej (°)","target":"Pozycja zacienienia (% otwarcia)","admin":"Zmiana reguł wymaga uprawnień administratora.","apply":"Zapisz reguły w Home Assistant","saved":"Zapisano reguły.","loading":"Wczytywanie reguł…","invalid":"Sprawdź ustawienie","schema":"Wersja konfiguracji","conflict":"Konfiguracja uległa zmianie. Odśwież kartę i sprawdź reguły.","error":"Home Assistant nie wykonał żądania.","managed":"Reguły Modern Shutter. Edytuj na karcie.","state_open":"Otwarta","state_closed":"Zamknięta","state_opening":"Otwieranie","state_closing":"Zamykanie","state_unavailable":"Niedostępna","state_unknown":"Nieznany","openClock":"Pomocnik czasu (opcjonalny)","openOffset":"Przesunięcie (minuty)","openAngle":"Wysokość słońca (°)","openLux":"Próg oświetlenia","openAngleHelper":"Pomocnik progu wysokości (opcjonalny)","openLuxHelper":"Pomocnik progu światła (opcjonalny)","shadeMode":"Warunek zacieniania","azimuth":"Położenie słońca + temperatura","legacy":"Luksy, wysokość słońca i temperatura","azStart":"Azymut początkowy (°)","azEnd":"Azymut końcowy (°)","shadeExit":"Po wyjściu z zakresu","hold":"Zachowaj pozycję","setExit":"Jedź do pozycji końcowej","exitPosition":"Pozycja końcowa (% otwarcia)","markerConflict":"Sprawdź pomocnik stanu","schedule":"Harmonogram","settings":"Ustawienia","dismiss":"Zamknij okno","axes":"Współrzędne słońca","az":"Tylko azymut","el":"Tylko wysokość","both":"Azymut i wysokość","elStart":"Wysokość minimalna (°)","elEnd":"Wysokość maksymalna (°)","solar":"Położenie słońca","timeSolar":"Godzina + położenie słońca","title":"Modern Shutter","lux":"Lux","day0":"pon.","day1":"wt.","day2":"śr.","day3":"czw.","day4":"pt.","day5":"sob.","day6":"niedz.","openTime":"Godzina","openSensor":"Czujnik natężenia oświetlenia","closeTime":"Godzina","closeSensor":"Czujnik natężenia oświetlenia","closeOffset":"Przesunięcie (minuty)","closeLux":"Próg oświetlenia","closeClock":"Pomocnik czasu (opcjonalny)","closeAngle":"Wysokość słońca (°)","closeAngleHelper":"Pomocnik progu wysokości (opcjonalny)","closeLuxHelper":"Pomocnik progu światła (opcjonalny)","openModeReverseSun":"Zachód słońca","closeModeReverseSun":"Wschód słońca","closeAxes":"Współrzędne słońca","openAxes":"Współrzędne słońca","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Obraz tła (URL lub /local/…)","previewLabel":"Podgląd","chooseCover":"Wybierz roletę w edytorze karty.","independent":"Niezależne wyzwalacze","azEntity":"Źródło azymutu","elEntity":"Źródło wysokości","tempStart":"Minimalna temperatura","tempEnd":"Maksymalna temperatura","holidayPolicy":"Święto w dzień roboczy","skip":"Pomiń","weekday":"Jak dzień roboczy","weekend":"Jak weekend","custom":"Własne reguły","holidayOpenTime":"Otwarcie w święto","holidayCloseTime":"Zamknięcie w święto","holidayShade":"Zacieniaj w święta","pauseOn":"Włącz pauzę po ręcznym ruchu","labels":"Pokaż etykiety","slats_color":"Kolor lameli","fabric_color":"Kolor tkaniny","frame_color":"Kolor ramy","animate_background":"Animuj tło","weather_entity":"Źródło pogody","window_background":"Tło okna","protect_window":"Blokuj zamykanie przy otwartym oknie","window_sensor":"Czujnik okna","invert_position":"Odwróć pozycję","tilt":"Nachylenie","presets":"Ulubione pozycje","group":"Sterowanie grupowe","cover_type":"Typ osłony","shutter":"Roleta","curtain":"Podwójna zasłona","curtain_left":"Lewa zasłona","curtain_right":"Prawa zasłona","roller":"Roleta materiałowa","venetian":"Żaluzja","buttons_position":"Położenie przycisków","left":"Lewa","right":"Prawa","compact":"Widok kompaktowy","show_window_grid":"Szprosy","show_presets":"Pokaż ulubione","show_percentage":"Pokaż procent","lightTheme":"Jasny motyw","darkTheme":"Ciemny motyw","add":"Dodaj","remove":"Usuń","weather":"Pogoda","sunny":"Słońce","cloudy":"Chmury","rainy":"Deszcz","snowy":"Śnieg","sunset":"Zmierzch","sky":"Niebo","sea":"Morze","mountains":"Góry","night":"Noc","auto":"Automatycznie","show_group_controls":"Sterowanie grupowe","block_close_if_open":"Blokuj zamykanie przy otwartym oknie","frame_color_light":"Kolor ramy · Jasny motyw","frame_color_dark":"Kolor ramy · Ciemny motyw","slats_color_light":"Kolor lameli · Jasny motyw","slats_color_dark":"Kolor lameli · Ciemny motyw","fabric_color_light":"Kolor tkaniny · Jasny motyw","fabric_color_dark":"Kolor tkaniny · Ciemny motyw","windowOpen":"Otwarte okno","angleUnit":"°","celsiusUnit":" °C"},"ru":{"0":"Выкл.","15":"15 минут","30":"30 минут","60":"1 час","120":"2 часа","240":"4 часа","description":"Управление роллетами и расписаниями на карточке.","entity":"Роллета","name":"Отображаемое имя","icon":"Значок","open":"Открыть","stop":"Стоп","close":"Закрыть","position":"Целевое положение (%)","sunEntity":"Высота солнца / облучённость","temperature":"Температура","illuminance":"Освещённость","showAuto":"Показывать состояние автоматики","configure":"Настроить автоматику","automatic":"Автоматика","enabled":"Автоматика включена","active":"Активна","off":"Выкл.","time":"Время","angle":"Высота солнца","hybrid":"Время + высота солнца","openMode":"Условие открытия","closeMode":"Условие закрытия","openModeSun":"Восход","closeModeSun":"Закат","days":"Дни недели","filters":"Условия и ручное управление","holiday":"Использовать датчик праздников","holidayEntity":"Датчик праздников (вкл. = праздник)","presence":"Присутствие","always":"Всегда","home":"Только дома","away":"Только вне дома","person":"Объект присутствия","vacation":"Блокировка на отпуск (необязательно)","pause":"Пауза после ручного управления (минуты)","midnight":"До полуночи","shading":"Затенение","shade":"Затенение включено","tempEntity":"Источник наружной температуры","tempLimit":"Температура выше (°C)","luxEntity":"Датчик освещённости","luxLimit":"Освещённость выше (лк)","altitude":"Высота солнца выше (°)","target":"Положение затенения (% открытия)","admin":"Для изменения правил нужны права администратора.","apply":"Сохранить правила в Home Assistant","saved":"Правила сохранены.","loading":"Загрузка правил…","invalid":"Проверьте настройку","schema":"Версия конфигурации","conflict":"Конфигурация изменилась. Обновите карточку и проверьте правила.","error":"Home Assistant не смог выполнить запрос.","managed":"Правила Modern Shutter. Настраиваются в карточке.","state_open":"Открыто","state_closed":"Закрыто","state_opening":"Открывается","state_closing":"Закрывается","state_unavailable":"Недоступно","state_unknown":"Неизвестно","openClock":"Помощник времени (необязательно)","openOffset":"Смещение (минуты)","openAngle":"Высота солнца (°)","openLux":"Порог освещённости","openAngleHelper":"Помощник порога высоты (необязательно)","openLuxHelper":"Помощник порога освещённости (необязательно)","shadeMode":"Условие затенения","azimuth":"Положение солнца + температура","legacy":"Освещённость, высота солнца и температура","azStart":"Начальный азимут (°)","azEnd":"Конечный азимут (°)","shadeExit":"После выхода из диапазона","hold":"Сохранить положение","setExit":"Перейти в конечное положение","exitPosition":"Конечное положение (% открытия)","markerConflict":"Проверьте помощник состояния","schedule":"Расписание","settings":"Настройки","dismiss":"Закрыть окно","axes":"Координаты солнца","az":"Только азимут","el":"Только высота","both":"Азимут и высота","elStart":"Минимальная высота (°)","elEnd":"Максимальная высота (°)","solar":"Положение солнца","timeSolar":"Время + положение солнца","title":"Modern Shutter","lux":"Lux","day0":"пн","day1":"вт","day2":"ср","day3":"чт","day4":"пт","day5":"сб","day6":"вс","openTime":"Время","openSensor":"Датчик освещённости","closeTime":"Время","closeSensor":"Датчик освещённости","closeOffset":"Смещение (минуты)","closeLux":"Порог освещённости","closeClock":"Помощник времени (необязательно)","closeAngle":"Высота солнца (°)","closeAngleHelper":"Помощник порога высоты (необязательно)","closeLuxHelper":"Помощник порога освещённости (необязательно)","openModeReverseSun":"Закат","closeModeReverseSun":"Восход","closeAxes":"Координаты солнца","openAxes":"Координаты солнца","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Фоновое изображение (URL или /local/…)","previewLabel":"Предпросмотр","chooseCover":"Выберите роллету в редакторе карточки.","independent":"Независимые условия","azEntity":"Источник азимута","elEntity":"Источник высоты","tempStart":"Минимальная температура","tempEnd":"Максимальная температура","holidayPolicy":"Праздник в будний день","skip":"Пропустить","weekday":"Как в будни","weekend":"Как в выходные","custom":"Свои правила","holidayOpenTime":"Открытие в праздник","holidayCloseTime":"Закрытие в праздник","holidayShade":"Затенение в праздники","pauseOn":"Включить паузу после ручного управления","labels":"Показывать подписи","slats_color":"Цвет ламелей","fabric_color":"Цвет полотна","frame_color":"Цвет рамы","animate_background":"Анимировать фон","weather_entity":"Источник погоды","window_background":"Фон окна","protect_window":"Блокировать закрытие при открытом окне","window_sensor":"Датчик окна","invert_position":"Инвертировать положение","tilt":"Наклон","presets":"Избранные положения","group":"Групповое управление","cover_type":"Тип шторы","shutter":"Рольставни","curtain":"Двойная штора","curtain_left":"Левая штора","curtain_right":"Правая штора","roller":"Рулонная штора","venetian":"Жалюзи","buttons_position":"Положение кнопок","left":"Слева","right":"Справа","compact":"Компактный вид","show_window_grid":"Переплёты","show_presets":"Показывать избранное","show_percentage":"Показывать проценты","lightTheme":"Светлая тема","darkTheme":"Тёмная тема","add":"Добавить","remove":"Удалить","weather":"Погода","sunny":"Солнечно","cloudy":"Облачно","rainy":"Дождь","snowy":"Снег","sunset":"Закат","sky":"Небо","sea":"Море","mountains":"Горы","night":"Ночь","auto":"Автоматически","show_group_controls":"Групповое управление","block_close_if_open":"Блокировать закрытие при открытом окне","frame_color_light":"Цвет рамы · Светлая тема","frame_color_dark":"Цвет рамы · Тёмная тема","slats_color_light":"Цвет ламелей · Светлая тема","slats_color_dark":"Цвет ламелей · Тёмная тема","fabric_color_light":"Цвет полотна · Светлая тема","fabric_color_dark":"Цвет полотна · Тёмная тема","windowOpen":"Окно открыто","angleUnit":"°","celsiusUnit":" °C"},"tr":{"0":"Kapalı","15":"15 dakika","30":"30 dakika","60":"1 saat","120":"2 saat","240":"4 saat","description":"Panjurları ve zamanlamayı karttan yönetin.","entity":"Panjur","name":"Görünen ad","icon":"Simge","open":"Aç","stop":"Durdur","close":"Kapat","position":"Hedef konum (%)","sunEntity":"Güneş yüksekliği / ışınım","temperature":"Sıcaklık","illuminance":"Aydınlık düzeyi","showAuto":"Otomasyon durumunu göster","configure":"Otomasyonu yapılandır","automatic":"Otomasyon","enabled":"Otomasyon etkin","active":"Etkin","off":"Kapalı","time":"Saat","angle":"Güneş yüksekliği","hybrid":"Saat + güneş yüksekliği","openMode":"Açılma koşulu","closeMode":"Kapanma koşulu","openModeSun":"Gün doğumu","closeModeSun":"Gün batımı","days":"Haftanın günleri","filters":"Koşullar ve elle kullanım molası","holiday":"Tatil sensörünü kullan","holidayEntity":"Tatil sensörü (açık = tatil)","presence":"Evde olma durumu","always":"Her zaman","home":"Yalnız evdeyken","away":"Yalnız ev dışındayken","person":"Varlık algılama öğesi","vacation":"Tatil kilidi (isteğe bağlı)","pause":"Manuel kullanım sonrası duraklama (dakika)","midnight":"Gece yarısına kadar","shading":"Gölgeleme","shade":"Gölgeleme etkin","tempEntity":"Dış sıcaklık kaynağı","tempLimit":"Sıcaklık eşiği, üstü (°C)","luxEntity":"Aydınlık sensörü","luxLimit":"Aydınlık eşiği, üstü (lx)","altitude":"Güneş yüksekliği eşiği, üstü (°)","target":"Gölgeleme konumu (% açık)","admin":"Kuralları düzenlemek için yönetici yetkisi gerekir.","apply":"Kuralları Home Assistant içine kaydet","saved":"Kurallar kaydedildi.","loading":"Kurallar yükleniyor…","invalid":"Ayarı kontrol edin","schema":"Yapılandırma sürümü","conflict":"Yapılandırma değişti. Kartı yenileyip kuralları kontrol edin.","error":"Home Assistant isteği tamamlayamadı.","managed":"Modern Shutter kuralları. Karttan düzenleyin.","state_open":"Açık","state_closed":"Kapalı","state_opening":"Açılıyor","state_closing":"Kapanıyor","state_unavailable":"Kullanılamıyor","state_unknown":"Bilinmiyor","openClock":"Saat yardımcısı (isteğe bağlı)","openOffset":"Zaman farkı (dakika)","openAngle":"Güneş yüksekliği (°)","openLux":"Lüks eşiği","openAngleHelper":"Yükseklik eşiği yardımcısı (isteğe bağlı)","openLuxHelper":"Lüks eşiği yardımcısı (isteğe bağlı)","shadeMode":"Gölgeleme koşulu","azimuth":"Güneş konumu + sıcaklık","legacy":"Lüks, güneş yüksekliği ve sıcaklık","azStart":"Başlangıç azimutu (°)","azEnd":"Bitiş azimutu (°)","shadeExit":"Güneş aralıktan çıkınca","hold":"Konumu koru","setExit":"Son konuma git","exitPosition":"Son konum (% açık)","markerConflict":"Durum yardımcısını kontrol edin","schedule":"Zamanlama","settings":"Ayarlar","dismiss":"Pencereyi kapat","axes":"Güneş koordinatları","az":"Yalnız azimut","el":"Yalnız yükseklik","both":"Azimut ve yükseklik","elStart":"En düşük yükseklik (°)","elEnd":"En yüksek yükseklik (°)","solar":"Güneş konumu","timeSolar":"Saat + güneş konumu","title":"Modern Shutter","lux":"Lux","day0":"Pzt","day1":"Sal","day2":"Çar","day3":"Per","day4":"Cum","day5":"Cmt","day6":"Paz","openTime":"Saat","openSensor":"Aydınlık sensörü","closeTime":"Saat","closeSensor":"Aydınlık sensörü","closeOffset":"Zaman farkı (dakika)","closeLux":"Lüks eşiği","closeClock":"Saat yardımcısı (isteğe bağlı)","closeAngle":"Güneş yüksekliği (°)","closeAngleHelper":"Yükseklik eşiği yardımcısı (isteğe bağlı)","closeLuxHelper":"Lüks eşiği yardımcısı (isteğe bağlı)","openModeReverseSun":"Gün batımı","closeModeReverseSun":"Gün doğumu","closeAxes":"Güneş koordinatları","openAxes":"Güneş koordinatları","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Arka plan resmi (URL veya /local/…)","previewLabel":"Önizleme","chooseCover":"Kart düzenleyicisinden bir panjur seçin.","independent":"Bağımsız tetikleyiciler","azEntity":"Azimut kaynağı","elEntity":"Yükseklik kaynağı","tempStart":"En düşük sıcaklık","tempEnd":"En yüksek sıcaklık","holidayPolicy":"Hafta içine denk gelen tatil","skip":"Atla","weekday":"Hafta içi gibi","weekend":"Hafta sonu gibi","custom":"Özel kurallar","holidayOpenTime":"Tatilde açılma","holidayCloseTime":"Tatilde kapanma","holidayShade":"Tatilde gölgele","pauseOn":"Manuel duraklamayı etkinleştir","labels":"Etiketleri göster","slats_color":"Çıta rengi","fabric_color":"Kumaş rengi","frame_color":"Çerçeve rengi","animate_background":"Arka planı canlandır","weather_entity":"Hava durumu kaynağı","window_background":"Pencere arka planı","protect_window":"Pencere açıkken kapanmayı engelle","window_sensor":"Pencere sensörü","invert_position":"Konumu tersine çevir","tilt":"Eğim","presets":"Favori konumlar","group":"Grup kontrolleri","cover_type":"Perde tipi","shutter":"Panjur","curtain":"Çift perde","curtain_left":"Sol perde","curtain_right":"Sağ perde","roller":"Stor perde","venetian":"Jaluzi","buttons_position":"Düğme konumu","left":"Sol","right":"Sağ","compact":"Kompakt görünüm","show_window_grid":"Pencere bölmeleri","show_presets":"Favorileri göster","show_percentage":"Yüzdeyi göster","lightTheme":"Açık tema","darkTheme":"Koyu tema","add":"Ekle","remove":"Kaldır","weather":"Hava durumu","sunny":"Güneşli","cloudy":"Bulutlu","rainy":"Yağmur","snowy":"Kar","sunset":"Gün batımı","sky":"Gökyüzü","sea":"Deniz","mountains":"Dağlar","night":"Gece","auto":"Otomatik","show_group_controls":"Grup kontrolleri","block_close_if_open":"Pencere açıkken kapanmayı engelle","frame_color_light":"Çerçeve rengi · Açık tema","frame_color_dark":"Çerçeve rengi · Koyu tema","slats_color_light":"Çıta rengi · Açık tema","slats_color_dark":"Çıta rengi · Koyu tema","fabric_color_light":"Kumaş rengi · Açık tema","fabric_color_dark":"Kumaş rengi · Koyu tema","windowOpen":"Pencere açık","angleUnit":"°","celsiusUnit":" °C"},"ar":{"0":"معطّل","15":"15 دقيقة","30":"30 دقيقة","60":"ساعة","120":"ساعتان","240":"4 ساعات","description":"تحكّم في الستائر ومواعيدها من البطاقة.","entity":"الستارة","name":"اسم العرض","icon":"الأيقونة","open":"فتح","stop":"إيقاف","close":"إغلاق","position":"الموضع المطلوب (%)","sunEntity":"ارتفاع الشمس / الإشعاع","temperature":"درجة الحرارة","illuminance":"شدة الإضاءة","showAuto":"عرض حالة الأتمتة","configure":"إعداد الأتمتة","automatic":"الأتمتة","enabled":"الأتمتة مفعّلة","active":"نشطة","off":"معطّل","time":"الوقت","angle":"ارتفاع الشمس","hybrid":"الوقت وارتفاع الشمس","openMode":"شرط الفتح","closeMode":"شرط الإغلاق","openModeSun":"شروق الشمس","closeModeSun":"غروب الشمس","days":"أيام الأسبوع","filters":"الشروط والإيقاف اليدوي المؤقت","holiday":"استخدام مستشعر العطلات","holidayEntity":"مستشعر العطلات (مفعّل = عطلة)","presence":"التواجد","always":"دائمًا","home":"عند التواجد فقط","away":"عند الغياب فقط","person":"كيان التواجد","vacation":"قفل الإجازة (اختياري)","pause":"التوقف بعد التشغيل اليدوي (دقائق)","midnight":"حتى منتصف الليل","shading":"التظليل","shade":"التظليل مفعّل","tempEntity":"مصدر درجة الحرارة الخارجية","tempLimit":"درجة الحرارة أعلى من (°C)","luxEntity":"مستشعر شدة الإضاءة","luxLimit":"شدة الإضاءة أعلى من (لوكس)","altitude":"ارتفاع الشمس أعلى من (°)","target":"موضع التظليل (% فتح)","admin":"يتطلب تعديل القواعد صلاحيات المسؤول.","apply":"حفظ القواعد في Home Assistant","saved":"تم حفظ القواعد.","loading":"جارٍ تحميل القواعد…","invalid":"تحقق من الإعداد","schema":"إصدار الإعدادات","conflict":"تغيّر الإعداد. أعد تحميل البطاقة وراجع القواعد.","error":"تعذّر على Home Assistant إكمال الطلب.","managed":"قواعد Modern Shutter. يمكن تعديلها من البطاقة.","state_open":"مفتوحة","state_closed":"مغلقة","state_opening":"قيد الفتح","state_closing":"قيد الإغلاق","state_unavailable":"غير متاحة","state_unknown":"غير معروف","openClock":"مساعد الوقت (اختياري)","openOffset":"الإزاحة (دقائق)","openAngle":"ارتفاع الشمس (°)","openLux":"عتبة الإضاءة","openAngleHelper":"مساعد عتبة الارتفاع (اختياري)","openLuxHelper":"مساعد عتبة الإضاءة (اختياري)","shadeMode":"شرط التظليل","azimuth":"موضع الشمس ودرجة الحرارة","legacy":"الإضاءة وارتفاع الشمس ودرجة الحرارة","azStart":"بداية السمت (°)","azEnd":"نهاية السمت (°)","shadeExit":"بعد مغادرة نطاق الشمس","hold":"إبقاء الموضع","setExit":"الانتقال إلى الموضع النهائي","exitPosition":"الموضع النهائي (% فتح)","markerConflict":"تحقق من مساعد الحالة","schedule":"المواعيد","settings":"الإعدادات","dismiss":"إغلاق النافذة","axes":"إحداثيات الشمس","az":"السمت فقط","el":"الارتفاع فقط","both":"السمت والارتفاع","elStart":"أدنى ارتفاع (°)","elEnd":"أقصى ارتفاع (°)","solar":"موضع الشمس","timeSolar":"الوقت وموضع الشمس","title":"Modern Shutter","lux":"Lux","day0":"الاثنين","day1":"الثلاثاء","day2":"الأربعاء","day3":"الخميس","day4":"الجمعة","day5":"السبت","day6":"الأحد","openTime":"الوقت","openSensor":"مستشعر شدة الإضاءة","closeTime":"الوقت","closeSensor":"مستشعر شدة الإضاءة","closeOffset":"الإزاحة (دقائق)","closeLux":"عتبة الإضاءة","closeClock":"مساعد الوقت (اختياري)","closeAngle":"ارتفاع الشمس (°)","closeAngleHelper":"مساعد عتبة الارتفاع (اختياري)","closeLuxHelper":"مساعد عتبة الإضاءة (اختياري)","openModeReverseSun":"غروب الشمس","closeModeReverseSun":"شروق الشمس","closeAxes":"إحداثيات الشمس","openAxes":"إحداثيات الشمس","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"صورة الخلفية (رابط أو /local/…)","previewLabel":"معاينة","chooseCover":"اختر الستارة في محرر البطاقة.","independent":"محفزات مستقلة","azEntity":"مصدر السمت","elEntity":"مصدر الارتفاع","tempStart":"أدنى درجة حرارة","tempEnd":"أعلى درجة حرارة","holidayPolicy":"عطلة رسمية في يوم عمل","skip":"تخطي","weekday":"مثل يوم العمل","weekend":"مثل نهاية الأسبوع","custom":"قواعد خاصة","holidayOpenTime":"وقت الفتح في العطلة","holidayCloseTime":"وقت الإغلاق في العطلة","holidayShade":"التظليل في العطلات","pauseOn":"تفعيل التوقف بعد التشغيل اليدوي","labels":"عرض التسميات","slats_color":"لون الشرائح","fabric_color":"لون القماش","frame_color":"لون الإطار","animate_background":"تحريك الخلفية","weather_entity":"مصدر الطقس","window_background":"خلفية النافذة","protect_window":"منع الإغلاق عند فتح النافذة","window_sensor":"مستشعر النافذة","invert_position":"عكس الموضع","tilt":"الميل","presets":"المواضع المفضلة","group":"عناصر تحكم المجموعة","cover_type":"نوع الستارة","shutter":"مصراع","curtain":"ستارة مزدوجة","curtain_left":"ستارة يسارية","curtain_right":"ستارة يمينية","roller":"ستارة لفافة","venetian":"ستارة شرائح","buttons_position":"موضع الأزرار","left":"يسار","right":"يمين","compact":"عرض مضغوط","show_window_grid":"فواصل النافذة","show_presets":"عرض المفضلة","show_percentage":"عرض النسبة","lightTheme":"المظهر الفاتح","darkTheme":"المظهر الداكن","add":"إضافة","remove":"إزالة","weather":"الطقس","sunny":"مشمس","cloudy":"غائم","rainy":"مطر","snowy":"ثلج","sunset":"غروب","sky":"سماء","sea":"بحر","mountains":"جبال","night":"ليل","auto":"تلقائي","show_group_controls":"عناصر تحكم المجموعة","block_close_if_open":"منع الإغلاق عند فتح النافذة","frame_color_light":"لون الإطار · المظهر الفاتح","frame_color_dark":"لون الإطار · المظهر الداكن","slats_color_light":"لون الشرائح · المظهر الفاتح","slats_color_dark":"لون الشرائح · المظهر الداكن","fabric_color_light":"لون القماش · المظهر الفاتح","fabric_color_dark":"لون القماش · المظهر الداكن","windowOpen":"النافذة مفتوحة","angleUnit":"°","celsiusUnit":" °C"}};
const solarDefaults = {axes:"az",azStart:140,azEnd:240,elStart:15,elEnd:45};
const defaults = {
  ...Object.fromEntries(["open","close"].flatMap(side=>Object.entries(solarDefaults).map(([k,v])=>[side+k[0].toUpperCase()+k.slice(1),v]))),
  ...solarDefaults,
  tempStart:24, tempEnd:28, holidayPolicy:"skip", holidayOpenTime:"09:00", holidayCloseTime:"21:00", holidayShade:true,
  schema: 1, enabled: false, days: [0,1,2,3,4,5,6], presence: "always", pause: "30",
  shadeMode: "azimuth", azStart: 140, azEnd: 240, shadeExit: "hold", exitPosition: 100,
  holiday: false, shade: false, tempLimit: 26, luxLimit: 10000, altitude: 20, target: 70,
  openMode: "off", closeMode: "off", openTime: "07:00", closeTime: "20:00",
  openAngle: 5, closeAngle: 0, openOffset: 0, closeOffset: 0, openLux: 150, closeLux: 30
};
function normalizeRules(saved = {}) {
  const rules = {...defaults,...saved};
  if (saved.shade && !saved.shadeMode) rules.shadeMode = "legacy";
  return rules;
}
const tracksShading = rules => rules.shade && ["azimuth","independent"].includes(rules.shadeMode) && rules.shadeExit === "position";
const markerId = cover => "input_boolean.msc_shade_" + cover.split(".")[1];
const automationId = cover => "msc_v1_" + cover.split(".")[1];
const ownedState = (hass, cover) => Object.values(hass.states).find(s =>
  s?.entity_id?.startsWith("automation.") && s.attributes.id === automationId(cover));
const translator = hass => {
  const lang = (hass?.locale?.language || hass?.language || navigator.language).split("-")[0];
  return key => (MESSAGES[lang] || MESSAGES.en)[key] ?? MESSAGES.en[key] ?? key;
};
const validEntity = (id, domains) => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id) && domains.includes(id.split(".")[0]);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// The named, storage-backed HA helper restores its last state after a restart.
async function ensureShadeMarker(hass, cover, t) {
  const entity = markerId(cover), key = entity.split(".")[1];
  const name = t("markerName") + " " + cover.split(".")[1];
  const items = await hass.callWS({type:"input_boolean/list"});
  const current = items.find(item => item.id === key);
  const verify = async () => {
    const entry = await hass.callWS({type:"config/entity_registry/get",entity_id:entity});
    if (entry.platform !== "input_boolean" || entry.unique_id !== key) throw Error(t("markerConflict") + " " + entity);
  };
  if (current?.name === name) return verify();
  if (current || hass.states[entity]) throw Error(t("markerConflict") + " " + entity);
  const created = await hass.callWS({type:"input_boolean/create",name,icon:"mdi:window-shutter"});
  if (created.id !== key) {
    await hass.callWS({type:"input_boolean/delete",input_boolean_id:created.id});
    throw Error(t("markerConflict") + " " + entity);
  }
  await verify();
}


// Compile a bounded set of validated inputs into HA's native automation schema.
function compile(cover, options, t) {
  const r = normalizeRules(options);
  const requireValue = (ok, key) => { if (!ok) throw Error(t("invalid") + " · " + t(key)); };
  const entity = (value, domains, key) => {
    requireValue(validEntity(value, domains), key);
    return "'" + value + "'";
  };
  const number = (value, min, max, key) => {
    requireValue(value !== "" && value != null && Number.isFinite(+value) && +value >= min && +value <= max, key);
    return +value;
  };
  const c = entity(cover, ["cover"], "entity");
  requireValue(r.schema === 1, "schema");
  requireValue(Array.isArray(r.days) && r.days.every(d => Number.isInteger(d) && d >= 0 && d <= 6), "days");
  const triggers = [], choices = [];
  const template = expr => "{{ " + expr + " }}";
  const days = "[" + r.days.join(",") + "]";
  const weekday = "now().weekday()";
  const holiday = r.holiday && r.holidayEntity ? "("+weekday+" < 5 and is_state("+entity(r.holidayEntity,["binary_sensor"],"holidayEntity")+", 'on'))" : "false";
  requireValue(["skip","weekday","weekend","custom"].includes(r.holidayPolicy),"holidayPolicy");
  const regular = weekday+" in "+days;
  const holidayDay = {skip:"false",weekday:regular,weekend:"(5 in "+days+" or 6 in "+days+")",custom:"true"}[r.holidayPolicy];
  const gate = [r.enabled ? "true" : "false", "has_value(" + c + ")", "("+holidayDay+" if "+holiday+" else "+regular+")"];
  if (r.holiday && r.holidayEntity && r.holidayPolicy === "skip") gate.push("not is_state('"+r.holidayEntity+"', 'on')");
  if (r.vacation) gate.push("is_state(" + entity(r.vacation, ["input_boolean","binary_sensor"], "vacation") + ", 'off')");
  requireValue(["always","home","away"].includes(r.presence), "presence");
  if (r.presence !== "always") {
    const id = entity(r.person, ["group","person","binary_sensor"], "person");
    gate.push("has_value(" + id + ")");
    gate.push("states(" + id + ") " + (r.presence === "away" ? "not " : "") + "in ['home','on']");
  }
  const solar = "state_attr('sun.sun','elevation')";
  function compare(left, sign, right) {
    return "(is_number(" + left + ") and is_number(" + right + ") and (" + left + "|float(0)) " + sign + " (" + right + "|float(0)))";
  }
  function solarRange(side = "") {
    const key = name => side ? side + name[0].toUpperCase() + name.slice(1) : name;
    const axes = r[key("axes")], valid = [], inside = [];
    requireValue(["az","el","both"].includes(axes),"axes");
    for (const axis of ["az","el"]) {
      if (axes !== axis && axes !== "both") continue;
      const isAz = axis === "az", min = isAz ? 0 : -90, max = isAz ? 360 : 90;
      const raw = "state_attr('sun.sun','"+(isAz ? "azimuth" : "elevation")+"')";
      valid.push("is_number("+raw+") and "+min+" <= ("+raw+"|float(0)) <= "+max);
      let start = number(r[key(axis+"Start")],min,max,axis+"Start");
      let end = number(r[key(axis+"End")],min,max,axis+"End");
      if (isAz) { start %= 360; end %= 360; }
      requireValue(isAz ? start !== end : start < end,axis+"End");
      const angle = isAz ? "(("+raw+"|float(0)) % 360)" : "("+raw+"|float(0))";
      inside.push("("+angle+" >= "+start+(start < end ? " and " : " or ")+angle+" <= "+end+")");
    }
    const available = "has_value('sun.sun') and "+valid.join(" and "), match = "("+inside.join(" and ")+")";
    return {entry:available+" and "+match, exit:available+" and not "+match};
  }
  const addChoice = (id, checks, action, data = {}) => choices.push({
    conditions: template(["trigger.id == '" + id + "'", ...checks].join(" and ")),
    sequence: [{ action: "cover." + action, target: { entity_id: cover }, data }]
  });
  for (const side of ["close","open"]) {
    const isOpen = side === "open", mode = r[side+"Mode"], checks = [];
    const sign = isOpen ? ">=" : "<=";
    requireValue(["off","time","sun","reverseSun","angle","lux","hybrid","solar","timeSolar"].includes(mode), side+"Mode");
    if (r.holiday && r.holidayEntity && r.holidayPolicy === "custom") {
      const time = r[isOpen ? "holidayOpenTime" : "holidayCloseTime"];
      requireValue(/^([01]\d|2[0-3]):[0-5]\d$/.test(time),side+"Time");
      triggers.push({trigger:"time",at:time+":00",id:side+"_holiday"});
      addChoice(side+"_holiday",[holiday],isOpen ? "open_cover" : "close_cover");
      checks.push("not "+holiday);
    }
    if (mode === "off") continue;
    if (["time","hybrid","timeSolar"].includes(mode)) {
      const helper = r[side+"Clock"];
      const time = r[side+"Time"];
      if (helper) entity(helper, ["input_datetime"], side+"Clock");
      else requireValue(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(time), side+"Time");
      triggers.push({trigger:"time", at:helper || (time.length === 5 ? time+":00" : time), id:side});
      if (["hybrid","timeSolar"].includes(mode)) {
        const clock = helper ? "states('" + helper + "')[:8]" : "'" + (time.length === 5 ? time+":00" : time) + "'";
        checks.push("now().strftime('%H:%M:%S') >= " + clock);
        if (helper) checks.push("has_value('" + helper + "')");
      }
    }
    if (mode === "sun" || mode === "reverseSun") {
      const offset = number(r[side+"Offset"], -120,120,side+"Offset");
      triggers.push({trigger:"sun",event:(isOpen === (mode === "sun")) ? "sunrise" : "sunset",offset:offset*60,id:side});
    }
    if (mode === "angle" || mode === "hybrid" || mode === "lux") {
      const lux = mode === "lux", key = side + (lux ? "Lux" : "Angle");
      const source = lux ? "states(" + entity(r[side+"Sensor"], ["sensor"], side+"Sensor") + ")" : solar;
      const helper = r[key+"Helper"];
      const threshold = helper ? "states(" + entity(helper, ["input_number"],key+"Helper") + ")" :
        String(number(r[key], lux ? 0 : -12, lux ? 1000000 : 90,key));
      const condition = compare(source,sign,threshold);
      triggers.push({trigger:"template",value_template:template(condition),id:side});
      checks.push(condition);
    }
    if (["solar","timeSolar"].includes(mode)) {
      const match = solarRange(side).entry;
      triggers.push({trigger:"template",value_template:template(match),id:side});
      checks.push(match);
    }
    addChoice(side, checks, isOpen ? "open_cover" : "close_cover");
  }
  const tracked = tracksShading(r);
  const marker = markerId(cover);
  const mark = active => ({action:"input_boolean.turn_" + (active ? "on" : "off"), target:{entity_id:marker}});
  let exitAllowed = "false";
  if (tracked) {
    // A scheduled open/close supersedes the previous shading cycle.
    for (const choice of choices) choice.sequence.push(mark(false));
  }
  if (r.shade) {
    requireValue(["azimuth","legacy","independent"].includes(r.shadeMode),"shadeMode");
    requireValue(["hold","position"].includes(r.shadeExit),"shadeExit");
    const conditions = [], exits = [];
    let outside;
    const independent = r.shadeMode === "independent";
    if (r.tempEntity || r.shadeMode === "legacy") {
      const temp = entity(r.tempEntity,["sensor","weather"],"tempEntity");
      const weather = r.tempEntity.startsWith("weather.");
      const raw = weather ? "state_attr("+temp+",'temperature')" : "states("+temp+")";
      const unit = "state_attr("+temp+",'"+(weather?"temperature_unit":"unit_of_measurement")+"')";
      const value = "(("+raw+"|float(0) - 32) * 5/9 if "+unit+" == '°F' else "+raw+")";
      const valid = "has_value("+temp+") and is_number("+raw+")";
      if (independent) {
        const lo = number(r.tempStart,-80,80,"tempStart"), hi = number(r.tempEnd,-80,80,"tempEnd");
        requireValue(lo < hi,"tempEnd");
        const match = "("+lo+" <= ("+value+"|float(0)) <= "+hi+")";
        conditions.push("("+valid+" and "+match+")"); exits.push("("+valid+" and not "+match+")");
      } else conditions.push(valid,compare(value,">",number(r.tempLimit,-80,80,"tempLimit")));
    }
    if (independent) {
      for (const axis of ["az","el"]) {
        const id = r[axis+"Entity"];
        if (!id) continue;
        const isAz = axis === "az", name = isAz ? "azimuth" : "elevation";
        const source = entity(id,["sun","sensor"],axis+"Entity");
        const raw = id.startsWith("sun.") ? "state_attr("+source+",'"+name+"')" : "states("+source+")";
        const low=isAz?0:-90, high=isAz?360:90;
        let a=number(r[axis+"Start"],low,high,axis+"Start"), b=number(r[axis+"End"],low,high,axis+"End");
        if(isAz){a%=360;b%=360;}
        requireValue(isAz?a!==b:a<b,axis+"End");
        const n="(("+raw+"|float(0))"+(isAz?" % 360":"")+")";
        const valid="has_value("+source+") and is_number("+raw+") and "+low+" <= ("+raw+"|float(0)) <= "+high;
        const match="("+n+" >= "+a+(a<b?" and ":" or ")+n+" <= "+b+")";
        conditions.push("("+valid+" and "+match+")"); exits.push("("+valid+" and not "+match+")");
      }
      outside="("+exits.join(" or ")+") and not ("+conditions.join(" or ")+")";
      if (!conditions.length) outside="false";
    } else if (r.shadeMode === "legacy") {
      conditions.push(compare("states("+entity(r.luxEntity,["sensor"],"luxEntity")+")",">",number(r.luxLimit,0,1000000,"luxLimit")),
        compare(solar,">",number(r.altitude,-12,90,"altitude")));
    } else {
      const range=solarRange(); conditions.push(range.entry);outside=range.exit;
    }
    const shadeCondition = "("+(conditions.join(independent?" or ":" and ")||"false")+")";
    const holidayShade = r.holidayPolicy === "custom" && !r.holidayShade ? "not "+holiday : "true";
    for(const entry of independent?conditions:[shadeCondition])
      triggers.push({trigger:"template",value_template:template(entry),id:"shade"});
    const target = number(r.target,0,100,"target");
    requireValue(Number.isInteger(target),"target");
    addChoice("shade", [holidayShade,shadeCondition,...(tracked ? ["is_state('"+marker+"','off')"] : [])], "set_cover_position", {position:target});
    if (tracked) {
      choices.at(-1).sequence.push(mark(true));
      const position = number(r.exitPosition,0,100,"exitPosition");
      requireValue(Number.isInteger(position),"exitPosition");
      const pendingOutside = "is_state('"+marker+"','on') and has_value("+c+") and "+outside;
      if(independent){
        // Each source leaving its own range is an end event. A source already
        // outside when another source starts shading must not immediately end it.
        const endTests=[];
        exits.forEach((exit,index)=>{
          const id="shade_end_"+index;
          triggers.push({trigger:"template",value_template:template(exit),id});
          endTests.push("(trigger.id == '"+id+"' and "+exit+")");
        });
        triggers.push({trigger:"homeassistant",event:"start",id:"shade_end"});
        exitAllowed="(is_state('"+marker+"','on') and has_value("+c+") and ("+
          ["(trigger.id == 'shade_end' and "+outside+")",...endTests].join(" or ")+"))";
      }else{
        for (const trigger of [{trigger:"template",value_template:template(pendingOutside)}, {trigger:"homeassistant",event:"start"}])
          triggers.push({...trigger,id:"shade_end"});
        exitAllowed = "(trigger.id == 'shade_end' and "+pendingOutside+")";
      }
      choices.push({conditions:template(exitAllowed),sequence:[
        {if:[{condition:"template",value_template:template([...gate,holidayShade].join(" and "))}],
          then:[{action:"cover.set_cover_position",target:{entity_id:cover},data:{position}}]},
        mark(false)
      ]});
    }
  }
  requireValue((r.pause === "midnight" || /^\d{1,4}$/.test(r.pause) && +r.pause <= 1440), "pause");
  const manual = "trigger.id in ['manual','motion']";
  if (r.pause !== "0") {
    triggers.push({trigger:"event",event_type:"call_service",event_data:{domain:"cover"},id:"manual"},
      {trigger:"state",entity_id:cover,id:"motion"});
    const seconds = r.pause === "midnight" ? template("((today_at('00:00') + timedelta(days=1)) - now()).total_seconds()|round(0,'ceil')|int") : Number(r.pause)*60;
    choices.unshift({conditions:template(manual),sequence:[...(tracked ? [mark(false)] : []),{delay:{seconds}}]});
  }
  // A disabled or empty policy still needs a syntactically valid trigger and action.
  if (!triggers.length) triggers.push({trigger:"homeassistant",event:"start",id:"idle"});
  const moving = "trigger.from_state is not none and trigger.to_state is not none and trigger.from_state.state not in ['unknown','unavailable'] and trigger.to_state.state in ['opening','closing','open','closed'] and (trigger.from_state.state != trigger.to_state.state or trigger.from_state.attributes.get('current_position') != trigger.to_state.attributes.get('current_position'))";
  const explicit = "trigger.id == 'manual' and trigger.event.context.user_id is not none and trigger.event.data.service in ['open_cover','close_cover','stop_cover','toggle','set_cover_position'] and "+c+" in ([trigger.event.data.service_data.get('entity_id')] if trigger.event.data.service_data.get('entity_id') is string else trigger.event.data.service_data.get('entity_id',[]) or [])";
  const physical = "trigger.id == 'motion' and "+moving+" and trigger.to_state.context.parent_id is none and (trigger.to_state.context.user_id is not none or this.attributes.current == 0)";
  // A short guard after automatic travel absorbs uncorrelated device position reports.
  for (const choice of choices.filter(x => (x.sequence[0].action?.startsWith("cover.") || x.sequence[0].if) && r.pause !== "0")) {
    choice.sequence.push({delay:{seconds:2}}, {wait_template:template("states("+c+") not in ['opening','closing']"),timeout:"00:03:00",continue_on_timeout:true}, {delay:{seconds:1}});
  }
  const allowed = exitAllowed + " or (" + explicit + ") or (" + physical + ") or (" + gate.join(" and ") +
    " and not (" + manual + ") and this.attributes.current == 0 and trigger.id != 'idle' and not trigger.id.startswith('shade_end'))";
  return {alias:t("automationName")+" · "+cover, description:t("managed"),mode:"restart",initial_state:r.enabled,variables:{msc_schema:1,msc_cover:cover,msc_rules:r},
    triggers, conditions:[{condition:"template",value_template:template(allowed)}], actions:choices.length?[{choose:choices}]:[{stop:t("off")}]};
}

const styles = `
:host{display:block;color:var(--primary-text-color,#222831);font:inherit;--accent:var(--msc-accent,var(--primary-color,#528ac5));--line:color-mix(in srgb,currentColor 14%,transparent);--wash:color-mix(in srgb,currentColor 5%,transparent)}
*{box-sizing:border-box}ha-card{display:block;overflow:hidden;position:relative;border:1px solid var(--line);border-radius:26px;
background:radial-gradient(ellipse at 95% 0%,color-mix(in srgb,var(--accent) 22%,transparent),transparent 63%),linear-gradient(135deg,#ffffff12,transparent),color-mix(in srgb,var(--ha-card-background,var(--card-background-color,#f4f6fa)) 83%,transparent);
backdrop-filter:blur(14px) saturate(135%);-webkit-backdrop-filter:blur(14px) saturate(135%);box-shadow:inset 0 1px 0 #ffffff45,0 8px 24px #071c1718;color:inherit}
main{padding:clamp(16px,5%,26px)}header,.hero,.controls,.position,summary,.toggle{display:flex;align-items:center;gap:10px}
header ha-icon{color:var(--accent)}h2{font-size:1.08rem;line-height:1.3;margin:0;overflow-wrap:anywhere}
.hero{justify-content:space-between;min-height:112px}.reading{font-size:clamp(2.6rem,12cqw,4rem);line-height:1;letter-spacing:-.06em;font-weight:500;font-variant-numeric:tabular-nums}.reading small{font-size:.42em;letter-spacing:0;margin-left:.15em}
.state,output,p,.version{font-size:.84rem;color:var(--secondary-text-color,inherit)}.state{margin-top:.45rem}
.window{position:relative;width:66px;height:79px;border:3px solid color-mix(in srgb,var(--accent) 58%,transparent);border-radius:10px;overflow:hidden;background:linear-gradient(145deg,#bce5d777,#fff2);box-shadow:0 5px 14px #1233,inset 0 0 0 2px #fff4}
.window:before{content:'';position:absolute;inset:0 48%;background:#ffffff80}.blind{position:absolute;inset:0 0 auto;height:calc(100% - var(--opening,0%));min-height:6px;background:repeating-linear-gradient(to bottom,var(--accent) 0 4px,color-mix(in srgb,var(--accent) 65%,white) 4px 6px);border-bottom:2px solid var(--accent);transition:height .35s}
.controls{gap:6px}.controls button{flex:1;min-width:0;display:grid;place-items:center;gap:2px;font-size:.78rem}.controls ha-icon{--mdc-icon-size:19px}
button,select,input{font:inherit;color:inherit}button,select,input:not([type=checkbox]):not([type=range]){border:1px solid var(--line);border-radius:11px;background:var(--wash);padding:8px 10px}button{cursor:pointer;min-height:42px;box-shadow:inset 0 1px #ffffff24}button:hover:enabled{background:color-mix(in srgb,var(--accent) 15%,transparent)}button:disabled,input:disabled{opacity:.45;cursor:default}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}input[type=range],input[type=checkbox]{accent-color:var(--accent)}.position{margin-top:14px}.position input[type=range]{flex:1;min-width:0}.position input[type=number]{width:5em;text-align:center}.metrics{display:flex;flex-wrap:wrap;gap:6px}.metrics span{padding:4px 9px;font-size:.74rem;border-radius:999px;background:var(--wash);margin-top:10px}
details{border-top:1px solid var(--line);padding:0 16px}summary{cursor:pointer;min-height:48px;font-size:.89rem;font-weight:550;list-style:none}summary::-webkit-details-marker{display:none}summary:before{content:'▸';color:var(--accent)}details[open]>summary:before{content:'▾'}.version{margin-left:auto;font-size:.69rem;font-weight:400}
fieldset{border:0;padding:0;margin:0;min-width:0}h4{margin:18px 0 8px;font-size:1rem}.field{display:grid;gap:4px;margin:10px 0;font-size:.9rem}.field input,.field select,.field ha-entity-picker{width:100%;min-width:0}.field option{background:var(--card-background-color,Canvas);color:var(--primary-text-color,CanvasText)}
.toggle{display:flex;justify-content:space-between}.toggle input{width:20px;height:20px}.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}.days button{padding:4px 0}.days button[aria-pressed=true],.apply{background:color-mix(in srgb,var(--accent) 27%,transparent)}.apply{width:100%;margin:15px 0 5px}output:not(:empty){display:block;padding:9px 0}.editor{padding:4px 8px}form{padding:0 0 12px}
@media(prefers-reduced-motion:reduce){.blind{transition:none}}

[hidden]{display:none!important}header h2{flex:1}.tool{display:grid;place-items:center;min-height:38px;min-width:38px;padding:5px;border-radius:50%;--mdc-icon-size:19px}
.shutter[data-unknown] .slats{visibility:hidden}.controls{direction:ltr}.menu-tools{display:flex;gap:3px;align-self:end;margin-inline-start:3px}.controls .menu-tools .tool{width:36px;height:40px;min-width:0;min-height:0;flex:none;padding:0;border-radius:12px;--mdc-icon-size:18px}.controls>[data-svc]{padding-inline:3px}.controls{justify-content:flex-end}
ha-card{container-type:inline-size;isolation:isolate}main{position:relative}
.backdrop-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.34;pointer-events:none}
.stage{display:grid;place-items:center;padding:clamp(20px,7cqw,30px) 0 17px}
.shutter{position:relative;width:min(78%,272px);aspect-ratio:1.04;touch-action:none;user-select:none;cursor:ns-resize;
  border:solid #aab4b4;border-width:2px 4px 5px;border-radius:2px 2px 4px 4px;
  background:linear-gradient(125deg,#75808e33,#d7dde84a 52%,#65717e26);
  box-shadow:inset 2px 0 2px #20343055,inset -2px 0 2px #20343044,0 6px 12px #20363226}
.roller-head{position:absolute;z-index:3;inset:-9px -8px auto;height:clamp(12px,4cqw,19px);border:1px solid #939f9e;border-radius:3px 3px 4px 4px;
  background:linear-gradient(#fbfcfc,#e6ebeb 48%,#b4bdbd 73%,#e0e5e5 82%,#879393);box-shadow:0 2px 3px #16252544}
.slats{position:absolute;z-index:1;inset:0 0 auto;height:calc(100% - var(--opening,50%));min-height:4px;
  background:repeating-linear-gradient(0deg,#869592 0 1px,#c3cecb 1px 5px,#e6eceb 6px 7px);border-bottom:3px solid #8e9b99;box-shadow:0 2px 4px #20332f38}
.icon-reading{display:grid;justify-items:center;align-content:center;gap:2px;flex:0 0 auto;min-width:42px}.icon-reading ha-icon{display:block}.amount{display:inline-flex;align-items:center;justify-content:center;min-height:17px;padding:1px 5px;border-radius:999px;background:color-mix(in srgb,var(--card-background-color,#f7f8fb) 86%,transparent);font-size:.68rem;line-height:1;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}.amount:empty,.state:empty{display:none}.state{margin:0 0 8px}.shutter[aria-disabled=true]{cursor:default}
button,.editor-panels summary{border:1px solid color-mix(in srgb,currentColor 16%,transparent);border-top-color:#ffffff69;
  background:linear-gradient(155deg,#ffffff38,transparent 58%),color-mix(in srgb,var(--accent) 10%,transparent);
  -webkit-backdrop-filter:blur(10px) saturate(135%);backdrop-filter:blur(10px) saturate(135%);
  box-shadow:inset 0 1px 0 #ffffff66,inset 0 -1px 0 #152b2114,0 3px 8px #13281e16}
.controls{flex-wrap:wrap;align-items:stretch}.controls .menu-tools{align-self:stretch}.controls .menu-tools .tool{display:grid;place-items:center;width:42px;height:42px;min-height:42px;padding:0;align-self:end}
.editor-panels details{border:0;padding:0;margin:8px 0}.editor-panels summary{border-radius:12px;padding:0 12px}
@container(max-width:450px){.controls>[data-svc]{flex:1 1 26%}.controls .menu-tools{flex:1 0 100%;justify-content:flex-end;margin:0}}
@container(max-width:250px){main{padding:10px}.controls{gap:4px}.controls button{font-size:.7rem;overflow-wrap:anywhere}.shutter{width:80%}}
dialog{box-sizing:border-box;width:min(92vw,480px);max-height:82dvh;margin:auto;padding:16px;border:1px solid var(--line);border-radius:22px;color:inherit;background:color-mix(in srgb,var(--card-background-color,#f4f6fa) 92%,transparent);backdrop-filter:blur(16px);box-shadow:0 18px 60px #10281f40}dialog::backdrop{background:#10241d66;backdrop-filter:blur(3px)}dialog .metrics{margin-bottom:8px}dialog header{justify-content:space-between}
.range-pair{margin:12px 0;font-size:.88rem}.range-track{position:relative;height:34px;direction:ltr;margin:0 8px}.range-track:before{content:"";position:absolute;inset:15px 0 auto;height:4px;border-radius:4px;background:var(--line)}.range-track input{position:absolute;inset:0;width:100%;margin:0;appearance:none;background:transparent;pointer-events:none}.range-track input::-webkit-slider-thumb{appearance:none;pointer-events:auto;background:var(--accent);width:20px;height:20px;border-radius:50%;border:2px solid Canvas;cursor:grab}.range-track input::-moz-range-thumb{pointer-events:auto;background:var(--accent);width:18px;height:18px;border-radius:50%;border:2px solid Canvas;cursor:grab}.range-track input:focus{z-index:1}.field bdi{float:inline-end;font-variant-numeric:tabular-nums}

ha-card{background:linear-gradient(145deg,#ffffff22,#ffffff07 54%),color-mix(in srgb,var(--ha-card-background,var(--card-background-color,#f4f6fa)) 90%,transparent)}
.icon-reading{inline-size:42px}.icon-reading .amount{transform-origin:center}.dragging .icon-reading .amount{transform:scale(1.45)}
.window-status{font-size:.75rem;color:var(--secondary-text-color);overflow-wrap:anywhere}
.controls .menu-tools{padding-inline-start:5px}.controls button,.controls .menu-tools .tool,.group-actions button{height:46px;border-radius:12px}.group-actions button{display:grid;place-items:center;gap:2px;color:var(--accent)}.group-actions button:disabled{color:var(--secondary-text-color)}
.controls>[data-svc]{height:46px;color:var(--accent)}.controls button:disabled,.extras button:disabled{color:var(--secondary-text-color,#90959b);filter:grayscale(1)}
button{transition:background .18s,box-shadow .18s,transform .12s}button:enabled:hover{transform:translateY(-1px)}button:enabled:active{transform:scale(.97)}
.shutter{border-color:var(--frame_color,#aeb4bb)}.roller-head{border-color:var(--frame_color,#aeb4bb)}
.slats{--slat:var(--slats_color,#bdc3ca);background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--slat) 70%,black) 0 1px,var(--slat) 1px 5px,color-mix(in srgb,var(--slat) 70%,white) 6px 7px);border-color:var(--slat);transition:height .25s,width .25s}
.dragging .slats{transition:none}.shutter[data-grid=true]:before{content:"";position:absolute;inset:0 49%;background:var(--frame_color,#aeb4bb)}
.shutter[data-type=roller] .slats{background:linear-gradient(90deg,#ffffff24,transparent,#0001),var(--fabric_color,var(--slats_color,#afb5c0))}
.shutter[data-type=venetian] .slats{background-size:100% 8px;opacity:calc(.5 + .5 * var(--tilt))}
.shutter[data-type^=curtain]{cursor:ew-resize}.shutter[data-type^=curtain] .slats{inset:0 auto 0 0;height:100%;width:calc(100% - var(--opening));min-height:0;border:0;background:repeating-linear-gradient(90deg,transparent 0 5px,#0003 10px,transparent 16px),var(--fabric_color,var(--slats_color,#adb4c1))}
.shutter[data-type=curtain_right] .slats{left:auto;right:0}.shutter[data-type=curtain] .slats{width:100%;clip-path:polygon(0 0,calc(50% - var(--opening)/2) 0,calc(50% - var(--opening)/2) 100%,calc(50% + var(--opening)/2) 100%,calc(50% + var(--opening)/2) 0,100% 0,100% 100%,0 100%)}
.extras,.group-actions{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.extras:has(:not([hidden])){margin-bottom:10px}.tilt{width:100%}.members{display:grid;gap:10px}.members.compact{grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}.collection h2:empty,.group-actions:empty{display:none}.collection h2,.group-actions{margin-bottom:8px}
@container(min-width:300px){main:is([data-side=left],[data-side=right]){display:grid;grid-template-columns:auto 1fr;gap:8px}main:is([data-side=left],[data-side=right])>:not(.controls,.stage){grid-column:1/-1}main:is([data-side=left],[data-side=right]) .controls{display:contents}main:is([data-side=left],[data-side=right]) .stage{grid-row:2/5;grid-column:2}main[data-side=right]{grid-template-columns:1fr auto}main[data-side=right] .stage{grid-column:1}main:is([data-side=left],[data-side=right]) [data-svc]{grid-column:1;align-self:center}main[data-side=right] [data-svc]{grid-column:2}main:is([data-side=left],[data-side=right]) [data-svc]:nth-child(1){grid-row:2}main:is([data-side=left],[data-side=right]) [data-svc]:nth-child(2){grid-row:3}main:is([data-side=left],[data-side=right]) [data-svc]:nth-child(3){grid-row:4}main:is([data-side=left],[data-side=right]) .menu-tools{grid-column:1/-1;justify-self:end}}
@keyframes shutter-pan{from{transform:scale(1.02)}to{transform:scale(1.13) translateX(1%)}}
@media(prefers-reduced-motion:no-preference){.backdrop-image.animated{animation:shutter-pan 24s ease-in-out infinite alternate}.shutter.moving .roller-head{box-shadow:0 2px 6px var(--accent)}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}
`;

// Shared accessible controls for the dashboard and visual editor.
function field(hass, parent, model, key, spec, onChange) {
  const t = translator(hass);
  const label = document.createElement("label");
  label.className = "field"; label.title=t(key);
  const caption = document.createElement("span");
  caption.textContent = t(key);
  label.append(caption);
  const [kind, ...args] = spec;
  if (["number","time","steps"].includes(kind)) {
    const input = document.createElement("input"), readout = document.createElement("bdi");
    input.type = "range";input.title=t(key); input.setAttribute("aria-label",t(key));
    let decode;
    if (kind === "time") {
      const [hours,minutes] = model[key].split(":").map(Number);
      input.min=0; input.max=1439; input.value=hours*60+minutes;
      decode=n=>[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,"0")).join(":");
    } else if (kind === "steps") {
      input.min=0; input.max=args.length-1; input.value=args.indexOf(model[key]); decode=n=>args[n];
    } else {
      [input.min,input.max,input.step]=args; input.value=key==="pause" && model[key]==="midnight"?1440:model[key]; decode=n=>n;
    }
    const update=()=>{const v=decode(input.valueAsNumber);readout.textContent=kind==="steps"?t(v):v;input.setAttribute("aria-valuetext",readout.textContent);};
    update();
    if(key==="pause" && model[key]==="midnight"){readout.textContent=t("midnight");input.setAttribute("aria-valuetext",readout.textContent);}
    input.oninput=update;input.onchange=()=>{update();onChange(key,decode(input.valueAsNumber));};
    caption.append(" ",readout);label.append(input);parent.append(label);return;
  }
  const picker = kind === "entity" && customElements.get("ha-entity-picker");
  const input = document.createElement(picker ? "ha-entity-picker" : kind === "select" ? "select" : "input");
  input.setAttribute("aria-label", t(key));
  if (picker) {
    input.hass = hass;
    input.includeDomains = args;
    input.allowCustomEntity = false;
    input.value = model[key] || "";
    input.addEventListener("value-changed", ev => {
      ev.stopPropagation();
      if ((ev.detail.value || "") !== (model[key] || "")) onChange(key,ev.detail.value || "");
    });
  } else {
    if (kind === "select") {
      for (const value of args) input.add(new Option(t(["openMode","closeMode"].includes(key) && ["sun","reverseSun"].includes(value) ? key+(value === "sun" ? "Sun" : "ReverseSun") : key === "shadeExit" && value === "position" ? "setExit" : value), value));
    } else if (kind === "entity") {
      const list = document.createElement("datalist");
      list.id = "entities-" + key;
      for (const [id,state] of Object.entries(hass.states)) {
        if (validEntity(id,args)) list.append(new Option(state.attributes.friendly_name || id,id));
      }
      input.setAttribute("list",list.id);
      label.append(list);
    } else {
      input.type = kind;

    }
    if (kind === "checkbox") {
      input.checked = !!model[key];
      label.classList.add("toggle");
    } else input.value = model[key] ?? "";
    input.addEventListener("change", () => onChange(key,kind === "checkbox" ? input.checked :
      input.value));
  }
  label.append(input);
  parent.append(label);
}
function rangePair(parent, rules, prefix, axis, t) {
  const box=document.createElement("div"), track=document.createElement("div"), caption=document.createElement("div");
  box.className="range-pair";track.className="range-track";box.append(caption,track);parent.append(box);
  const keys=["Start","End"].map(end=>prefix ? prefix+axis[0].toUpperCase()+axis.slice(1)+end : axis+end);
  const handles=keys.map((key,i)=>{
    const el=document.createElement("input");el.type="range";el.min=axis==="az"?0:axis==="temp"?-80:-90;el.max=axis==="az"?360:axis==="temp"?80:90;el.step=0.1;el.value=rules[key];
    el.title=t(axis+(i?"End":"Start"));el.setAttribute("aria-label",el.title);track.append(el);return el;
  });
  const refresh=()=>{
    caption.textContent=keys.map((key,i)=>t(axis+(i?"End":"Start"))+" "+rules[key]+t(axis==="temp"?"celsiusUnit":"angleUnit")).join("  ·  ");
    const [a,b]=handles.map(h=>h.valueAsNumber);
    handles[1].setCustomValidity((axis==="az"?a%360===b%360:a>=b)?t("invalid"):"");
    handles.forEach((h,i)=>h.setAttribute("aria-valuetext",rules[keys[i]]+t(axis==="temp"?"celsiusUnit":"angleUnit")));
  };
  handles.forEach((el,i)=>el.oninput=()=>{rules[keys[i]]=el.valueAsNumber;refresh();});
  refresh();
}
class ShutterRules extends HTMLElement {
  constructor() { super(); this.attachShadow({mode:"open"}); }
  async setup(hass, cover, view="all") {
    this.view=view; this.hass = hass;
    this.cover = cover;
    this.t = translator(hass);
    this.path = "config/automation/config/" + automationId(cover);
    this.message(this.t("loading"));
    if (!hass.user?.is_admin) { this.message(this.t("admin")); return; }
    try {
      this.original = await this.read();
      this.rules = normalizeRules(this.original?.variables?.msc_rules || {shadeMode:"independent"});
      this.draw();
    } catch (error) { this.message(this.detail(error)); }
  }
  detail(error) { return error.body?.message || error.message || this.t("error"); }
  message(text) {
    this.shadowRoot.innerHTML = '<style>'+styles+'</style><p role="status"></p>';
    this.shadowRoot.querySelector("p").textContent = text;
  }
  async read() {
    let config;
    try { config = await this.hass.callApi("GET",this.path); }
    catch (error) {
      if (error.status_code === 404 || error.status === 404) return null;
      throw error;
    }
    if (config?.variables?.msc_schema !== 1 || config.variables.msc_cover !== this.cover ||
        config.variables.msc_rules?.schema !== 1) throw Error(this.t("conflict"));
    return config;
  }
  async save(form) {
    if (!form.reportValidity()) return;
    const status = form.querySelector("output"), group = form.querySelector("fieldset");
    group.disabled = true;
    try {
      const config = compile(this.cover,this.rules,this.t);
      if (JSON.stringify(await this.read()) !== JSON.stringify(this.original)) throw Error(this.t("conflict"));
      if (tracksShading(this.rules)) await ensureShadeMarker(this.hass,this.cover,this.t);
      const previous = this.original?.variables?.msc_rules || {};
      if (tracksShading(this.rules) && (!tracksShading(previous) || !previous.enabled)) {
        const id = markerId(this.cover);
        if (this.hass.states[id]?.state === "on") await this.hass.callService("input_boolean","turn_off",{entity_id:id});
      }
      await this.hass.callApi("POST",this.path,config);
      this.original = await this.read();
      status.textContent = this.t("saved");
    } catch (error) { status.textContent = this.detail(error); }
    finally { group.disabled = false; }
  }
  draw() {
    const r = this.rules, root = this.shadowRoot, t = this.t;
    root.innerHTML = '<style>'+styles+'</style><form><fieldset></fieldset><output role="status"></output></form>';
    const form = root.querySelector("form"), group = root.querySelector("fieldset");
    const section = key => {
      const head = document.createElement("h4");
      head.textContent = t(key); group.append(head);
    };
    const add = (key,...spec) => field(this.hass,group,r,key,spec,(k,v) => {
      if(k==="pauseOn") r.pause=v?"30":"0"; else r[k] = k==="pause"?String(v):v;
      form.querySelector("output").textContent = "";
      if (["axes","openAxes","closeAxes","openMode","closeMode","shade","shadeMode","shadeExit","presence","holiday","holidayPolicy","pauseOn","tempEntity","azEntity","elEntity"].includes(k)) this.draw();
    });
    const ranges = prefix => {
      const key=prefix?prefix+"Axes":"axes";
      add(key,"select","az","el","both");
      for(const axis of ["az","el"]) if(r[key]===axis||r[key]==="both") rangePair(group,r,prefix,axis,t);
    };
    add("enabled","checkbox");
    if (this.view !== "settings") {
    for (const side of ["open","close"]) {
      section(side);
      const mode = r[side+"Mode"];
      add(side+"Mode","select","off","time","sun","reverseSun","angle","lux","hybrid","solar","timeSolar");
      if (["time","hybrid","timeSolar"].includes(mode)) {
        add(side+"Time","time"); add(side+"Clock","entity","input_datetime");
      }
      if (mode === "sun" || mode === "reverseSun") add(side+"Offset","number",-120,120,1);
      if (["angle","hybrid"].includes(mode)) {
        add(side+"Angle","number",-12,90,0.1); add(side+"AngleHelper","entity","input_number");
      }
      if (["solar","timeSolar"].includes(mode)) ranges(side);
      if (mode === "lux") {
        add(side+"Sensor","entity","sensor"); add(side+"Lux","number",0,1000000,1);
        add(side+"LuxHelper","entity","input_number");
      }
    }
    section("days");
    const days = document.createElement("div"); days.className = "days";
    for (let i=0;i<7;i++) {
      const button = document.createElement("button");
      button.type = "button";button.title=t("day"+i); button.textContent = t("day"+i);
      button.setAttribute("aria-pressed",r.days.includes(i));
      button.onclick = () => {
        r.days = r.days.includes(i) ? r.days.filter(d=>d!==i) : [...r.days,i].sort();
        button.setAttribute("aria-pressed",r.days.includes(i));
      };
      days.append(button);
    }
    group.append(days);
    add("holiday","checkbox");
    if (r.holiday) {
      add("holidayEntity","entity","binary_sensor");add("holidayPolicy","select","skip","weekday","weekend","custom");
      if (r.holidayPolicy==="custom") {add("holidayOpenTime","time");add("holidayCloseTime","time");add("holidayShade","checkbox");}
    }
    }
    if(this.view !== "schedule") {
    section("filters");

    add("presence","select","always","home","away");
    if (r.presence !== "always") add("person","entity","person","group","binary_sensor");
    add("vacation","entity","input_boolean","binary_sensor");
    r.pauseOn=r.pause!=="0";
    add("pauseOn","checkbox");
    delete r.pauseOn;
    if(r.pause!=="0")add("pause","number",1,1440,1);
    section("shading");
    add("shade","checkbox");
    if (r.shade) {
      add("shadeMode","select","independent","azimuth","legacy");
      if(r.shadeMode==="independent"){
        for(const axis of ["az","el"]){add(axis+"Entity","entity","sensor","sun");if(r[axis+"Entity"])rangePair(group,r,"",axis,t);}
        add("tempEntity","entity","sensor","weather");if(r.tempEntity)rangePair(group,r,"","temp",t);
      }else{
      add("tempEntity","entity","sensor","weather"); add("tempLimit","number",-80,80,0.1);
      if (r.shadeMode === "azimuth") {
        ranges("");
      } else {
        add("luxEntity","entity","sensor"); add("luxLimit","number",0,1000000,1);
        add("altitude","number",-12,90,0.1);
      }
      }
      add("target","number",0,100,1);
      if (r.shadeMode !== "legacy") {
        add("shadeExit","select","hold","position");
        if (r.shadeExit === "position") add("exitPosition","number",0,100,1);
      }
    }
    }
    const submit = document.createElement("button"); submit.className = "apply";
    submit.title=t("apply");submit.textContent = t("apply"); group.append(submit);
    form.onsubmit = e => {e.preventDefault(); this.save(form);};
  }
}
customElements.define("modern-shutter-rule-form",ShutterRules);

class ModernShutterEditor extends HTMLElement {
  constructor() { super(); this.attachShadow({mode:"open"}); }
  setConfig(config) {
    const changed = JSON.stringify(config) !== JSON.stringify(this.config);
    this.config = {...config};
    if (changed) this.draw();
  }
  set hass(value) {
    const changed = !this._hass || (this._hass.locale?.language || this._hass.language) !== (value.locale?.language || value.language);
    this._hass = value;
    if (changed) this.draw();
  }
  draw() {
    const h = this._hass, c = this.config;
    if (!h || !c) return;
    this.shadowRoot.innerHTML = '<style>'+styles+'</style><div class="editor"></div><section class="editor-panels"></section>';
    const box = this.shadowRoot.querySelector(".editor"), t = translator(h);
    const update = (key,value) => {
      this.config = {...this.config,[key]:value};
      this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));
      if (key === "entity") this.draw();
    };
    const specs = {entity:["entity","cover"],name:["text"],icon:["text"],sunEntity:["entity","sun","sensor"],
      temperature:["entity","weather","sensor"],illuminance:["entity","sensor"],showAuto:["checkbox"]};
    for (const [key,spec] of Object.entries(specs)) field(h,box,{showAuto:true,...c},key,spec,update);
    const options=document.createElement("details"), summary=document.createElement("summary");
    summary.textContent=t("settings");options.append(summary);box.append(options);
    const appearance={cover_type:["select","auto","shutter","curtain","curtain_left","curtain_right","roller","venetian"],
      labels:["checkbox"],show_window_grid:["checkbox"],show_percentage:["checkbox"],invert_position:["checkbox"],
      buttons_position:["select","auto","left","right"],window_background:["select","off","weather","auto","sunny","sky","cloudy","rainy","snowy","sea","sunset","mountains","night"],
      animate_background:["checkbox"],weather_entity:["entity","weather"],window_sensor:["entity","binary_sensor"],
      block_close_if_open:["checkbox"],compact:["checkbox"],show_group_controls:["checkbox"],show_presets:["checkbox"]};
    const values={cover_type:"auto",labels:true,show_percentage:true,animate_background:true,show_group_controls:true,buttons_position:"auto",window_background:"off",...c};
    for(const [key,spec] of Object.entries(appearance))field(h,options,values,key,spec,update);
    for(const theme of ["light","dark"])for(const key of ["slats_color","fabric_color","frame_color"])
      field(h,options,c,key+"_"+theme,["color"],update);
    const listEditor=(key,title,initial,fields,newEntry)=>{
      const section=document.createElement("details"), heading=document.createElement("summary");
      heading.textContent=t(title);section.append(heading);options.append(section);
      const list=document.createElement("div");section.append(list);
      let entries=initial.map(x=>({...x})),dragIndex=null;
      const button=(label,action,parent)=>{
        const el=document.createElement("button");el.type="button";el.textContent=t(label);el.title=t(label);
        el.onclick=action;parent.append(el);
      };
      const save=()=>update(key,entries.map(x=>({...x})));
      const move=(from,to)=>{if(from==null || from===to || to<0 || to>=entries.length)return;entries.splice(to,0,entries.splice(from,1)[0]);save();render();};
      const render=()=>{
        list.replaceChildren();
        entries.forEach((entry,index)=>{
          const row=document.createElement("fieldset");list.append(row);
          const handle=document.createElement("button");handle.type="button";handle.draggable=true;handle.textContent="↕";
          handle.title=t(title);handle.setAttribute("aria-label",t(title));row.append(handle);
          handle.ondragstart=e=>{dragIndex=index;e.dataTransfer.setData("text/plain",String(index));};
          handle.ondragend=()=>{dragIndex=null;};
          handle.onkeydown=e=>{if(["ArrowUp","ArrowDown"].includes(e.key)){e.preventDefault();move(index,index+(e.key==="ArrowUp"?-1:1));}};
          row.ondragover=e=>e.preventDefault();row.ondrop=e=>{e.preventDefault();move(dragIndex,index);dragIndex=null;};
          for(const [name,spec] of Object.entries(fields))
            field(h,row,entry,name,spec,(k,v)=>{entry[k==="name" && key==="presets"?"label":k]=v;save();});
          button("remove",()=>{entries.splice(index,1);save();render();},row);
        });
      };
      render();button("add",()=>{entries.push({...newEntry});save();render();},section);
    };
    listEditor("presets","presets",(c.presets || [0,15,50,100].map(position=>({position}))).map(x=>({...x,name:x.label})),
      {name:["text"],position:["number",0,100,1]},{position:50});
    listEditor("entities","group",(c.entities || (c.entity?[{entity:c.entity}]:[])).map(x=>typeof x==="string"?{entity:x}:x),
      {entity:["entity","cover"],name:["text"],cover_type:appearance.cover_type,window_sensor:appearance.window_sensor,
       block_close_if_open:["checkbox"],invert_position:["checkbox"]},{entity:""});
    for (const view of ["schedule","settings"]) {
      const details=document.createElement("details"), summary=document.createElement("summary");
      summary.textContent=t(view);details.append(summary);details.dataset.view=view;
      this.shadowRoot.querySelector(".editor-panels").append(details);
      if (view==="settings") field(h,details,c,"backgroundImage",["text"],update);
      details.ontoggle=()=>{
        if (!details.open || details.querySelector("modern-shutter-rule-form")) return;
        if (validEntity(c.entity,["cover"])) {
          const panel=document.createElement("modern-shutter-rule-form");details.append(panel);panel.setup(this._hass,c.entity,view);
        } else if (!details.querySelector("p")) {
          const message=document.createElement("p");message.textContent=t("chooseCover");details.append(message);
        }
      };
    }
  }
}
customElements.define("modern-shutter-editor",ModernShutterEditor);

// Named scenes load only when a background has been selected.
const photos = {
  sunrise:"1470252649378-9c29740c9fa8", sunny:"1500530855697-b586d89ba3ee", sky:"1501630834273-4b5604d2ee31",
  cloudy:"1534088568595-a066f410bcda", rainy:"1515266591878-f93e32bc5937",
  snowy:"1483664852095-d6cc6870702d", sunset:"1472120435266-53107fd0c44a",
  sea:"1507525428034-b723cf961d3e", mountains:"1464822759023-fed622ff2c3b",
  night:"1475274047050-1d0c0975c63e"
};
function backgroundSource(c, h) {
  if(c.backgroundImage) return c.backgroundImage;
  let scene=c.window_background;
  if(!scene || scene==="off")return "";
  if(scene==="weather" || scene==="auto"){
    const sun=h.states["sun.sun"], angle=sun?.attributes.elevation;
    const weather=scene==="weather"?h.states[c.weather_entity || Object.keys(h.states).find(id=>id.startsWith("weather."))]?.state:"";
    const hasWeather=weather && !["unknown","unavailable","exceptional"].includes(weather);
    const hasSun=sun && ["above_horizon","below_horizon"].includes(sun.state);
    if(!hasWeather && !hasSun)return "";
    if(/snow|hail/.test(weather))scene="snowy";
    else if(/rain|pouring|lightning/.test(weather))scene="rainy";
    else if(/cloud|fog|wind/.test(weather))scene="cloudy";
    else if(Number.isFinite(angle) && angle>=-6 && angle<=6)scene=sun.attributes.rising?"sunrise":"sunset";
    else scene=sun?.state==="below_horizon" || weather==="clear-night"?"night":"sunny";
  }
  return photos[scene] ? "https://images.unsplash.com/photo-"+photos[scene]+"?auto=format&fit=crop&w=960&q=80" : scene;
}
function coverType(config, attrs){
  if(config.cover_type && config.cover_type!=="auto")return config.cover_type;
  return ({curtain:"curtain",blind:"venetian",shade:"roller"})[attrs.device_class] || "shutter";
}
const palette={wood:"#a57750",sage:"#97a58d",burgundy:"#804453"};
function useColours(element,config,dark){
  for(const key of ["slats_color","fabric_color","frame_color"]){
    const value=config[key+(dark?"_dark":"_light")] || config[key] || (key==="slats_color" && config.color);
    const color=palette[value] || value;
    if(color && CSS.supports("color",color))element.style.setProperty("--"+key,color);
    else element.style.removeProperty("--"+key);
  }
}

class ModernShutterCard extends HTMLElement {
  static getConfigElement() { return document.createElement("modern-shutter-editor"); }
  static getStubConfig(hass) {
    const covers = Object.values(hass?.states || {}).filter(s => s.entity_id.startsWith("cover."));
    const usable = covers.filter(s => !["unknown","unavailable"].includes(s.state));
    const selected = usable.find(s => Number.isFinite(s.attributes.current_position)) || usable[0] || covers[0];
    return {entity:selected?.entity_id || ""};
  }
  getGridOptions() { return {columns:6, min_columns:3, rows:"auto"}; }
  feedback(kind) {
    this.dispatchEvent(new CustomEvent("haptic",{detail:kind,bubbles:true,composed:true}));
  }
  constructor() { super(); this.attachShadow({mode:"open"}); }
  getCardSize() { return Math.ceil(this.offsetHeight / 50) || 5; }
  setConfig(config) {
    this.config = {...config}; this.last = null; this.built = false; this.autoId = undefined;
    this.update();
  }
  set hass(value) { this._hass = value; this.update(); }
  group(h,c,t) {
    if(!this.built){
      this.shadowRoot.innerHTML='<style>'+styles+'</style><section class="collection"><h2></h2><div class="group-actions"></div><div class="members"></div></section>';
      const root=this.shadowRoot, members=root.querySelector(".members");
      root.querySelector("h2").textContent=c.title || c.name || "";
      members.classList.toggle("compact",!!c.compact);
      const {entities,...shared}=c;
      for(const entry of entities){
        const child=document.createElement("modern-shutter");
        child.setConfig({...shared,...(typeof entry==="string"?{entity:entry}:entry)});
        members.append(child);
      }
      if(entities.length>1 && c.show_group_controls!==false){
        for(const [key,svc] of [["open","open_cover"],["stop","stop_cover"],["close","close_cover"]]){
          const button=document.createElement("button");
          const icon=document.createElement("ha-icon");
          icon.setAttribute("icon","mdi:"+({open:"chevron-up",stop:"stop",close:"chevron-down"})[key]);
          button.append(icon);
          if(c.labels!==false)button.append(document.createTextNode(t(key)));
          button.title=t("group")+" · "+t(key);button.setAttribute("aria-label",button.title);button.dataset.action=svc;
          button.onclick=()=>{for(const child of members.children)child.shadowRoot.querySelector('[data-svc="'+svc+'"]')?.click();};
          root.querySelector(".group-actions").append(button);
        }
      }
      this.built=true;
    }
    const cards=[...this.shadowRoot.querySelectorAll("modern-shutter")];
    for(const child of cards)child.hass=h;
    for(const btn of this.shadowRoot.querySelectorAll("[data-action]"))
      btn.disabled=!cards.some(child=>!child.shadowRoot.querySelector('[data-svc="'+btn.dataset.action+'"]').disabled);
  }
  async command(service,data={}) {
    const status = this.shadowRoot.querySelector("output");
    status.textContent = "";
    const c=this.config, locked=c.block_close_if_open && this._hass.states[c.window_sensor]?.state==="on";
    if(locked && (service==="close_cover" || service==="set_cover_position" && (this.current==null || data.position<this.current))) {
      status.textContent=translator(this._hass)("protect_window");this.paint(this.current);return;
    }
    if(c.invert_position) {
      if(service==="set_cover_position")data={...data,position:100-data.position};
      else service=({open_cover:"close_cover",close_cover:"open_cover"})[service] || service;
    }
    this.feedback("light");
    try { await this._hass.callService("cover",service,{entity_id:this.config.entity,...data}); }
    catch { status.textContent = translator(this._hass)("error"); this.paint(this.current); }
  }
  build(t) {
    const root = this.shadowRoot;
    this.drag = null;
    root.innerHTML = `<style>${styles}</style><ha-card><img class="backdrop-image" alt="" hidden><main><header><div class="icon-reading"><ha-icon></ha-icon><bdi class="amount"></bdi></div><h2></h2><span class="window-status" hidden></span>
      </header>
      <div class="stage"><div class="shutter" role="slider" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(t("position"))}"><div class="roller-head"></div><div class="slats"></div></div></div><div class="extras"></div>
      <div class="state"></div><output role="status"></output><div class="controls">${[["open","chevron-up","open_cover"],["stop","stop","stop_cover"],["close","chevron-down","close_cover"]].map(([key,icon,svc])=>`<button data-svc="${svc}" title="${esc(t(key))}" aria-label="${esc(t(key))}"><ha-icon icon="mdi:${icon}"></ha-icon>${this.config.labels===false?"":esc(t(key))}</button>`).join("")}<div class="menu-tools">${[["schedule","clock-outline"],["settings","cog-outline"]].map(([key,icon])=>`<button class="tool" data-menu="${key}" aria-label="${esc(t(key))}" title="${esc(t(key))}"><ha-icon aria-hidden="true" icon="mdi:${icon}"></ha-icon></button>`).join("")}</div></div></main></ha-card>
      <dialog><header><h2></h2><button class="tool" title="${esc(t("dismiss"))}" aria-label="${esc(t("dismiss"))}"><ha-icon icon="mdi:close"></ha-icon></button></header><div class="metrics"></div><section></section></dialog>`;
    const c=this.config, extras=root.querySelector(".extras");
    if (c.show_presets || (c.presets && c.show_presets!==false)){
      for(const preset of c.presets || [0,15,50,100].map(position=>({position}))){
        if(!Number.isInteger(preset.position)||preset.position<0||preset.position>100)continue;
        const btn=document.createElement("button");btn.textContent=preset.label || new Intl.NumberFormat(this._hass.language,{style:"percent"}).format(preset.position/100);
        btn.title=t("position")+" "+btn.textContent;btn.dataset.preset=preset.position;
        btn.onclick=()=>this.command("set_cover_position",{position:preset.position});extras.append(btn);
      }
    }
    const tilt=document.createElement("input");tilt.type="range";tilt.min=0;tilt.max=100;tilt.className="tilt";tilt.title=t("tilt");tilt.setAttribute("aria-label",t("tilt"));
    tilt.onchange=()=>this.command("set_cover_tilt_position",{tilt_position:tilt.valueAsNumber});extras.append(tilt);
    for (const btn of root.querySelectorAll("[data-svc]")) btn.onclick=()=>this.command(btn.dataset.svc);
    const dialog=root.querySelector("dialog");
    dialog.querySelector("button").onclick=()=>dialog.close();
    for(const btn of root.querySelectorAll("[data-menu]")) btn.onclick=()=>{
      const view=btn.dataset.menu;
      this.feedback("selection");
      dialog.querySelector("h2").textContent=t(view);
      dialog.querySelector(".metrics").hidden=view!=="settings";
      const section=dialog.querySelector("section");section.replaceChildren();
      if(validEntity(this.config.entity,["cover"])) {
        const panel=document.createElement("modern-shutter-rule-form");section.append(panel);panel.setup(this._hass,this.config.entity,view);
      } else section.textContent=t("chooseCover");
      dialog.showModal();
    };
    const graphic=root.querySelector(".shutter");
    const enabled=()=>graphic.getAttribute("aria-disabled")==="false";
    const target=e=>{
      const rect=graphic.getBoundingClientRect();
      const x=(e.clientX-rect.left)/rect.width;
      const ratio=({curtain:Math.abs(2*x-1),curtain_left:1-x,curtain_right:x})[graphic.dataset.type] ?? (rect.bottom-e.clientY)/rect.height;
      return Math.max(0,Math.min(100,Math.round(100*ratio)));
    };
    graphic.onpointerdown=e=>{
      if(!enabled() || !e.isPrimary || e.button!==0 || this.drag) return;
      graphic.setPointerCapture(e.pointerId);
      this.drag={id:e.pointerId,value:target(e)};this.paint(this.drag.value);
    };
    graphic.onpointermove=e=>{if(this.drag?.id===e.pointerId){this.drag.value=target(e);this.paint(this.drag.value);}};
    graphic.onpointerup=e=>{
      if(this.drag?.id!==e.pointerId)return;
      const value=target(e);this.drag=null;
      if(enabled()){this.paint(value);this.command("set_cover_position",{position:value});}
    };
    graphic.onpointercancel=graphic.onlostpointercapture=e=>{
      if(this.drag?.id===e.pointerId){this.drag=null;this.paint(this.current);}
    };
    graphic.onkeydown=e=>{
      if(!enabled())return;
      const value=this.current??50;
      const keys={Home:0,End:100,ArrowUp:value+1,ArrowDown:value-1,PageUp:value+10,PageDown:value-10};
      if(!Object.hasOwn(keys,e.key))return;
      e.preventDefault();this.command("set_cover_position",{position:Math.max(0,Math.min(100,keys[e.key]))});
    };
    this.built = true;
  }
  paint(value) {
    const graphic=this.shadowRoot.querySelector(".shutter");
    graphic.closest("main").classList.toggle("dragging",!!this.drag);
    graphic.toggleAttribute("data-unknown",value==null);
    graphic.style.setProperty("--opening",(value??50)+"%");
    this.shadowRoot.querySelector(".amount").textContent=value==null?"":new Intl.NumberFormat(this.lang,{style:"percent"}).format(value/100);
    if(value==null)graphic.removeAttribute("aria-valuenow");else graphic.setAttribute("aria-valuenow",value);
  }
  update() {
    const h = this._hass,c = this.config;
    if (!h || !c) return;
    const lang = h.locale?.language || h.language;
    const t = translator(h);
    const redraw = !this.built || this.lang !== lang;
    this.dir=c.rtl===true || (c.rtl!==false && /^(ar|he|fa|ur)/.test(lang))?"rtl":"ltr";
    if(Array.isArray(c.entities) && c.entities.length){
      if(redraw)this.built=false;this.lang=lang;this.group(h,c,t);return;
    }
    if (redraw) { this.build(t); this.lang = lang; }
    const state = h.states[c.entity], a = state?.attributes || {};
    if (validEntity(c.entity,["cover"]) && (redraw || this.registry !== h.entities || (this.autoId && !h.states[this.autoId]))) {
      this.autoId = ownedState(h,c.entity)?.entity_id;
      this.registry = h.entities;
    }
    const auto = h.states[this.autoId || ("automation.modern_shutter_"+(c.entity || "").replace(".","_"))];
    const watched = [state,auto,h.states[c.sunEntity],h.states[c.temperature],h.states[c.illuminance],h.states[c.window_sensor],h.states["sun.sun"],h.states[c.weather_entity || (c.window_background==="weather" && Object.keys(h.states).find(id=>id.startsWith("weather.")))],h.themes?.darkMode];
    if (!redraw && this.last && watched.every((value,i)=>value===this.last[i])) return;
    this.last = watched;
    const root = this.shadowRoot, q = selector => root.querySelector(selector);
    q("h2").textContent = c.name || a.friendly_name || c.entity || t("entity");
    q("header ha-icon").setAttribute("icon",c.icon || a.icon || "mdi:window-shutter");
    const sample=!c.entity;
    q(".state").textContent=sample ? t("previewLabel") : state?.state==="open" ? "" : t("state_"+(state?.state || "unavailable"));
    this.current=sample ? 60 : Number.isFinite(a.current_position)?a.current_position:state?.state==="closed"?0:null;
    if(c.invert_position && this.current!=null)this.current=100-this.current;
    const ready=!!state && !["unknown","unavailable"].includes(state.state);
    const caps=a.supported_features||0, enabled=!!(ready && (caps&4));
    const moving=["opening","closing"].includes(state?.state);
    const windowOpen=h.states[c.window_sensor]?.state==="on";
    q(".window-status").hidden=!windowOpen;
    q(".window-status").textContent=windowOpen?t("windowOpen"):"";
    const locked=c.block_close_if_open && windowOpen;
    for (const [i,btn] of [...root.querySelectorAll("[data-svc]")].entries()){
      const feature=(c.invert_position?[2,8,1]:[1,8,2])[i];
      btn.disabled=!ready || !(caps & feature) || [this.current===100 && !moving,!moving,(this.current===0 && !moving)||locked][i];
    }
    const type=coverType(c,a), frame=q(".shutter");frame.dataset.type=type;
    frame.dataset.grid=String(!!c.show_window_grid);
    frame.setAttribute("aria-orientation",type.startsWith("curtain")?"horizontal":"vertical");frame.title=t("position");
    frame.classList.toggle("moving",moving);useColours(frame,c,h.themes?.darkMode ?? matchMedia("(prefers-color-scheme: dark)").matches);
    const image=q(".backdrop-image"),source=backgroundSource(c,h);
    if(image.dataset.source!==source){
      image.dataset.source=source;image.hidden=true;
      try{const url=new URL(source,document.baseURI);if(source && ["http:","https:"].includes(url.protocol)){
        image.onload=()=>{image.hidden=false;};image.onerror=()=>{image.hidden=true;};image.src=url.href;
      }else image.removeAttribute("src");}catch{image.removeAttribute("src");}
    }
    image.classList.toggle("animated",c.animate_background!==false && !!c.window_background || c.animate_background===true);
    q(".amount").hidden=c.show_percentage===false;
    q(".tilt").hidden=!(ready && (caps&128) && c.show_tilt!==false);
    q(".tilt").value=a.current_tilt_position??50;
    frame.style.setProperty("--tilt",String((a.current_tilt_position??50)/100));
    for(const btn of root.querySelectorAll("[data-preset]"))btn.disabled=!enabled || (locked && (this.current==null || +btn.dataset.preset<this.current));
    q("main").dataset.side=["left","right"].includes(c.buttons_position)?c.buttons_position:"";
    const graphic=q(".shutter");graphic.tabIndex=enabled?0:-1;graphic.setAttribute("aria-disabled",!enabled);
    if(!enabled)this.drag=null;
    this.paint(this.drag?.value??this.current);
    const metrics = [];
    for (const [key,source] of [["sunEntity",watched[2]],["temperature",watched[3]],["illuminance",watched[4]]]) {
      if (!source) continue;
      const weather = source.entity_id.startsWith("weather."), sun = source.entity_id === "sun.sun";
      const value = weather ? source.attributes.temperature : sun ? source.attributes.elevation : source.state;
      const unit = weather ? source.attributes.temperature_unit : sun ? t("angleUnit") : source.attributes.unit_of_measurement;
      if(value==null || ["unknown","unavailable",""].includes(String(value)) || ["unknown","unavailable"].includes(source.state)) continue;
      metrics.push(t(key)+" "+value+(unit ? " "+unit : ""));
    }
    if (c.showAuto !== false && auto && ["on","off"].includes(auto.state)) metrics.push(t("automatic")+" · "+t(auto?.state === "on" ? "active" : "off"));
    q(".metrics").innerHTML = metrics.map(x=>"<span>"+esc(x)+"</span>").join("");
  }
}
if (!customElements.get("modern-shutter")) customElements.define("modern-shutter",ModernShutterCard);
window.customCards ||= [];
if (!window.customCards.some(c=>c.type==="modern-shutter")) {
  const t = translator();
  window.customCards.push({type:"modern-shutter",name:t("title"),description:t("description"),preview:true});
}

})();
