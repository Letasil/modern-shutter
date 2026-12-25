// Modern Shutter v3.3.0 | MIT
(() => {
"use strict";
if(customElements.get("modern-shutter"))return;
const VERSION="3.3.0";
const MESSAGES={"de":{"0":"Aus","15":"15 Minuten","30":"30 Minuten","60":"1 Stunde","120":"2 Stunden","240":"4 Stunden","title":"Modern Shutter","description":"Rollläden bedienen und Fahrregeln direkt auf der Karte einstellen.","entity":"Rollladen","name":"Anzeigename","icon":"Symbol (mdi:…)","open":"Öffnen","stop":"Stopp","close":"Schließen","position":"Zielposition (%)","sunEntity":"Sonnenstand / Einstrahlung","temperature":"Temperatur","illuminance":"Beleuchtungsstärke","showAuto":"Automatikstatus anzeigen","configure":"Automatik konfigurieren","automatic":"Automatik","enabled":"Automatik aktiviert","active":"Aktiv","off":"Aus","time":"Zeit","angle":"Sonnenhöhe","lux":"Lux","hybrid":"Zeit + Sonnenstand","openMode":"Öffnen nach","closeMode":"Schließen nach","openModeSun":"Sonnenaufgang","closeModeSun":"Sonnenuntergang","days":"Wochentage","filters":"Bedingungen und Fahrpause","holiday":"Feiertagssensor verwenden","holidayEntity":"Feiertagssensor (ein = Feiertag)","presence":"Anwesenheit","always":"Immer","home":"Nur zuhause","away":"Nur abwesend","person":"Anwesenheitsentität","vacation":"Feriensperre (optional)","pause":"Pause nach manueller Fahrt (Minuten)","midnight":"Bis Mitternacht","shading":"Beschattung","shade":"Beschattung aktiviert","tempEntity":"Außentemperaturquelle","tempLimit":"Temperatur über (°C)","luxEntity":"Helligkeitssensor","luxLimit":"Beleuchtungsstärke über (lx)","altitude":"Sonnenhöhe über (°)","target":"Beschattungsposition (% offen)","admin":"Zum Bearbeiten der Fahrregeln sind Administratorrechte erforderlich.","apply":"Regeln in Home Assistant speichern","saved":"Regeln gespeichert.","loading":"Regeln werden geladen …","invalid":"Einstellung prüfen","schema":"Konfigurationsversion","conflict":"Konfiguration geändert oder inkompatibel. Karte neu laden und Regeln prüfen.","error":"Home Assistant konnte die Anfrage nicht abschließen.","managed":"Fahrregeln der Modern Shutter. In der Karte bearbeiten.","state_open":"Offen","state_closed":"Geschlossen","state_opening":"Öffnet","state_closing":"Schließt","state_unavailable":"Nicht verfügbar","state_unknown":"Unbekannt","day0":"Mo","day1":"Di","day2":"Mi","day3":"Do","day4":"Fr","day5":"Sa","day6":"So","openTime":"Uhrzeit","openClock":"Zeithelfer (optional, nur Uhrzeit)","openOffset":"Versatz (Minuten)","openSensor":"Luxsensor","openAngle":"Sonnenhöhe (°)","openLux":"Lux-Grenzwert","openAngleHelper":"Höhen-Grenzwerthelfer (optional)","openLuxHelper":"Lux-Grenzwerthelfer (optional)","closeTime":"Uhrzeit","closeClock":"Zeithelfer (optional, nur Uhrzeit)","closeOffset":"Versatz (Minuten)","closeSensor":"Luxsensor","closeAngle":"Sonnenhöhe (°)","closeLux":"Lux-Grenzwert","closeAngleHelper":"Höhen-Grenzwerthelfer (optional)","closeLuxHelper":"Lux-Grenzwerthelfer (optional)","shadeMode":"Beschattung nach","azimuth":"Sonnenposition und Außentemperatur","legacy":"Lux, Sonnenhöhe und Außentemperatur","azStart":"Azimut von (°)","azEnd":"Azimut bis einschließlich (°)","shadeExit":"Nach Verlassen des Sonnenbereichs","hold":"Position beibehalten","setExit":"Endposition anfahren","exitPosition":"Endposition (% offen)","markerConflict":"Statushelfer prüfen:","openModeReverseSun":"Sonnenuntergang","closeModeReverseSun":"Sonnenaufgang","schedule":"Fahrzeiten","settings":"Einstellungen","dismiss":"Fenster schließen","axes":"Sonnenkoordinaten","az":"Nur Azimut","el":"Nur Elevation","both":"Azimut und Elevation","elStart":"Minimale Elevation (°)","elEnd":"Maximale Elevation (°)","solar":"Sonnenposition","timeSolar":"Zeit + Sonnenposition","closeAxes":"Sonnenkoordinaten","openAxes":"Sonnenkoordinaten","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Hintergrundbild (Bild-URL oder /local/…)","previewLabel":"Vorschau","chooseCover":"Im Karteneditor einen Rollladen auswählen.","independent":"Unabhängige Auslöser","azEntity":"Azimutquelle","elEntity":"Elevationsquelle","tempStart":"Temperatur von","tempEnd":"Temperatur bis","holidayPolicy":"Verhalten bei Feiertag auf Werktag","skip":"Aussetzen","weekday":"Wie Werktag","weekend":"Wie Wochenende","custom":"Eigene Regeln","holidayOpenTime":"Feiertagsöffnung","holidayCloseTime":"Feiertagsschließung","holidayShade":"Beschattung an Feiertagen","pauseOn":"Fahrpause aktivieren","labels":"Beschriftungen anzeigen","slats_color":"Lamellenfarbe","fabric_color":"Behangfarbe","frame_color":"Rahmenfarbe","animate_background":"Hintergrund animieren","weather_entity":"Aktuelles Wetter (Entität)","window_background":"Fensterhintergrund","protect_window":"Schließen bei offenem Fenster sperren","window_sensor":"Fenstersensor","invert_position":"Position umkehren","tilt":"Lamellenneigung","presets":"Positionsfavoriten","group":"Gruppensteuerung","cover_type":"Behangtyp","shutter":"Rollladen","curtain":"Doppelvorhang","curtain_left":"Vorhang links","curtain_right":"Vorhang rechts","roller":"Rollo","venetian":"Jalousie","buttons_position":"Fahrbuttons","left":"Links","right":"Rechts","compact":"Kompaktansicht","show_window_grid":"Fensterstreben anzeigen","show_presets":"Favoriten anzeigen","show_percentage":"Prozentwert anzeigen","lightTheme":"Helles Design","darkTheme":"Dunkles Design","add":"Hinzufügen","remove":"Entfernen","weather":"Wetter","sunny":"Sonnig","cloudy":"Bewölkt","rainy":"Regen","snowy":"Schnee","sunset":"Abendstimmung","sky":"Himmel","sea":"Meer","mountains":"Berge","night":"Nacht","auto":"Automatisch","show_group_controls":"Gruppensteuerung","block_close_if_open":"Schließen bei offenem Fenster sperren","frame_color_light":"Rahmenfarbe · Helles Design","frame_color_dark":"Rahmenfarbe · Dunkles Design","slats_color_light":"Lamellenfarbe · Helles Design","slats_color_dark":"Lamellenfarbe · Dunkles Design","fabric_color_light":"Behangfarbe · Helles Design","fabric_color_dark":"Behangfarbe · Dunkles Design","windowOpen":"Fenster offen","angleUnit":"°","celsiusUnit":" °C","show_buttons":"Fahrbuttons anzeigen","holidayInvert":"Auswertung umkehren (aus = Feiertag)","combined":"Sonnenposition, Sonnenhöhe und Außentemperatur","editDay":"Fahrzeiten für","previous":"Wie am Vortag","windowStart":"Früheste Uhrzeit","windowEnd":"Späteste Uhrzeit","gray":"Grau","white":"Weiß","wood":"Holz","black":"Schwarz","beige":"Beige","navy":"Marineblau","sage":"Salbeigrün","burgundy":"Burgunderrot","inherit":"Karteneinstellung übernehmen","weekdayLong0":"Montag","weekdayLong1":"Dienstag","weekdayLong2":"Mittwoch","weekdayLong3":"Donnerstag","weekdayLong4":"Freitag","weekdayLong5":"Samstag","weekdayLong6":"Sonntag","dayEnabled":"Tag aktivieren","rollo_color":"Rollofarbe","favoriteSlot":"Favorit","enabledSlot":"Anzeigen","sunrise":"Sonnenaufgang","forest":"Wald","lake":"See","desert":"Wüste","waterfall":"Wasserfall","customImage":"Eigenes Bild","guardSave":"Fensterschutz für Fahrregeln in Home Assistant bestätigen: Regeln als Administrator speichern.","upgradeFailed":"Automationen prüfen. Aktualisierung nicht abgeschlossen für","automationConflict":"Regeln aktiv, Automation aus.","enableAutomation":"Dauerhaft einschalten","enablingAutomation":"Warte auf Bestätigung …","activationFailed":"Einschalten nicht bestätigt. Bitte Status und Berechtigungen prüfen."},"en":{"0":"Off","15":"15 minutes","30":"30 minutes","60":"1 hour","120":"2 hours","240":"4 hours","title":"Modern Shutter","description":"Control shutters and edit schedules directly on the card.","entity":"Shutter","name":"Display name","icon":"Icon (mdi:…)","open":"Open","stop":"Stop","close":"Close","position":"Target position (%)","sunEntity":"Sun elevation / irradiance","temperature":"Temperature","illuminance":"Illuminance","showAuto":"Show automation status","configure":"Configure automation","automatic":"Automation","enabled":"Automation enabled","active":"Active","off":"Off","time":"Time","angle":"Solar elevation","lux":"Lux","hybrid":"Time + solar elevation","openMode":"Open by","closeMode":"Close by","openModeSun":"Sunrise","closeModeSun":"Sunset","days":"Weekdays","filters":"Conditions and manual override","holiday":"Use holiday sensor","holidayEntity":"Holiday sensor (on = holiday)","presence":"Presence","always":"Always","home":"Only at home","away":"Only away","person":"Presence entity","vacation":"Vacation lockout (optional)","pause":"Manual pause (minutes)","midnight":"Until midnight","shading":"Shading","shade":"Shading enabled","tempEntity":"Outdoor temperature source","tempLimit":"Temperature above (°C)","luxEntity":"Illuminance sensor","luxLimit":"Illuminance above (lx)","altitude":"Elevation above (°)","target":"Shading position (% open)","admin":"Administrator access is required to edit schedules.","apply":"Save rules in Home Assistant","saved":"Rules saved.","loading":"Loading rules…","invalid":"Check setting","schema":"Configuration version","conflict":"Configuration changed or incompatible. Reload the card and review the rules.","error":"Home Assistant could not complete the request.","managed":"Schedules managed by Modern Shutter. Edit on the card.","state_open":"Open","state_closed":"Closed","state_opening":"Opening","state_closing":"Closing","state_unavailable":"Unavailable","state_unknown":"Unknown","day0":"Mo","day1":"Tu","day2":"We","day3":"Th","day4":"Fr","day5":"Sa","day6":"Su","openTime":"Time","openClock":"Time helper (optional, time only)","openOffset":"Offset (minutes)","openSensor":"Illuminance sensor","openAngle":"Solar elevation (°)","openLux":"Lux threshold","openAngleHelper":"Elevation threshold helper (optional)","openLuxHelper":"Lux threshold helper (optional)","closeTime":"Time","closeClock":"Time helper (optional, time only)","closeOffset":"Offset (minutes)","closeSensor":"Illuminance sensor","closeAngle":"Solar elevation (°)","closeLux":"Lux threshold","closeAngleHelper":"Elevation threshold helper (optional)","closeLuxHelper":"Lux threshold helper (optional)","shadeMode":"Shade by","azimuth":"Solar position and outdoor temperature","legacy":"Lux, solar elevation and outdoor temperature","azStart":"Starting azimuth (°)","azEnd":"Ending azimuth, inclusive (°)","shadeExit":"After leaving the solar range","hold":"Keep position","setExit":"Move to end position","exitPosition":"End position (% open)","markerConflict":"Check shading state helper:","openModeReverseSun":"Sunset","closeModeReverseSun":"Sunrise","schedule":"Schedules","settings":"Settings","dismiss":"Close dialog","axes":"Solar coordinates","az":"Azimuth only","el":"Elevation only","both":"Azimuth and elevation","elStart":"Minimum elevation (°)","elEnd":"Maximum elevation (°)","solar":"Solar position","timeSolar":"Time + solar position","closeAxes":"Solar coordinates","openAxes":"Solar coordinates","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Background image (image URL or /local/…)","previewLabel":"Preview","chooseCover":"Select a shutter in the card editor.","independent":"Independent triggers","azEntity":"Azimuth source","elEntity":"Elevation source","tempStart":"Minimum temperature","tempEnd":"Maximum temperature","holidayPolicy":"Weekday holiday behaviour","skip":"Skip","weekday":"As weekday","weekend":"As weekend","custom":"Custom rules","holidayOpenTime":"Holiday opening time","holidayCloseTime":"Holiday closing time","holidayShade":"Shade on holidays","pauseOn":"Enable manual pause","labels":"Show labels","slats_color":"Slat colour","fabric_color":"Fabric colour","frame_color":"Frame colour","animate_background":"Animate background","weather_entity":"Current weather entity","window_background":"Window background","protect_window":"Block closing with window open","window_sensor":"Window sensor","invert_position":"Invert position","tilt":"Tilt","presets":"Position presets","group":"Group controls","cover_type":"Cover type","shutter":"Shutter","curtain":"Double curtain","curtain_left":"Left curtain","curtain_right":"Right curtain","roller":"Roller shade","venetian":"Venetian blind","buttons_position":"Button position","left":"Left","right":"Right","compact":"Compact view","show_window_grid":"Window dividers","show_presets":"Show presets","show_percentage":"Show percentage","lightTheme":"Light theme","darkTheme":"Dark theme","add":"Add","remove":"Remove","weather":"Weather","sunny":"Sunny","cloudy":"Cloudy","rainy":"Rain","snowy":"Snow","sunset":"Sunset","sky":"Sky","sea":"Sea","mountains":"Mountains","night":"Night","auto":"Automatic","show_group_controls":"Group controls","block_close_if_open":"Block closing with window open","frame_color_light":"Frame colour · Light theme","frame_color_dark":"Frame colour · Dark theme","slats_color_light":"Slat colour · Light theme","slats_color_dark":"Slat colour · Dark theme","fabric_color_light":"Fabric colour · Light theme","fabric_color_dark":"Fabric colour · Dark theme","windowOpen":"Window open","angleUnit":"°","celsiusUnit":" °C","show_buttons":"Show travel buttons","holidayInvert":"Invert sensor (off = holiday)","combined":"Azimuth, elevation and outdoor temperature","editDay":"Travel times for","previous":"Same as previous day","windowStart":"Earliest time","windowEnd":"Latest time","gray":"Gray","white":"White","wood":"Wood","black":"Black","beige":"Beige","navy":"Navy","sage":"Sage","burgundy":"Burgundy","inherit":"Use card setting","weekdayLong0":"Monday","weekdayLong1":"Tuesday","weekdayLong2":"Wednesday","weekdayLong3":"Thursday","weekdayLong4":"Friday","weekdayLong5":"Saturday","weekdayLong6":"Sunday","dayEnabled":"Enable day","rollo_color":"Cover colour","favoriteSlot":"Favourite","enabledSlot":"Show","sunrise":"Sunrise","forest":"Forest","lake":"Lake","desert":"Desert","waterfall":"Waterfall","customImage":"Custom image","guardSave":"To confirm window protection for scheduled movements, save the rules in Home Assistant as an administrator.","upgradeFailed":"Check automations. Update incomplete for","automationConflict":"Rules enabled, automation off.","enableAutomation":"Turn on at startup and now","enablingAutomation":"Waiting for confirmation…","activationFailed":"Activation not confirmed. Check status and permissions."},"es":{"0":"Desactivado","15":"15 minutos","30":"30 minutos","60":"1 hora","120":"2 horas","240":"4 horas","description":"Controla las persianas y sus horarios desde la tarjeta.","entity":"Persiana","name":"Nombre visible","icon":"Icono","open":"Abrir","stop":"Parar","close":"Cerrar","position":"Posición deseada (%)","sunEntity":"Altura solar / irradiancia","temperature":"Temperatura","illuminance":"Iluminancia","showAuto":"Mostrar estado de automatización","configure":"Configurar automatización","automatic":"Automatización","enabled":"Automatización activada","active":"Activa","off":"Desactivado","time":"Hora","angle":"Altura solar","hybrid":"Hora + altura solar","openMode":"Criterio de apertura","closeMode":"Criterio de cierre","openModeSun":"Amanecer","closeModeSun":"Atardecer","days":"Días de la semana","filters":"Condiciones y pausa manual","holiday":"Usar sensor de festivos","holidayEntity":"Sensor de festivos (activo = festivo)","presence":"Presencia","always":"Siempre","home":"Solo en casa","away":"Solo fuera","person":"Entidad de presencia","vacation":"Bloqueo por vacaciones (opcional)","pause":"Pausa manual (minutos)","midnight":"Hasta medianoche","shading":"Protección solar","shade":"Protección solar activada","tempEntity":"Sensor de temperatura exterior","tempLimit":"Temperatura superior a (°C)","luxEntity":"Sensor de iluminancia","luxLimit":"Iluminancia superior a (lx)","altitude":"Altura solar superior a (°)","target":"Posición de sombra (% abierto)","admin":"Se necesitan permisos de administrador para editar las reglas.","apply":"Guardar reglas en Home Assistant","saved":"Reglas guardadas.","loading":"Cargando reglas…","invalid":"Revisa el ajuste","schema":"Versión de configuración","conflict":"La configuración ha cambiado. Recarga la tarjeta y revisa las reglas.","error":"Home Assistant no pudo completar la solicitud.","managed":"Reglas de Modern Shutter. Editar en la tarjeta.","state_open":"Abierta","state_closed":"Cerrada","state_opening":"Abriendo","state_closing":"Cerrando","state_unavailable":"No disponible","state_unknown":"Desconocido","openClock":"Ayudante de hora (opcional)","openOffset":"Desfase (minutos)","openAngle":"Altura solar (°)","openLux":"Umbral de lux","openAngleHelper":"Ayudante del umbral de altura (opcional)","openLuxHelper":"Ayudante del umbral de lux (opcional)","shadeMode":"Criterio de sombra","azimuth":"Posición solar + temperatura","legacy":"Lux, altura solar y temperatura","azStart":"Azimut inicial (°)","azEnd":"Azimut final (°)","shadeExit":"Al salir del rango solar","hold":"Mantener posición","setExit":"Ir a la posición final","exitPosition":"Posición final (% abierto)","markerConflict":"Comprueba el ayudante de estado","schedule":"Horarios","settings":"Ajustes","dismiss":"Cerrar ventana","axes":"Coordenadas solares","az":"Solo azimut","el":"Solo altura","both":"Azimut y altura","elStart":"Altura mínima (°)","elEnd":"Altura máxima (°)","solar":"Posición solar","timeSolar":"Hora + posición solar","title":"Modern Shutter","lux":"Lux","day0":"lun","day1":"mar","day2":"mié","day3":"jue","day4":"vie","day5":"sáb","day6":"dom","openTime":"Hora","openSensor":"Sensor de iluminancia","closeTime":"Hora","closeSensor":"Sensor de iluminancia","closeOffset":"Desfase (minutos)","closeLux":"Umbral de lux","closeClock":"Ayudante de hora (opcional)","closeAngle":"Altura solar (°)","closeAngleHelper":"Ayudante del umbral de altura (opcional)","closeLuxHelper":"Ayudante del umbral de lux (opcional)","openModeReverseSun":"Atardecer","closeModeReverseSun":"Amanecer","closeAxes":"Coordenadas solares","openAxes":"Coordenadas solares","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Imagen de fondo (URL o /local/…)","previewLabel":"Vista previa","chooseCover":"Selecciona una persiana en el editor.","independent":"Disparadores independientes","azEntity":"Fuente de acimut","elEntity":"Fuente de elevación","tempStart":"Temperatura mínima","tempEnd":"Temperatura máxima","holidayPolicy":"Festivo entre semana","skip":"Suspender","weekday":"Como día laborable","weekend":"Como fin de semana","custom":"Reglas propias","holidayOpenTime":"Apertura en festivos","holidayCloseTime":"Cierre en festivos","holidayShade":"Sombrear en festivos","pauseOn":"Activar pausa manual","labels":"Mostrar etiquetas","slats_color":"Color de lamas","fabric_color":"Color de tela","frame_color":"Color del marco","animate_background":"Animar fondo","weather_entity":"Entidad del tiempo actual","window_background":"Fondo de ventana","protect_window":"Bloquear cierre con ventana abierta","window_sensor":"Sensor de ventana","invert_position":"Invertir posición","tilt":"Inclinación","presets":"Posiciones favoritas","group":"Controles de grupo","cover_type":"Tipo de cubierta","shutter":"Persiana","curtain":"Cortina doble","curtain_left":"Cortina izquierda","curtain_right":"Cortina derecha","roller":"Estor","venetian":"Veneciana","buttons_position":"Posición de botones","left":"Izquierda","right":"Derecha","compact":"Vista compacta","show_window_grid":"Travesaños","show_presets":"Mostrar favoritos","show_percentage":"Mostrar porcentaje","lightTheme":"Tema claro","darkTheme":"Tema oscuro","add":"Añadir","remove":"Quitar","weather":"Tiempo","sunny":"Sol","cloudy":"Nubes","rainy":"Lluvia","snowy":"Nieve","sunset":"Atardecer","sky":"Cielo","sea":"Mar","mountains":"Montañas","night":"Noche","auto":"Automático","show_group_controls":"Controles de grupo","block_close_if_open":"Bloquear cierre con ventana abierta","frame_color_light":"Color del marco · Tema claro","frame_color_dark":"Color del marco · Tema oscuro","slats_color_light":"Color de lamas · Tema claro","slats_color_dark":"Color de lamas · Tema oscuro","fabric_color_light":"Color de tela · Tema claro","fabric_color_dark":"Color de tela · Tema oscuro","windowOpen":"Ventana abierta","angleUnit":"°","celsiusUnit":" °C","show_buttons":"Mostrar botones de movimiento","holidayInvert":"Invertir sensor (apagado = festivo)","combined":"Acimut, elevación y temperatura exterior","editDay":"Horarios del","previous":"Como el día anterior","windowStart":"Hora más temprana","windowEnd":"Hora más tardía","gray":"Gris","white":"Blanco","wood":"Madera","black":"Negro","beige":"Beige","navy":"Azul marino","sage":"Verde salvia","burgundy":"Burdeos","inherit":"Usar ajuste de la tarjeta","weekdayLong0":"lunes","weekdayLong1":"martes","weekdayLong2":"miércoles","weekdayLong3":"jueves","weekdayLong4":"viernes","weekdayLong5":"sábado","weekdayLong6":"domingo","dayEnabled":"Activar día","rollo_color":"Color de la persiana","favoriteSlot":"Favorito","enabledSlot":"Mostrar","sunrise":"Amanecer","forest":"Bosque","lake":"Lago","desert":"Desierto","waterfall":"Cascada","customImage":"Imagen propia","guardSave":"Para confirmar la protección de ventana en las reglas, guárdalas como administrador en Home Assistant.","upgradeFailed":"Revisa las automatizaciones. Actualización incompleta para","automationConflict":"Reglas activas, automatización desactivada.","enableAutomation":"Activar ahora y al iniciar","enablingAutomation":"Esperando confirmación…","activationFailed":"Activación sin confirmar. Comprueba el estado y los permisos."},"fr":{"0":"Désactivé","15":"15 minutes","30":"30 minutes","60":"1 heure","120":"2 heures","240":"4 heures","description":"Pilotez les volets et leurs horaires depuis la carte.","entity":"Volet","name":"Nom affiché","icon":"Icône","open":"Ouvrir","stop":"Arrêter","close":"Fermer","position":"Position cible (%)","sunEntity":"Hauteur solaire / éclairement énergétique","temperature":"Température","illuminance":"Éclairement","showAuto":"Afficher l’état de l’automatisation","configure":"Configurer l’automatisation","automatic":"Automatisation","enabled":"Automatisation activée","active":"Active","off":"Désactivé","time":"Heure","angle":"Hauteur solaire","hybrid":"Heure + hauteur solaire","openMode":"Critère d’ouverture","closeMode":"Critère de fermeture","openModeSun":"Lever du soleil","closeModeSun":"Coucher du soleil","days":"Jours de la semaine","filters":"Conditions et pause manuelle","holiday":"Utiliser le capteur de jour férié","holidayEntity":"Capteur de jour férié (actif = férié)","presence":"Présence","always":"Toujours","home":"Seulement à domicile","away":"Seulement en absence","person":"Entité de présence","vacation":"Blocage vacances (facultatif)","pause":"Pause manuelle (minutes)","midnight":"Jusqu’à minuit","shading":"Protection solaire","shade":"Protection solaire activée","tempEntity":"Source de température extérieure","tempLimit":"Température supérieure à (°C)","luxEntity":"Capteur d’éclairement","luxLimit":"Éclairement supérieur à (lx)","altitude":"Hauteur solaire supérieure à (°)","target":"Position de protection (% ouvert)","admin":"La modification des règles requiert un compte administrateur.","apply":"Enregistrer les règles dans Home Assistant","saved":"Règles enregistrées.","loading":"Chargement des règles…","invalid":"Vérifiez le réglage","schema":"Version de configuration","conflict":"La configuration a changé. Rechargez la carte et vérifiez les règles.","error":"Home Assistant n’a pas pu traiter la demande.","managed":"Règles de Modern Shutter. Modifier sur la carte.","state_open":"Ouvert","state_closed":"Fermé","state_opening":"Ouverture","state_closing":"Fermeture","state_unavailable":"Indisponible","state_unknown":"Inconnu","openClock":"Assistant horaire (facultatif)","openOffset":"Décalage (minutes)","openAngle":"Hauteur solaire (°)","openLux":"Seuil en lux","openAngleHelper":"Assistant de seuil de hauteur (facultatif)","openLuxHelper":"Assistant de seuil en lux (facultatif)","shadeMode":"Critère de protection","azimuth":"Position solaire + température","legacy":"Lux, hauteur solaire et température","azStart":"Azimut initial (°)","azEnd":"Azimut final (°)","shadeExit":"À la sortie de la plage solaire","hold":"Conserver la position","setExit":"Atteindre la position finale","exitPosition":"Position finale (% ouvert)","markerConflict":"Vérifiez l’assistant d’état","schedule":"Horaires","settings":"Réglages","dismiss":"Fermer la fenêtre","axes":"Coordonnées solaires","az":"Azimut seul","el":"Hauteur seule","both":"Azimut et hauteur","elStart":"Hauteur minimale (°)","elEnd":"Hauteur maximale (°)","solar":"Position solaire","timeSolar":"Heure + position solaire","title":"Modern Shutter","lux":"Lux","day0":"lun.","day1":"mar.","day2":"mer.","day3":"jeu.","day4":"ven.","day5":"sam.","day6":"dim.","openTime":"Heure","openSensor":"Capteur d’éclairement","closeTime":"Heure","closeSensor":"Capteur d’éclairement","closeOffset":"Décalage (minutes)","closeLux":"Seuil en lux","closeClock":"Assistant horaire (facultatif)","closeAngle":"Hauteur solaire (°)","closeAngleHelper":"Assistant de seuil de hauteur (facultatif)","closeLuxHelper":"Assistant de seuil en lux (facultatif)","openModeReverseSun":"Coucher du soleil","closeModeReverseSun":"Lever du soleil","closeAxes":"Coordonnées solaires","openAxes":"Coordonnées solaires","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Image de fond (URL ou /local/…)","previewLabel":"Aperçu","chooseCover":"Sélectionnez un volet dans l’éditeur.","independent":"Déclencheurs indépendants","azEntity":"Source d’azimut","elEntity":"Source d’élévation","tempStart":"Température minimale","tempEnd":"Température maximale","holidayPolicy":"Jour férié en semaine","skip":"Suspendre","weekday":"Comme en semaine","weekend":"Comme le week-end","custom":"Règles personnalisées","holidayOpenTime":"Ouverture les jours fériés","holidayCloseTime":"Fermeture les jours fériés","holidayShade":"Ombrager les jours fériés","pauseOn":"Activer la pause manuelle","labels":"Afficher les libellés","slats_color":"Couleur des lames","fabric_color":"Couleur du tissu","frame_color":"Couleur du cadre","animate_background":"Animer le fond","weather_entity":"Entité météo actuelle","window_background":"Fond de fenêtre","protect_window":"Bloquer la fermeture si la fenêtre est ouverte","window_sensor":"Capteur de fenêtre","invert_position":"Inverser la position","tilt":"Inclinaison","presets":"Positions favorites","group":"Commandes de groupe","cover_type":"Type de store","shutter":"Volet roulant","curtain":"Rideau double","curtain_left":"Rideau gauche","curtain_right":"Rideau droit","roller":"Store enrouleur","venetian":"Store vénitien","buttons_position":"Position des boutons","left":"Gauche","right":"Droite","compact":"Vue compacte","show_window_grid":"Croisillons","show_presets":"Afficher les favoris","show_percentage":"Afficher le pourcentage","lightTheme":"Thème clair","darkTheme":"Thème sombre","add":"Ajouter","remove":"Supprimer","weather":"Météo","sunny":"Soleil","cloudy":"Nuages","rainy":"Pluie","snowy":"Neige","sunset":"Crépuscule","sky":"Ciel","sea":"Mer","mountains":"Montagnes","night":"Nuit","auto":"Automatique","show_group_controls":"Commandes de groupe","block_close_if_open":"Bloquer la fermeture si la fenêtre est ouverte","frame_color_light":"Couleur du cadre · Thème clair","frame_color_dark":"Couleur du cadre · Thème sombre","slats_color_light":"Couleur des lames · Thème clair","slats_color_dark":"Couleur des lames · Thème sombre","fabric_color_light":"Couleur du tissu · Thème clair","fabric_color_dark":"Couleur du tissu · Thème sombre","windowOpen":"Fenêtre ouverte","angleUnit":"°","celsiusUnit":" °C","show_buttons":"Afficher les boutons de commande","holidayInvert":"Inverser le capteur (arrêt = jour férié)","combined":"Azimut, élévation et température extérieure","editDay":"Horaires du","previous":"Comme la veille","windowStart":"Au plus tôt","windowEnd":"Au plus tard","gray":"Gris","white":"Blanc","wood":"Bois","black":"Noir","beige":"Beige","navy":"Bleu marine","sage":"Vert sauge","burgundy":"Bordeaux","inherit":"Utiliser le réglage de la carte","weekdayLong0":"lundi","weekdayLong1":"mardi","weekdayLong2":"mercredi","weekdayLong3":"jeudi","weekdayLong4":"vendredi","weekdayLong5":"samedi","weekdayLong6":"dimanche","dayEnabled":"Activer ce jour","rollo_color":"Couleur du store","favoriteSlot":"Favori","enabledSlot":"Afficher","sunrise":"Lever du soleil","forest":"Forêt","lake":"Lac","desert":"Désert","waterfall":"Cascade","customImage":"Image personnalisée","guardSave":"Pour confirmer la protection de fenêtre, enregistrez les règles dans Home Assistant en tant qu’administrateur.","upgradeFailed":"Vérifiez les automatisations. Mise à jour incomplète pour","automationConflict":"Règles actives, automatisation désactivée.","enableAutomation":"Activer maintenant et au démarrage","enablingAutomation":"En attente de confirmation…","activationFailed":"Activation non confirmée. Vérifiez l’état et les autorisations."},"nl":{"0":"Uit","15":"15 minuten","30":"30 minuten","60":"1 uur","120":"2 uur","240":"4 uur","description":"Bedien rolluiken en stel schema’s in op de kaart.","entity":"Rolluik","name":"Weergavenaam","icon":"Pictogram","open":"Openen","stop":"Stoppen","close":"Sluiten","position":"Doelpositie (%)","sunEntity":"Zonshoogte / instraling","temperature":"Temperatuur","illuminance":"Verlichtingssterkte","showAuto":"Automatiseringsstatus tonen","configure":"Automatisering instellen","automatic":"Automatisering","enabled":"Automatisering ingeschakeld","active":"Actief","off":"Uit","time":"Tijd","angle":"Zonshoogte","hybrid":"Tijd + zonshoogte","openMode":"Openen op basis van","closeMode":"Sluiten op basis van","openModeSun":"Zonsopgang","closeModeSun":"Zonsondergang","days":"Weekdagen","filters":"Voorwaarden en handmatige pauze","holiday":"Feestdagensensor gebruiken","holidayEntity":"Feestdagsensor (aan = feestdag)","presence":"Aanwezigheid","always":"Altijd","home":"Alleen thuis","away":"Alleen afwezig","person":"Aanwezigheidsentiteit","vacation":"Vakantieblokkering (optioneel)","pause":"Handmatige pauze (minuten)","midnight":"Tot middernacht","shading":"Zonwering","shade":"Zonwering ingeschakeld","tempEntity":"Bron buitentemperatuur","tempLimit":"Temperatuur boven (°C)","luxEntity":"Lichtsensor","luxLimit":"Verlichtingssterkte boven (lx)","altitude":"Zonshoogte boven (°)","target":"Zonweringsstand (% open)","admin":"Voor het wijzigen van regels zijn beheerdersrechten nodig.","apply":"Regels opslaan in Home Assistant","saved":"Regels opgeslagen.","loading":"Regels laden…","invalid":"Controleer de instelling","schema":"Configuratieversie","conflict":"Configuratie gewijzigd. Herlaad de kaart en controleer de regels.","error":"Home Assistant kon het verzoek niet uitvoeren.","managed":"Regels van Modern Shutter. Bewerk ze op de kaart.","state_open":"Open","state_closed":"Gesloten","state_opening":"Opent","state_closing":"Sluit","state_unavailable":"Niet beschikbaar","state_unknown":"Onbekend","openClock":"Tijdhelper (optioneel)","openOffset":"Verschuiving (minuten)","openAngle":"Zonshoogte (°)","openLux":"Luxdrempel","openAngleHelper":"Helper voor hoogte­drempel (optioneel)","openLuxHelper":"Helper voor luxdrempel (optioneel)","shadeMode":"Zonwering op basis van","azimuth":"Zonnestand + temperatuur","legacy":"Lux, zonshoogte en temperatuur","azStart":"Beginazimut (°)","azEnd":"Eindazimut (°)","shadeExit":"Bij verlaten zonnebereik","hold":"Positie behouden","setExit":"Naar eindpositie","exitPosition":"Eindpositie (% open)","markerConflict":"Controleer de statushelper","schedule":"Rijtijden","settings":"Instellingen","dismiss":"Venster sluiten","axes":"Zonnecoördinaten","az":"Alleen azimut","el":"Alleen hoogte","both":"Azimut en hoogte","elStart":"Minimumhoogte (°)","elEnd":"Maximumhoogte (°)","solar":"Zonnestand","timeSolar":"Tijd + zonnestand","title":"Modern Shutter","lux":"Lux","day0":"ma","day1":"di","day2":"wo","day3":"do","day4":"vr","day5":"za","day6":"zo","openTime":"Tijd","openSensor":"Lichtsensor","closeTime":"Tijd","closeSensor":"Lichtsensor","closeOffset":"Verschuiving (minuten)","closeLux":"Luxdrempel","closeClock":"Tijdhelper (optioneel)","closeAngle":"Zonshoogte (°)","closeAngleHelper":"Helper voor hoogte­drempel (optioneel)","closeLuxHelper":"Helper voor luxdrempel (optioneel)","openModeReverseSun":"Zonsondergang","closeModeReverseSun":"Zonsopgang","closeAxes":"Zonnecoördinaten","openAxes":"Zonnecoördinaten","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Achtergrondafbeelding (URL of /local/…)","previewLabel":"Voorbeeld","chooseCover":"Selecteer een rolluik in de kaarteditor.","independent":"Onafhankelijke triggers","azEntity":"Azimutbron","elEntity":"Hoogtebron","tempStart":"Minimumtemperatuur","tempEnd":"Maximumtemperatuur","holidayPolicy":"Feestdag op een werkdag","skip":"Overslaan","weekday":"Als werkdag","weekend":"Als weekend","custom":"Eigen regels","holidayOpenTime":"Openen op feestdag","holidayCloseTime":"Sluiten op feestdag","holidayShade":"Zonwering op feestdagen","pauseOn":"Handmatige pauze inschakelen","labels":"Labels tonen","slats_color":"Lamelkleur","fabric_color":"Doekkleur","frame_color":"Kozijnkleur","animate_background":"Achtergrond animeren","weather_entity":"Entiteit voor het actuele weer","window_background":"Raamachtergrond","protect_window":"Sluiten bij open raam blokkeren","window_sensor":"Raamsensor","invert_position":"Positie omkeren","tilt":"Kanteling","presets":"Favoriete posities","group":"Groepsbediening","cover_type":"Type bekleding","shutter":"Rolluik","curtain":"Dubbel gordijn","curtain_left":"Gordijn links","curtain_right":"Gordijn rechts","roller":"Rolgordijn","venetian":"Jaloezie","buttons_position":"Knoppositie","left":"Links","right":"Rechts","compact":"Compacte weergave","show_window_grid":"Raamverdeling","show_presets":"Favorieten tonen","show_percentage":"Percentage tonen","lightTheme":"Licht thema","darkTheme":"Donker thema","add":"Toevoegen","remove":"Verwijderen","weather":"Weer","sunny":"Zonnig","cloudy":"Bewolkt","rainy":"Regen","snowy":"Sneeuw","sunset":"Zonsondergang","sky":"Lucht","sea":"Zee","mountains":"Bergen","night":"Nacht","auto":"Automatisch","show_group_controls":"Groepsbediening","block_close_if_open":"Sluiten bij open raam blokkeren","frame_color_light":"Kozijnkleur · Licht thema","frame_color_dark":"Kozijnkleur · Donker thema","slats_color_light":"Lamelkleur · Licht thema","slats_color_dark":"Lamelkleur · Donker thema","fabric_color_light":"Doekkleur · Licht thema","fabric_color_dark":"Doekkleur · Donker thema","windowOpen":"Raam open","angleUnit":"°","celsiusUnit":" °C","show_buttons":"Bedieningsknoppen tonen","holidayInvert":"Sensor omkeren (uit = feestdag)","combined":"Azimut, hoogte en buitentemperatuur","editDay":"Tijden voor","previous":"Zoals de vorige dag","windowStart":"Vroegste tijd","windowEnd":"Laatste tijd","gray":"Grijs","white":"Wit","wood":"Hout","black":"Zwart","beige":"Beige","navy":"Marineblauw","sage":"Saliegroen","burgundy":"Bordeauxrood","inherit":"Kaartinstelling gebruiken","weekdayLong0":"maandag","weekdayLong1":"dinsdag","weekdayLong2":"woensdag","weekdayLong3":"donderdag","weekdayLong4":"vrijdag","weekdayLong5":"zaterdag","weekdayLong6":"zondag","dayEnabled":"Dag inschakelen","rollo_color":"Rolluikkleur","favoriteSlot":"Favoriet","enabledSlot":"Tonen","sunrise":"Zonsopkomst","forest":"Bos","lake":"Meer","desert":"Woestijn","waterfall":"Waterval","customImage":"Eigen afbeelding","guardSave":"Sla de regels als beheerder op in Home Assistant om de raambeveiliging voor automatische bewegingen te bevestigen.","upgradeFailed":"Controleer automatiseringen. Update onvolledig voor","automationConflict":"Regels actief, automatisering uit.","enableAutomation":"Nu en bij opstarten inschakelen","enablingAutomation":"Wachten op bevestiging…","activationFailed":"Inschakeling niet bevestigd. Controleer de status en rechten."},"pl":{"0":"Wyłączone","15":"15 minut","30":"30 minut","60":"1 godzina","120":"2 godziny","240":"4 godziny","description":"Steruj roletami i ustawiaj harmonogramy na karcie.","entity":"Roleta","name":"Wyświetlana nazwa","icon":"Ikona","open":"Otwórz","stop":"Zatrzymaj","close":"Zamknij","position":"Pozycja docelowa (%)","sunEntity":"Wysokość słońca / natężenie promieniowania","temperature":"Temperatura","illuminance":"Natężenie oświetlenia","showAuto":"Pokaż stan automatyki","configure":"Ustaw automatykę","automatic":"Automatyka","enabled":"Automatyka włączona","active":"Aktywna","off":"Wyłączone","time":"Czas","angle":"Wysokość słońca","hybrid":"Godzina + wysokość słońca","openMode":"Warunek otwierania","closeMode":"Warunek zamykania","openModeSun":"Wschód słońca","closeModeSun":"Zachód słońca","days":"Dni tygodnia","filters":"Warunki i pauza po ruchu ręcznym","holiday":"Użyj czujnika świąt","holidayEntity":"Czujnik święta (wł. = święto)","presence":"Obecność","always":"Zawsze","home":"Tylko w domu","away":"Tylko poza domem","person":"Encja obecności","vacation":"Blokada urlopowa (opcjonalna)","pause":"Pauza po ręcznym ruchu (minuty)","midnight":"Do północy","shading":"Zacienianie","shade":"Zacienianie włączone","tempEntity":"Źródło temperatury zewnętrznej","tempLimit":"Temperatura powyżej (°C)","luxEntity":"Czujnik natężenia oświetlenia","luxLimit":"Natężenie powyżej (lx)","altitude":"Wysokość słońca powyżej (°)","target":"Pozycja zacienienia (% otwarcia)","admin":"Zmiana reguł wymaga uprawnień administratora.","apply":"Zapisz reguły w Home Assistant","saved":"Zapisano reguły.","loading":"Wczytywanie reguł…","invalid":"Sprawdź ustawienie","schema":"Wersja konfiguracji","conflict":"Konfiguracja uległa zmianie. Odśwież kartę i sprawdź reguły.","error":"Home Assistant nie wykonał żądania.","managed":"Reguły Modern Shutter. Edytuj na karcie.","state_open":"Otwarta","state_closed":"Zamknięta","state_opening":"Otwieranie","state_closing":"Zamykanie","state_unavailable":"Niedostępna","state_unknown":"Nieznany","openClock":"Pomocnik czasu (opcjonalny)","openOffset":"Przesunięcie (minuty)","openAngle":"Wysokość słońca (°)","openLux":"Próg oświetlenia","openAngleHelper":"Pomocnik progu wysokości (opcjonalny)","openLuxHelper":"Pomocnik progu światła (opcjonalny)","shadeMode":"Warunek zacieniania","azimuth":"Położenie słońca + temperatura","legacy":"Luksy, wysokość słońca i temperatura","azStart":"Azymut początkowy (°)","azEnd":"Azymut końcowy (°)","shadeExit":"Po wyjściu z zakresu","hold":"Zachowaj pozycję","setExit":"Jedź do pozycji końcowej","exitPosition":"Pozycja końcowa (% otwarcia)","markerConflict":"Sprawdź pomocnik stanu","schedule":"Harmonogram","settings":"Ustawienia","dismiss":"Zamknij okno","axes":"Współrzędne słońca","az":"Tylko azymut","el":"Tylko wysokość","both":"Azymut i wysokość","elStart":"Wysokość minimalna (°)","elEnd":"Wysokość maksymalna (°)","solar":"Położenie słońca","timeSolar":"Godzina + położenie słońca","title":"Modern Shutter","lux":"Lux","day0":"pon.","day1":"wt.","day2":"śr.","day3":"czw.","day4":"pt.","day5":"sob.","day6":"niedz.","openTime":"Godzina","openSensor":"Czujnik natężenia oświetlenia","closeTime":"Godzina","closeSensor":"Czujnik natężenia oświetlenia","closeOffset":"Przesunięcie (minuty)","closeLux":"Próg oświetlenia","closeClock":"Pomocnik czasu (opcjonalny)","closeAngle":"Wysokość słońca (°)","closeAngleHelper":"Pomocnik progu wysokości (opcjonalny)","closeLuxHelper":"Pomocnik progu światła (opcjonalny)","openModeReverseSun":"Zachód słońca","closeModeReverseSun":"Wschód słońca","closeAxes":"Współrzędne słońca","openAxes":"Współrzędne słońca","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Obraz tła (URL lub /local/…)","previewLabel":"Podgląd","chooseCover":"Wybierz roletę w edytorze karty.","independent":"Niezależne wyzwalacze","azEntity":"Źródło azymutu","elEntity":"Źródło wysokości","tempStart":"Minimalna temperatura","tempEnd":"Maksymalna temperatura","holidayPolicy":"Święto w dzień roboczy","skip":"Pomiń","weekday":"Jak dzień roboczy","weekend":"Jak weekend","custom":"Własne reguły","holidayOpenTime":"Otwarcie w święto","holidayCloseTime":"Zamknięcie w święto","holidayShade":"Zacieniaj w święta","pauseOn":"Włącz pauzę po ręcznym ruchu","labels":"Pokaż etykiety","slats_color":"Kolor lameli","fabric_color":"Kolor tkaniny","frame_color":"Kolor ramy","animate_background":"Animuj tło","weather_entity":"Encja aktualnej pogody","window_background":"Tło okna","protect_window":"Blokuj zamykanie przy otwartym oknie","window_sensor":"Czujnik okna","invert_position":"Odwróć pozycję","tilt":"Nachylenie","presets":"Ulubione pozycje","group":"Sterowanie grupowe","cover_type":"Typ osłony","shutter":"Roleta","curtain":"Podwójna zasłona","curtain_left":"Lewa zasłona","curtain_right":"Prawa zasłona","roller":"Roleta materiałowa","venetian":"Żaluzja","buttons_position":"Położenie przycisków","left":"Lewa","right":"Prawa","compact":"Widok kompaktowy","show_window_grid":"Szprosy","show_presets":"Pokaż ulubione","show_percentage":"Pokaż procent","lightTheme":"Jasny motyw","darkTheme":"Ciemny motyw","add":"Dodaj","remove":"Usuń","weather":"Pogoda","sunny":"Słońce","cloudy":"Chmury","rainy":"Deszcz","snowy":"Śnieg","sunset":"Zmierzch","sky":"Niebo","sea":"Morze","mountains":"Góry","night":"Noc","auto":"Automatycznie","show_group_controls":"Sterowanie grupowe","block_close_if_open":"Blokuj zamykanie przy otwartym oknie","frame_color_light":"Kolor ramy · Jasny motyw","frame_color_dark":"Kolor ramy · Ciemny motyw","slats_color_light":"Kolor lameli · Jasny motyw","slats_color_dark":"Kolor lameli · Ciemny motyw","fabric_color_light":"Kolor tkaniny · Jasny motyw","fabric_color_dark":"Kolor tkaniny · Ciemny motyw","windowOpen":"Otwarte okno","angleUnit":"°","celsiusUnit":" °C","show_buttons":"Pokaż przyciski ruchu","holidayInvert":"Odwróć czujnik (wyłączony = święto)","combined":"Azymut, wysokość Słońca i temperatura zewnętrzna","editDay":"Godziny ruchu dla","previous":"Jak poprzedniego dnia","windowStart":"Najwcześniej","windowEnd":"Najpóźniej","gray":"Szary","white":"Biały","wood":"Drewno","black":"Czarny","beige":"Beżowy","navy":"Granatowy","sage":"Szałwiowy","burgundy":"Bordowy","inherit":"Użyj ustawień karty","weekdayLong0":"poniedziałek","weekdayLong1":"wtorek","weekdayLong2":"środa","weekdayLong3":"czwartek","weekdayLong4":"piątek","weekdayLong5":"sobota","weekdayLong6":"niedziela","dayEnabled":"Włącz dzień","rollo_color":"Kolor rolety","favoriteSlot":"Ulubiona pozycja","enabledSlot":"Pokaż","sunrise":"Wschód słońca","forest":"Las","lake":"Jezioro","desert":"Pustynia","waterfall":"Wodospad","customImage":"Własny obraz","guardSave":"Aby potwierdzić ochronę okna dla automatycznych ruchów, zapisz reguły w Home Assistant jako administrator.","upgradeFailed":"Sprawdź automatyzacje. Nie ukończono aktualizacji dla","automationConflict":"Reguły aktywne, automatyzacja wyłączona.","enableAutomation":"Włącz teraz i przy starcie","enablingAutomation":"Oczekiwanie na potwierdzenie…","activationFailed":"Brak potwierdzenia. Sprawdź stan i uprawnienia."},"ru":{"0":"Выкл.","15":"15 минут","30":"30 минут","60":"1 час","120":"2 часа","240":"4 часа","description":"Управление роллетами и расписаниями на карточке.","entity":"Роллета","name":"Отображаемое имя","icon":"Значок","open":"Открыть","stop":"Стоп","close":"Закрыть","position":"Целевое положение (%)","sunEntity":"Высота солнца / облучённость","temperature":"Температура","illuminance":"Освещённость","showAuto":"Показывать состояние автоматики","configure":"Настроить автоматику","automatic":"Автоматика","enabled":"Автоматика включена","active":"Активна","off":"Выкл.","time":"Время","angle":"Высота солнца","hybrid":"Время + высота солнца","openMode":"Условие открытия","closeMode":"Условие закрытия","openModeSun":"Восход","closeModeSun":"Закат","days":"Дни недели","filters":"Условия и ручное управление","holiday":"Использовать датчик праздников","holidayEntity":"Датчик праздников (вкл. = праздник)","presence":"Присутствие","always":"Всегда","home":"Только дома","away":"Только вне дома","person":"Объект присутствия","vacation":"Блокировка на отпуск (необязательно)","pause":"Пауза после ручного управления (минуты)","midnight":"До полуночи","shading":"Затенение","shade":"Затенение включено","tempEntity":"Источник наружной температуры","tempLimit":"Температура выше (°C)","luxEntity":"Датчик освещённости","luxLimit":"Освещённость выше (лк)","altitude":"Высота солнца выше (°)","target":"Положение затенения (% открытия)","admin":"Для изменения правил нужны права администратора.","apply":"Сохранить правила в Home Assistant","saved":"Правила сохранены.","loading":"Загрузка правил…","invalid":"Проверьте настройку","schema":"Версия конфигурации","conflict":"Конфигурация изменилась. Обновите карточку и проверьте правила.","error":"Home Assistant не смог выполнить запрос.","managed":"Правила Modern Shutter. Настраиваются в карточке.","state_open":"Открыто","state_closed":"Закрыто","state_opening":"Открывается","state_closing":"Закрывается","state_unavailable":"Недоступно","state_unknown":"Неизвестно","openClock":"Помощник времени (необязательно)","openOffset":"Смещение (минуты)","openAngle":"Высота солнца (°)","openLux":"Порог освещённости","openAngleHelper":"Помощник порога высоты (необязательно)","openLuxHelper":"Помощник порога освещённости (необязательно)","shadeMode":"Условие затенения","azimuth":"Положение солнца + температура","legacy":"Освещённость, высота солнца и температура","azStart":"Начальный азимут (°)","azEnd":"Конечный азимут (°)","shadeExit":"После выхода из диапазона","hold":"Сохранить положение","setExit":"Перейти в конечное положение","exitPosition":"Конечное положение (% открытия)","markerConflict":"Проверьте помощник состояния","schedule":"Расписание","settings":"Настройки","dismiss":"Закрыть окно","axes":"Координаты солнца","az":"Только азимут","el":"Только высота","both":"Азимут и высота","elStart":"Минимальная высота (°)","elEnd":"Максимальная высота (°)","solar":"Положение солнца","timeSolar":"Время + положение солнца","title":"Modern Shutter","lux":"Lux","day0":"пн","day1":"вт","day2":"ср","day3":"чт","day4":"пт","day5":"сб","day6":"вс","openTime":"Время","openSensor":"Датчик освещённости","closeTime":"Время","closeSensor":"Датчик освещённости","closeOffset":"Смещение (минуты)","closeLux":"Порог освещённости","closeClock":"Помощник времени (необязательно)","closeAngle":"Высота солнца (°)","closeAngleHelper":"Помощник порога высоты (необязательно)","closeLuxHelper":"Помощник порога освещённости (необязательно)","openModeReverseSun":"Закат","closeModeReverseSun":"Восход","closeAxes":"Координаты солнца","openAxes":"Координаты солнца","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Фоновое изображение (URL или /local/…)","previewLabel":"Предпросмотр","chooseCover":"Выберите роллету в редакторе карточки.","independent":"Независимые условия","azEntity":"Источник азимута","elEntity":"Источник высоты","tempStart":"Минимальная температура","tempEnd":"Максимальная температура","holidayPolicy":"Праздник в будний день","skip":"Пропустить","weekday":"Как в будни","weekend":"Как в выходные","custom":"Свои правила","holidayOpenTime":"Открытие в праздник","holidayCloseTime":"Закрытие в праздник","holidayShade":"Затенение в праздники","pauseOn":"Включить паузу после ручного управления","labels":"Показывать подписи","slats_color":"Цвет ламелей","fabric_color":"Цвет полотна","frame_color":"Цвет рамы","animate_background":"Анимировать фон","weather_entity":"Сущность текущей погоды","window_background":"Фон окна","protect_window":"Блокировать закрытие при открытом окне","window_sensor":"Датчик окна","invert_position":"Инвертировать положение","tilt":"Наклон","presets":"Избранные положения","group":"Групповое управление","cover_type":"Тип шторы","shutter":"Рольставни","curtain":"Двойная штора","curtain_left":"Левая штора","curtain_right":"Правая штора","roller":"Рулонная штора","venetian":"Жалюзи","buttons_position":"Положение кнопок","left":"Слева","right":"Справа","compact":"Компактный вид","show_window_grid":"Переплёты","show_presets":"Показывать избранное","show_percentage":"Показывать проценты","lightTheme":"Светлая тема","darkTheme":"Тёмная тема","add":"Добавить","remove":"Удалить","weather":"Погода","sunny":"Солнечно","cloudy":"Облачно","rainy":"Дождь","snowy":"Снег","sunset":"Закат","sky":"Небо","sea":"Море","mountains":"Горы","night":"Ночь","auto":"Автоматически","show_group_controls":"Групповое управление","block_close_if_open":"Блокировать закрытие при открытом окне","frame_color_light":"Цвет рамы · Светлая тема","frame_color_dark":"Цвет рамы · Тёмная тема","slats_color_light":"Цвет ламелей · Светлая тема","slats_color_dark":"Цвет ламелей · Тёмная тема","fabric_color_light":"Цвет полотна · Светлая тема","fabric_color_dark":"Цвет полотна · Тёмная тема","windowOpen":"Окно открыто","angleUnit":"°","celsiusUnit":" °C","show_buttons":"Показывать кнопки управления","holidayInvert":"Инвертировать датчик (выкл. = праздник)","combined":"Азимут, высота солнца и наружная температура","editDay":"Расписание на","previous":"Как в предыдущий день","windowStart":"Самое раннее время","windowEnd":"Самое позднее время","gray":"Серый","white":"Белый","wood":"Дерево","black":"Чёрный","beige":"Бежевый","navy":"Тёмно-синий","sage":"Шалфейный","burgundy":"Бордовый","inherit":"Использовать настройку карточки","weekdayLong0":"понедельник","weekdayLong1":"вторник","weekdayLong2":"среда","weekdayLong3":"четверг","weekdayLong4":"пятница","weekdayLong5":"суббота","weekdayLong6":"воскресенье","dayEnabled":"Включить день","rollo_color":"Цвет шторы","favoriteSlot":"Избранная позиция","enabledSlot":"Показывать","sunrise":"Рассвет","forest":"Лес","lake":"Озеро","desert":"Пустыня","waterfall":"Водопад","customImage":"Своё изображение","guardSave":"Чтобы подтвердить защиту окна для автоматического движения, сохраните правила в Home Assistant от имени администратора.","upgradeFailed":"Проверьте автоматизации. Не завершено обновление для","automationConflict":"Правила активны, автоматизация выключена.","enableAutomation":"Включить сейчас и при запуске","enablingAutomation":"Ожидание подтверждения…","activationFailed":"Включение не подтверждено. Проверьте состояние и права доступа."},"tr":{"0":"Kapalı","15":"15 dakika","30":"30 dakika","60":"1 saat","120":"2 saat","240":"4 saat","description":"Panjurları ve zamanlamayı karttan yönetin.","entity":"Panjur","name":"Görünen ad","icon":"Simge","open":"Aç","stop":"Durdur","close":"Kapat","position":"Hedef konum (%)","sunEntity":"Güneş yüksekliği / ışınım","temperature":"Sıcaklık","illuminance":"Aydınlık düzeyi","showAuto":"Otomasyon durumunu göster","configure":"Otomasyonu yapılandır","automatic":"Otomasyon","enabled":"Otomasyon etkin","active":"Etkin","off":"Kapalı","time":"Saat","angle":"Güneş yüksekliği","hybrid":"Saat + güneş yüksekliği","openMode":"Açılma koşulu","closeMode":"Kapanma koşulu","openModeSun":"Gün doğumu","closeModeSun":"Gün batımı","days":"Haftanın günleri","filters":"Koşullar ve elle kullanım molası","holiday":"Tatil sensörünü kullan","holidayEntity":"Tatil sensörü (açık = tatil)","presence":"Evde olma durumu","always":"Her zaman","home":"Yalnız evdeyken","away":"Yalnız ev dışındayken","person":"Varlık algılama öğesi","vacation":"Tatil kilidi (isteğe bağlı)","pause":"Manuel kullanım sonrası duraklama (dakika)","midnight":"Gece yarısına kadar","shading":"Gölgeleme","shade":"Gölgeleme etkin","tempEntity":"Dış sıcaklık kaynağı","tempLimit":"Sıcaklık eşiği, üstü (°C)","luxEntity":"Aydınlık sensörü","luxLimit":"Aydınlık eşiği, üstü (lx)","altitude":"Güneş yüksekliği eşiği, üstü (°)","target":"Gölgeleme konumu (% açık)","admin":"Kuralları düzenlemek için yönetici yetkisi gerekir.","apply":"Kuralları Home Assistant içine kaydet","saved":"Kurallar kaydedildi.","loading":"Kurallar yükleniyor…","invalid":"Ayarı kontrol edin","schema":"Yapılandırma sürümü","conflict":"Yapılandırma değişti. Kartı yenileyip kuralları kontrol edin.","error":"Home Assistant isteği tamamlayamadı.","managed":"Modern Shutter kuralları. Karttan düzenleyin.","state_open":"Açık","state_closed":"Kapalı","state_opening":"Açılıyor","state_closing":"Kapanıyor","state_unavailable":"Kullanılamıyor","state_unknown":"Bilinmiyor","openClock":"Saat yardımcısı (isteğe bağlı)","openOffset":"Zaman farkı (dakika)","openAngle":"Güneş yüksekliği (°)","openLux":"Lüks eşiği","openAngleHelper":"Yükseklik eşiği yardımcısı (isteğe bağlı)","openLuxHelper":"Lüks eşiği yardımcısı (isteğe bağlı)","shadeMode":"Gölgeleme koşulu","azimuth":"Güneş konumu + sıcaklık","legacy":"Lüks, güneş yüksekliği ve sıcaklık","azStart":"Başlangıç azimutu (°)","azEnd":"Bitiş azimutu (°)","shadeExit":"Güneş aralıktan çıkınca","hold":"Konumu koru","setExit":"Son konuma git","exitPosition":"Son konum (% açık)","markerConflict":"Durum yardımcısını kontrol edin","schedule":"Zamanlama","settings":"Ayarlar","dismiss":"Pencereyi kapat","axes":"Güneş koordinatları","az":"Yalnız azimut","el":"Yalnız yükseklik","both":"Azimut ve yükseklik","elStart":"En düşük yükseklik (°)","elEnd":"En yüksek yükseklik (°)","solar":"Güneş konumu","timeSolar":"Saat + güneş konumu","title":"Modern Shutter","lux":"Lux","day0":"Pzt","day1":"Sal","day2":"Çar","day3":"Per","day4":"Cum","day5":"Cmt","day6":"Paz","openTime":"Saat","openSensor":"Aydınlık sensörü","closeTime":"Saat","closeSensor":"Aydınlık sensörü","closeOffset":"Zaman farkı (dakika)","closeLux":"Lüks eşiği","closeClock":"Saat yardımcısı (isteğe bağlı)","closeAngle":"Güneş yüksekliği (°)","closeAngleHelper":"Yükseklik eşiği yardımcısı (isteğe bağlı)","closeLuxHelper":"Lüks eşiği yardımcısı (isteğe bağlı)","openModeReverseSun":"Gün batımı","closeModeReverseSun":"Gün doğumu","closeAxes":"Güneş koordinatları","openAxes":"Güneş koordinatları","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Arka plan resmi (URL veya /local/…)","previewLabel":"Önizleme","chooseCover":"Kart düzenleyicisinden bir panjur seçin.","independent":"Bağımsız tetikleyiciler","azEntity":"Azimut kaynağı","elEntity":"Yükseklik kaynağı","tempStart":"En düşük sıcaklık","tempEnd":"En yüksek sıcaklık","holidayPolicy":"Hafta içine denk gelen tatil","skip":"Atla","weekday":"Hafta içi gibi","weekend":"Hafta sonu gibi","custom":"Özel kurallar","holidayOpenTime":"Tatilde açılma","holidayCloseTime":"Tatilde kapanma","holidayShade":"Tatilde gölgele","pauseOn":"Manuel duraklamayı etkinleştir","labels":"Etiketleri göster","slats_color":"Çıta rengi","fabric_color":"Kumaş rengi","frame_color":"Çerçeve rengi","animate_background":"Arka planı canlandır","weather_entity":"Güncel hava durumu varlığı","window_background":"Pencere arka planı","protect_window":"Pencere açıkken kapanmayı engelle","window_sensor":"Pencere sensörü","invert_position":"Konumu tersine çevir","tilt":"Eğim","presets":"Favori konumlar","group":"Grup kontrolleri","cover_type":"Perde tipi","shutter":"Panjur","curtain":"Çift perde","curtain_left":"Sol perde","curtain_right":"Sağ perde","roller":"Stor perde","venetian":"Jaluzi","buttons_position":"Düğme konumu","left":"Sol","right":"Sağ","compact":"Kompakt görünüm","show_window_grid":"Pencere bölmeleri","show_presets":"Favorileri göster","show_percentage":"Yüzdeyi göster","lightTheme":"Açık tema","darkTheme":"Koyu tema","add":"Ekle","remove":"Kaldır","weather":"Hava durumu","sunny":"Güneşli","cloudy":"Bulutlu","rainy":"Yağmur","snowy":"Kar","sunset":"Gün batımı","sky":"Gökyüzü","sea":"Deniz","mountains":"Dağlar","night":"Gece","auto":"Otomatik","show_group_controls":"Grup kontrolleri","block_close_if_open":"Pencere açıkken kapanmayı engelle","frame_color_light":"Çerçeve rengi · Açık tema","frame_color_dark":"Çerçeve rengi · Koyu tema","slats_color_light":"Çıta rengi · Açık tema","slats_color_dark":"Çıta rengi · Koyu tema","fabric_color_light":"Kumaş rengi · Açık tema","fabric_color_dark":"Kumaş rengi · Koyu tema","windowOpen":"Pencere açık","angleUnit":"°","celsiusUnit":" °C","show_buttons":"Hareket düğmelerini göster","holidayInvert":"Sensörü ters çevir (kapalı = tatil)","combined":"Azimut, güneş yüksekliği ve dış sıcaklık","editDay":"Hareket saatleri","previous":"Önceki gün gibi","windowStart":"En erken saat","windowEnd":"En geç saat","gray":"Gri","white":"Beyaz","wood":"Ahşap","black":"Siyah","beige":"Bej","navy":"Lacivert","sage":"Adaçayı yeşili","burgundy":"Bordo","inherit":"Kart ayarını kullan","weekdayLong0":"Pazartesi","weekdayLong1":"Salı","weekdayLong2":"Çarşamba","weekdayLong3":"Perşembe","weekdayLong4":"Cuma","weekdayLong5":"Cumartesi","weekdayLong6":"Pazar","dayEnabled":"Günü etkinleştir","rollo_color":"Panjur rengi","favoriteSlot":"Favori","enabledSlot":"Göster","sunrise":"Gün doğumu","forest":"Orman","lake":"Göl","desert":"Çöl","waterfall":"Şelale","customImage":"Özel görsel","guardSave":"Otomatik hareketlerde pencere korumasını onaylamak için kuralları Home Assistant’ta yönetici olarak kaydedin.","upgradeFailed":"Otomasyonları kontrol edin. Güncellemesi tamamlanamayanlar","automationConflict":"Kurallar etkin, otomasyon kapalı.","enableAutomation":"Şimdi ve başlangıçta aç","enablingAutomation":"Onay bekleniyor…","activationFailed":"Etkinleştirme onaylanmadı. Durumu ve izinleri kontrol edin."},"ar":{"0":"معطّل","15":"15 دقيقة","30":"30 دقيقة","60":"ساعة","120":"ساعتان","240":"4 ساعات","description":"تحكّم في الستائر ومواعيدها من البطاقة.","entity":"الستارة","name":"اسم العرض","icon":"الأيقونة","open":"فتح","stop":"إيقاف","close":"إغلاق","position":"الموضع المطلوب (%)","sunEntity":"ارتفاع الشمس / الإشعاع","temperature":"درجة الحرارة","illuminance":"شدة الإضاءة","showAuto":"عرض حالة الأتمتة","configure":"إعداد الأتمتة","automatic":"الأتمتة","enabled":"الأتمتة مفعّلة","active":"نشطة","off":"معطّل","time":"الوقت","angle":"ارتفاع الشمس","hybrid":"الوقت وارتفاع الشمس","openMode":"شرط الفتح","closeMode":"شرط الإغلاق","openModeSun":"شروق الشمس","closeModeSun":"غروب الشمس","days":"أيام الأسبوع","filters":"الشروط والإيقاف اليدوي المؤقت","holiday":"استخدام مستشعر العطلات","holidayEntity":"مستشعر العطلات (مفعّل = عطلة)","presence":"التواجد","always":"دائمًا","home":"عند التواجد فقط","away":"عند الغياب فقط","person":"كيان التواجد","vacation":"قفل الإجازة (اختياري)","pause":"التوقف بعد التشغيل اليدوي (دقائق)","midnight":"حتى منتصف الليل","shading":"التظليل","shade":"التظليل مفعّل","tempEntity":"مصدر درجة الحرارة الخارجية","tempLimit":"درجة الحرارة أعلى من (°C)","luxEntity":"مستشعر شدة الإضاءة","luxLimit":"شدة الإضاءة أعلى من (لوكس)","altitude":"ارتفاع الشمس أعلى من (°)","target":"موضع التظليل (% فتح)","admin":"يتطلب تعديل القواعد صلاحيات المسؤول.","apply":"حفظ القواعد في Home Assistant","saved":"تم حفظ القواعد.","loading":"جارٍ تحميل القواعد…","invalid":"تحقق من الإعداد","schema":"إصدار الإعدادات","conflict":"تغيّر الإعداد. أعد تحميل البطاقة وراجع القواعد.","error":"تعذّر على Home Assistant إكمال الطلب.","managed":"قواعد Modern Shutter. يمكن تعديلها من البطاقة.","state_open":"مفتوحة","state_closed":"مغلقة","state_opening":"قيد الفتح","state_closing":"قيد الإغلاق","state_unavailable":"غير متاحة","state_unknown":"غير معروف","openClock":"مساعد الوقت (اختياري)","openOffset":"الإزاحة (دقائق)","openAngle":"ارتفاع الشمس (°)","openLux":"عتبة الإضاءة","openAngleHelper":"مساعد عتبة الارتفاع (اختياري)","openLuxHelper":"مساعد عتبة الإضاءة (اختياري)","shadeMode":"شرط التظليل","azimuth":"موضع الشمس ودرجة الحرارة","legacy":"الإضاءة وارتفاع الشمس ودرجة الحرارة","azStart":"بداية السمت (°)","azEnd":"نهاية السمت (°)","shadeExit":"بعد مغادرة نطاق الشمس","hold":"إبقاء الموضع","setExit":"الانتقال إلى الموضع النهائي","exitPosition":"الموضع النهائي (% فتح)","markerConflict":"تحقق من مساعد الحالة","schedule":"المواعيد","settings":"الإعدادات","dismiss":"إغلاق النافذة","axes":"إحداثيات الشمس","az":"السمت فقط","el":"الارتفاع فقط","both":"السمت والارتفاع","elStart":"أدنى ارتفاع (°)","elEnd":"أقصى ارتفاع (°)","solar":"موضع الشمس","timeSolar":"الوقت وموضع الشمس","title":"Modern Shutter","lux":"Lux","day0":"الاثنين","day1":"الثلاثاء","day2":"الأربعاء","day3":"الخميس","day4":"الجمعة","day5":"السبت","day6":"الأحد","openTime":"الوقت","openSensor":"مستشعر شدة الإضاءة","closeTime":"الوقت","closeSensor":"مستشعر شدة الإضاءة","closeOffset":"الإزاحة (دقائق)","closeLux":"عتبة الإضاءة","closeClock":"مساعد الوقت (اختياري)","closeAngle":"ارتفاع الشمس (°)","closeAngleHelper":"مساعد عتبة الارتفاع (اختياري)","closeLuxHelper":"مساعد عتبة الإضاءة (اختياري)","openModeReverseSun":"غروب الشمس","closeModeReverseSun":"شروق الشمس","closeAxes":"إحداثيات الشمس","openAxes":"إحداثيات الشمس","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"صورة الخلفية (رابط أو /local/…)","previewLabel":"معاينة","chooseCover":"اختر الستارة في محرر البطاقة.","independent":"محفزات مستقلة","azEntity":"مصدر السمت","elEntity":"مصدر الارتفاع","tempStart":"أدنى درجة حرارة","tempEnd":"أعلى درجة حرارة","holidayPolicy":"عطلة رسمية في يوم عمل","skip":"تخطي","weekday":"مثل يوم العمل","weekend":"مثل نهاية الأسبوع","custom":"قواعد خاصة","holidayOpenTime":"وقت الفتح في العطلة","holidayCloseTime":"وقت الإغلاق في العطلة","holidayShade":"التظليل في العطلات","pauseOn":"تفعيل التوقف بعد التشغيل اليدوي","labels":"عرض التسميات","slats_color":"لون الشرائح","fabric_color":"لون القماش","frame_color":"لون الإطار","animate_background":"تحريك الخلفية","weather_entity":"كيان الطقس الحالي","window_background":"خلفية النافذة","protect_window":"منع الإغلاق عند فتح النافذة","window_sensor":"مستشعر النافذة","invert_position":"عكس الموضع","tilt":"الميل","presets":"المواضع المفضلة","group":"عناصر تحكم المجموعة","cover_type":"نوع الستارة","shutter":"مصراع","curtain":"ستارة مزدوجة","curtain_left":"ستارة يسارية","curtain_right":"ستارة يمينية","roller":"ستارة لفافة","venetian":"ستارة شرائح","buttons_position":"موضع الأزرار","left":"يسار","right":"يمين","compact":"عرض مضغوط","show_window_grid":"فواصل النافذة","show_presets":"عرض المفضلة","show_percentage":"عرض النسبة","lightTheme":"المظهر الفاتح","darkTheme":"المظهر الداكن","add":"إضافة","remove":"إزالة","weather":"الطقس","sunny":"مشمس","cloudy":"غائم","rainy":"مطر","snowy":"ثلج","sunset":"غروب","sky":"سماء","sea":"بحر","mountains":"جبال","night":"ليل","auto":"تلقائي","show_group_controls":"عناصر تحكم المجموعة","block_close_if_open":"منع الإغلاق عند فتح النافذة","frame_color_light":"لون الإطار · المظهر الفاتح","frame_color_dark":"لون الإطار · المظهر الداكن","slats_color_light":"لون الشرائح · المظهر الفاتح","slats_color_dark":"لون الشرائح · المظهر الداكن","fabric_color_light":"لون القماش · المظهر الفاتح","fabric_color_dark":"لون القماش · المظهر الداكن","windowOpen":"النافذة مفتوحة","angleUnit":"°","celsiusUnit":" °C","show_buttons":"عرض أزرار الحركة","holidayInvert":"عكس المستشعر (إيقاف = عطلة)","combined":"السمت وارتفاع الشمس والحرارة الخارجية","editDay":"مواعيد الحركة ليوم","previous":"مثل اليوم السابق","windowStart":"أبكر وقت","windowEnd":"آخر وقت","gray":"رمادي","white":"أبيض","wood":"خشبي","black":"أسود","beige":"بيج","navy":"كحلي","sage":"أخضر مريمي","burgundy":"عنابي","inherit":"استخدام إعداد البطاقة","weekdayLong0":"الاثنين","weekdayLong1":"الثلاثاء","weekdayLong2":"الأربعاء","weekdayLong3":"الخميس","weekdayLong4":"الجمعة","weekdayLong5":"السبت","weekdayLong6":"الأحد","dayEnabled":"تفعيل اليوم","rollo_color":"لون الستارة","favoriteSlot":"موضع مفضل","enabledSlot":"عرض","sunrise":"شروق الشمس","forest":"غابة","lake":"بحيرة","desert":"صحراء","waterfall":"شلال","customImage":"صورة مخصصة","guardSave":"لتأكيد حماية النافذة للحركات التلقائية، احفظ القواعد في Home Assistant بصفتك مسؤولاً.","upgradeFailed":"تحقق من عمليات الأتمتة. لم يكتمل التحديث لـ","automationConflict":"القواعد مفعّلة والأتمتة متوقفة.","enableAutomation":"تفعيل الآن وعند بدء التشغيل","enablingAutomation":"بانتظار التأكيد…","activationFailed":"لم يتم تأكيد التفعيل. تحقّق من الحالة والأذونات."}};
const compileClassic=(()=>{
const solarDefaults = {axes:"az",azStart:140,azEnd:240,elStart:15,elEnd:45};
const defaults = {
  ...Object.fromEntries(["open","close"].flatMap(side=>Object.entries(solarDefaults).map(([k,v])=>[side+k[0].toUpperCase()+k.slice(1),v]))),
  ...solarDefaults,
  tempStart:24, tempEnd:28, holidayPolicy:"skip", holidayOpenTime:"09:00", holidayCloseTime:"21:00", holidayShade:true,
  schema: 1, enabled: false, days: [0,1,2,3,4,5,6],
  shadeMode: "azimuth", azStart: 140, azEnd: 240, shadeExit: "hold", exitPosition: 100,
  holiday: false, shade: false, tempLimit: 26, luxLimit: 10000, altitude: 20, target: 70,
  openMode: "off", closeMode: "off", openTime: "07:00", closeTime: "20:00",
  openAngle: 5, closeAngle: 0, openOffset: 0, closeOffset: 0, openLux: 150, closeLux: 30
};
function normalizeRules(saved = {}) {
  const rules = {...defaults,...saved};
  if (saved.shade && !saved.shadeMode) rules.shadeMode = "legacy";
  if(typeof rules.tempEntity==="string" && rules.tempEntity.startsWith("weather.")){
    rules.appearance={...(rules.appearance||{}),weather_entity:rules.appearance?.weather_entity || rules.tempEntity};
    delete rules.tempEntity;
  }
  for(const key of ["presence","person","vacation","pause","pauseOn"])delete rules[key];
  return rules;
}
const tracksShading = rules => rules.shade && ["azimuth","independent"].includes(rules.shadeMode) && rules.shadeExit === "position";

const translator = hass => {
  const lang = (hass?.locale?.language || hass?.language || navigator.language).split("-")[0];
  return key => (MESSAGES[lang] || MESSAGES.en)[key] ?? MESSAGES.en[key] ?? key;
};
const validEntity = (id, domains) => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id) && domains.includes(id.split(".")[0]);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));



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
    const tempEntity=r.tempEntity || r.appearance?.weather_entity;
    if (tempEntity || r.shadeMode === "legacy") {
      const temp = entity(tempEntity,["sensor","weather"],"tempEntity");
      const weather = tempEntity.startsWith("weather.");
      const raw = weather ? "state_attr("+temp+",'temperature')" : "states("+temp+")";
      const unit = "state_attr("+temp+",'"+(weather?"temperature_unit":"unit_of_measurement")+"')";
      const value = "(("+raw+"|float(0) - 32) * 5/9 if "+unit+" == '°F' else "+raw+")";
      const valid = "has_value("+temp+") and is_number("+raw+") and "+unit+" in ['°C','°F']";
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
      conditions.push("has_value('sun.sun')",compare("states("+entity(r.luxEntity,["sensor"],"luxEntity")+")",">",number(r.luxLimit,0,1000000,"luxLimit")),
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
  // A disabled or empty policy still needs a syntactically valid trigger and action.
  if (!triggers.length) triggers.push({trigger:"homeassistant",event:"start",id:"idle"});
  const allowed=exitAllowed+" or ("+gate.join(" and ")+" and this.attributes.current == 0 and trigger.id != 'idle' and not trigger.id.startswith('shade_end'))";
  return {alias:t("automationName")+" · "+cover, description:t("managed"),mode:"restart",initial_state:r.enabled,variables:{msc_schema:1,msc_cover:cover,msc_rules:r},
    triggers, conditions:[{condition:"template",value_template:template(allowed)}], actions:choices.length?[{choose:choices}]:[{stop:t("off")}]};
}

return compile;})();
const markerId = cover => "input_boolean.msc_shade_" + cover.split(".")[1];
const automationId = cover => "msc_v1_" + cover.split(".")[1];
const ownedState = (hass, cover) => Object.values(hass.states).find(s =>
  s?.entity_id?.startsWith("automation.") && cover && s.attributes.id === automationId(cover));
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

// The regular HACS card owns the same per-cover automation as earlier releases.


const SHADING_VERSION=2;
async function readNative(hass,cover,t){
  const path="config/automation/config/"+automationId(cover);
  let config;
  try { config=await hass.callApi("GET",path); }
  catch(error){if(error.status_code===404 || error.status===404)return null;throw error;}
  if(config?.variables?.msc_schema!==1 || config.variables.msc_cover!==cover || config.variables.msc_rules?.schema!==1)throw Error(t("conflict"));
  return config;
}
function displayedRules(config){
  const saved=config?.variables?.msc_rules;
  if(!saved || saved.week)return saved || {};
  const rules={...saved,shade:!!(saved.enabled && saved.shade)};
  if(!saved.shadeMode && saved.shade)rules.shadeMode="legacy";
  if(!saved.holiday)delete rules.holidayEntity;
  if(saved.shadeMode==="azimuth"){
    if(["az","both"].includes(saved.axes))rules.azEntity="sun.sun";
    if(["el","both"].includes(saved.axes))rules.elEntity="sun.sun";
  }
  return rules;
}
function nativePolicy(cover,rules,plan,t){
  const marker=markerId(cover);
  const target={entity_id:cover};
  const mark=active=>({action:"input_boolean.turn_"+(active?"on":"off"),target:{entity_id:marker}});
  const choices=[], checks=[];
  for(const [id,choice] of Object.entries(plan.choices)){
    const conditions=[{condition:"trigger",id:choice.ids?.length>1 ? choice.ids : id}, {condition:"template",value_template:choice.when}];
    checks.push({condition:"and",conditions:[...conditions]});
    const sequence=[];
    // Check the marker when the queued action runs. A trigger can arrive while a
    // preceding action is still recording its shading state.
    if(id==="shade" || id==="shade_end")conditions.push({condition:"state",entity_id:marker,state:id==="shade"?"off":"on"});
    // Consume an exit even if the cover is unavailable or the window guard blocks the move.
    if(id==="shade_end")sequence.push(mark(false));
    if(choice.service==="set_cover_position"){
      const current="state_attr('"+cover+"','current_position')";
      const features="state_attr('"+cover+"','supported_features')";
      // Unknown feedback is not 0%. Respect an explicit lack of SET_POSITION.
      const canMove=["has_value('"+cover+"')","states('"+cover+"') not in ['opening','closing']",
        "("+features+" is none or ("+features+"|int(0)|bitwise_and(4)) != 0)",
        "(not is_number("+current+") or ("+current+"|float) != "+choice.data.position+")"];
      sequence.push({condition:"template",value_template:"{{ "+canMove.join(" and ")+" }}"});
    }
    if(choice.service)sequence.push({action:"cover."+choice.service,target,data:choice.data});
    if(id==="shade")sequence.push(mark(true));
    choices.push({conditions,sequence});
  }
  return {alias:t("automationName")+" · "+cover,description:t("managed"),mode:"queued",initial_state:!!(rules.enabled||rules.shade),
    variables:{msc_schema:1,msc_cover:cover,msc_rules:rules,msc_shading_version:SHADING_VERSION,
      ...(typeof VERSION==="string"?{msc_generator_version:VERSION}:{})},triggers:plan.triggers.length?plan.triggers:[{trigger:"homeassistant",event:"start",id:"idle"}],
    conditions:checks.length?[{condition:"or",conditions:checks}]:[],
    actions:choices.length?[{choose:choices}]:[{stop:t("off")}]};
}
function ruleSignature(rules){
  const data=structuredClone(rules);
  data.sharedWeatherEntity=data.tempEntity ? "" : data.appearance?.weather_entity || "";
  delete data.appearance;
  // Drawing a weekday tab materializes its inherited defaults.
  data.week=data.week.map((day,i)=>({...dayTimes(data,i),previous:!!day.previous}));
  return JSON.stringify(data);
}
async function saveNative(panel){
  const {hass,cover,rules,t,original}=panel;
  if(JSON.stringify(await readNative(hass,cover,t))!==JSON.stringify(original))throw Error(t("conflict"));
  let config;
  const unchanged=original && ruleSignature(rules)===panel.initialRules;
  const upgrade=rules.shade && original?.variables.msc_shading_version!==SHADING_VERSION;
  if(unchanged && !upgrade){
    config=structuredClone(original);
    if(rules.appearance || config.variables.msc_rules.appearance)config.variables.msc_rules.appearance=rules.appearance || {};
  }else{
    const plan=compile(cover,rules,t);
    config=nativePolicy(cover,rules,plan,t);
    if(plan.choices.shade)await ensureShadeMarker(hass,cover,t);
    if(unchanged && typeof original.initial_state==="boolean")config.initial_state=original.initial_state;
  }
  const display=panel.displayConfig || {};
  let sensor=original?.variables?.msc_window_guard ?? null;
  if(display.block_close_if_open===true){
    sensor=display.window_sensor;
    if(typeof sensor!=="string" || !/^binary_sensor\.[a-z0-9_]+$/.test(sensor))throw Error(t("invalid")+" · "+t("window_sensor"));
  }else if(display.block_close_if_open===false){sensor=null;}
  if(sensor && !rules.enabled && !rules.shade && config.actions.every(step=>step.stop!==undefined || step.alias==="msc_window_guard")){
    config.initial_state=true;
  }
  protectNative(config,cover,sensor);
  await hass.callApi("POST","config/automation/config/"+automationId(cover),config);
  panel.original=await readNative(hass,cover,t);
  panel.initialRules=ruleSignature(rules);
}

// Migrate actions in place so adding a contact preserves older schedules and shading logic.
function protectNative(config,cover,sensor){
  const tag="msc_window_guard";
  const safe="is_state(msc_window_guard,'off')";
  const current="state_attr('"+cover+"','current_position')";
  const active=sensor!==null;
  const checkSequence=steps=>{
    if(!Array.isArray(steps))return steps;
    const result=[];
    for(const step of steps){
      if(step.alias===tag)continue;
      for(const key of ["then","else","default","sequence"])if(step[key])step[key]=checkSequence(step[key]);
      for(const branch of step.choose||[])branch.sequence=checkSequence(branch.sequence);
      const service=step.action||step.service;
      if(active && ["cover.close_cover","cover.set_cover_position"].includes(service)){
        const p=step.data?.position;
        const up=service==="cover.set_cover_position" && Number.isInteger(p) && p>=0 && p<=100
          ? (p===100?"true":"(has_value('"+cover+"') and is_number("+current+") and 0 <= ("+current+"|float(-1)) <= "+p+")"):"false";
        result.push({alias:tag,condition:"template",value_template:"{{ "+safe+" or "+up+" }}"});
      }
      result.push(step);
    }
    return result;
  };
  config.actions=checkSequence(config.actions);
  config.triggers=config.triggers.filter(tr=>tr.id!==tag);
  if(config.conditions?.[0]?.alias===tag)config.conditions=config.conditions[0].conditions[1].conditions;
  delete config.variables.msc_window_guard;
  if(!active)return;
  config.variables.msc_window_guard=sensor;
  const closing="is_state('"+cover+"','closing') and not is_state('"+sensor+"','off') and (state_attr('"+cover+"','supported_features')|int(0)|bitwise_and(8)) != 0";
  config.triggers.push({trigger:"template",id:tag,value_template:"{{ "+closing+" }}"});
  const stopTrigger={condition:"trigger",id:tag};
  config.conditions=[{alias:tag,condition:"or",conditions:[stopTrigger,{condition:"and",conditions:config.conditions||[]}]}];
  config.actions.unshift({alias:tag,if:[stopTrigger],then:[
    {if:[{condition:"template",value_template:"{{ "+closing+" }}"}],then:[{action:"cover.stop_cover",target:{entity_id:cover}}]},
    {stop:tag}
  ]});
}

// Only deploy a saved dashboard configuration. The editor may render unsaved drafts.
function dashboardUsesGuard(node,cover,sensor){
  if(!node || typeof node!=="object")return false;
  if(node.type==="custom:modern-shutter"){
    return (node.entities || [node.entity]).some(item=>{
      const c={...node,...(typeof item==="string"?{entity:item}:item)};
      return c.entity===cover && c.block_close_if_open===true && c.window_sensor===sensor;
    });
  }
  return Object.values(node).some(value=>dashboardUsesGuard(value,cover,sensor));
}
async function syncNativeGuard(hass,c,original,t){
  if(c.block_close_if_open!==true || original?.variables?.msc_window_guard===c.window_sensor && original?.variables?.msc_window_guard)return;
  if(!/^binary_sensor\.[a-z0-9_]+$/.test(c.window_sensor||""))throw Error(t("window_sensor"));
  const path=location.pathname.split("/")[1];
  const dashboard=await hass.callWS({type:"lovelace/config",...(path && path!=="lovelace"?{url_path:path}:{})});
  if(!dashboardUsesGuard(dashboard,c.entity,c.window_sensor))return;
  const rules={schema:1,enabled:false,shade:false};
  const config=original?structuredClone(original):nativePolicy(c.entity,rules,{triggers:[],choices:{}},t);
  if(!original)config.initial_state=true;
  protectNative(config,c.entity,c.window_sensor);
  if(JSON.stringify(await readNative(hass,c.entity,t))!==JSON.stringify(original))throw Error(t("conflict"));
  await hass.callApi("POST","config/automation/config/"+automationId(c.entity),config);
}

// One pass per frontend connection. Always use persisted rules, never editor drafts.






const upgradeRuns=new WeakMap();
const executable=({triggers,conditions,actions})=>({triggers,conditions,actions});
function sameConfig(a,b){
  if(a===b)return true;
  if(!a || !b || typeof a!=="object" || typeof b!=="object" || Array.isArray(a)!==Array.isArray(b))return false;
  return Object.keys(a).length===Object.keys(b).length &&
    Object.keys(a).every(k=>Object.hasOwn(b,k) && sameConfig(a[k],b[k]));
}

// Explicit user action only. Keep the entire HA document, including unknown fields.
async function activateNative(hass,cover,entity,t,stillCurrent){
  const id=automationId(cover);
  const check=ok=>{if(!ok)throw Error(t("conflict"));};
  check(hass.user?.is_admin && validEntity(cover,["cover"]) && validEntity(entity,["automation"]));
  const original=await readNative(hass,cover,t);
  const rules=displayedRules(original);
  check(original && (original.id==null || original.id===id) && (rules.enabled===true || rules.shade===true));
  const state=async()=>{
    const live=await hass.callApi("GET","states/"+entity);
    check(live?.entity_id===entity && live.attributes?.id===id && ["on","off"].includes(live.state));
    return live.state;
  };
  check(await state()==="off");
  if(original.initial_state!==true){
    const config={...original,initial_state:true};
    check(sameConfig(original,await readNative(hass,cover,t)) && stillCurrent());
    await hass.callApi("POST","config/automation/config/"+id,config);
    const saved=await readNative(hass,cover,t);
    check(saved && sameConfig({id,...config},{id,...saved}));
    // HA normally applies the new start state while reloading the automation.
    if(await state()==="on")return;
  }
  check(stillCurrent());
  await hass.callService("automation","turn_on",{entity_id:entity});
}

// Older cards have no version stamp. Reject extra branches, foreign services,
// edited targets and unknown trigger types before replacing generated code.
function managedLayout(config,cover,generated){
  const guard="msc_window_guard";
  const actions=config.actions?.filter(step=>step.alias!==guard);
  if(!Array.isArray(actions) || actions.length!==1 || !Array.isArray(config.triggers))return false;
  if(!config.triggers.every(tr=>tr.id===guard ||
    /^(?:(?:open|close)(?:_holiday|_\d+(?:_\d+)?)?|shade(?:_end(?:_\d+)?|_startup|_reload|_enabled)?|idle)$/.test(tr.id) &&
    ["time","sun","template","state","homeassistant","event"].includes(tr.trigger)))return false;
  // Only templates and trigger grouping changed in previous generators.
  // Never discard manually added time events, branches or service calls.
  const schedules=cfg=>cfg.triggers.filter(tr=>["time","sun"].includes(tr.trigger));
  if(!sameConfig(schedules(config),schedules(generated)))return false;
  const [action]=actions;
  if(action.stop!==undefined)return config.triggers.every(tr=>[guard,"idle"].includes(tr.id));
  if(!Array.isArray(action.choose) || action.default || config.conditions?.length!==1)return false;
  const expected=generated.actions.find(step=>step.choose)?.choose;
  if(!expected)return false;
  if(config.mode==="queued"){
    const gate=config.conditions[0];
    const checks=gate.alias===guard ? gate.conditions?.[1]?.conditions : config.conditions;
    if(checks?.length!==1 || checks[0].condition!=="or" ||
      checks[0].conditions?.length!==action.choose.length)return false;
    for(const [index,branch] of action.choose.entries()){
      const conditions=branch.conditions;
      if(!Array.isArray(conditions) || conditions.length<2 || conditions.length>3 ||
        conditions[0].condition!=="trigger" || conditions[1].condition!=="template" ||
        (conditions[2] && conditions[2].entity_id!==markerId(cover)))return false;
      const id=[conditions[0].id].flat()[0];
      // In 3.0.6 the same shade expression is used for the trigger and
      // branch. A mismatch indicates a manual edit, not an older rule.
      if(config.variables.msc_shading_version===2 && ["shade","shade_end"].includes(id)){
        const expr=config.triggers.find(tr=>tr.id===id)?.value_template;
        if(!expr || conditions[1].value_template!=="{{ ("+expr.slice(3,-3)+") }}")return false;
      }
      const next=expected.find(b=>[b.conditions[0].id].flat()[0]===id);
      if(!next)return false;
      const service=steps=>steps.filter(s=>s.action?.startsWith("cover."));
      if(!sameConfig(service(branch.sequence),service(next.sequence)))return false;
      const gateConditions=checks[0].conditions[index].conditions;
      if(!sameConfig(gateConditions,conditions) && !sameConfig(gateConditions,conditions.slice(0,2)))return false;
    }
  }
  const check=steps=>steps.every(step=>{
    if(step.alias===guard)return step.condition==="template";
    if(step.if)return step.if.length===1 && step.if[0].condition==="template" && !step.else && check(step.then);
    if(step.condition==="template")return true;
    if(["input_boolean.turn_on","input_boolean.turn_off"].includes(step.action))return step.target?.entity_id===markerId(cover);
    return ["cover.open_cover","cover.close_cover","cover.set_cover_position"].includes(step.action) &&
      step.target?.entity_id===cover;
  });
  return action.choose.every(branch=>check(branch.sequence));
}

function prepareUpgrade(original,cover,t,version){
  const {msc_rules:rules,msc_window_guard:sensor,msc_generator_version:previous,
    msc_shading_version:revision}=original.variables;
  if(previous===version)return;
  if(previous!=null){
    if(!/^\d+\.\d+\.\d+$/.test(previous))throw Error(t("conflict"));
    const old=previous.split(".").map(Number), next=version.split(".").map(Number);
    const diff=old.findIndex((v,i)=>v!==next[i]);
    if(diff<0 || old[diff]>next[diff])return;
  }
  if(revision>SHADING_VERSION || (original.id!=null && original.id!==automationId(cover)) ||
    (sensor!=null && !validEntity(sensor,["binary_sensor"])))throw Error(t("conflict"));
  let generated,needsMarker;
  if(original.mode==="restart" && !rules.week){
    // Retain pre-weekly independent ranges, including north-crossing azimuth.
    generated=compileClassic(cover,rules,t);
    needsMarker=generated.actions.some(step=>step.choose?.some(b=>b.sequence.some(s=>s.target?.entity_id===markerId(cover))));
  }else{
    if(original.mode!=="queued" || (rules.week!=null && !Array.isArray(rules.week)) ||
      (rules.shade && !["combined","legacy"].includes(rules.shadeMode)))throw Error(t("conflict"));
    const plan=compile(cover,rules,t);
    generated=nativePolicy(cover,rules,plan,t);
    needsMarker=!!plan.choices.shade;
  }
  if(generated.actions[0].stop!==undefined){
    const idle=original.actions?.find(step=>step.stop!==undefined);
    if(idle)generated.actions[0].stop=idle.stop;
  }
  protectNative(generated,cover,sensor??null);
  if(sameConfig(executable(original),executable(generated)))return;
  if(!managedLayout(original,cover,generated))throw Error(t("conflict"));
  // Never replace settings with defaults materialized by the compiler.
  const config={...original,...executable(generated),variables:{...original.variables,
    msc_shading_version:SHADING_VERSION,msc_generator_version:version}};
  return {config,needsMarker};
}

async function upgradeNative(hass,t,version){
  const result={updated:[],failed:[]};
  if(!hass.user?.is_admin)return result;
  const ids=new Map();
  function add(id,entity){
    if(typeof id==="string" && /^msc_v1_[a-z0-9_]+$/.test(id))ids.set("cover."+id.slice(7),entity);
  }
  try{
    for(const entry of await hass.callWS({type:"config/entity_registry/list"})){
      if(entry.platform==="automation" && entry.entity_id.startsWith("automation."))add(entry.unique_id,entry.entity_id);
    }
  }catch{result.failed.push("config/entity_registry/list");}
  for(const [entity,state] of Object.entries(hass.states)){
    if(entity.startsWith("automation."))add(state.attributes?.id,entity);
  }
  for(const [cover,entity] of ids){
    try{
      const original=await readNative(hass,cover,t);
      if(!original)continue;
      const update=prepareUpgrade(original,cover,t,version);
      if(!update)continue;
      if(update.needsMarker)await ensureShadeMarker(hass,cover,t);
      if(!sameConfig(original,await readNative(hass,cover,t)))throw Error(t("conflict"));
      // Reload applies initial_state immediately. Read the actual HA switch
      // just before writing, even when the card's state snapshot is older.
      if(hass.states[entity]){
        const live=await hass.callApi("GET","states/"+entity);
        if(live?.attributes?.id!==automationId(cover) || live.attributes.current>0 ||
          !["on","off"].includes(live.state))throw Error(t("conflict"));
        const on=live.state==="on";
        if(typeof original.initial_state==="boolean" && original.initial_state!==on){
          update.config.variables.msc_previous_initial_state=original.initial_state;
          update.config.initial_state=on;
        }
      }
      await hass.callApi("POST","config/automation/config/"+automationId(cover),update.config);
      const saved=await readNative(hass,cover,t);
      if(!saved || !sameConfig({...update.config,id:automationId(cover)},{...saved,id:saved.id??automationId(cover)}))
        throw Error(t("conflict"));
      result.updated.push(cover);
    }catch{result.failed.push(cover);}
  }
  return result;
}

function upgradeOnce(hass,t,version){
  const connection=hass.connection;
  if(!connection || !hass.user?.is_admin || !hass.callApi || !hass.callWS)return;
  if(!upgradeRuns.has(connection)){
    const run=()=>upgradeNative(hass,t,version);
    const locks=globalThis.navigator?.locks;
    const job=locks ? locks.request("modern-shutter-upgrade",run) : run();
    upgradeRuns.set(connection,job.catch(()=>({updated:[],failed:["Modern Shutter"]})));
  }
  return upgradeRuns.get(connection);
}

const solarDefaults = {axes:"az",azStart:140,azEnd:240,elStart:15,elEnd:45};
const defaults = {
  ...Object.fromEntries(["open","close"].flatMap(side=>Object.entries(solarDefaults).map(([k,v])=>[side+k[0].toUpperCase()+k.slice(1),v]))),
  ...solarDefaults,
  holidayPolicy:"skip", holidayOpenTime:"09:00", holidayCloseTime:"21:00", holidayShade:true,
  schema: 1, enabled: false, days: [0,1,2,3,4,5,6], 
  shadeMode: "combined", azStart: 140, azEnd: 240, shadeExit: "hold", exitPosition: 100,
  shade: false, tempLimit: 26, luxLimit: 10000, altitude: 20, target: 70,
  openMode: "off", closeMode: "off", openTime: "07:00", closeTime: "20:00",
  openAngle: 5, closeAngle: 0, openOffset: 0, closeOffset: 0, openLux: 150, closeLux: 30
};
function normalizeRules(saved = {}) {
  const rules = {...defaults,...structuredClone(saved)};
  rules.week = Array.from({length:7},(_,i)=>({...saved.week?.[i]}));
  rules.shadeMode = saved.shadeMode === "legacy" ? "legacy" : "combined";
  if(typeof rules.tempEntity==="string" && rules.tempEntity.startsWith("weather.")){
    rules.appearance={...(rules.appearance||{}),weather_entity:rules.appearance?.weather_entity || rules.tempEntity};
    delete rules.tempEntity;
  }
  for(const key of ["presence","person","vacation","pause","pauseOn"])delete rules[key];
  return rules;
}
const translator = hass => {
  const lang = (hass?.locale?.language || hass?.language || navigator.language).split("-")[0];
  return key => (MESSAGES[lang] || MESSAGES.en)[key] ?? MESSAGES.en[key] ?? key;
};
const validEntity = (id, domains) => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id) && domains.includes(id.split(".")[0]);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));


