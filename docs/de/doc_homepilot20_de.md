![Logo](../../admin/homepilot.png)
# ioBroker.homepilot20

## Gültigkeit
Dieser Adapter gilt ab der Version 5.0.39 des Rademacher __HomePilot 2 (9496-2)__, __HomePilot 3 (9496-3)__ und __Start2Smart Bridge__.

## Beschreibung
Dieser Adapter verbindet ioBroker mit der Rademacher Homepilot Basistation 9496 (1/2) über TCP/IP, um Rademacher DuoFern Geräte zu steuern, auf Basis der neuen RESTful API. DuoFern sendet übrigens auf 434,5 MHz.
Bei dieser neuen Version des Homepilot werden folgende Devices unterschieden:
* Actuator
* Sensor
* Camera
* Transmitter

Wie oft die Daten des HomePilot abgefragt werden, ist in den Instanz-Einstellungen getrennt für Aktoren (Standard 4 s), Sensoren (3 s), Transmitter (1 s) und Szenen (5 s) einstellbar. `0` deaktiviert die Abfrage des jeweiligen Typs. Cameras werden momentan nicht ausgewertet. In die andere Richtung werden Befehle sofort ausgeführt.

### Unterstütze Geräte
Manche Geräte melden sich am HomePilot mit der Artikelnummer eines baugleichen Geräts an. So melden sich z.B. der RolloTron Schwenkwickler Standard DuoFern Minigurt 2550-UW (14153011) und der RolloTron Basis DuoFern 1200-UW (18234511) als 14234511 an und werden wie dieses Gerät unterstützt.

