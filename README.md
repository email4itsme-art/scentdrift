# ScentDrift

Geruchsverteilungs-Prognose für das Mantrailing

**App öffnen:** https://email4itsme-art.github.io/scentdrift/

[Deutsch](#deutsch) | [English](#english)

## Deutsch

ScentDrift rechnet für eine geladene GPS-Spur nach, wohin der Geruch einer Person oder eines Tieres gezogen sein könnte, und zeigt das auf der Karte. Berücksichtigt werden unter anderem Wind, Wetter, Sonne, Gelände, Vegetation, Gebäude und Gewässer. Dargestellt werden Rafts (Hautschuppen) und VOCs (Volatile Organic Compounds, flüchtige organische Verbindungen). Die Werte sind an Hautschuppen des Menschen angelehnt.

> **Hinweis:** Die Simulation veranschaulicht, sie misst nicht. Für Entscheide in einem Ernstfall ist sie nicht geeignet.

### Trails und Hunde

- Trail anlegen und den Track der Versteckperson als GPX laden
- Startzeit aus GPX, Dateiname oder Schätzung übernehmen, mit Anzeige der Quelle, oder von Hand eingeben
- Ort, Wetter, Gelände und Gebäude automatisch holen
- Angaben zum Trail erfassen: Umgebung, Schwierigkeit, Untergrund, Geruchsgegenstand, Ergebnis, Namen, Bemerkungen
- Suchhunde anlegen und bearbeiten, mit Übersicht über Trails, Strecke und Erfolge je Hund
- Trailliste nach Hund und Datum (von, bis) filtern, nach Titel, Hund oder Datum sortieren, wahlweise als Liste mit einer Zeile pro Trail
- Beispiel-Trail zum Ausprobieren

### Prognose und Simulation

- Aktueller Stand mit stündlich erneuertem Wetter, solange die App offen ist
- Spuralter von 1 Stunde bis 3 Wochen per Taste, oder ein Zeitpunkt bis 4 Wochen nach Spurbeginn
- Animation der Entwicklung
- Liste und Kartenmarken für schwierige Stellen (z. B. Kreuzung, Windkante, Hauswand, heisser Belag, Senke)
- Kennzahlen wie verfügbarer Geruch am Boden, Belagstemperatur und Reichweite, mit Erklärung
- Einflüsse: Alter und Zerfall, Temperatur, Sonne und Schatten, Wind, Windschatten, Regen, Nässe, Frost, Hangwind, Senken, Vegetation und Gewässer
- Hangwind, Senke, Vegetation und "Geruch zum Wasser" einzeln abschaltbar
- Wetter von Open-Meteo, wahlweise Messwerte von MeteoSchweiz (nur Schweiz) oder ein von Hand eingegebener Wert

### Auswertung mit Hundetrack

- Track des Hundes als GPX laden
- Stand beim Hundestart wird berechnet und eingefroren
- Abstand des Hundes zur Spur und zum Geruchsband, mit Angabe der Seite
- Falsche Uhrzeiten im Hundetrack werden nach Möglichkeit über den Dateinamen korrigiert, sonst gibst du das Spuralter von Hand ein
- Hundeweg ein- und ausblenden

### Karte

- Dunkles Raster, Luftbild Schweiz, Landeskarte Schweiz, Luftbild weltweit (Esri), bergfex, OpenStreetMap
- Gewässer aus OpenStreetMap, in der Schweiz zusätzlich das Gewässernetz von swisstopo mit unterirdischen Abschnitten
- Hangneigung, Höhenkurven, Luftströmung, Geruchsband und schwierige Stellen als Anzeigen
- Bild und Animation speichern

### Video der Suche

- Video vom Gerät laden und die berechneten Geruchsteilchen sowie beide Spuren einblenden
- Automatischer Abgleich von Video und Hundetrack, dazu eigene Abgleichpunkte von Hand
- Spur der Versteckperson und Hundespur im Bild an die richtige Stelle ziehen
- Kameraausrichtung einstellen (Position, Blickrichtung, Neigung, Drehung, Höhe, Blickwinkel) und Kamerabewegung auswerten
- Darstellung wählen: Bild abdunkeln, Stärke der Teilchen, kleine Karte, Spuren, Beschriftung der Halte
- Gesichter verpixeln (nicht jedes Gesicht wird erkannt, Kennzeichen bleiben sichtbar)
- Fertiges Video in 720p bis 4K als MP4 (H.264 oder H.265) oder WebM speichern, Bildrate und Bitrate wählbar, Ton übernehmbar. Die möglichen Formate hängen von Gerät und Browser ab.

### Daten und Sicherung

- Trails und Hunde liegen im Speicher des Browsers auf deinem Gerät. Ein Benutzerkonto, Werbung oder Statistik gibt es nicht.
- Datenordner mit automatischer Sicherung (Chrome auf Android und am Computer)
- Sicherung als Datei erstellen, teilen und wieder einlesen, auch aus der früheren Version "Spurwind"
- Optionaler Abgleich über das eigene Google Drive, mit eigener Google-Client-ID
- Anzeige des belegten Speichers mit Warnung

### Installation

- **Android:** Seite in Chrome öffnen und "App installieren" oder "Zum Startbildschirm hinzufügen" wählen
- **iPhone und iPad:** Seite in Safari öffnen, Teilen-Symbol, "Zum Home-Bildschirm"
- **Computer:** Seite in Chrome oder Edge öffnen, die Installation ist freiwillig

Die ausführliche Anleitung steht in der App unter "Mehr", "Hilfe öffnen".

### Datenschutz und externe Dienste

Für Karten, Wetter und Gelände gehen Koordinaten, Kartenausschnitt und Zeitraum an die jeweiligen Dienste (Open-Meteo, MeteoSchweiz, swisstopo, bergfex, Esri, OpenStreetMap, OpenFreeMap, Overpass, Mapterhorn). Ein von Hand gesuchter Ort geht an Open-Meteo und Nominatim. Diese Dienste sehen die IP-Adresse deines Geräts. Videos bleiben auf dem Gerät. Für das Verpixeln und das Erstellen von Videos lädt die App Programme von cdn.jsdelivr.net, das Modell zur Gesichtserkennung kommt von Google. Namen und Notizen gehen nicht an diese Dienste. Mit eingeschaltetem Abgleich liegen deine Trails zusätzlich in deinem Google Drive.

### Rechte

© 2026 Nina Bütikofer. Alle Rechte vorbehalten. Die App darf für eigene Trainings und Auswertungen genutzt werden. Weitergabe, Veränderung und gewerbliche Nutzung brauchen die Zustimmung der Urheberin. Für Karten und Daten Dritter gelten deren Bedingungen (Wetter: Open-Meteo.com, CC BY 4.0; Karten: © swisstopo, © bergfex, © OpenStreetMap-Mitwirkende, Esri; Gelände: © Mapterhorn).

## English

ScentDrift takes a recorded GPS track and estimates where the scent of a person or animal may have drifted, then shows it on a map. It is made for mantrailing training. The model considers wind, weather, sun, terrain, vegetation, buildings and water, among other factors. It shows rafts (skin flakes) and VOCs (volatile organic compounds). The values are based on human skin flakes.

The app itself is in German. Button names are quoted as they appear in the app.

> **Note:** The simulation illustrates, it does not measure. It is not suitable for decisions in a real emergency.

### Trails and dogs

- Create a trail and load the hider's track as GPX
- Start time taken from the GPX file, the file name or an estimate, with the source shown, or entered by hand
- Location, weather, terrain and buildings fetched automatically
- Trail details: surroundings, difficulty, ground, scent article, result, names, remarks
- Manage search dogs, with trails, distance and success rate per dog
- Filter the trail list by dog and date range, sort by title, dog or date, optionally as a one-line-per-trail list
- Sample trail to try out ("Beispiel-Trail laden")

### Forecast and simulation

- Current state with weather refreshed hourly while the app is open
- Trail age from 1 hour to 3 weeks at the tap of a button, or any point in time up to 4 weeks after the trail was laid
- Animation over time
- Difficult spots listed and marked on the map (e.g. junction, wind edge, house wall, hot pavement, hollow)
- Key figures such as scent available on the ground, surface temperature and spread, with explanations
- Factors: age and decay, temperature, sun and shade, wind, wind shadow, rain, wetness, frost, slope winds, hollows, vegetation and water
- Slope wind, hollows, vegetation and "scent towards water" can be switched off one by one
- Weather from Open-Meteo, optionally measured values from MeteoSwiss (Switzerland only) or a value entered by hand

### Debriefing with the dog track

- Load the dog's track as GPX
- The situation at the dog's start is calculated and frozen
- Distance of the dog from the trail and from the scent band, including the side
- Wrong timestamps in the dog track are corrected from the file name where possible, otherwise you enter the trail age by hand
- Show or hide the dog's path

### Map

- Dark grid, Swiss aerial image, Swiss national map, worldwide aerial image (Esri), bergfex, OpenStreetMap
- Water from OpenStreetMap, in Switzerland also the swisstopo water network including underground sections
- Overlays for slope angle, contour lines, air flow, scent band and difficult spots
- Save image and animation

### Video of the search

- Load a video from your device and overlay the calculated scent particles and both tracks
- Automatic synchronisation of video and dog track, plus manual sync points
- Drag the hider's track and the dog's track to the right place in the picture
- Adjust the camera view (position, heading, tilt, roll, height, field of view) and analyse camera motion
- Display options: darken picture, particle strength, mini map, tracks, stop labels
- Pixelate faces (not every face is detected, number plates stay visible)
- Export from 720p to 4K as MP4 (H.264 or H.265) or WebM with selectable frame rate and bitrate, optionally with sound. Available formats depend on device and browser.

### Data and backup

- Trails and dogs are stored in the browser on your device. There is no user account, no advertising and no analytics.
- Data folder with automatic backup (Chrome on Android and on computers)
- Create, share and restore backup files, including those of the former version "Spurwind"
- Optional sync through your own Google Drive, using your own Google client ID
- Storage usage with warnings

### Installation

- **Android:** open the page in Chrome and choose "Install app" or "Add to Home screen"
- **iPhone and iPad:** open the page in Safari, tap Share, then "Add to Home Screen"
- **Computer:** open the page in Chrome or Edge, installing is optional

The full guide (German) is in the app under "Mehr", "Hilfe öffnen".

### Privacy and third-party services

To load maps, weather and terrain, coordinates, map area and time range are sent to the respective services (Open-Meteo, MeteoSwiss, swisstopo, bergfex, Esri, OpenStreetMap, OpenFreeMap, Overpass, Mapterhorn). A place you search by hand is sent to Open-Meteo and Nominatim. These services see your device's IP address. Videos stay on your device. To pixelate faces and create videos, the app loads software from cdn.jsdelivr.net, and the face detection model comes from Google. Names and notes are not sent to these services. If sync is switched on, your trails are also stored in your Google Drive.

### Rights

© 2026 Nina Bütikofer. All rights reserved. You may use the app for your own training and debriefing. Redistribution, modification and commercial use require the author's consent. Third-party maps and data are subject to their own terms (weather: Open-Meteo.com, CC BY 4.0; maps: © swisstopo, © bergfex, © OpenStreetMap contributors, Esri; terrain: © Mapterhorn).