const materialOptions=["gray","white","wood","black","beige","navy","sage","burgundy"];

function presetSlots(config){
  return [0,10,50,100].map((position,i)=>{
    const item=config.presets?.[i];
    return {position:Number.isInteger(item?.position)?Math.max(0,Math.min(100,item.position)):position,
      enabled:item?item.enabled!==false:!Array.isArray(config.presets), label:item?.label||""};
  });
}

// HA cover positions increase toward fully open. Evaluate the final service after inversion.
function permitsCoverCommand(config,states,service,position){
  const window=states[config.window_sensor];
  if(!config.block_close_if_open || window?.state==="off")return true;
  if(service==="close_cover")return false;
  if(service!=="set_cover_position")return true;
  if(position===100)return true;
  const cover=states[config.entity],current=cover?.attributes?.current_position;
  return !["unknown","unavailable"].includes(cover?.state) && Number.isFinite(current) && current>=0 && current<=100 && position>=current;
}



const timeString = minutes => [Math.floor(minutes/60),minutes%60].map(n=>String(n).padStart(2,"0")).join(":");
const timeMinutes = value => {
  const [hours,minutes]=value.split(":").map(Number);
  return hours*60+minutes;
};
function dayTimes(r,index) {
  const day=r.week[index];
  if(index>0 && day.previous)return dayTimes(r,index-1);
  return {...Object.fromEntries(Object.entries(r).filter(([key])=>/^(open|close)[A-Z]/.test(key))),openEnd:"23:59",closeEnd:"23:59",...day};
}
function compile(cover,options,t){
  const r=normalizeRules(options), triggers=[], choices={};
  const check=(ok,key)=>{if(!ok)throw Error(t("invalid")+" · "+t(key));};
  const num=(v,min,max,key)=>{check(v!=="" && v!=null && Number.isFinite(+v)&&+v>=min&&+v<=max,key);return +v;};
  const clock=(v,key)=>{check(/^([01]\d|2[0-3]):[0-5]\d$/.test(v),key);return v;};
  const entity=(id,domains,key)=>{check(validEntity(id,domains),key);return "'"+id+"'";};
  entity(cover,["cover"],"entity");
  const template=s=>"{{ "+s+" }}";
  const add=(id,inputs,conditions,service,data={})=>{
    const ids=inputs.map((_,i)=>i ? id+"_"+i : id);
    triggers.push(...inputs.map((trigger,i)=>({...trigger,id:ids[i]})));
    choices[id]={ids,when:template(conditions.map(x=>"("+x+")").join(" and ")||"true"),service,data};
  };
  const timeTrigger=at=>({trigger:"time",at});
  const edge=expr=>({trigger:"template",value_template:template(expr)});
  const gates=["has_value('"+cover+"')"];
  const holiday=r.holidayEntity?"(now().weekday()<5 and is_state("+entity(r.holidayEntity,["binary_sensor"],"holidayEntity")+",'"+(r.holidayInvert?"off":"on")+"'))":"false";
  check(Array.isArray(r.days)&&r.days.every(n=>Number.isInteger(n)&&n>=0&&n<=6),"days");
  const weekend=[5,6].find(i=>r.days.includes(i))??-1;
  const weekday=r.holidayPolicy==="weekend"?"("+weekend+" if "+holiday+" else now().weekday())":"now().weekday()";
  if(r.holidayPolicy==="skip")gates.push("not "+holiday);
  const sunAttr=(axis,id)=>{
    const source=entity(id,["sun","sensor"],axis+"Entity");
    return id.startsWith("sun.")?"state_attr("+source+",'"+(axis==="az"?"azimuth":"elevation")+"')":"states("+source+")";
  };
  const between=(axis,raw,a,b,source="sun.sun")=>{
    const min=axis==="az"?0:-90,max=axis==="az"?360:90;
    a=num(a,min,max,axis+"Start");b=num(b,min,max,axis+"End");check(a<b,axis+"End");
    return {valid:"has_value('"+source+"') and "+raw+" is not boolean and is_number("+raw+") and "+min+" <= ("+raw+"|float) <= "+max,match:"("+a+" <= ("+raw+"|float) <= "+b+")"};
  };
  const solar=(side,day)=>["az","el"].filter(axis=>[axis,"both"].includes(day[side+"Axes"])).map(axis=>{
    const cap=side+axis[0].toUpperCase()+axis.slice(1);
    const v=between(axis,sunAttr(axis,"sun.sun"),day[cap+"Start"],day[cap+"End"]);
    return "("+v.valid+" and "+v.match+")";
  }).join(" and ");
  if(r.enabled)for(const side of ["open","close"]){
    const service=side+"_cover",isOpen=side==="open";
    if(r.holidayEntity && r.holidayPolicy==="custom")add(side+"_holiday",[timeTrigger(clock(r[isOpen?"holidayOpenTime":"holidayCloseTime"],side+"Time")+":00")],[...gates,holiday],service);
    for(const i of new Set(r.days)){
      const day=dayTimes(r,i),checks=[...gates,weekday+" == "+i],inputs=[];
      const mode=day[side+"Mode"];
      if(mode==="off")continue;
      if(r.holidayPolicy==="custom")checks.push("not "+holiday);
      if(["time","hybrid","timeSolar"].includes(mode)){
        const helper=day[side+"Clock"],start=clock(day[side+"Time"],side+"Time");
        if(helper)entity(helper,["input_datetime"],side+"Clock");
        inputs.push(timeTrigger(helper || start+":00"));
        if(mode!=="time"){
          const end=clock(day[side+"End"],side+"Time");
          check(start<=end,side+"Time");
          const lower=helper?"states('"+helper+"')[:5]":"'"+start+"'";
          checks.push(lower+" <= now().strftime('%H:%M') <= '"+end+"'");
          if(helper)checks.push("has_value('"+helper+"')");
        }
      }
      if(["solar","timeSolar"].includes(mode)){const test=solar(side,day);check(test,side+"Axes");inputs.push(edge(test));checks.push(test);}
      if(["angle","lux","hybrid"].includes(mode)){
        const lux=mode==="lux", key=side+(lux?"Lux":"Angle"),helper=day[key+"Helper"];
        const raw=lux?"states("+entity(day[side+"Sensor"],["sensor"],side+"Sensor")+")":sunAttr("el","sun.sun");
        const limit=helper?"states("+entity(helper,["input_number"],key+"Helper")+")":String(num(day[key],lux?0:-12,lux?1000000:90,key));
        const test="is_number("+raw+") and is_number("+limit+") and ("+raw+"|float(0)) "+(isOpen?">=":"<=")+" ("+limit+"|float(0))";
        inputs.push(edge(test));checks.push(test);
      }
      if(["sun","reverseSun"].includes(mode))inputs.push({trigger:"sun",event:isOpen===(mode==="sun")?"sunrise":"sunset",offset:num(day[side+"Offset"],-120,120,side+"Offset")*60});
      check(inputs.length,side+"Mode");add(side+"_"+i,inputs,checks,service);
    }
  }
  if(r.shade){
    const terms=[];
    const legacy=r.shadeMode==="legacy";
    const azimuth=!legacy && r.azEntity
      ? between("az",sunAttr("az",r.azEntity),r.azStart,r.azEnd,r.azEntity) : null;
    if(azimuth)terms.push(azimuth);
    if(!legacy && r.elEntity)
      terms.push(between("el",sunAttr("el",r.elEntity),r.elStart,r.elEnd,r.elEntity));
    const tempEntity=r.tempEntity || r.appearance?.weather_entity;
    if(tempEntity){
      const id=entity(tempEntity,["sensor","weather"],"tempEntity"), weather=tempEntity.startsWith("weather.");
      const raw=weather?"state_attr("+id+",'temperature')":"states("+id+")";
      const unit="state_attr("+id+",'"+(weather?"temperature_unit":"unit_of_measurement")+"')";
      const celsius="((("+raw+"|float)-32)*5/9 if "+unit+" == '°F' else ("+raw+"|float))";
      terms.push({valid:"has_value("+id+") and "+raw+" is not boolean and is_number("+raw+") and "+unit+" in ['°C','°F']",
        match:celsius+" > "+num(r.tempLimit,-80,80,"tempLimit")});
    }
    if(legacy){
      const raw=sunAttr("el","sun.sun");
      terms.push({valid:raw+" is not boolean and is_number("+raw+") and -90 <= ("+raw+"|float) <= 90",
        match:"("+raw+"|float) > "+num(r.altitude,-12,90,"altitude")});
      if(r.luxEntity){
        const lux="states("+entity(r.luxEntity,["sensor"],"luxEntity")+")";
        terms.push({valid:"is_number("+lux+")",match:"("+lux+"|float) > "+num(r.luxLimit,0,1000000,"luxLimit")});
      }
    }
    if(terms.length){
      const position=key=>{
        const value=num(r[key],0,100,key);
        check(Number.isInteger(value),key);
        return value;
      };
      check(["hold","position"].includes(r.shadeExit),"shadeExit");
      const ready="has_value('"+markerId(cover)+"')";
      const start=[...gates,ready,"is_state('sun.sun','above_horizon')"];
      if(r.holidayPolicy==="custom" && !r.holidayShade)start.push("not "+holiday);
      for(const {valid,match} of terms)start.push(valid,match);
      const entry=start.map(x=>"("+x+")").join(" and ");
      // Weather and elevation are entry criteria. A missing value is never an exit.
      const endings=["is_state('sun.sun','below_horizon')"];
      if(azimuth)endings.push("("+azimuth.valid+" and not "+azimuth.match+")");
      const exit=ready+" and ("+endings.join(" or ")+")";
      const move=r.shadeExit==="position";
      // Resolve a zero duration at runtime so HA schedules the callback on the
      // next loop turn, even with eager tasks. A second update can cancel the
      // edge in the same event batch. A literal zero takes HA's synchronous path.
      const settled=expr=>({...edge(expr),for:template("'00:00:00'")});
      add("shade",[settled(entry)],[entry],"set_cover_position",{position:position("target")});
      add("shade_end",[settled(exit)],[exit],move?"set_cover_position":null,move?{position:position("exitPosition")}:{});
      // Template triggers alone miss a condition already true at attachment.
      const reconcile=[
        {trigger:"homeassistant",event:"start",id:"shade_startup"},
        {trigger:"event",event_type:"automation_reloaded",id:"shade_reload"},
        {...edge("this is mapping and is_state(this.entity_id,'on')"),id:"shade_enabled"}
      ];
      triggers.push(...reconcile);
      for(const id of ["shade","shade_end"])choices[id].ids.push(...reconcile.map(tr=>tr.id));
    }
  }
  return {triggers,choices};
}