| ArtikelNummer | Produktname                                  | Notiz                      |  Datenpunkt            |   Type  |   Bereich            |   Werte    |
|:-------------:|:--------------------------------------------:|:--------------------------:|:----------------------:|:-------:|:--------------------:|:----------:|
|   32160211    |  DuoFern Wandtaster                          |                            | state                  |  9494   | Transmitter          |            |
|   32501974    |  DuoFern Mehrfachwandtaster BAT              |                            | state                  |  9494-1 | Transmitter          |            |
|   34810060    |  DuoFern Handzentrale                        |                            | state                  |  9493   | Transmitter          |            |
|   12501006    |  Wandtaster smart 3 Gruppen                  |                            | state                  |         | Transmitter          |            |
|   12501001    |  Wandtaster smart 1 Gruppe                   |                            | state                  |         | Transmitter          |            |
|   35000262    |  DuoFern Universal Aktor 2 Kanal             |                            | switch/light.switch    |  9470-2 | Actuator             | true/false |
|   35001164    |  DuoFern Zwischenstecker Schalten            |                            | switch/light.switch    |  9472   | Actuator             | true/false |
|   35000462    |  DuoFern Universal Dimmaktor UP              |                            | light.switch           |  9476   | Actuator             | 0 - 100 %  |
|   35140462    |  DuoFern UniversalDimmer                     |                            | light.switch           |  9476   | Actuator             | 0 - 100 %  |
|   32501972    |  DuoFern Mehrfachwandtaster 230V             |                            | switch/text            |  9494-2 | Actuator/Transmitter | true/false |
|   32501772    |  DuoFern Bewegungsmelder                     |                            | switch/text            |  9484   | Actuator/Sensor      | true/false |
|   35000864    |  DuoFern Connect Aktor                       |                            | level.blind            |  9477   | Actuator             | 0 - 100 %  |
|   14234511    |  DuoFern RolloTron Standard 1400/1405/1440   | auch 14153011, 18234511    | level.blind            |         | Actuator             | 0 - 100 %  |
|   10142345    |  Gurtwickler RolloTron classic smart         |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   35000662    |  DuoFern Rohrmotor Aktor                     |                            | level.blind            |  9471   | Actuator             | 0 - 100 %  |
|   31500162    |  DuoFern Rohrmotorsteuerung                  |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   36500172    |  DuoFern TrollBasis                          |                            | level.blind            |  5615   | Actuator             | 0 - 100 %  |
|   27601565    |  DuoFern Rohrmotor                           |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   14236011    |  DuoFern RolloTron Pro Comfort               |                            | level.blind            |  9800   | Actuator             | 0 - 100 %  |
|   16234511    |  DuoFern RolloTron Comfort 1800/1805/1840    |                            | level.blind            |         | Actuator/Sensor      | 0 - 100 %  |
|   36500572    |  Duofern Troll Comfort                       |                            | level.blind            |  5665   | Actuator             | 0 - 100 %  |
|   10502001    |  HomePilot Zeitschaltuhr premium smart       |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   45059071    |  RolloPort-SX5-DuoFern-RP-SX5DF-900N-3       |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   16901001    |  HomePilot Garagentorantrieb premium smart   |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   23602075    |  DuoFern-S-Line-Motor-Typ-SLDM-10/16-PZ      |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   23783076    |  RolloTube S-line Sun DuoFern SLDSM 30/16PZ  |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   23784076    |  RolloTube S-line Sun DuoFern SLDSM 40/16PZ  |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   23782076    |  RolloTube S-line Sun DuoFern SLDSM 50/12PZ  |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   23785076    |  RolloTube S-line Sun DuoFern SLDSM 50/12PZ  |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   32000064    |  DuoFern Umweltsensor                        |                            | level.blind/text       |  5665   | Actuator/Sensor      | 0 - 100 %  |
|   10771001    |  HomePilot Wettersensor smart                |                            | level.blind/text       |         | Actuator/Sensor      | 0 - 100 %  |
|   35003064    |  DuoFern Heizkörperstellantrieb              |                            | level.temperature      |  9433   | Actuator             | 4 - 28°C   |
|   32501812    |  DuoFern Raumthermostat                      |                            | level.temperature/text |  9485   | Actuator/Sensor      | 4 - 40°C   |
|   99999980    |  Philips Hue Bridge                          |                            | text                   |         | Actuator             |            |
|   99999981    |  Philips Hue Weiße Lampe                     |                            | level.dimmer           |         | Actuator             | 0 - 100 %  |
|   99999982    |  Philips Hue Ambiance Spot                   |                            | level.dimmer           |         | Actuator             | 0 - 100 %  |
|               |                                              |                            | level.color.temperature|         | Actuator             | 153 - 500  |
|   99999983    |  Philips Hue RGB Lampe                       |                            | level.dimmer           |         | Actuator             | 0 - 100 %  |
|   99999975    |  Philips Hue RGB Lightbar                    |                            | level.dimmer           |         | Actuator             | 0 - 100 %  |
|               |                                              |                            | level.color.temperature|         | Actuator             | 153 - 500  |
|               |                                              |                            | level.rgb              |         | Actuator             |   RGB      |
|   32001664    |  DuoFern Rauchmelder                         |                            | text                   |  9481   | Sensor               |            |
|   32003164    |  DuoFern FensterTürkontakt                   |                            | text                   |  9431   | Sensor               |            |
|   32000062    |  DuoFern Funksender UP                       |                            | text                   |  9497   | Sensor               |            |
|   32000069    |  DuoFern Sonnensensor                        |                            | text                   |  9478   | Sensor               |            |
|   32480366    |  DuoFern Handsender Standard 9491            |                            | text                   |  9491   | Transmitter          |            |
|   32480361    |  DuoFern-Handsender-Standard-9491-2          |                            | text                   |  9491-2 | Transmitter          |            |
|   32501973    |  DuoFern-Wandtaster-1-Kanal-9494-3           |                            | text                   |  9494-3 | Transmitter          |            |
|   35002414    |  Z-Wave Steckdose                            |                            | switch/light.switch    |  8434   | Actuator             | true/false |
|   35002319    |  Z-Wave Heizkörperstellantrieb               |                            | level.temperature      |  8433   | Actuator             | 4 - 28°C   |
|   32002119    |  Z-Wave-FensterTürkontakt                    |                            | text                   |  8431   | Sensor               |            |
|   32004329    |  HD-Kamera                                   |                            | text                   |  9487   | Sensor               |            |
|   32004119    |  IP-Kamera                                   |                            | text                   |  9483   | Sensor               |            |
|   32004219    |  HD-Kamera (innen)                           |                            | text                   |  9486   | Sensor               |            |
|   99999998    |  GeoPilot IOS (Handy)                        |                            | text                   |         | Sensor               |            |
|   99999999    |  GeoPilot Android (Handy)                    |                            | text                   |         | Sensor               |            |
|   25782075    |  RolloTube S-line Zip DuoFern SLDZS 06/28Z   |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   25782075    |  RolloTube S-line Zip DuoFern SLDZS 10/16Z   |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   25782075    |  RolloTube S-line Zip DuoFern SLDZM 10/16Z   |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   25782075    |  RolloTube S-line Zip DuoFern SLDZM 20/16Z   |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   25782075    |  RolloTube S-line Zip DuoFern SLDZM 30/16Z   |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   25782075    |  RolloTube S-line Zip DuoFern SLDZM 40/16Z   |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   25782075    |  RolloTube S-line Zip DuoFern SLDZM 50/12Z   |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   35144001    |  addZ White + Colour E14 LED                 |                            | level.dimmer           |         | Actuator             | 0 - 100 %  |
|               |                                              |                            | level.color.temperature|         | Actuator             | 153 - 500  |
|               |                                              |                            | level.rgb              |         | Actuator             |   RGB      |
|   32210069    |  DuoFern Sonnensensor                        |                            | text                   |  9478-1 | Sensor               |            |
|   10771003    |  Sonnensensor-smart                          |                            | text                   |         | Sensor               |            |
|   32004464    |  DuoFern Sonnen-/Windsensor 9499             |                            | text                   |  9499   | Sensor               |            |
|   10771002    |  DuoFern Sonnen-/Windsensor Solarbetrieb     |                            | text                   |         | Sensor               |            |
|   10182345    |  DuoFern-RolloTron premium smart             |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   10122345    |  DuoFern-RolloTron pure smart                |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   10236010    |  DuoFern-Rollladenmotor premium smart m10    |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   10236020    |  DuoFern-Rollladenmotor premium smart m20    |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   10236030    |  DuoFern-Rollladenmotor premium smart m30    |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   10236040    |  DuoFern-Rollladenmotor premium smart m40    |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   10234010    |  DuoFern-Rollladenmotor premium smart s10    |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   13601001    |  DuoFern-Heizkörper-Thermostat smart         |                            | level.temperature      |         | Actuator             | 4 - 28°C   |
|   10251530    |  DuoFern-RolloTron pure smart Aufputz        |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   10941001    |  DuoFern-Rollladenaktor smart Unterputz      |                            | level.blind            |         | Actuator             | 0 - 100 %  |
|   11301001    |  Zwischenstecker smart-11301001              |                            | switch                 |         | Actuator             | true/false |
|   13501001    |  Thermostat premium smart-13501001           |                            | level.temperature/text |         | Actuator/Sensor      | 4 - 40°C   |
|   99999960    |  NoName Zwischenstecker                      |                            | switch                 |         | Actuator             | true/false |
|   99999974    |  Innr GUI10 (white ambiance)                 |                            | level.dimmer           |         | Actuator             | 0 - 100 %  |
|               |                                              |                            | level.color.temperature|         | Actuator             | 153 - 500  |
|   35104001    |  Rademacher addZ GU10                        |                            | level.dimmer           |         | Actuator             | 0 - 100 %  |
|               |                                              |                            | level.color.temperature|         | Actuator             | 153 - 500  |
|               |                                              |                            | level.rgb              |         | Actuator             |   RGB      |
|   35204011    |  DeltaDore-Zigbee-Stick-Easy Plug F16EM      |                            | switch                 |         | Actuator             | true/false |
|   14771002    |  DuoFern Tür- und Fensterkontakt smart       |                            | text                   |         | Sensor               |            |


