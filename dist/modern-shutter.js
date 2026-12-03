// Modern Shutter v2.0.0 | MIT
(() => {
"use strict";
if (customElements.get("modern-shutter")) return;
const VERSION = "2.0.0";
const MESSAGES = {"de":{"0":"Aus","15":"15 Minuten","30":"30 Minuten","60":"1 Stunde","120":"2 Stunden","240":"4 Stunden","title":"Modern Shutter","description":"Rollläden bedienen und Fahrregeln direkt auf der Karte einstellen.","entity":"Rollladen","name":"Anzeigename","icon":"Symbol (mdi:…)","open":"Öffnen","stop":"Stopp","close":"Schließen","position":"Zielposition (%)","sunEntity":"Sonnenstand / Einstrahlung","temperature":"Temperatur","illuminance":"Beleuchtungsstärke","showAuto":"Automatikstatus anzeigen","configure":"Automatik konfigurieren","automatic":"Automatik","enabled":"Automatik aktiviert","active":"Aktiv","off":"Aus","time":"Zeit","angle":"Sonnenhöhe","lux":"Lux","hybrid":"Zeit + Sonnenstand","openMode":"Öffnen nach","closeMode":"Schließen nach","openModeSun":"Sonnenaufgang","closeModeSun":"Sonnenuntergang","days":"Wochentage","filters":"Bedingungen und Fahrpause","holiday":"An Feiertagen aussetzen","holidayEntity":"Feiertagssensor (ein = Feiertag)","presence":"Anwesenheit","always":"Immer","home":"Nur zuhause","away":"Nur abwesend","person":"Anwesenheitsentität","vacation":"Feriensperre (optional)","pause":"Pause nach manueller Fahrt","midnight":"Bis Mitternacht","shading":"Beschattung","shade":"Beschattung aktiviert","tempEntity":"Außentemperaturquelle","tempLimit":"Temperatur über (°C)","luxEntity":"Helligkeitssensor","luxLimit":"Beleuchtungsstärke über (lx)","altitude":"Sonnenhöhe über (°)","target":"Beschattungsposition (% offen)","admin":"Zum Bearbeiten der Fahrregeln sind Administratorrechte erforderlich.","apply":"Regeln in Home Assistant speichern","saved":"Regeln gespeichert.","loading":"Regeln werden geladen …","invalid":"Einstellung prüfen","schema":"Konfigurationsversion","conflict":"Konfiguration geändert oder inkompatibel. Karte neu laden und Regeln prüfen.","error":"Home Assistant konnte die Anfrage nicht abschließen.","managed":"Fahrregeln der Modern Shutter. In der Karte bearbeiten.","state_open":"Offen","state_closed":"Geschlossen","state_opening":"Öffnet","state_closing":"Schließt","state_unavailable":"Nicht verfügbar","state_unknown":"Unbekannt","day0":"Mo","day1":"Di","day2":"Mi","day3":"Do","day4":"Fr","day5":"Sa","day6":"So","openTime":"Uhrzeit","openClock":"Zeithelfer (optional, nur Uhrzeit)","openOffset":"Versatz (Minuten)","openSensor":"Luxsensor","openAngle":"Sonnenhöhe (°)","openLux":"Lux-Grenzwert","openAngleHelper":"Höhen-Grenzwerthelfer (optional)","openLuxHelper":"Lux-Grenzwerthelfer (optional)","closeTime":"Uhrzeit","closeClock":"Zeithelfer (optional, nur Uhrzeit)","closeOffset":"Versatz (Minuten)","closeSensor":"Luxsensor","closeAngle":"Sonnenhöhe (°)","closeLux":"Lux-Grenzwert","closeAngleHelper":"Höhen-Grenzwerthelfer (optional)","closeLuxHelper":"Lux-Grenzwerthelfer (optional)","shadeMode":"Beschattung nach","azimuth":"Sonnenposition und Außentemperatur","legacy":"Lux, Sonnenhöhe und Außentemperatur","azStart":"Azimut von (°)","azEnd":"Azimut bis einschließlich (°)","shadeExit":"Nach Verlassen des Sonnenbereichs","hold":"Position beibehalten","setExit":"Endposition anfahren","exitPosition":"Endposition (% offen)","markerConflict":"Statushelfer prüfen:","openModeReverseSun":"Sonnenuntergang","closeModeReverseSun":"Sonnenaufgang","schedule":"Fahrzeiten","settings":"Einstellungen","dismiss":"Fenster schließen","axes":"Sonnenkoordinaten","az":"Nur Azimut","el":"Nur Elevation","both":"Azimut und Elevation","elStart":"Minimale Elevation (°)","elEnd":"Maximale Elevation (°)","solar":"Sonnenposition","timeSolar":"Zeit + Sonnenposition","closeAxes":"Sonnenkoordinaten","openAxes":"Sonnenkoordinaten","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Hintergrundbild (Bild-URL oder /local/…)","previewLabel":"Vorschau","chooseCover":"Im Karteneditor einen Rollladen auswählen."},"en":{"0":"Off","15":"15 minutes","30":"30 minutes","60":"1 hour","120":"2 hours","240":"4 hours","title":"Modern Shutter","description":"Control shutters and edit schedules directly on the card.","entity":"Shutter","name":"Display name","icon":"Icon (mdi:…)","open":"Open","stop":"Stop","close":"Close","position":"Target position (%)","sunEntity":"Sun elevation / irradiance","temperature":"Temperature","illuminance":"Illuminance","showAuto":"Show automation status","configure":"Configure automation","automatic":"Automation","enabled":"Automation enabled","active":"Active","off":"Off","time":"Time","angle":"Solar elevation","lux":"Lux","hybrid":"Time + solar elevation","openMode":"Open by","closeMode":"Close by","openModeSun":"Sunrise","closeModeSun":"Sunset","days":"Weekdays","filters":"Conditions and manual override","holiday":"Skip holidays","holidayEntity":"Holiday sensor (on = holiday)","presence":"Presence","always":"Always","home":"Only at home","away":"Only away","person":"Presence entity","vacation":"Vacation lockout (optional)","pause":"Pause after manual operation","midnight":"Until midnight","shading":"Shading","shade":"Shading enabled","tempEntity":"Outdoor temperature source","tempLimit":"Temperature above (°C)","luxEntity":"Illuminance sensor","luxLimit":"Illuminance above (lx)","altitude":"Elevation above (°)","target":"Shading position (% open)","admin":"Administrator access is required to edit schedules.","apply":"Save rules to Home Assistant","saved":"Rules saved.","loading":"Loading rules…","invalid":"Check setting","schema":"Configuration version","conflict":"Configuration changed or incompatible. Reload the card and review the rules.","error":"Home Assistant could not complete the request.","managed":"Schedules managed by Modern Shutter. Edit on the card.","state_open":"Open","state_closed":"Closed","state_opening":"Opening","state_closing":"Closing","state_unavailable":"Unavailable","state_unknown":"Unknown","day0":"Mo","day1":"Tu","day2":"We","day3":"Th","day4":"Fr","day5":"Sa","day6":"Su","openTime":"Time","openClock":"Time helper (optional, time only)","openOffset":"Offset (minutes)","openSensor":"Illuminance sensor","openAngle":"Solar elevation (°)","openLux":"Lux threshold","openAngleHelper":"Elevation threshold helper (optional)","openLuxHelper":"Lux threshold helper (optional)","closeTime":"Time","closeClock":"Time helper (optional, time only)","closeOffset":"Offset (minutes)","closeSensor":"Illuminance sensor","closeAngle":"Solar elevation (°)","closeLux":"Lux threshold","closeAngleHelper":"Elevation threshold helper (optional)","closeLuxHelper":"Lux threshold helper (optional)","shadeMode":"Shade by","azimuth":"Solar position and outdoor temperature","legacy":"Lux, solar elevation and outdoor temperature","azStart":"Starting azimuth (°)","azEnd":"Ending azimuth, inclusive (°)","shadeExit":"After leaving the solar range","hold":"Keep position","setExit":"Move to end position","exitPosition":"End position (% open)","markerConflict":"Check shading state helper:","openModeReverseSun":"Sunset","closeModeReverseSun":"Sunrise","schedule":"Schedules","settings":"Settings","dismiss":"Close dialog","axes":"Solar coordinates","az":"Azimuth only","el":"Elevation only","both":"Azimuth and elevation","elStart":"Minimum elevation (°)","elEnd":"Maximum elevation (°)","solar":"Solar position","timeSolar":"Time + solar position","closeAxes":"Solar coordinates","openAxes":"Solar coordinates","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Background image (image URL or /local/…)","previewLabel":"Preview","chooseCover":"Select a shutter in the card editor."},"es":{"0":"Desactivado","15":"15 minutos","30":"30 minutos","60":"1 hora","120":"2 horas","240":"4 horas","description":"Controla las persianas y sus horarios desde la tarjeta.","entity":"Persiana","name":"Nombre visible","icon":"Icono","open":"Abrir","stop":"Parar","close":"Cerrar","position":"Posición deseada (%)","sunEntity":"Altura solar / irradiancia","temperature":"Temperatura","illuminance":"Iluminancia","showAuto":"Mostrar estado de automatización","configure":"Configurar automatización","automatic":"Automatización","enabled":"Automatización activada","active":"Activa","off":"Desactivado","time":"Hora","angle":"Altura solar","hybrid":"Hora + altura solar","openMode":"Criterio de apertura","closeMode":"Criterio de cierre","openModeSun":"Amanecer","closeModeSun":"Atardecer","days":"Días de la semana","filters":"Condiciones y pausa manual","holiday":"Omitir festivos","holidayEntity":"Sensor de festivos (activo = festivo)","presence":"Presencia","always":"Siempre","home":"Solo en casa","away":"Solo fuera","person":"Entidad de presencia","vacation":"Bloqueo por vacaciones (opcional)","pause":"Pausa tras el manejo manual","midnight":"Hasta medianoche","shading":"Protección solar","shade":"Protección solar activada","tempEntity":"Sensor de temperatura exterior","tempLimit":"Temperatura superior a (°C)","luxEntity":"Sensor de iluminancia","luxLimit":"Iluminancia superior a (lx)","altitude":"Altura solar superior a (°)","target":"Posición de sombra (% abierto)","admin":"Se necesitan permisos de administrador para editar las reglas.","apply":"Guardar reglas en Home Assistant","saved":"Reglas guardadas.","loading":"Cargando reglas…","invalid":"Revisa el ajuste","schema":"Versión de configuración","conflict":"La configuración ha cambiado. Recarga la tarjeta y revisa las reglas.","error":"Home Assistant no pudo completar la solicitud.","managed":"Reglas de Modern Shutter. Editar en la tarjeta.","state_open":"Abierta","state_closed":"Cerrada","state_opening":"Abriendo","state_closing":"Cerrando","state_unavailable":"No disponible","state_unknown":"Desconocido","openClock":"Ayudante de hora (opcional)","openOffset":"Desfase (minutos)","openAngle":"Altura solar (°)","openLux":"Umbral de lux","openAngleHelper":"Ayudante del umbral de altura (opcional)","openLuxHelper":"Ayudante del umbral de lux (opcional)","shadeMode":"Criterio de sombra","azimuth":"Posición solar + temperatura","legacy":"Lux, altura solar y temperatura","azStart":"Azimut inicial (°)","azEnd":"Azimut final (°)","shadeExit":"Al salir del rango solar","hold":"Mantener posición","setExit":"Ir a la posición final","exitPosition":"Posición final (% abierto)","markerConflict":"Comprueba el ayudante de estado","schedule":"Horarios","settings":"Ajustes","dismiss":"Cerrar ventana","axes":"Coordenadas solares","az":"Solo azimut","el":"Solo altura","both":"Azimut y altura","elStart":"Altura mínima (°)","elEnd":"Altura máxima (°)","solar":"Posición solar","timeSolar":"Hora + posición solar","title":"Modern Shutter","lux":"Lux","day0":"lun","day1":"mar","day2":"mié","day3":"jue","day4":"vie","day5":"sáb","day6":"dom","openTime":"Hora","openSensor":"Sensor de iluminancia","closeTime":"Hora","closeSensor":"Sensor de iluminancia","closeOffset":"Desfase (minutos)","closeLux":"Umbral de lux","closeClock":"Ayudante de hora (opcional)","closeAngle":"Altura solar (°)","closeAngleHelper":"Ayudante del umbral de altura (opcional)","closeLuxHelper":"Ayudante del umbral de lux (opcional)","openModeReverseSun":"Atardecer","closeModeReverseSun":"Amanecer","closeAxes":"Coordenadas solares","openAxes":"Coordenadas solares","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Imagen de fondo (URL o /local/…)","previewLabel":"Vista previa","chooseCover":"Selecciona una persiana en el editor."},"fr":{"0":"Désactivé","15":"15 minutes","30":"30 minutes","60":"1 heure","120":"2 heures","240":"4 heures","description":"Pilotez les volets et leurs horaires depuis la carte.","entity":"Volet","name":"Nom affiché","icon":"Icône","open":"Ouvrir","stop":"Arrêter","close":"Fermer","position":"Position cible (%)","sunEntity":"Hauteur solaire / éclairement énergétique","temperature":"Température","illuminance":"Éclairement","showAuto":"Afficher l’état de l’automatisation","configure":"Configurer l’automatisation","automatic":"Automatisation","enabled":"Automatisation activée","active":"Active","off":"Désactivé","time":"Heure","angle":"Hauteur solaire","hybrid":"Heure + hauteur solaire","openMode":"Critère d’ouverture","closeMode":"Critère de fermeture","openModeSun":"Lever du soleil","closeModeSun":"Coucher du soleil","days":"Jours de la semaine","filters":"Conditions et pause manuelle","holiday":"Ignorer les jours fériés","holidayEntity":"Capteur de jour férié (actif = férié)","presence":"Présence","always":"Toujours","home":"Seulement à domicile","away":"Seulement en absence","person":"Entité de présence","vacation":"Blocage vacances (facultatif)","pause":"Pause après commande manuelle","midnight":"Jusqu’à minuit","shading":"Protection solaire","shade":"Protection solaire activée","tempEntity":"Source de température extérieure","tempLimit":"Température supérieure à (°C)","luxEntity":"Capteur d’éclairement","luxLimit":"Éclairement supérieur à (lx)","altitude":"Hauteur solaire supérieure à (°)","target":"Position de protection (% ouvert)","admin":"La modification des règles requiert un compte administrateur.","apply":"Enregistrer les règles dans Home Assistant","saved":"Règles enregistrées.","loading":"Chargement des règles…","invalid":"Vérifiez le réglage","schema":"Version de configuration","conflict":"La configuration a changé. Rechargez la carte et vérifiez les règles.","error":"Home Assistant n’a pas pu traiter la demande.","managed":"Règles de Modern Shutter. Modifier sur la carte.","state_open":"Ouvert","state_closed":"Fermé","state_opening":"Ouverture","state_closing":"Fermeture","state_unavailable":"Indisponible","state_unknown":"Inconnu","openClock":"Assistant horaire (facultatif)","openOffset":"Décalage (minutes)","openAngle":"Hauteur solaire (°)","openLux":"Seuil en lux","openAngleHelper":"Assistant de seuil de hauteur (facultatif)","openLuxHelper":"Assistant de seuil en lux (facultatif)","shadeMode":"Critère de protection","azimuth":"Position solaire + température","legacy":"Lux, hauteur solaire et température","azStart":"Azimut initial (°)","azEnd":"Azimut final (°)","shadeExit":"À la sortie de la plage solaire","hold":"Conserver la position","setExit":"Atteindre la position finale","exitPosition":"Position finale (% ouvert)","markerConflict":"Vérifiez l’assistant d’état","schedule":"Horaires","settings":"Réglages","dismiss":"Fermer la fenêtre","axes":"Coordonnées solaires","az":"Azimut seul","el":"Hauteur seule","both":"Azimut et hauteur","elStart":"Hauteur minimale (°)","elEnd":"Hauteur maximale (°)","solar":"Position solaire","timeSolar":"Heure + position solaire","title":"Modern Shutter","lux":"Lux","day0":"lun.","day1":"mar.","day2":"mer.","day3":"jeu.","day4":"ven.","day5":"sam.","day6":"dim.","openTime":"Heure","openSensor":"Capteur d’éclairement","closeTime":"Heure","closeSensor":"Capteur d’éclairement","closeOffset":"Décalage (minutes)","closeLux":"Seuil en lux","closeClock":"Assistant horaire (facultatif)","closeAngle":"Hauteur solaire (°)","closeAngleHelper":"Assistant de seuil de hauteur (facultatif)","closeLuxHelper":"Assistant de seuil en lux (facultatif)","openModeReverseSun":"Coucher du soleil","closeModeReverseSun":"Lever du soleil","closeAxes":"Coordonnées solaires","openAxes":"Coordonnées solaires","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Image de fond (URL ou /local/…)","previewLabel":"Aperçu","chooseCover":"Sélectionnez un volet dans l’éditeur."},"nl":{"0":"Uit","15":"15 minuten","30":"30 minuten","60":"1 uur","120":"2 uur","240":"4 uur","description":"Bedien rolluiken en stel schema’s in op de kaart.","entity":"Rolluik","name":"Weergavenaam","icon":"Pictogram","open":"Openen","stop":"Stoppen","close":"Sluiten","position":"Doelpositie (%)","sunEntity":"Zonshoogte / instraling","temperature":"Temperatuur","illuminance":"Verlichtingssterkte","showAuto":"Automatiseringsstatus tonen","configure":"Automatisering instellen","automatic":"Automatisering","enabled":"Automatisering ingeschakeld","active":"Actief","off":"Uit","time":"Tijd","angle":"Zonshoogte","hybrid":"Tijd + zonshoogte","openMode":"Openen op basis van","closeMode":"Sluiten op basis van","openModeSun":"Zonsopgang","closeModeSun":"Zonsondergang","days":"Weekdagen","filters":"Voorwaarden en handmatige pauze","holiday":"Feestdagen overslaan","holidayEntity":"Feestdagsensor (aan = feestdag)","presence":"Aanwezigheid","always":"Altijd","home":"Alleen thuis","away":"Alleen afwezig","person":"Aanwezigheidsentiteit","vacation":"Vakantieblokkering (optioneel)","pause":"Pauze na handbediening","midnight":"Tot middernacht","shading":"Zonwering","shade":"Zonwering ingeschakeld","tempEntity":"Bron buitentemperatuur","tempLimit":"Temperatuur boven (°C)","luxEntity":"Lichtsensor","luxLimit":"Verlichtingssterkte boven (lx)","altitude":"Zonshoogte boven (°)","target":"Zonweringsstand (% open)","admin":"Voor het wijzigen van regels zijn beheerdersrechten nodig.","apply":"Regels opslaan in Home Assistant","saved":"Regels opgeslagen.","loading":"Regels laden…","invalid":"Controleer de instelling","schema":"Configuratieversie","conflict":"Configuratie gewijzigd. Herlaad de kaart en controleer de regels.","error":"Home Assistant kon het verzoek niet uitvoeren.","managed":"Regels van Modern Shutter. Bewerk ze op de kaart.","state_open":"Open","state_closed":"Gesloten","state_opening":"Opent","state_closing":"Sluit","state_unavailable":"Niet beschikbaar","state_unknown":"Onbekend","openClock":"Tijdhelper (optioneel)","openOffset":"Verschuiving (minuten)","openAngle":"Zonshoogte (°)","openLux":"Luxdrempel","openAngleHelper":"Helper voor hoogte­drempel (optioneel)","openLuxHelper":"Helper voor luxdrempel (optioneel)","shadeMode":"Zonwering op basis van","azimuth":"Zonnestand + temperatuur","legacy":"Lux, zonshoogte en temperatuur","azStart":"Beginazimut (°)","azEnd":"Eindazimut (°)","shadeExit":"Bij verlaten zonnebereik","hold":"Positie behouden","setExit":"Naar eindpositie","exitPosition":"Eindpositie (% open)","markerConflict":"Controleer de statushelper","schedule":"Rijtijden","settings":"Instellingen","dismiss":"Venster sluiten","axes":"Zonnecoördinaten","az":"Alleen azimut","el":"Alleen hoogte","both":"Azimut en hoogte","elStart":"Minimumhoogte (°)","elEnd":"Maximumhoogte (°)","solar":"Zonnestand","timeSolar":"Tijd + zonnestand","title":"Modern Shutter","lux":"Lux","day0":"ma","day1":"di","day2":"wo","day3":"do","day4":"vr","day5":"za","day6":"zo","openTime":"Tijd","openSensor":"Lichtsensor","closeTime":"Tijd","closeSensor":"Lichtsensor","closeOffset":"Verschuiving (minuten)","closeLux":"Luxdrempel","closeClock":"Tijdhelper (optioneel)","closeAngle":"Zonshoogte (°)","closeAngleHelper":"Helper voor hoogte­drempel (optioneel)","closeLuxHelper":"Helper voor luxdrempel (optioneel)","openModeReverseSun":"Zonsondergang","closeModeReverseSun":"Zonsopgang","closeAxes":"Zonnecoördinaten","openAxes":"Zonnecoördinaten","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Achtergrondafbeelding (URL of /local/…)","previewLabel":"Voorbeeld","chooseCover":"Selecteer een rolluik in de kaarteditor."},"pl":{"0":"Wyłączone","15":"15 minut","30":"30 minut","60":"1 godzina","120":"2 godziny","240":"4 godziny","description":"Steruj roletami i ustawiaj harmonogramy na karcie.","entity":"Roleta","name":"Wyświetlana nazwa","icon":"Ikona","open":"Otwórz","stop":"Zatrzymaj","close":"Zamknij","position":"Pozycja docelowa (%)","sunEntity":"Wysokość słońca / natężenie promieniowania","temperature":"Temperatura","illuminance":"Natężenie oświetlenia","showAuto":"Pokaż stan automatyki","configure":"Ustaw automatykę","automatic":"Automatyka","enabled":"Automatyka włączona","active":"Aktywna","off":"Wyłączone","time":"Czas","angle":"Wysokość słońca","hybrid":"Godzina + wysokość słońca","openMode":"Warunek otwierania","closeMode":"Warunek zamykania","openModeSun":"Wschód słońca","closeModeSun":"Zachód słońca","days":"Dni tygodnia","filters":"Warunki i pauza po ruchu ręcznym","holiday":"Pomiń święta","holidayEntity":"Czujnik święta (wł. = święto)","presence":"Obecność","always":"Zawsze","home":"Tylko w domu","away":"Tylko poza domem","person":"Encja obecności","vacation":"Blokada urlopowa (opcjonalna)","pause":"Pauza po ręcznym sterowaniu","midnight":"Do północy","shading":"Zacienianie","shade":"Zacienianie włączone","tempEntity":"Źródło temperatury zewnętrznej","tempLimit":"Temperatura powyżej (°C)","luxEntity":"Czujnik natężenia oświetlenia","luxLimit":"Natężenie powyżej (lx)","altitude":"Wysokość słońca powyżej (°)","target":"Pozycja zacienienia (% otwarcia)","admin":"Zmiana reguł wymaga uprawnień administratora.","apply":"Zapisz reguły w Home Assistant","saved":"Zapisano reguły.","loading":"Wczytywanie reguł…","invalid":"Sprawdź ustawienie","schema":"Wersja konfiguracji","conflict":"Konfiguracja uległa zmianie. Odśwież kartę i sprawdź reguły.","error":"Home Assistant nie wykonał żądania.","managed":"Reguły Modern Shutter. Edytuj na karcie.","state_open":"Otwarta","state_closed":"Zamknięta","state_opening":"Otwieranie","state_closing":"Zamykanie","state_unavailable":"Niedostępna","state_unknown":"Nieznany","openClock":"Pomocnik czasu (opcjonalny)","openOffset":"Przesunięcie (minuty)","openAngle":"Wysokość słońca (°)","openLux":"Próg oświetlenia","openAngleHelper":"Pomocnik progu wysokości (opcjonalny)","openLuxHelper":"Pomocnik progu światła (opcjonalny)","shadeMode":"Warunek zacieniania","azimuth":"Położenie słońca + temperatura","legacy":"Luksy, wysokość słońca i temperatura","azStart":"Azymut początkowy (°)","azEnd":"Azymut końcowy (°)","shadeExit":"Po wyjściu z zakresu","hold":"Zachowaj pozycję","setExit":"Jedź do pozycji końcowej","exitPosition":"Pozycja końcowa (% otwarcia)","markerConflict":"Sprawdź pomocnik stanu","schedule":"Harmonogram","settings":"Ustawienia","dismiss":"Zamknij okno","axes":"Współrzędne słońca","az":"Tylko azymut","el":"Tylko wysokość","both":"Azymut i wysokość","elStart":"Wysokość minimalna (°)","elEnd":"Wysokość maksymalna (°)","solar":"Położenie słońca","timeSolar":"Godzina + położenie słońca","title":"Modern Shutter","lux":"Lux","day0":"pon.","day1":"wt.","day2":"śr.","day3":"czw.","day4":"pt.","day5":"sob.","day6":"niedz.","openTime":"Godzina","openSensor":"Czujnik natężenia oświetlenia","closeTime":"Godzina","closeSensor":"Czujnik natężenia oświetlenia","closeOffset":"Przesunięcie (minuty)","closeLux":"Próg oświetlenia","closeClock":"Pomocnik czasu (opcjonalny)","closeAngle":"Wysokość słońca (°)","closeAngleHelper":"Pomocnik progu wysokości (opcjonalny)","closeLuxHelper":"Pomocnik progu światła (opcjonalny)","openModeReverseSun":"Zachód słońca","closeModeReverseSun":"Wschód słońca","closeAxes":"Współrzędne słońca","openAxes":"Współrzędne słońca","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Obraz tła (URL lub /local/…)","previewLabel":"Podgląd","chooseCover":"Wybierz roletę w edytorze karty."},"ru":{"0":"Выкл.","15":"15 минут","30":"30 минут","60":"1 час","120":"2 часа","240":"4 часа","description":"Управление роллетами и расписаниями на карточке.","entity":"Роллета","name":"Отображаемое имя","icon":"Значок","open":"Открыть","stop":"Стоп","close":"Закрыть","position":"Целевое положение (%)","sunEntity":"Высота солнца / облучённость","temperature":"Температура","illuminance":"Освещённость","showAuto":"Показывать состояние автоматики","configure":"Настроить автоматику","automatic":"Автоматика","enabled":"Автоматика включена","active":"Активна","off":"Выкл.","time":"Время","angle":"Высота солнца","hybrid":"Время + высота солнца","openMode":"Условие открытия","closeMode":"Условие закрытия","openModeSun":"Восход","closeModeSun":"Закат","days":"Дни недели","filters":"Условия и ручное управление","holiday":"Пропускать праздники","holidayEntity":"Датчик праздников (вкл. = праздник)","presence":"Присутствие","always":"Всегда","home":"Только дома","away":"Только вне дома","person":"Объект присутствия","vacation":"Блокировка на отпуск (необязательно)","pause":"Пауза после ручного управления","midnight":"До полуночи","shading":"Затенение","shade":"Затенение включено","tempEntity":"Источник наружной температуры","tempLimit":"Температура выше (°C)","luxEntity":"Датчик освещённости","luxLimit":"Освещённость выше (лк)","altitude":"Высота солнца выше (°)","target":"Положение затенения (% открытия)","admin":"Для изменения правил нужны права администратора.","apply":"Сохранить правила в Home Assistant","saved":"Правила сохранены.","loading":"Загрузка правил…","invalid":"Проверьте настройку","schema":"Версия конфигурации","conflict":"Конфигурация изменилась. Обновите карточку и проверьте правила.","error":"Home Assistant не смог выполнить запрос.","managed":"Правила Modern Shutter. Настраиваются в карточке.","state_open":"Открыто","state_closed":"Закрыто","state_opening":"Открывается","state_closing":"Закрывается","state_unavailable":"Недоступно","state_unknown":"Неизвестно","openClock":"Помощник времени (необязательно)","openOffset":"Смещение (минуты)","openAngle":"Высота солнца (°)","openLux":"Порог освещённости","openAngleHelper":"Помощник порога высоты (необязательно)","openLuxHelper":"Помощник порога освещённости (необязательно)","shadeMode":"Условие затенения","azimuth":"Положение солнца + температура","legacy":"Освещённость, высота солнца и температура","azStart":"Начальный азимут (°)","azEnd":"Конечный азимут (°)","shadeExit":"После выхода из диапазона","hold":"Сохранить положение","setExit":"Перейти в конечное положение","exitPosition":"Конечное положение (% открытия)","markerConflict":"Проверьте помощник состояния","schedule":"Расписание","settings":"Настройки","dismiss":"Закрыть окно","axes":"Координаты солнца","az":"Только азимут","el":"Только высота","both":"Азимут и высота","elStart":"Минимальная высота (°)","elEnd":"Максимальная высота (°)","solar":"Положение солнца","timeSolar":"Время + положение солнца","title":"Modern Shutter","lux":"Lux","day0":"пн","day1":"вт","day2":"ср","day3":"чт","day4":"пт","day5":"сб","day6":"вс","openTime":"Время","openSensor":"Датчик освещённости","closeTime":"Время","closeSensor":"Датчик освещённости","closeOffset":"Смещение (минуты)","closeLux":"Порог освещённости","closeClock":"Помощник времени (необязательно)","closeAngle":"Высота солнца (°)","closeAngleHelper":"Помощник порога высоты (необязательно)","closeLuxHelper":"Помощник порога освещённости (необязательно)","openModeReverseSun":"Закат","closeModeReverseSun":"Восход","closeAxes":"Координаты солнца","openAxes":"Координаты солнца","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Фоновое изображение (URL или /local/…)","previewLabel":"Предпросмотр","chooseCover":"Выберите роллету в редакторе карточки."},"tr":{"0":"Kapalı","15":"15 dakika","30":"30 dakika","60":"1 saat","120":"2 saat","240":"4 saat","description":"Panjurları ve zamanlamayı karttan yönetin.","entity":"Panjur","name":"Görünen ad","icon":"Simge","open":"Aç","stop":"Durdur","close":"Kapat","position":"Hedef konum (%)","sunEntity":"Güneş yüksekliği / ışınım","temperature":"Sıcaklık","illuminance":"Aydınlık düzeyi","showAuto":"Otomasyon durumunu göster","configure":"Otomasyonu yapılandır","automatic":"Otomasyon","enabled":"Otomasyon etkin","active":"Etkin","off":"Kapalı","time":"Saat","angle":"Güneş yüksekliği","hybrid":"Saat + güneş yüksekliği","openMode":"Açılma koşulu","closeMode":"Kapanma koşulu","openModeSun":"Gün doğumu","closeModeSun":"Gün batımı","days":"Haftanın günleri","filters":"Koşullar ve elle kullanım molası","holiday":"Tatil günlerini atla","holidayEntity":"Tatil sensörü (açık = tatil)","presence":"Evde olma durumu","always":"Her zaman","home":"Yalnız evdeyken","away":"Yalnız ev dışındayken","person":"Varlık algılama öğesi","vacation":"Tatil kilidi (isteğe bağlı)","pause":"Elle kullanımdan sonra bekleme","midnight":"Gece yarısına kadar","shading":"Gölgeleme","shade":"Gölgeleme etkin","tempEntity":"Dış sıcaklık kaynağı","tempLimit":"Sıcaklık eşiği, üstü (°C)","luxEntity":"Aydınlık sensörü","luxLimit":"Aydınlık eşiği, üstü (lx)","altitude":"Güneş yüksekliği eşiği, üstü (°)","target":"Gölgeleme konumu (% açık)","admin":"Kuralları düzenlemek için yönetici yetkisi gerekir.","apply":"Kuralları Home Assistant’a kaydet","saved":"Kurallar kaydedildi.","loading":"Kurallar yükleniyor…","invalid":"Ayarı kontrol edin","schema":"Yapılandırma sürümü","conflict":"Yapılandırma değişti. Kartı yenileyip kuralları kontrol edin.","error":"Home Assistant isteği tamamlayamadı.","managed":"Modern Shutter kuralları. Karttan düzenleyin.","state_open":"Açık","state_closed":"Kapalı","state_opening":"Açılıyor","state_closing":"Kapanıyor","state_unavailable":"Kullanılamıyor","state_unknown":"Bilinmiyor","openClock":"Saat yardımcısı (isteğe bağlı)","openOffset":"Zaman farkı (dakika)","openAngle":"Güneş yüksekliği (°)","openLux":"Lüks eşiği","openAngleHelper":"Yükseklik eşiği yardımcısı (isteğe bağlı)","openLuxHelper":"Lüks eşiği yardımcısı (isteğe bağlı)","shadeMode":"Gölgeleme koşulu","azimuth":"Güneş konumu + sıcaklık","legacy":"Lüks, güneş yüksekliği ve sıcaklık","azStart":"Başlangıç azimutu (°)","azEnd":"Bitiş azimutu (°)","shadeExit":"Güneş aralıktan çıkınca","hold":"Konumu koru","setExit":"Son konuma git","exitPosition":"Son konum (% açık)","markerConflict":"Durum yardımcısını kontrol edin","schedule":"Zamanlama","settings":"Ayarlar","dismiss":"Pencereyi kapat","axes":"Güneş koordinatları","az":"Yalnız azimut","el":"Yalnız yükseklik","both":"Azimut ve yükseklik","elStart":"En düşük yükseklik (°)","elEnd":"En yüksek yükseklik (°)","solar":"Güneş konumu","timeSolar":"Saat + güneş konumu","title":"Modern Shutter","lux":"Lux","day0":"Pzt","day1":"Sal","day2":"Çar","day3":"Per","day4":"Cum","day5":"Cmt","day6":"Paz","openTime":"Saat","openSensor":"Aydınlık sensörü","closeTime":"Saat","closeSensor":"Aydınlık sensörü","closeOffset":"Zaman farkı (dakika)","closeLux":"Lüks eşiği","closeClock":"Saat yardımcısı (isteğe bağlı)","closeAngle":"Güneş yüksekliği (°)","closeAngleHelper":"Yükseklik eşiği yardımcısı (isteğe bağlı)","closeLuxHelper":"Lüks eşiği yardımcısı (isteğe bağlı)","openModeReverseSun":"Gün batımı","closeModeReverseSun":"Gün doğumu","closeAxes":"Güneş koordinatları","openAxes":"Güneş koordinatları","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"Arka plan resmi (URL veya /local/…)","previewLabel":"Önizleme","chooseCover":"Kart düzenleyicisinden bir panjur seçin."},"ar":{"0":"معطّل","15":"15 دقيقة","30":"30 دقيقة","60":"ساعة","120":"ساعتان","240":"4 ساعات","description":"تحكّم في الستائر ومواعيدها من البطاقة.","entity":"الستارة","name":"اسم العرض","icon":"الأيقونة","open":"فتح","stop":"إيقاف","close":"إغلاق","position":"الموضع المطلوب (%)","sunEntity":"ارتفاع الشمس / الإشعاع","temperature":"درجة الحرارة","illuminance":"شدة الإضاءة","showAuto":"عرض حالة الأتمتة","configure":"إعداد الأتمتة","automatic":"الأتمتة","enabled":"الأتمتة مفعّلة","active":"نشطة","off":"معطّل","time":"الوقت","angle":"ارتفاع الشمس","hybrid":"الوقت وارتفاع الشمس","openMode":"شرط الفتح","closeMode":"شرط الإغلاق","openModeSun":"شروق الشمس","closeModeSun":"غروب الشمس","days":"أيام الأسبوع","filters":"الشروط والإيقاف اليدوي المؤقت","holiday":"تجاوز أيام العطلات","holidayEntity":"مستشعر العطلات (مفعّل = عطلة)","presence":"التواجد","always":"دائمًا","home":"عند التواجد فقط","away":"عند الغياب فقط","person":"كيان التواجد","vacation":"قفل الإجازة (اختياري)","pause":"مدة التوقف بعد التحريك اليدوي","midnight":"حتى منتصف الليل","shading":"التظليل","shade":"التظليل مفعّل","tempEntity":"مصدر درجة الحرارة الخارجية","tempLimit":"درجة الحرارة أعلى من (°C)","luxEntity":"مستشعر شدة الإضاءة","luxLimit":"شدة الإضاءة أعلى من (لوكس)","altitude":"ارتفاع الشمس أعلى من (°)","target":"موضع التظليل (% فتح)","admin":"يتطلب تعديل القواعد صلاحيات المسؤول.","apply":"حفظ القواعد في Home Assistant","saved":"تم حفظ القواعد.","loading":"جارٍ تحميل القواعد…","invalid":"تحقق من الإعداد","schema":"إصدار الإعدادات","conflict":"تغيّر الإعداد. أعد تحميل البطاقة وراجع القواعد.","error":"تعذّر على Home Assistant إكمال الطلب.","managed":"قواعد Modern Shutter. يمكن تعديلها من البطاقة.","state_open":"مفتوحة","state_closed":"مغلقة","state_opening":"قيد الفتح","state_closing":"قيد الإغلاق","state_unavailable":"غير متاحة","state_unknown":"غير معروف","openClock":"مساعد الوقت (اختياري)","openOffset":"الإزاحة (دقائق)","openAngle":"ارتفاع الشمس (°)","openLux":"عتبة الإضاءة","openAngleHelper":"مساعد عتبة الارتفاع (اختياري)","openLuxHelper":"مساعد عتبة الإضاءة (اختياري)","shadeMode":"شرط التظليل","azimuth":"موضع الشمس ودرجة الحرارة","legacy":"الإضاءة وارتفاع الشمس ودرجة الحرارة","azStart":"بداية السمت (°)","azEnd":"نهاية السمت (°)","shadeExit":"بعد مغادرة نطاق الشمس","hold":"إبقاء الموضع","setExit":"الانتقال إلى الموضع النهائي","exitPosition":"الموضع النهائي (% فتح)","markerConflict":"تحقق من مساعد الحالة","schedule":"المواعيد","settings":"الإعدادات","dismiss":"إغلاق النافذة","axes":"إحداثيات الشمس","az":"السمت فقط","el":"الارتفاع فقط","both":"السمت والارتفاع","elStart":"أدنى ارتفاع (°)","elEnd":"أقصى ارتفاع (°)","solar":"موضع الشمس","timeSolar":"الوقت وموضع الشمس","title":"Modern Shutter","lux":"Lux","day0":"الاثنين","day1":"الثلاثاء","day2":"الأربعاء","day3":"الخميس","day4":"الجمعة","day5":"السبت","day6":"الأحد","openTime":"الوقت","openSensor":"مستشعر شدة الإضاءة","closeTime":"الوقت","closeSensor":"مستشعر شدة الإضاءة","closeOffset":"الإزاحة (دقائق)","closeLux":"عتبة الإضاءة","closeClock":"مساعد الوقت (اختياري)","closeAngle":"ارتفاع الشمس (°)","closeAngleHelper":"مساعد عتبة الارتفاع (اختياري)","closeLuxHelper":"مساعد عتبة الإضاءة (اختياري)","openModeReverseSun":"غروب الشمس","closeModeReverseSun":"شروق الشمس","closeAxes":"إحداثيات الشمس","openAxes":"إحداثيات الشمس","markerName":"MSC Shade","automationName":"Modern Shutter","backgroundImage":"صورة الخلفية (رابط أو /local/…)","previewLabel":"معاينة","chooseCover":"اختر الستارة في محرر البطاقة."}};
const solarDefaults = {axes:"az",azStart:140,azEnd:240,elStart:15,elEnd:45};
const defaults = {
  ...Object.fromEntries(["open","close"].flatMap(side=>Object.entries(solarDefaults).map(([k,v])=>[side+k[0].toUpperCase()+k.slice(1),v]))),
  ...solarDefaults,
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
const tracksShading = rules => rules.shade && rules.shadeMode === "azimuth" && rules.shadeExit === "position";
const markerId = cover => "input_boolean.msc_shade_" + cover.split(".")[1];
const automationId = cover => "msc_v1_" + cover.split(".")[1];
const ownedState = (hass, cover) => Object.values(hass.states).find(s =>
  s.entity_id.startsWith("automation.") && s.attributes.id === automationId(cover));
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
  const gate = [r.enabled ? "true" : "false", "has_value(" + c + ")", "now().weekday() in [" + r.days.join(",") + "]"];
  if (r.holiday) gate.push("is_state(" + entity(r.holidayEntity, ["binary_sensor"], "holidayEntity") + ", 'off')");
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
    const temp = entity(r.tempEntity,["sensor","weather"],"tempEntity");
    const weather = r.tempEntity.startsWith("weather.");
    const raw = weather ? "state_attr("+temp+",'temperature')" : "states("+temp+")";
    const unit = "state_attr("+temp+",'"+(weather?"temperature_unit":"unit_of_measurement")+"')";
    const value = "(("+raw+"|float(0) - 32) * 5/9 if "+unit+" == '°F' else "+raw+")";
    const conditions = ["has_value("+temp+")","is_number("+raw+")", compare(value,">",number(r.tempLimit,-80,80,"tempLimit"))];
    requireValue(["azimuth","legacy"].includes(r.shadeMode), "shadeMode");
    let outside;
    if (r.shadeMode === "legacy") {
      conditions.push(compare("states("+entity(r.luxEntity,["sensor"],"luxEntity")+")",">",number(r.luxLimit,0,1000000,"luxLimit")),
        compare(solar,">",number(r.altitude,-12,90,"altitude")));
    } else {
      requireValue(["hold","position"].includes(r.shadeExit), "shadeExit");
      const range = solarRange();
      conditions.push(range.entry);
      outside = range.exit;
    }
    const shadeCondition = conditions.join(" and ");
    triggers.push({trigger:"template",value_template:template(shadeCondition),id:"shade"});
    const target = number(r.target,0,100,"target");
    requireValue(Number.isInteger(target),"target");
    addChoice("shade", [shadeCondition,...(tracked ? ["is_state('"+marker+"','off')"] : [])], "set_cover_position", {position:target});
    if (tracked) {
      choices.at(-1).sequence.push(mark(true));
      const position = number(r.exitPosition,0,100,"exitPosition");
      requireValue(Number.isInteger(position),"exitPosition");
      const pendingOutside = "is_state('"+marker+"','on') and has_value("+c+") and "+outside;
      for (const trigger of [{trigger:"template",value_template:template(pendingOutside)}, {trigger:"homeassistant",event:"start"}]) {
        triggers.push({...trigger,id:"shade_end"});
      }
      exitAllowed = "(trigger.id == 'shade_end' and "+pendingOutside+")";
      choices.push({conditions:template(exitAllowed),sequence:[
        {if:[{condition:"template",value_template:template(gate.join(" and "))}],
          then:[{action:"cover.set_cover_position",target:{entity_id:cover},data:{position}}]},
        mark(false)
      ]});
    }
  }
  requireValue(["0","15","30","60","120","240","midnight"].includes(r.pause), "pause");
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
    " and not (" + manual + ") and this.attributes.current == 0 and trigger.id not in ['idle','shade_end'])";
  return {alias:t("automationName")+" · "+cover, description:t("managed"),mode:"restart",initial_state:r.enabled,variables:{msc_schema:1,msc_cover:cover,msc_rules:r},
    triggers, conditions:[{condition:"template",value_template:template(allowed)}], actions:choices.length?[{choose:choices}]:[{stop:t("off")}]};
}

const styles = `
:host{display:block;color:var(--primary-text-color,#22352f);font:inherit;--accent:var(--msc-accent,#488a73);--line:color-mix(in srgb,currentColor 14%,transparent);--wash:color-mix(in srgb,currentColor 5%,transparent)}
*{box-sizing:border-box}ha-card{display:block;overflow:hidden;position:relative;border:1px solid var(--line);border-radius:26px;
background:radial-gradient(ellipse at 95% 0%,color-mix(in srgb,var(--accent) 22%,transparent),transparent 63%),linear-gradient(135deg,#ffffff12,transparent),color-mix(in srgb,var(--ha-card-background,var(--card-background-color,#f5f9f6)) 83%,transparent);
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
  background:linear-gradient(125deg,#76958e33,#d7e8e44a 52%,#657e7826);
  box-shadow:inset 2px 0 2px #20343055,inset -2px 0 2px #20343044,0 6px 12px #20363226}
.roller-head{position:absolute;z-index:3;inset:-9px -8px auto;height:clamp(12px,4cqw,19px);border:1px solid #939f9e;border-radius:3px 3px 4px 4px;
  background:linear-gradient(#fbfcfc,#e6ebeb 48%,#b4bdbd 73%,#e0e5e5 82%,#879393);box-shadow:0 2px 3px #16252544}
.slats{position:absolute;z-index:1;inset:0 0 auto;height:calc(100% - var(--opening,50%));min-height:4px;
  background:repeating-linear-gradient(0deg,#869592 0 1px,#c3cecb 1px 5px,#e6eceb 6px 7px);border-bottom:3px solid #8e9b99;box-shadow:0 2px 4px #20332f38}
.icon-reading{display:grid;justify-items:center;align-content:center;gap:2px;flex:0 0 auto;min-width:42px}.icon-reading ha-icon{display:block}.amount{display:inline-flex;align-items:center;justify-content:center;min-height:17px;padding:1px 5px;border-radius:999px;background:color-mix(in srgb,var(--card-background-color,#f8fffb) 86%,transparent);font-size:.68rem;line-height:1;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}.amount:empty,.state:empty{display:none}.state{margin:0 0 8px}.shutter[aria-disabled=true]{cursor:default}
button,.editor-panels summary{border:1px solid color-mix(in srgb,currentColor 16%,transparent);border-top-color:#ffffff69;
  background:linear-gradient(155deg,#ffffff38,transparent 58%),color-mix(in srgb,var(--accent) 10%,transparent);
  -webkit-backdrop-filter:blur(10px) saturate(135%);backdrop-filter:blur(10px) saturate(135%);
  box-shadow:inset 0 1px 0 #ffffff66,inset 0 -1px 0 #152b2114,0 3px 8px #13281e16}
.controls{flex-wrap:wrap;align-items:stretch}.controls .menu-tools{align-self:stretch}.controls .menu-tools .tool{display:grid;place-items:center;width:42px;height:42px;min-height:42px;padding:0;align-self:end}
.editor-panels details{border:0;padding:0;margin:8px 0}.editor-panels summary{border-radius:12px;padding:0 12px}
@container(max-width:450px){.controls>[data-svc]{flex:1 1 26%}.controls .menu-tools{flex:1 0 100%;justify-content:flex-end;margin:0}}
@container(max-width:250px){main{padding:10px}.controls{gap:4px}.controls button{font-size:.7rem;overflow-wrap:anywhere}.shutter{width:80%}}
dialog{box-sizing:border-box;width:min(92vw,480px);max-height:82dvh;margin:auto;padding:16px;border:1px solid var(--line);border-radius:22px;color:inherit;background:color-mix(in srgb,var(--card-background-color,#edf6f1) 92%,transparent);backdrop-filter:blur(16px);box-shadow:0 18px 60px #10281f40}dialog::backdrop{background:#10241d66;backdrop-filter:blur(3px)}dialog .metrics{margin-bottom:8px}dialog header{justify-content:space-between}
.range-pair{margin:12px 0;font-size:.88rem}.range-track{position:relative;height:34px;direction:ltr;margin:0 8px}.range-track:before{content:"";position:absolute;inset:15px 0 auto;height:4px;border-radius:4px;background:var(--line)}.range-track input{position:absolute;inset:0;width:100%;margin:0;appearance:none;background:transparent;pointer-events:none}.range-track input::-webkit-slider-thumb{appearance:none;pointer-events:auto;background:var(--accent);width:20px;height:20px;border-radius:50%;border:2px solid Canvas;cursor:grab}.range-track input::-moz-range-thumb{pointer-events:auto;background:var(--accent);width:18px;height:18px;border-radius:50%;border:2px solid Canvas;cursor:grab}.range-track input:focus{z-index:1}.field bdi{float:inline-end;font-variant-numeric:tabular-nums}
`;

// Shared accessible controls for the dashboard and visual editor.
function field(hass, parent, model, key, spec, onChange) {
  const t = translator(hass);
  const label = document.createElement("label");
  label.className = "field";
  const caption = document.createElement("span");
  caption.textContent = t(key);
  label.append(caption);
  const [kind, ...args] = spec;
  if (["number","time","steps"].includes(kind)) {
    const input = document.createElement("input"), readout = document.createElement("bdi");
    input.type = "range"; input.setAttribute("aria-label",t(key));
    let decode;
    if (kind === "time") {
      const [hours,minutes] = model[key].split(":").map(Number);
      input.min=0; input.max=1439; input.value=hours*60+minutes;
      decode=n=>[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,"0")).join(":");
    } else if (kind === "steps") {
      input.min=0; input.max=args.length-1; input.value=args.indexOf(model[key]); decode=n=>args[n];
    } else {
      [input.min,input.max,input.step]=args; input.value=model[key]; decode=n=>n;
    }
    const update=()=>{const v=decode(input.valueAsNumber);readout.textContent=kind==="steps"?t(v):v;input.setAttribute("aria-valuetext",readout.textContent);};
    update(); input.oninput=update;input.onchange=()=>{update();onChange(key,decode(input.valueAsNumber));};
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
    const el=document.createElement("input");el.type="range";el.min=axis==="az"?0:-90;el.max=axis==="az"?360:90;el.step=0.1;el.value=rules[key];
    el.setAttribute("aria-label",t(axis+(i?"End":"Start")));track.append(el);return el;
  });
  const refresh=()=>{
    caption.textContent=keys.map((key,i)=>t(axis+(i?"End":"Start"))+" "+rules[key]+"°").join("  ·  ");
    const [a,b]=handles.map(h=>h.valueAsNumber);
    handles[1].setCustomValidity((axis==="az"?a%360===b%360:a>=b)?t("invalid"):"");
    handles.forEach((h,i)=>h.setAttribute("aria-valuetext",rules[keys[i]]+"°"));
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
      this.rules = normalizeRules(this.original?.variables?.msc_rules);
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
      r[k] = v;
      form.querySelector("output").textContent = "";
      if (["axes","openAxes","closeAxes","openMode","closeMode","shade","shadeMode","shadeExit","presence","holiday"].includes(k)) this.draw();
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
      button.type = "button"; button.textContent = t("day"+i);
      button.setAttribute("aria-pressed",r.days.includes(i));
      button.onclick = () => {
        r.days = r.days.includes(i) ? r.days.filter(d=>d!==i) : [...r.days,i].sort();
        button.setAttribute("aria-pressed",r.days.includes(i));
      };
      days.append(button);
    }
    group.append(days);
    }
    if(this.view !== "schedule") {
    section("filters");
    add("holiday","checkbox");
    if (r.holiday) add("holidayEntity","entity","binary_sensor");
    add("presence","select","always","home","away");
    if (r.presence !== "always") add("person","entity","person","group","binary_sensor");
    add("vacation","entity","input_boolean","binary_sensor");
    add("pause","steps","0","15","30","60","120","240","midnight");
    section("shading");
    add("shade","checkbox");
    if (r.shade) {
      add("shadeMode","select","azimuth","legacy");
      add("tempEntity","entity","sensor","weather"); add("tempLimit","number",-80,80,0.1);
      if (r.shadeMode === "azimuth") {
        ranges("");
      } else {
        add("luxEntity","entity","sensor"); add("luxLimit","number",0,1000000,1);
        add("altitude","number",-12,90,0.1);
      }
      add("target","number",0,100,1);
      if (r.shadeMode === "azimuth") {
        add("shadeExit","select","hold","position");
        if (r.shadeExit === "position") add("exitPosition","number",0,100,1);
      }
    }
    }
    const submit = document.createElement("button"); submit.className = "apply";
    submit.textContent = t("apply"); group.append(submit);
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
  async command(service,data={}) {
    const status = this.shadowRoot.querySelector("output");
    status.textContent = "";
    this.feedback("light");
    try { await this._hass.callService("cover",service,{entity_id:this.config.entity,...data}); }
    catch { status.textContent = translator(this._hass)("error"); this.paint(this.current); }
  }
  build(t) {
    const root = this.shadowRoot;
    this.drag = null;
    root.innerHTML = `<style>${styles}</style><ha-card><img class="backdrop-image" alt="" hidden><main><header><div class="icon-reading"><ha-icon></ha-icon><bdi class="amount"></bdi></div><h2></h2>
      </header>
      <div class="stage"><div class="shutter" role="slider" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(t("position"))}"><div class="roller-head"></div><div class="slats"></div></div></div>
      <div class="state"></div><output role="status"></output><div class="controls">${[["open","chevron-up","open_cover"],["stop","stop","stop_cover"],["close","chevron-down","close_cover"]].map(([key,icon,svc])=>`<button data-svc="${svc}"><ha-icon icon="mdi:${icon}"></ha-icon>${esc(t(key))}</button>`).join("")}<div class="menu-tools">${[["schedule","clock-outline"],["settings","cog-outline"]].map(([key,icon])=>`<button class="tool" data-menu="${key}" aria-label="${esc(t(key))}" title="${esc(t(key))}"><ha-icon aria-hidden="true" icon="mdi:${icon}"></ha-icon></button>`).join("")}</div></div></main></ha-card>
      <dialog><header><h2></h2><button class="tool" aria-label="${esc(t("dismiss"))}"><ha-icon icon="mdi:close"></ha-icon></button></header><div class="metrics"></div><section></section></dialog>`;
    const image=root.querySelector(".backdrop-image");
    if (this.config.backgroundImage) {
      try {
        const url=new URL(this.config.backgroundImage,document.baseURI);
        if (["https:","http:"].includes(url.protocol)) {
          image.onload=()=>{ image.hidden=false; };
          image.onerror=()=>{ image.hidden=true; };
          image.src=url.href;
        }
      } catch { /* An incomplete URL in the editor keeps the glass background. */ }
    }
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
      return Math.max(0,Math.min(100,Math.round(100*(rect.bottom-e.clientY)/rect.height)));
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
    if (redraw) { this.build(t); this.lang = lang; }
    const state = h.states[c.entity], a = state?.attributes || {};
    if (validEntity(c.entity,["cover"]) && (redraw || this.registry !== h.entities || (this.autoId && !h.states[this.autoId]))) {
      this.autoId = ownedState(h,c.entity)?.entity_id;
      this.registry = h.entities;
    }
    const auto = h.states[this.autoId || ("automation.modern_shutter_"+(c.entity || "").replace(".","_"))];
    const watched = [state,auto,h.states[c.sunEntity],h.states[c.temperature],h.states[c.illuminance]];
    if (!redraw && this.last && watched.every((value,i)=>value===this.last[i])) return;
    this.last = watched;
    const root = this.shadowRoot, q = selector => root.querySelector(selector);
    q("h2").textContent = c.name || a.friendly_name || c.entity || t("entity");
    q("header ha-icon").setAttribute("icon",c.icon || a.icon || "mdi:window-shutter");
    const sample=!c.entity;
    q(".state").textContent=sample ? t("previewLabel") : state?.state==="open" ? "" : t("state_"+(state?.state || "unavailable"));
    this.current=sample ? 60 : Number.isFinite(a.current_position)?a.current_position:state?.state==="closed"?0:null;
    const ready=!!state && !["unknown","unavailable"].includes(state.state);
    const caps=a.supported_features||0, enabled=!!(ready && (caps&4));
    for (const [i,btn] of [...root.querySelectorAll("[data-svc]")].entries()) btn.disabled=!ready || !(caps & [1,8,2][i]);
    const graphic=q(".shutter");graphic.tabIndex=enabled?0:-1;graphic.setAttribute("aria-disabled",!enabled);
    if(!enabled)this.drag=null;
    this.paint(this.drag?.value??this.current);
    const metrics = [];
    for (const [key,source] of [["sunEntity",watched[2]],["temperature",watched[3]],["illuminance",watched[4]]]) {
      if (!source) continue;
      const weather = source.entity_id.startsWith("weather."), sun = source.entity_id === "sun.sun";
      const value = weather ? source.attributes.temperature : sun ? source.attributes.elevation : source.state;
      const unit = weather ? source.attributes.temperature_unit : sun ? "°" : source.attributes.unit_of_measurement;
      if(value==null || ["unknown","unavailable",""].includes(String(value)) || ["unknown","unavailable"].includes(source.state)) continue;
      metrics.push(t(key)+" "+(value ?? "—")+(unit ? " "+unit : ""));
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