const styles = `
:host{display:block;color:var(--primary-text-color,#222831);font:inherit;--accent:var(--msc-accent,var(--primary-color,#528ac5));--line:color-mix(in srgb,currentColor 14%,transparent);--wash:color-mix(in srgb,currentColor 5%,transparent)}
*{box-sizing:border-box}ha-card{display:block;overflow:hidden;position:relative;border:1px solid var(--line);border-radius:26px;
background:radial-gradient(ellipse at 95% 0%,color-mix(in srgb,var(--accent) 22%,transparent),transparent 63%),linear-gradient(135deg,#ffffff12,transparent),color-mix(in srgb,var(--ha-card-background,var(--card-background-color,#f4f6fa)) 83%,transparent);
backdrop-filter:blur(14px) saturate(135%);-webkit-backdrop-filter:blur(14px) saturate(135%);box-shadow:inset 0 1px 0 #ffffff45,0 8px 24px #071c1718;color:inherit}
main{padding:clamp(16px,5%,26px)}header,.hero,.controls,.position,summary,.toggle{display:flex;align-items:center;gap:10px}
header ha-icon{color:var(--accent)}h2{font-size:1.08rem;line-height:1.3;margin:0;overflow-wrap:anywhere}
.hero{justify-content:space-between;min-height:112px}.reading{font-size:clamp(2.6rem,12cqw,4rem);line-height:1;letter-spacing:-.06em;font-weight:500;font-variant-numeric:tabular-nums}.reading small{font-size:.42em;letter-spacing:0;margin-left:.15em}
.automation-conflict button,.automation-conflict small{grid-column:1/-1;min-width:0;white-space:normal;overflow-wrap:anywhere;font-size:inherit}
.automation-conflict button{background:linear-gradient(145deg,#ffffff22,#ffffff08),#ed9b291a;border-color:#e89a3870;font-weight:600;min-height:44px}
.automation-conflict{display:grid;grid-template-columns:20px minmax(0,1fr);align-items:center;gap:8px;margin:10px 0;padding:9px 11px;border:1px solid #e89a3866;background:linear-gradient(135deg,#ffbf5029,#ed912015);border-radius:14px;box-shadow:inset 0 1px #ffffff20;backdrop-filter:blur(10px);font-size:.84rem;line-height:1.4;overflow-wrap:anywhere;text-align:start}
.automation-conflict svg{flex:none;width:20px;height:20px;color:color-mix(in srgb,#ed9b29 75%,currentColor)}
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

.entity-dropdown{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px}
.entity-dropdown>button{width:44px;min-height:44px;padding:0}
.entity-dropdown>[role=listbox]{grid-column:1/-1;max-block-size:12rem;overflow:auto;overscroll-behavior:contain}
.entity-dropdown [role=option]{display:block;width:100%;min-height:44px;text-align:start;padding:6px 10px;overflow-wrap:anywhere;backdrop-filter:none}
.entity-dropdown [role=option]:is([data-active],[aria-selected=true]){background:color-mix(in srgb,var(--accent) 25%,transparent)}

[hidden]{display:none!important}header h2{flex:1}.tool{display:grid;place-items:center;min-height:38px;min-width:38px;padding:5px;border-radius:8px;--mdc-icon-size:19px}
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

@media(prefers-reduced-motion:no-preference){.shutter.moving .roller-head{box-shadow:0 2px 6px var(--accent)}}

.pane[data-scene=sunny],.pane[data-scene=desert]{background:radial-gradient(circle at 73% 24%,#fff5b4 0 5%,transparent 14%),linear-gradient(165deg,#679bd0,#c2e6ee 66%,#d5bb94)}
.pane[data-scene=night]{background:linear-gradient(165deg,#13182f,#24375b 64%,#465275)}
.pane[data-scene=rainy],.pane[data-scene=cloudy]{background:radial-gradient(ellipse at 24% 14%,#a3afbf,transparent 58%),linear-gradient(155deg,#465260,#748493 70%,#56695f)}
.pane[data-scene=snowy],.pane[data-scene=mountains]{background:linear-gradient(152deg,#8091a6,#dbe4ed 60%,#a2b7c8)}
.pane[data-scene=sky]{background:linear-gradient(170deg,#6092c0,#c9e6ef)}
.pane[data-scene=sunrise],.pane[data-scene=sunset]{background:linear-gradient(165deg,#67749c,#f6ba99 62%,#8d7783)}
.pane[data-scene=forest]{background:linear-gradient(154deg,#80977a,#3a624e 60%,#31473c)}
.pane[data-scene=sea],.pane[data-scene=lake],.pane[data-scene=waterfall]{background:linear-gradient(170deg,#a5c9d4,#8cc2c5 54%,#538994 60%,#3f6b83)}

.pane{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit}.pane .backdrop-image{opacity:1}.shutter[data-grid=true]:before{z-index:1}.slats{z-index:2}
/* Keep the animations on two bounded layers over the stationary photo. */
.weather-layer{display:none;position:absolute;inset:0;pointer-events:none;z-index:1}
.pane:is([data-effect=rainy],[data-effect=snowy],[data-effect=night],[data-effect=cloudy],[data-effect=sky],[data-effect=fog],[data-effect=hail],[data-effect=sleet]) .weather-front,
.pane:is([data-effect=snowy],[data-effect=sleet],[data-effect=night]) .weather-back{display:block}
.pane:is([data-effect=rainy],[data-effect=sleet]) .weather-front{
 inset:-67px 0 0;
 background-image:radial-gradient(ellipse 1px 5px at 9% 15%,#deefffd6 40%,transparent 100%),
   radial-gradient(ellipse 1px 6px at 45% 36%,#deefffac 40%,transparent 100%),
   radial-gradient(ellipse .8px 4px at 83% 57%,#fffa 40%,transparent 100%),
   radial-gradient(ellipse .6px 3px at 63% 86%,#fff7 40%,transparent 100%);
 background-size:73px 67px;
 animation:pane-rain .65s linear infinite
}
.pane[data-weather=pouring] .weather-front{background-size:49px 67px;animation-duration:.42s}
.pane:is([data-effect=snowy],[data-effect=sleet],[data-effect=hail]){
 --flakes:radial-gradient(circle at 8% 12%,#fff 1px,transparent 2.2px),radial-gradient(circle at 71% 67%,#ffffffe0 1.6px,transparent 2.5px),radial-gradient(circle at 41% 42%,#fff9 .7px,transparent 1.4px)
}
.pane:is([data-effect=snowy],[data-effect=hail]) .weather-front{
 inset:-77px 0 0 -5px;background-image:var(--flakes);background-size:61px 77px;animation:pane-snow 2.6s linear infinite
}
.pane:is([data-effect=snowy],[data-effect=sleet]) .weather-back{
 inset:-83px -8px 0 0;background-image:var(--flakes);background-size:88px 83px;opacity:.62;animation:pane-flurries 4.1s linear infinite
}
.pane[data-effect=night] .weather-layer{
 background:radial-gradient(circle at 25% 35%,#fff 1px,transparent 2px) 0 0/67px 71px;
 animation:pane-glow 2.8s ease-in-out infinite alternate
}
.pane[data-effect=night] .weather-back{background-position:27px 19px;background-size:89px 81px;animation-duration:1.9s;animation-delay:-.8s}
.pane:is([data-effect=cloudy],[data-effect=sky],[data-effect=fog]) .weather-front{
 inset:0 -240px 0 0;
 background-image:radial-gradient(ellipse 52px 15% at 25% 34%,#f1f5fadd,transparent),
   radial-gradient(ellipse 32px 19% at 24% 26%,#f5f8fcd9,transparent),
   radial-gradient(ellipse 35px 13% at 37% 36%,#f4f6fcab,transparent),
   radial-gradient(ellipse 41px 13% at 73% 61%,#e0e7f2c2,transparent),
   radial-gradient(ellipse 28px 17% at 77% 55%,#f9fcffb0,transparent);
 background-repeat:repeat-x;background-size:240px 85%;background-position:left 20%;
 animation:pane-clouds 34s linear infinite
}
.pane[data-weather=partlycloudy] .weather-front{opacity:.68}
.pane:is([data-weather=windy],[data-weather=windy-variant]) .weather-front{animation-duration:17s}
.pane[data-effect=fog] .weather-front{background-size:240px 135%;opacity:.8}
.pane[data-weather=fog]{background:linear-gradient(#c0c6cb,#a4adb3)}
.pane[data-weather=fog] img{opacity:.28}
.pane:is([data-weather=lightning],[data-weather=lightning-rainy],[data-weather=pouring]) img{filter:brightness(.72)}
:host([data-weather-offscreen]) .weather-layer,.pane[data-motion=off] .weather-layer{animation-play-state:paused}
@keyframes pane-glow{from{opacity:.13}to{opacity:.9}}
@keyframes pane-rain{to{transform:translate3d(0,67px,0)}}
@keyframes pane-snow{50%{transform:translate3d(5px,38.5px,0)}to{transform:translate3d(0,77px,0)}}
@keyframes pane-flurries{50%{transform:translate3d(-8px,41.5px,0)}to{transform:translate3d(0,83px,0)}}
@keyframes pane-clouds{to{transform:translate3d(-240px,0,0)}}

@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}

.pane{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit}.pane .backdrop-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:1;transform:none}.shutter[data-grid=true]:before{z-index:1}.slats{z-index:2}

button,.controls button,.controls .menu-tools .tool,dialog .tool,.days button,button.apply,summary{
 border-radius:12px;min-height:38px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);
 border-top-color:#ffffff69;background:linear-gradient(155deg,#ffffff32,transparent 58%),color-mix(in srgb,var(--card-background-color,#39414b) 63%,transparent);
 box-shadow:inset 0 1px 0 #ffffff46,inset 0 -1px 0 #0002,0 3px 8px #0002;backdrop-filter:blur(10px) saturate(135%)}
.days button[aria-pressed=true],button.apply,summary:hover,details[open]>summary{color:var(--msc-active,#ff813e);background:linear-gradient(150deg,#ffffff24,transparent),color-mix(in srgb,var(--msc-active,#ff813e) 10%,var(--card-background-color,#30363d))}
.range-track:before{background:linear-gradient(to right,var(--line) 0 var(--lo),#248be8 var(--lo) var(--hi),var(--line) var(--hi) 100%)}
.menu-tools{margin-inline-start:auto}.controls:has([data-svc][hidden]) .menu-tools{justify-content:flex-end}

.days.day-tabs button[aria-pressed]{color:inherit;background:linear-gradient(155deg,#ffffff32,transparent 58%),var(--wash)}
.days.day-tabs button.scheduled{color:var(--msc-active,#ff813e);background:linear-gradient(155deg,#ffffff32,transparent 58%),color-mix(in srgb,var(--msc-active,#ff813e) 12%,transparent)}
.days.day-tabs button[aria-pressed=true]{outline:1px solid currentColor;outline-offset:-3px}
.stage.with-favorites{grid-template-columns:clamp(34px,11cqw,46px) minmax(0,272px);justify-content:center;align-items:center;gap:clamp(8px,3cqw,20px)}
.stage.with-favorites[data-rail=right]{grid-template-columns:minmax(0,272px) clamp(34px,11cqw,46px)}.stage[data-rail=right] .travel-rail{grid-column:2;grid-row:1}.stage[data-rail=right] .shutter{grid-column:1;grid-row:1}
.stage.with-favorites .shutter{width:100%}.travel-rail{display:grid;gap:6px;justify-self:stretch}.travel-rail button{display:grid;place-items:center;width:100%;height:42px;padding:0;color:var(--accent)}
.travel-rail button:disabled{color:var(--secondary-text-color);filter:grayscale(1)}
.extras>[data-preset]{flex:1 1 0;min-width:0;padding:4px;overflow-wrap:anywhere}.extras>[aria-pressed=true]{background:var(--accent);color:var(--text-primary-color,#fff)}
.extras .tilt{flex-basis:100%}

main>header{align-items:flex-start;flex-wrap:wrap;column-gap:8px}
main>header>.icon-reading{flex:none}main>header>h2{min-width:0;flex:1 1 4ch;align-self:center}
main>header>.menu-tools{display:flex;flex:0 0 auto;align-self:flex-start;gap:4px;padding:0;margin-inline-start:auto}
main>header>.menu-tools>.tool{border-radius:8px;min-width:0;display:grid;place-items:center;min-height:32px;width:32px;height:32px;padding:0;color:var(--accent)}
main>header>.window-status:not([hidden]){order:1;flex-basis:100%}
.controls:has(>[data-svc][hidden]):not(:has(>[data-svc]:not([hidden]))),.controls:empty{display:none}
@container(max-width:220px){main>header{column-gap:3px}main>header>.menu-tools{gap:2px}main>header>.menu-tools>.tool{width:26px;height:28px;min-height:28px}main>header>h2{flex-basis:0}}
:host(:is([preview],[data-example])){inline-size:100%;max-inline-size:340px;min-inline-size:0;margin-inline:auto;box-sizing:border-box}
:host(:is([preview],[data-example])) main{padding:clamp(8px,3cqw,14px)}
:host(:is([preview],[data-example])) .stage{padding:14px 0 8px}
:host(:is([preview],[data-example])) .shutter{inline-size:min(90%,178px)}
:host(:is([preview],[data-example])) .stage.with-favorites{grid-template-columns:32px minmax(0,178px);gap:8px}
:host(:is([preview],[data-example])) .stage.with-favorites[data-rail=right]{grid-template-columns:minmax(0,178px) 32px}
:host(:is([preview],[data-example])) .stage.with-favorites .shutter{inline-size:100%}
:host(:is([preview],[data-example])) .travel-rail button{height:32px;min-height:32px}
`;