einige Devices haben zusätzlich auch einen Datenpunkt __Action__ erhalten.
Hier sind folgende Werte erlaubt:
* AN/AUS
* ON/OFF

__level.blind__ hat nicht nur den Datenpunkt __Action__ sondern auch einen Datenpunkt __Position_inverted__  erhalten. 
Bei __Action__ sind folgende Werte erlaubt: 
* RAUF/UP/HOCH/REIN/IN
* RUNTER/DOWN/RAUS/OUT
* STOPP/STOP

Für Heizkörperstellantrieb 35003064 und 13601001 wurde auch die Boost funktion eingebaut.

## Szenen
Ab Version __0.0.3_ sind auch die Szenen vom Homepilot 2 abgebildet. Hier gibt es 2 Datenpunkte:
* active - hier wird nur angezeigt ob die Szene aktiv ist (true/false) und kann gegenfalls geändert werden
* execute - hier kann man durch setzen auf __true__ diese Szene ausführen lassen


## Einstellungen
### IP und Port
Die IP Adresse der Homepilot Basisstation im lokalen Netzwerk. Ohne Eingabe verwendet der Adapter __homepilot.local__. Die Portnummer ist optional und wird nur bei Eingabe einer IP-Adresse berücksichtigt.

### Synchronisationszeit Aktoren
Gwünschte Zeit zwischen zwei Aktualisierungsabfragen der angeschlossenen Aktoren. Die Eingabe ist optional. Standard ist 4s.

### Synchronisationszeit Sensoren
Gwünschte Zeit zwischen zwei Aktualisierungsabfragen der angeschlossenen Sensoren. Die Eingabe ist optional. Standard ist 3s.

### Synchronisationszeit Transmitter
Gwünschte Zeit zwischen zwei Aktualisierungsabfragen der angeschlossenen Transmitter. Die Eingabe ist optional. Standard ist 2s.

### Synchronisationszeit Szenen
Gwünschte Zeit zwischen zwei Aktualisierungsabfragen der Szenen des Homepilot. Die Eingabe ist optional. Standard ist 5s.

### Sicherheit
Seit dieser Version des Homepilot2 gibt es auch die Möglichkeit ein lokales Passwort zu setzen, welches dann hier im Adapter ebenfalls gleich gesetzt werden muß.

### Optionales Finetuning des Abfragezyklus (pollig cycles)
#### Mögliche Gründe für ein Finetuning des Abfragezyklus
1. Der Homepilot hat viele Geräte angeschlossen und die Web-Oberfläche oder die App sind sehr träge.
2. Der Homepilot stürzt bei der Verwendung des Adapters ab und zu ab.
3. Die Reaktion im IO-Broker auf Ereignisse der verwendeten Sender, wie z.B Wandtaster, etc. ist zu träge und soll schneller funktionieren.
4. Optimierung der Kommunikations- und Rechenlast des IO-Broker.

#### Grundlegende Funktionsweise des Abfragezyklus
Dieser Adapter aktualisiert die Zustände für Transmitter, Aktoren, Sensoren und Szenen gesondert. Da es sich beim Homepilot um ein Gerät handelt, welches gewisse Rechen- und Netzwerkressourcen hat, wird die Aktualisierung nacheinander ausgeführt, um parallele Anfragen an den Homepilot zu minimieren und diesen nicht zu stark zu beeinträchtigen.
Der Adapter prüft jede Sekunde ob ein Aktualisierungsinterval für Transmitter, Aktoren, Sensoren oder Szenen ansteht und führt dies dann aus. Stehen z.B. für Transmitter und Sensoren zwei Aktualisierungsintervalle an, werden diese nacheinander ausgeführt. Dauert ein Aktualisierungszyklus länger wie eine Sekunde, so wird der nächste Aktualisierungszyklus blockiert und erst wieder ausgeführt, wenn die Bearbeitung des vorherigen Aktualisierungszyklus abgeschlossen ist.

Über folgende Zustände im Objektbaum dieses Adapters kann der Aktualisierungszyklus beobachtet werden: 
-  **homepilot20.X.station.Overall_Sync_Time**
-  **homepilot20.X.station.Sync_Actuators_Time**
-  **homepilot20.X.station.Sync_Sensors_Time**
-  **homepilot20.X.station.Sync_Transmitters_Time**
-  **homepilot20.X.station.Sync_Scenes_Time**

#### Optimierungsmöglichkeiten
Um den Abfragezyklus zu optimieren, können die Synchronisationszeiten für Aktoren, Sensoren, Transmitter und Szenen eingestellt werden. 
Die Aktualisierung der Sensoren, Transmitter und Aktoren benötigt jeweils zwei Netzwerkanfragen an den IO Broker. Die Aktualisierung der Szenen benötigt eine Netzwerkanfrage. 
Einige Transmitter, wie z.B. der DuoFern-Wandtaster-9494 benötigen noch eine weitere Netzwerkanfrage pro Gerät für zusätzliche Informationen wie z.B. Zeitstempel. 
Wenn die Aktualisierung der zusätzlichen Informationen am Gerät nicht gewünscht oder benötigt wird, kann man im Objektbaum des Geräts folgenden Zustand auf false setzen: 
**homepilot20.X.Transmitter.YY-ZZZZZZ.Attribute.AutomaticRefreshAttributes**