let entityListId=0;
function insideNativeDialog(element) {
  for(let node=element;node;node=node.parentNode || node.host){
    if(node.localName==="dialog")return true;
  }
  return false;
}

function entityDropdown(hass, parent, model, key, domains, onChange, caption) {
  const control=document.createElement("div"), input=document.createElement("input");
  const toggle=document.createElement("button"), list=document.createElement("div");
  const t=translator(hass), name=t(key);
  const entities=Object.entries(hass.states).filter(([id])=>validEntity(id,domains));
  let value=model[key] || "", active=-1;
  control.className="entity-dropdown";
  input.value=value;
  input.autocomplete="off";
  input.setAttribute("role","combobox");
  input.setAttribute("aria-autocomplete","list");
  toggle.type="button";
  toggle.textContent="▾";
  toggle.setAttribute("aria-haspopup","listbox");
  list.id="msc-entities-"+ ++entityListId;
  list.setAttribute("role","listbox");
  list.setAttribute("aria-label",name);
  const expand=expanded=>{
    list.hidden=!expanded;
    for(const element of [input,toggle])element.setAttribute("aria-expanded",expanded);
    if(!expanded)input.removeAttribute("aria-activedescendant");
  };
  for(const element of [input,toggle]){
    element.setAttribute("aria-label",name);
    element.setAttribute("aria-controls",list.id);
  }
  const render=query=>{
    const search=query.trim().toLowerCase();
    active=-1;
    input.removeAttribute("aria-activedescendant");
    const choices=[["",t("off")],...entities.map(([id,state])=>[id,state.attributes?.friendly_name || id])
      .filter(([id,label])=>id.includes(search) || label.toLowerCase().includes(search))];
    list.replaceChildren(...choices.map(([id,label],index)=>{
      const option=document.createElement("button");
      option.id=list.id+"-"+index;
      option.type="button";
      option.tabIndex=-1;
      option.setAttribute("role","option");
      option.setAttribute("aria-selected",String(id===value));
      option.dataset.entity=id;
      option.textContent=label===id || !id?label:label+" · "+id;
      return option;
    }));
    expand(true);
  };
  const commit=next=>{
    expand(false);
    input.value=next;
    if(next===value)return;
    value=next;
    onChange(key,next);
  };
  const acceptText=()=>{
    const next=input.value.trim();
    commit(!next || validEntity(next,domains)?next:value);
  };
  // Keep the text field focused until the button click, including browsers
  // where clicking a button would otherwise blur to the document.
  toggle.onmousedown=event=>event.preventDefault();
  toggle.onclick=()=>{
    toggle.focus({preventScroll:true});
    if(list.hidden)render("");else acceptText();
  };
  input.onclick=()=>{if(list.hidden)render("");};
  input.onfocus=()=>render(input.value===value?"":input.value);
  input.oninput=()=>render(input.value);
  list.onmousedown=event=>{
    if(event.target.closest("[data-entity]"))event.preventDefault();
  };
  list.onclick=event=>{
    const option=event.target.closest("[data-entity]");
    if(option)commit(option.dataset.entity);
  };
  // focusout bubbles, but onfocusout is not a portable handler property.
  control.addEventListener("focusout",event=>{
    if(!control.contains(event.relatedTarget) && !list.hidden)acceptText();
  });
  control.onkeydown=event=>{
    if(event.key==="Escape" && !list.hidden){
      event.preventDefault();event.stopPropagation();commit(value);
    }else if(event.key==="ArrowDown" || event.key==="ArrowUp"){
      event.preventDefault();
      if(event.target===toggle)input.focus({preventScroll:true});
      if(list.hidden)render("");
      list.children[active]?.removeAttribute("data-active");
      if(active<0 && event.key==="ArrowUp")active=list.children.length;
      active=Math.min(list.children.length-1,Math.max(0,active+(event.key==="ArrowDown"?1:-1)));
      const option=list.children[active];
      option.setAttribute("data-active","");
      input.setAttribute("aria-activedescendant",option.id);
      option.scrollIntoView({block:"nearest"});
    }else if(event.key==="Enter" && event.target===input){
      event.preventDefault();
      if(!list.hidden && active>=0)commit(list.children[active].dataset.entity);
      else acceptText();
    }
  };
  expand(false);
  control.append(input,toggle,list);
  const field=document.createElement("div");
  field.className="field";
  field.append(caption,control);
  parent.append(field);
}

// Shared accessible controls for the dashboard and visual editor.
function field(hass, parent, model, key, spec, onChange) {
  const t = translator(hass);
  const label = document.createElement("label");
  label.className = "field"; label.title=t(key);
  const caption = document.createElement("span");
  caption.textContent = t(key);
  label.append(caption);
  const [kind, ...args] = spec;
  if (["number","time"].includes(kind)) {
    const input = document.createElement("input"), readout = document.createElement("bdi");
    input.type = "range";input.title=t(key); input.setAttribute("aria-label",t(key));
    let decode;
    if (kind === "time") {
      const [hours,minutes] = model[key].split(":").map(Number);
      input.min=0; input.max=1439; input.value=hours*60+minutes;
      decode=n=>[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,"0")).join(":");
    } else {
      [input.min,input.max,input.step]=args; input.value=model[key]; decode=n=>n;
    }
    const update=()=>{const v=decode(input.valueAsNumber);readout.textContent=v;input.setAttribute("aria-valuetext",readout.textContent);};
    update();
    input.oninput=update;input.onchange=()=>{update();onChange(key,decode(input.valueAsNumber));};
    caption.append(" ",readout);label.append(input);parent.append(label);return;
  }
  // The HA combo box can place its overlay in the body, which is inert
  // while a native card dialog is modal.
  const picker = kind === "entity" && customElements.get("ha-entity-picker")
    && !insideNativeDialog(parent);
  if(kind==="entity" && !picker){
    entityDropdown(hass,parent,model,key,args,onChange,caption);
    return;
  }
  const input = document.createElement(picker ? "ha-entity-picker" : kind === "select" ? "select" : "input");
  input.setAttribute("aria-label", t(key));
  if (picker) {
    input.hass = hass;
    input.includeDomains = args;
    input.allowCustomEntity = false;
    let current = model[key] || "";
    input.value = current;
    input.addEventListener("value-changed", ev => {
      ev.stopPropagation();
      const next=ev.detail.value || "";
      if(next!==current){current=next;onChange(key,next);}
    });
  } else {
    if (kind === "select") {
      input.dataset.field=key;
      for (const value of args) input.add(new Option(t(["openMode","closeMode"].includes(key) && ["sun","reverseSun"].includes(value) ? key+(value === "sun" ? "Sun" : "ReverseSun") : key === "shadeExit" && value === "position" ? "setExit" : value), value));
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
function rangePair(parent, rules, prefix, axis, t, time=false) {
  const box=document.createElement("div"), track=document.createElement("div"), caption=document.createElement("div");
  box.className="range-pair";track.className="range-track";box.append(caption,track);parent.append(box);
  const keys=time?[prefix+"Time",prefix+"End"]:["Start","End"].map(end=>prefix?prefix+axis[0].toUpperCase()+axis.slice(1)+end:axis+end);
  const min=time||axis==="az"?0:-90, max=time?1439:axis==="az"?360:90, step=time?1:.1;
  const handles=keys.map((key,i)=>{
    const el=document.createElement("input");el.type="range";el.min=min;el.max=max;el.step=step;
    el.value=time?timeMinutes(rules[key]):rules[key];el.title=t(time?(i?"windowEnd":"windowStart"):axis+(i?"End":"Start"));
    el.setAttribute("aria-label",el.title);track.append(el);return el;
  });
  const refresh=()=>{
    const [a,b]=handles.map(h=>h.valueAsNumber);
    track.style.setProperty("--lo",100*(a-min)/(max-min)+"%");track.style.setProperty("--hi",100*(b-min)/(max-min)+"%");
    const values=handles.map(h=>time?timeString(h.valueAsNumber):h.value+t("angleUnit"));
    caption.textContent=handles.map((h,i)=>h.title+" "+values[i]).join(" · ");
    handles.forEach((h,i)=>h.setAttribute("aria-valuetext",values[i]));
  };
  handles.forEach((el,i)=>el.oninput=()=>{
    const neighbor=handles[1-i].valueAsNumber, distance=time?0:step;
    const value=i?Math.max(el.valueAsNumber,neighbor+distance):Math.min(el.valueAsNumber,neighbor-distance);
    el.value=Math.round(value*10)/10;rules[keys[i]]=time?timeString(el.valueAsNumber):el.valueAsNumber;refresh();
  });
  refresh();
}
function appearanceFields(hass,parent,config,update,{showWeatherEntity=true,showAnimation=true}={}){
  const t=translator(hass);
  field(hass,parent,{rollo_color:config.rollo_color||"auto"},"rollo_color",["select","auto",...materialOptions],update);
  const selected=config.window_background || (config.backgroundImage?"customImage":"weather");
  const imageBox=document.createElement("div");
  field(hass,parent,{window_background:selected},"window_background",["select",...sceneOptions,"customImage"],(key,value)=>{
    imageBox.hidden=value!=="customImage";update(key,value);
  });
  if(showWeatherEntity)field(hass,parent,config,"weather_entity",["entity","weather"],update);
  imageBox.hidden=selected!=="customImage";parent.append(imageBox);
  field(hass,imageBox,config,"backgroundImage",["text"],update);
  if(showAnimation)field(hass,parent,{animate_background:config.animate_background!==false},"animate_background",["checkbox"],update);
  const slots=presetSlots(config);
  const visible=config.show_presets??true;
  const list=document.createElement("div");
  field(hass,parent,{show_presets:visible},"show_presets",["checkbox"],(k,v)=>{update(k,v);list.hidden=!v;});
  list.hidden=!visible;parent.append(list);
  slots.forEach((slot,index)=>{
    const row=document.createElement("fieldset"),legend=document.createElement("legend");
    legend.textContent=t("favoriteSlot")+" "+(index+1);row.append(legend);list.append(row);
    const save=(k,v)=>{slot[k]=v;update("presets",slots.map(s=>({...s})));};
    field(hass,row,{enabledSlot:slot.enabled},"enabledSlot",["checkbox"],(_,v)=>save("enabled",v));
    field(hass,row,{name:slot.label||""},"name",["text"],(_,v)=>save("label",v));
    field(hass,row,slot,"position",["number",0,100,1],save);
  });
}
class ShutterRules extends HTMLElement {
  constructor() {super();this.attachShadow({mode:"open"});this.day=0;}
  async setup(hass,cover,view="settings"){
    this.view=view;this.hass=hass;this.cover=cover;this.t=translator(hass);
    if(!hass.user?.is_admin){this.message(this.t("admin"));return;}
    this.rules=normalizeRules();this.canSave=false;
    try{
      this.original=await readNative(hass,cover,this.t);
      this.rules=normalizeRules(displayedRules(this.original));
      this.initialRules=ruleSignature(this.rules);
      if(this.displayConfig && Object.hasOwn(this.displayConfig,"weather_entity")){
        this.rules.appearance={...(this.rules.appearance||{}),weather_entity:this.displayConfig.weather_entity};
      }
      this.canSave=true;
    }catch(error){this.notice=error.message||this.t("error");}
    this.draw();
  }
  message(text){this.shadowRoot.textContent=text;}
  async save(form){
    if(!this.canSave || !form.reportValidity())return;
    const status=form.querySelector("output"),fieldset=form.querySelector("fieldset");fieldset.disabled=true;
    try{
      await saveNative(this);
      status.textContent=this.t("saved");
      this.dispatchEvent(new CustomEvent("rules-saved",{detail:{appearance:this.rules.appearance||{},active:this.rules.enabled||this.rules.shade}}));
    }catch(error){status.textContent=error instanceof Error?error.message:this.t("error");}
    finally{fieldset.disabled=false;}
  }
  draw() {
    const r = this.rules, root = this.shadowRoot, t = this.t;
    const fieldKey=root.activeElement?.dataset.field;
    root.innerHTML = '<style>'+styles+'</style><form><fieldset></fieldset><output role="status"></output></form>';
    const form = root.querySelector("form"), group = root.querySelector("fieldset");
    const section = key => {
      const head = document.createElement("h4");
      head.textContent = t(key); group.append(head);
    };
    const addTo = parent => (key,...spec) => field(this.hass,parent,r,key,spec,(k,v) => {
      r[k]=v;
      form.querySelector("output").textContent = "";
      if (["axes","enabled","openAxes","closeAxes","openMode","closeMode","shade","shadeMode","shadeExit","presence","holidayPolicy"].includes(k)) this.draw();
    });
    const add=addTo(group);
    // A blur may commit typed text while the next control is being clicked.
    // Replace only the dependent fields, never the incoming click target.
    const sourceField=(key,domains,dependent)=>{
      const box=document.createElement("div");
      const refresh=()=>{
        box.replaceChildren();
        dependent(box,addTo(box));
      };
      field(this.hass,group,r,key,["entity",...domains],(k,v)=>{
        const wasSet=!!r[k];
        r[k]=v;
        form.querySelector("output").textContent="";
        if(wasSet!==!!v)refresh();
      });
      group.append(box);
      refresh();
    };
    if (this.view !== "settings") {
    add("enabled","checkbox");
    const days=document.createElement("div");days.className="days day-tabs";group.append(days);
    for(let i=0;i<7;i++){
      const button=document.createElement("button"),times=dayTimes(r,i);
      button.type="button";button.textContent=t("day"+i);button.title=t("weekdayLong"+i);
      button.setAttribute("aria-label",button.title);button.setAttribute("aria-pressed",i===this.day);
      button.classList.toggle("scheduled",r.enabled && r.days.includes(i) && (times.openMode!=="off" || times.closeMode!=="off"));
      button.onclick=()=>{this.day=i;this.draw();};days.append(button);
    }
    const index=this.day, day=r.week[index];
    field(this.hass,group,{dayEnabled:r.days.includes(index)},"dayEnabled",["checkbox"],(_,v)=>{
      r.days=v?[...new Set([...r.days,index])].sort():r.days.filter(i=>i!==index);this.draw();
    });
    if(index>0)field(this.hass,group,day,"previous",["checkbox"],(k,v)=>{day[k]=v;this.draw();});
    const inherited=index>0 && day.previous;
    const source=inherited?dayTimes(r,index):Object.assign(day,dayTimes(r,index));
    const daily=document.createElement("fieldset");daily.disabled=!!inherited;group.append(daily);
    const setting=(key,...spec)=>field(this.hass,daily,source,key,spec,(k,v)=>{
      source[k]=v;if(k.endsWith("Mode")||k.endsWith("Axes"))this.draw();
    });
    for(const side of ["open","close"]){
      const heading=document.createElement("h4");heading.textContent=t(side);daily.append(heading);
      const mode=source[side+"Mode"];
      setting(side+"Mode","select","off","time","sun","reverseSun","angle","lux","hybrid","solar","timeSolar");
      if(["time","hybrid","timeSolar"].includes(mode)){
        if(mode==="time")setting(side+"Time","time");else rangePair(daily,source,side,"",t,true);
        setting(side+"Clock","entity","input_datetime");
      }
      if(["sun","reverseSun"].includes(mode))setting(side+"Offset","number",-120,120,1);
      if(["angle","hybrid"].includes(mode)){setting(side+"Angle","number",-12,90,.1);setting(side+"AngleHelper","entity","input_number");}
      if(["solar","timeSolar"].includes(mode)){
        setting(side+"Axes","select","az","el","both");
        for(const axis of ["az","el"])if([axis,"both"].includes(source[side+"Axes"]))rangePair(daily,source,side,axis,t);
      }
      if(mode==="lux"){setting(side+"Sensor","entity","sensor");setting(side+"Lux","number",0,1000000,1);setting(side+"LuxHelper","entity","input_number");}
    }
    sourceField("holidayEntity",["binary_sensor"],(_,option)=>{
      if(!r.holidayEntity)return;
      option("holidayInvert","checkbox");option("holidayPolicy","select","skip","weekday","weekend","custom");
      if (r.holidayPolicy==="custom") {option("holidayOpenTime","time");option("holidayCloseTime","time");option("holidayShade","checkbox");}
    });
    }
    if(this.view !== "schedule") {
    add("shade","checkbox");
    const overrides=r.appearance||={};
    const display={show_buttons:true,...this.displayConfig,...overrides};
    field(this.hass,group,display,"show_buttons",["checkbox"],(key,value)=>{overrides[key]=value;});
    appearanceFields(this.hass,group,display,(key,value)=>{
      overrides[key]=value;
      const appearance={...overrides};
      if(this.animationInDashboard)delete appearance.animate_background;
      this.dispatchEvent(new CustomEvent("appearance-preview",{detail:appearance}));
    },{showWeatherEntity:false,showAnimation:!this.animationInDashboard});
    section("shading");
    if (r.shade) {
      add("shadeMode","select","combined","legacy");
      if(r.shadeMode==="combined"){
        for(const axis of ["az","el"])sourceField(axis+"Entity",["sensor","sun"],box=>{
          if(r[axis+"Entity"])rangePair(box,r,"",axis,t);
        });
      }
      sourceField("tempEntity",["sensor"],(_,option)=>{
        if(r.tempEntity || r.appearance?.weather_entity)option("tempLimit","number",-80,80,.1);
      });
      if(r.shadeMode==="legacy"){
        add("luxEntity","entity","sensor"); add("luxLimit","number",0,1000000,1);
        add("altitude","number",-12,90,0.1);
      }
      add("target","number",0,100,1);
      if (r.shadeMode !== "legacy") {
        add("shadeExit","select","hold","position");
        if (r.shadeExit === "position") add("exitPosition","number",0,100,1);
      }
    }
    }
    const submit = document.createElement("button"); submit.className = "apply";
    submit.title=t("apply");submit.textContent = t("apply"); submit.disabled=!this.canSave;group.append(submit);
    if(this.notice)form.querySelector("output").textContent=this.notice;
    form.onsubmit = e => {e.preventDefault(); this.save(form);};
    // Restore keyboard focus after a mode change rebuilds the native select.
    if(fieldKey)root.querySelector('select[data-field="'+fieldKey+'"]')?.focus({preventScroll:true});
  }
}
customElements.define("modern-shutter-rule-form",ShutterRules);

class ModernShutterEditor extends HTMLElement {
  constructor() { super(); this.attachShadow({mode:"open"}); }
  setConfig(config) {
    config={...config};
    if(typeof config.temperature==="string" && config.temperature.startsWith("weather.")){
      config.weather_entity ||= config.temperature;
      config.weather_temperature_metric=true;
      delete config.temperature;
    }
    const changed = JSON.stringify(config) !== JSON.stringify(this.config);
    this.config = {...config};
    if (changed) this.draw();
  }
  set hass(value) {
    const changed = !this._hass || (this._hass.locale?.language || this._hass.language) !== (value.locale?.language || value.language);
    this._hass = value;
    if (changed) this.draw();
    else for(const picker of this.shadowRoot.querySelectorAll("ha-entity-picker"))picker.hass=value;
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
      temperature:["entity","sensor"],illuminance:["entity","sensor"],showAuto:["checkbox"]};
    for (const [key,spec] of Object.entries(specs)) field(h,box,{showAuto:true,...c},key,spec,update);
    const options=document.createElement("details"), summary=document.createElement("summary");
    summary.title=summary.textContent=t("settings");options.append(summary);box.append(options);
    const appearance={cover_type:["select","auto","shutter","curtain","curtain_left","curtain_right","roller","venetian"],
      show_buttons:["checkbox"],labels:["checkbox"],show_window_grid:["checkbox"],show_percentage:["checkbox"],invert_position:["checkbox"],
      window_sensor:["entity","binary_sensor"],
      block_close_if_open:["checkbox"],compact:["checkbox"],show_group_controls:["checkbox"]};
    const values={cover_type:"auto",show_buttons:true,labels:true,show_percentage:true,animate_background:true,show_group_controls:true,buttons_position:"auto",window_background:"off",...c};
    for(const [key,spec] of Object.entries(appearance))field(h,options,values,key,spec,update);
    const guardHint=document.createElement("p");guardHint.textContent=t("guardSave");options.append(guardHint);
    appearanceFields(h,options,c,update);
    const listEditor=(key,title,initial,fields,newEntry)=>{
      const section=document.createElement("details"), heading=document.createElement("summary");
      heading.title=heading.textContent=t(title);section.append(heading);options.append(section);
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
    listEditor("entities","group",(c.entities || (c.entity?[{entity:c.entity}]:[])).map(x=>typeof x==="string"?{entity:x}:x),
      {entity:["entity","cover"],name:["text"],cover_type:appearance.cover_type,window_sensor:appearance.window_sensor,
       block_close_if_open:["checkbox"],invert_position:["checkbox"]},{entity:""});
    for (const view of ["schedule","settings"]) {
      const details=document.createElement("details"), summary=document.createElement("summary");
      summary.title=summary.textContent=t(view);details.append(summary);details.dataset.view=view;
      this.shadowRoot.querySelector(".editor-panels").append(details);
      details.ontoggle=()=>{
        if (!details.open || details.querySelector("modern-shutter-rule-form")) return;
        const config=this.config;
        if (validEntity(config.entity,["cover"])) {
          const panel=document.createElement("modern-shutter-rule-form");details.append(panel);
          panel.displayConfig=config;
          panel.animationInDashboard=typeof config.animate_background==="boolean";
          panel.setup(this._hass,config.entity,view);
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
  forest:"1448375240586-882707db888b", lake:"1470770841072-f978cf4d019e",
  desert:"1509316785289-025f5b846b35", waterfall:"1432405972618-c60b0225b8f9",
  night:"1475274047050-1d0c0975c63e"
};
const sceneOptions=["off","weather","auto",...Object.keys(photos)];
function weatherId(c,h){
  return c.weather_entity || Object.keys(h.states).find(id=>id.startsWith("weather."));
}

function sceneFor(c,h){
  const mode=c.window_background;
  if(mode==="weather"){
    const state=h.states[weatherId(c,h)]?.state;
    const conditions={sunny:"sunny","clear-night":"night",rainy:"rainy",pouring:"rainy",lightning:"cloudy","lightning-rainy":"rainy",snowy:"snowy","snowy-rainy":"snowy",hail:"snowy",cloudy:"cloudy",partlycloudy:"sky",fog:"cloudy",windy:"cloudy","windy-variant":"cloudy"};
    return Object.hasOwn(conditions,state)?conditions[state]:"";
  }
  if(mode==="auto"){
    const sun=h.states["sun.sun"];
    if(!["above_horizon","below_horizon"].includes(sun?.state))return "";
    const angle=sun.attributes?.elevation;
    if(Number.isFinite(angle) && Math.abs(angle)<=6)return sun.attributes.rising?"sunrise":"sunset";
    return sun.state==="below_horizon"?"night":"sunny";
  }
  if(c.backgroundImage && (!mode || mode==="customImage"))return "customImage";
  return mode && mode!=="off" && mode!=="customImage"?mode:"";
}
function backgroundSource(c,h){
  const scene=sceneFor(c,h);
  if(scene==="customImage")return c.backgroundImage;
  return Object.hasOwn(photos,scene)?"https://images.unsplash.com/photo-"+photos[scene]+"?auto=format&fit=crop&w=960&q=80":scene;
}
function coverType(config, attrs){
  if(config.cover_type && config.cover_type!=="auto")return config.cover_type;
  return ({curtain:"curtain",blind:"venetian",shade:"roller"})[attrs.device_class] || "shutter";
}
const palette={wood:"#a57750",sage:"#97a58d",burgundy:"#804453"};
function useColours(element,config,dark){
  for(const key of ["slats_color","fabric_color","frame_color"]){
    const value=(config.rollo_color!=="auto" && config.rollo_color) || config[key+(dark?"_dark":"_light")] || config[key] || (key==="slats_color" && config.color);
    const color=palette[value] || value;
    if(color && CSS.supports("color",color))element.style.setProperty("--"+key,color);
    else element.style.removeProperty("--"+key);
  }
}

const weatherObserver=typeof IntersectionObserver==="function" ? new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.toggleAttribute("data-weather-offscreen",!entry.isIntersecting);
}) : null;

class ModernShutterCard extends HTMLElement {
  static getConfigElement() { return document.createElement("modern-shutter-editor"); }
  static getStubConfig(hass) {
    const covers = Object.values(hass?.states || {}).filter(s => s.entity_id.startsWith("cover."));
    const usable = covers.filter(s => !["unknown","unavailable"].includes(s.state));
    const selected = usable.find(s => Number.isFinite(s.attributes.current_position)) || usable[0] || covers[0];
    return {entity:selected?.entity_id || ""};
  }
  set preview(value){this.toggleAttribute("preview",!!value);}
  connectedCallback(){
    weatherObserver?.observe(this);
    for(let node=this.parentNode;node;node=node.parentNode||node.host){
      if(["hui-card-preview","hui-card-picker"].includes(node.localName) || node.hasAttribute?.("preview")){this.setAttribute("preview","");break;}
    }
    this.update();
  }
  disconnectedCallback(){weatherObserver?.unobserve(this);}
  getGridOptions() { return {columns:6, min_columns:3, rows:"auto"}; }
  feedback(kind) {
    this.dispatchEvent(new CustomEvent("haptic",{detail:kind,bubbles:true,composed:true}));
  }
  constructor() { super(); this.attachShadow({mode:"open"}); }
  getCardSize() { return Math.ceil(this.offsetHeight / 50) || 5; }
  setConfig(config) {
    this.resetActivation();
    this.draftAppearance=null;this.baseConfig={...config};this.appearanceRequested=false;this.ruleActive=undefined;this.rulesEnabled=false;
    this.config = this.displayConfig(config); this.last = null; this.built = false; this.autoId = undefined;
    this.update();
  }
  displayConfig(config){
    const normalized={...config};
    if(typeof normalized.temperature==="string" && normalized.temperature.startsWith("weather.")){
      normalized.weather_entity ||= normalized.temperature;
      normalized.weather_temperature_metric=true;
      delete normalized.temperature;
    }
    return {show_presets:true,window_background:config.backgroundImage?"customImage":"weather",...normalized};
  }
  set hass(value) { this._hass = value; this.update(); }
  resetActivation(){
    clearTimeout(this.activation?.timer);
    this.activation=null;
  }
  showConflict(automation){
    const notice=this.shadowRoot.querySelector(".automation-conflict");
    if(!notice)return;
    const visible=this.rulesEnabled && automation?.state==="off" && this._hass.user?.is_admin===true;
    if(!visible || this.activation?.id!==automation.entity_id)this.resetActivation();
    notice.hidden=!visible;
    const button=notice.querySelector("button");
    button.hidden=!visible || this.hasAttribute("preview") || !this._hass.callService;
    const pending=this.activation?.pending===true;
    button.disabled=pending;
    const t=translator(this._hass);
    const label=t(pending?"enablingAutomation":"enableAutomation");
    if(button.textContent!==label)button.textContent=label;
    notice.querySelector("small").hidden=!this.activation?.failed;
  }
  async enableAutomation(){
    const current=()=>ownedState(this._hass,this.config.entity);
    const target=current();
    if(!this.isConnected || this.hasAttribute("preview") || !this.rulesEnabled || !this._hass.user?.is_admin ||
       this.activation?.pending || target?.state!=="off" || !this._hass.callService)return;
    const action=this.activation={id:target.entity_id,pending:true};
    this.showConflict(target);
    this.feedback("selection");
    const fail=()=>{
      if(this.activation!==action)return;
      clearTimeout(action.timer);
      action.pending=false;
      action.failed=true;
      this.showConflict(current());
    };
    action.timer=setTimeout(fail,10000);
    try{
      // A concurrent migration can reload the automation. Recheck ownership afterwards.
      if(this.migration)await this.migration;
      const live=current();
      if(this.activation!==action || !action.pending)return;
      if(!this.isConnected || this.hasAttribute("preview") || !this.rulesEnabled || !this._hass.user?.is_admin ||
         live?.state!=="off" || live.entity_id!==action.id){fail();return;}
      await activateNative(this._hass,this.config.entity,action.id,translator(this._hass),()=>{
        const latest=current();
        return this.activation===action && action.pending && this.isConnected && !this.hasAttribute("preview") &&
          this._hass.user?.is_admin && this.rulesEnabled && latest?.entity_id===action.id && latest.state==="off";
      });
      // Only a state update from HA confirms success.
    }catch{fail();}
  }
  showUpgradeWarning(){
    const output=this.shadowRoot.querySelector("output");
    if(output && this.upgradeWarning)output.textContent=this.upgradeWarning;
  }
  async loadAppearance(config){
    this.appearanceRequested=true;
    try{
      if(!this._hass.user?.is_admin || !this._hass.callApi)return;
      const guard=config.block_close_if_open===true && !this.hasAttribute("preview");
      if(guard && this.migration)await this.migration;
      if(this.baseConfig!==config)return;
      const saved=await readNative(this._hass,config.entity,translator(this._hass));
      if(this.baseConfig!==config)return;
      if(guard)await syncNativeGuard(this._hass,config,saved,translator(this._hass));
      if(saved && this.baseConfig===config){
        const rules=displayedRules(saved);
        this.applyAppearance({appearance:rules.appearance,active:saved.initial_state,rulesEnabled:rules.enabled===true || rules.shade===true});
      }
    }catch{
      if(config.block_close_if_open && this.baseConfig===config){
        const status=this.shadowRoot.querySelector("output");
        if(status)status.textContent=translator(this._hass)("guardSave");
      }
    }
  }
  paintWindow(c){
    const frame=this.shadowRoot.querySelector(".shutter"),h=this._hass;
    if(!frame || !h)return;
    useColours(frame,c,h.themes?.darkMode ?? matchMedia("(prefers-color-scheme: dark)").matches);
    const image=frame.querySelector(".backdrop-image"),source=backgroundSource(c,h);
    if(image.dataset.source!==source){
      image.dataset.source=source;image.hidden=true;
      try{const url=new URL(source,document.baseURI);if(source && ["http:","https:"].includes(url.protocol)){
        image.onload=()=>{image.hidden=false;};image.onerror=()=>{image.hidden=true;};image.src=url.href;
      }else image.removeAttribute("src");}catch{image.removeAttribute("src");}
    }
    const animated=!!source && c.animate_background!==false;

    const scene=source?sceneFor(c,h):"";
    image.parentElement.dataset.scene=scene;
    const pane=image.parentElement;
    const weather=c.window_background==="weather"?h.states[weatherId(c,h)]?.state:"";
    pane.dataset.weather=weather||"";
    pane.dataset.motion=animated?"on":"off";
    pane.dataset.effect=({fog:"fog",hail:"hail","snowy-rainy":"sleet"})[weather]||scene;
  }
  applyAppearance(data){
    this.ruleActive=data.active;
    this.rulesEnabled=data.rulesEnabled ?? (data.active===true);
    this.showConflict(ownedState(this._hass,this.config.entity));
    const merged={...this.baseConfig,...data.appearance};
    const rootWeather=this.baseConfig.weather_entity ?? (typeof this.baseConfig.temperature==="string" && this.baseConfig.temperature.startsWith("weather.") ? this.baseConfig.temperature : undefined);
    if(rootWeather!==undefined)merged.weather_entity=rootWeather;
    if(typeof this.baseConfig.animate_background==="boolean")merged.animate_background=this.baseConfig.animate_background;
    this.config=this.displayConfig(merged);
    if(this.shadowRoot.querySelector("dialog")?.open){
      this.paintWindow({...this.config,...this.draftAppearance});
      return;
    }
    this.built=false;this.update();
  }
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
      if(entities.length>1 && c.show_group_controls!==false && c.show_buttons!==false){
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
    const c=this.config;
    if(c.invert_position) {
      if(service==="set_cover_position")data={...data,position:100-data.position};
      else service=({open_cover:"close_cover",close_cover:"open_cover"})[service] || service;
    }
    if(!permitsCoverCommand(c,this._hass.states,service,data.position)){
      status.textContent=translator(this._hass)("protect_window");this.paint(this.current);return;
    }
    this.feedback("light");
    try { await this._hass.callService("cover",service,{entity_id:this.config.entity,...data}); }
    catch { status.textContent = translator(this._hass)("error"); this.paint(this.current); }
  }
  build(t) {
    const root = this.shadowRoot;
    this.drag = null;
    const c=this.config;
    const presets=(c.show_presets??Array.isArray(c.presets))?presetSlots(c).filter(slot=>slot.enabled):[];
    const combined=c.show_buttons!==false && presets.length>0;
    root.innerHTML = `<style>${styles}</style><ha-card><main><header><div class="icon-reading"><ha-icon></ha-icon><bdi class="amount"></bdi></div><h2></h2><span class="window-status" hidden></span>
      <div class="menu-tools">${[["schedule","clock-outline"],["settings","cog-outline"]].map(([key,icon])=>`<button class="tool" data-menu="${key}" aria-label="${esc(t(key))}" title="${esc(t(key))}"><ha-icon aria-hidden="true" icon="mdi:${icon}"></ha-icon></button>`).join("")}</div></header>
      <div class="automation-conflict" role="status" hidden><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 21h20L12 3ZM12 10v4m0 3v.2"/></svg><span>${esc(t("automationConflict"))}</span>
        <button type="button" hidden title="${esc(t("enableAutomation"))}"></button>
        <small hidden>${esc(t("activationFailed"))}</small></div>
      <div class="stage"><div class="shutter" role="slider" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(t("position"))}"><div class="pane"><img class="backdrop-image" alt="" hidden><span class="weather-layer weather-back" aria-hidden="true"></span><span class="weather-layer weather-front" aria-hidden="true"></span></div><div class="roller-head"></div><div class="slats"></div></div></div><div class="extras"></div>
      <div class="state"></div><output role="status"></output><div class="controls">${[["open","chevron-up","open_cover"],["stop","stop","stop_cover"],["close","chevron-down","close_cover"]].map(([key,icon,svc])=>`<button data-svc="${svc}" title="${esc(t(key))}" aria-label="${esc(t(key))}"><ha-icon icon="mdi:${icon}"></ha-icon>${combined || c.labels===false?"":esc(t(key))}</button>`).join("")}</div></main></ha-card>
      <dialog><header><h2></h2><button class="tool" title="${esc(t("dismiss"))}" aria-label="${esc(t("dismiss"))}"><ha-icon icon="mdi:close"></ha-icon></button></header><div class="metrics"></div><section></section></dialog>`;
    root.querySelector(".automation-conflict button").onclick=()=>this.enableAutomation();
    const extras=root.querySelector(".extras");
    if(c.show_buttons!==false && (combined || ["left","right"].includes(c.buttons_position))){
      const stage=root.querySelector(".stage"),rail=document.createElement("div");
      rail.className="travel-rail";rail.append(...root.querySelectorAll("[data-svc]"));
      stage.prepend(rail);stage.classList.add("with-favorites");stage.dataset.rail=c.buttons_position==="right"?"right":"left";
    }
    if(presets.length){
      for(const preset of presets){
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
        const panel=document.createElement("modern-shutter-rule-form");section.append(panel);
        panel.displayConfig=this.config;
        panel.animationInDashboard=typeof this.baseConfig.animate_background==="boolean";
        let saved;
        panel.addEventListener("appearance-preview",event=>{
          this.draftAppearance=event.detail;
          this.paintWindow({...this.config,...event.detail});
        });
        panel.addEventListener("rules-saved",event=>{
          saved=event.detail;
          if(!dialog.open)this.applyAppearance(saved);
        });
        dialog.addEventListener("close",()=>{
          this.draftAppearance=null;
          if(saved)this.applyAppearance(saved);
          else this.paintWindow(this.config);
        },{once:true});
        panel.setup(this._hass,this.config.entity,view);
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
    root.querySelectorAll("[data-svc]").forEach(b=>b.hidden=c.show_buttons===false);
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
    if(this.isConnected && !this.hasAttribute("preview") && h.user?.is_admin && h.connection &&
      this.upgradeConnection!==h.connection && (c.entity || c.entities?.length)){
      this.upgradeConnection=h.connection;
      this.migration=upgradeOnce(h,translator(h),VERSION);
      this.migration?.then(({failed})=>{
        if(failed.length && this.isConnected && this.upgradeConnection===h.connection){
          this.upgradeWarning=translator(h)("upgradeFailed")+" "+failed.join(", ");
          this.showUpgradeWarning();
        }
      });
    }
    if(this.isConnected && !this.appearanceRequested && c.entity && !c.entities)this.loadAppearance(this.baseConfig);
    const lang = h.locale?.language || h.language;
    const t = translator(h);
    const redraw = !this.built || this.lang !== lang;
    this.dir=c.rtl===true || (c.rtl!==false && /^(ar|he|fa|ur)/.test(lang))?"rtl":"ltr";
    if(Array.isArray(c.entities) && c.entities.length){
      if(redraw)this.built=false;this.lang=lang;this.group(h,c,t);return;
    }
    if (redraw) { this.build(t); this.lang = lang; this.showUpgradeWarning(); }
    this.toggleAttribute("data-example",!c.entity);
    const state = h.states[c.entity], a = state?.attributes || {};
    const automation=ownedState(h,c.entity);
    this.showConflict(automation);
    const auto=automation || (this.ruleActive==null?undefined:{state:this.ruleActive?"on":"off"});
    const weatherId=c.weather_entity || (c.window_background==="weather" && Object.keys(h.states).find(id=>id.startsWith("weather.")));
    const weatherState=h.states[weatherId];
    const temperatureState=h.states[c.temperature] || (c.weather_temperature_metric ? weatherState : undefined);
    const watched = [state,auto,h.states[c.sunEntity],temperatureState,h.states[c.illuminance],h.states[c.window_sensor],h.states["sun.sun"],weatherState,h.themes?.darkMode];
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

    for (const [i,btn] of [...root.querySelectorAll("[data-svc]")].entries()){
      const feature=(c.invert_position?[2,8,1]:[1,8,2])[i];
      btn.disabled=!ready || !(caps & feature) || [this.current===100 && !moving,!moving,(this.current===0 && !moving)][i] || !permitsCoverCommand(c,h.states,["open_cover","stop_cover","close_cover"][c.invert_position?2-i:i]);
    }
    const type=coverType(c,a), frame=q(".shutter");frame.dataset.type=type;
    frame.dataset.grid=String(!!c.show_window_grid);
    frame.setAttribute("aria-orientation",type.startsWith("curtain")?"horizontal":"vertical");frame.title=t("position");
    frame.classList.toggle("moving",moving);this.paintWindow(this.draftAppearance?{...c,...this.draftAppearance}:c);
    q(".amount").hidden=c.show_percentage===false;
    q(".tilt").hidden=!(ready && (caps&128) && c.show_tilt!==false);
    q(".tilt").value=a.current_tilt_position??50;
    frame.style.setProperty("--tilt",String((a.current_tilt_position??50)/100));
    for(const btn of root.querySelectorAll("[data-preset]")){
      btn.disabled=!enabled || !permitsCoverCommand(c,h.states,"set_cover_position",c.invert_position?100-Number(btn.dataset.preset):Number(btn.dataset.preset));
      btn.setAttribute("aria-pressed",ready && this.current===+btn.dataset.preset);
    }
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
