![Logo](admin/homepilot.png)
# ioBroker20.homepilot

![Number of Installations](http://iobroker.live/badges/homepilot20-installed.svg) ![Number of Installations](http://iobroker.live/badges/homepilot20-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.homepilot20.svg)](https://www.npmjs.com/package/iobroker.homepilot20)
[![Downloads](https://img.shields.io/npm/dm/iobroker.homepilot20.svg)](https://www.npmjs.com/package/iobroker.homepilot20)

[![NPM](https://nodei.co/npm/iobroker.homepilot20.png?downloads=true)](https://nodei.co/npm/iobroker.homepilot20/)

[![Codacy Badge](https://api.codacy.com/project/badge/Grade/41e0e541711c47b996f11a2439a6663c)](https://www.codacy.com/app/homecineplexx/ioBroker.homepilot20?utm_source=github.com&amp;utm_medium=referral&amp;utm_content=homecineplexx/ioBroker.homepilot20&amp;utm_campaign=Badge_Grade)

**Tests:** Linux/Mac: [![Travis-CI](http://img.shields.io/travis/homecineplexx/ioBroker.homepilot20/master.svg)](https://travis-ci.com/homecineplexx/ioBroker.homepilot20)
Windows: [![AppVeyor](https://ci.appveyor.com/api/projects/status/github/homecineplexx/ioBroker.homepilot20?branch=master&svg=true)](https://ci.appveyor.com/project/homecineplexx/ioBroker-homepilot20/)


:de: [Dokumentation](/docs/de/doc_homepilot20_de.md)

## Support me
If you like my work, please consider a personal donation  
(this is a personal Donate link for homecineplexx, no relation to the ioBroker Project !)  
[![Donate](https://raw.githubusercontent.com/DrozmotiX/ioBroker.sourceanalytix/master/admin/button.png)](http://paypal.me/kollerkink)


## Changelog
### **WORK IN PROGRESS**
* (homecineplexx)  all requests send a User-Agent header, empty Cookie header is no longer sent (#92)
* (homecineplexx)  new admin configuration page (jsonConfig) instead of the old materialize page

### 0.0.78 (2026-12-10)
* (homecineplexx)  js-controller >= 6.0.11 and admin >= 7.6.20 required now
* (homecineplexx)  updated dependencies and fixed repository checker findings
* (homecineplexx)  added GitHub workflow for tests and releases, code formatted with eslint/prettier
* (homecineplexx)  fixed misleading 'Cannot connect' warning for devices without additional attributes

### 0.0.77      (09.12.2026)
* (homecineplexx)  fixed: password is now really stored encrypted (encryptedNative was at the wrong place in 0.0.76) - an existing password is migrated automatically on first start
* (homecineplexx)  updated dev dependencies, removed gulp

### 0.0.76      (09.12.2026)
* (homecineplexx)  Adapter requires node.js >= 22.19.0 now
* (homecineplexx)  replaced deprecated request and crypto-js by Node.js fetch and node:crypto
* (homecineplexx)  password is now stored encrypted - an existing password is migrated automatically on first start (otherwise please enter it again in the instance settings)
* (homecineplexx)  new states info.connection, info.lastSuccessfulPoll and info.failedRequests, station.UNREACH now reflects all requests
* (homecineplexx)  automatic re-login when the HomePilot session expires or the first login failed
* (homecineplexx)  station.Sync_*_Time / Overall_Sync_Time are now numbers in ms (were text before)
* (homecineplexx)  validation of host, port and polling intervals
* (homecineplexx)  added additional attributes (automatic, time, sun, dawn, dusk, wind, rain) for device 27601565 DuoFern Rohrmotor
* (homecineplexx)  added new device 99999975 Philips Hue RGB Lightbar

### 0.0.75      (24.11.2026)
* (homecineplexx)  added new device 10502001 HomePilot Zeitschaltuhr premium smart

### 0.0.74      (02.04.2026)
* (homecineplexx)  adapt Login Request method after Rademacher changed API

### 0.0.73      (02.04.2026)
* (homecineplexx)  adapt request method after Rademacher changed API

### 0.0.72      (19.04.2025)
* (homecineplexx)  added new device 14771002 Tür- und Fensterkontakt smart

### 0.0.71      (30.03.2025)
* (homecineplexx)  fixed an issue during reading new sensor - part3

### 0.0.70      (30.03.2025)
* (homecineplexx)  fixed an issue during reading new sensor - part2

### 0.0.69      (27.03.2025)
* (homecineplexx)  fixed an issue during reading new sensor

### 0.0.68      (11.01.2025)
* (homecineplexx)  SyncTime is 0 means deactivated sync

### 0.0.67      (10.01.2025)
* (homecineplexx) different changes for adapter check and set default SyncTime if 0

### 0.0.66      (24.12.2024)
* (MrTomRocker) added sequential polling and the possibilty to control the polling cycles

### 0.0.65      (24.10.2024)
* (homecineplexx) added new device DeltaDore-Zigbee-Stick-Easy Plug F16EM

### 0.0.64      (12.09.2024)
* (homecineplexx) fixed typo

### 0.0.63      (12.09.2024)
* (homecineplexx) fixed typo

### 0.0.62      (12.09.2024)
* (homecineplexx) fixed typo

### 0.0.61      (12.09.2024)
* (homecineplexx) added some devices for the Homepilot2 AddZ-Stick

### 0.0.60      (06.08.2024)
* (homecineplexx) fixed typo

### 0.0.59      (06.08.2024)
* (homecineplexx) added device: Gurtwickler RolloTron classic smart 10142345

### 0.0.58      (10.07.2024)
* (homecineplexx) added device: Wandtaster-smart-1-Gruppe-12501001
* (homecineplexx) added device: Wandtaster-smart-3-Gruppen-12501006

### 0.0.57      (10.07.2024)
* (homecineplexx) bugfix for device 10771003

### 0.0.56      (10.07.2024)
* (homecineplexx) added device: Sonnensensor-smart-10771003

### 0.0.55      (08.07.2024)
* (homecineplexx) bugfix for device 13501001

### 0.0.54      (08.07.2024)
* (homecineplexx) added device: Zwischenstecker smart-11301001
* (homecineplexx) added device: Thermostat premium smart-13501001_A

### 0.0.53      (16.06.2024)
* (homecineplexx) adaption for js-controller 6.x

### 0.0.51      (22.05.2024)
* (homecineplexx) added new device DuoFern-Rollladenaktor smart Unterputz 10941001

### 0.0.50      (28.03.2024)
* (homecineplexx) added new device DuoFern Sonnen-/Windsensor smart mit Solarbetrieb 10771002

### 0.0.49      (11.01.2024)
* (homecineplexx) added new device DuoFern-RolloTron pure smart Aufputz Minigurt 10251530

### 0.0.48      (27.11.2023)
* (homecineplexx) fixing calling unused function for device

### 0.0.47      (27.11.2023)
* (homecineplexx) fixing error from the last commit

### 0.0.46      (26.11.2023)
* (homecineplexx) added new device DuoFern-Heizkörper-Thermostat smart 13601001

### 0.0.45      (17.11.2023)
* (homecineplexx) added new devices:
* DuoFern-Rollladenmotor premium smart m10
* DuoFern-Rollladenmotor premium smart m20
* DuoFern-Rollladenmotor premium smart m30
* DuoFern-Rollladenmotor premium smart m40
* DuoFern-Rollladenmotor premium smart s10

### 0.0.44      (03.11.2023)
* (homecineplexx) added new device DuoFern RolloTron pure smart 10122345

### 0.0.43      (26.08.2023)
* (homecineplexx) added new device DuoFern RolloTron premium smart 10182345

### 0.0.42      (26.09.2022)
* (homecineplexx) added new device DuoFern Sonnen-/Windsensor 9499

### 0.0.41      (12.04.2022)
* (homecineplexx) added parameter vibration_detected for DuoFern-Sonnensensor-9478-1

### 0.0.40      (12.04.2022)
* (homecineplexx) added parameter vibration_detected for DuoFern-Sonnensensor-9478-1

### 0.0.39      (12.04.2022)
* (homecineplexx) added new device: DuoFern-Sonnensensor-9478-1

### 0.0.38      (07.04.2022)
* (homecineplexx) added attributes to the device 32501772

### 0.0.37      (07.04.2022)
* (homecineplexx) added new device: addZ White + Colour E14 LED

### 0.0.36      (29.03.2022)
* (homecineplexx) added new devices
  * RolloTube S-line Zip DuoFern SLDZS 06/28Z
  * RolloTube S-line Zip DuoFern SLDZS 10/16Z
  * RolloTube S-line Zip DuoFern SLDZM 10/16Z
  * RolloTube S-line Zip DuoFern SLDZM 20/16Z
  * RolloTube S-line Zip DuoFern SLDZM 30/16Z
  * RolloTube S-line Zip DuoFern SLDZM 40/16Z
  * RolloTube S-line Zip DuoFern SLDZM 50/12Z

### 0.0.35      (09.03.2022)
* (homecineplexx) fixed a problem with slatposition for device 35000662

### 0.0.34      (09.03.2022)
* (homecineplexx) name in the object-name deleted

### 0.0.33      (08.03.2022)
* (homecineplexx) first fix for performance problems

### 0.0.32      (26.12.2021)
* (homecineplexx) Fixed issue for activating scene

### 0.0.31
* (homecineplexx) Fixed issues with motion detector

!!! Attention !!! do the following before the update
1) Stop the Homepilot20 instance
2) delete the complete Homepilot20 object tree (all data points)
3) Upgrade Homepilot20
4) Start the instance

### 0.0.30
* (homecineplexx) added slatposition to device 35000662

### 0.0.29
* (homecineplexx) fix some issues found by adapter checker

### 0.0.28
* (homecineplexx) fix some issues found by adapter checker

### 0.0.27
* (homecineplexx) Update Readme

### 0.0.26
* (homecineplexx) fix warnings during startup

### 0.0.25
* (homecineplexx) fix warnings during startup

### 0.0.24
* (homecineplexx) fix timestamp min value

### 0.0.23
* (homecineplexx) Update Readme

### 0.0.22
* (homecineplexx) fixed some issues

### 0.0.21
* (homecineplexx) Added devices: RolloTube S-line Sun DuoFern SLDSM 30/40/50

### 0.0.20
* (homecineplexx) Update Readme

### 0.0.19
* (homecineplexx) fix issue for missing common.type

### 0.0.18
* (homecineplexx) fix issue with Brdige and automatic modes

### 0.0.17
* (homecineplexx) added autmatic mode for two more devices:
* 16234511 DuoFern-RolloTron-Comfort-1800/1805/1840
* 23602075 DuoFern-S-Line-Motor-Typ-SLDM-10/16-PZ

### 0.0.16
* (homecineplexx) correction of slatposition command (SET_SLAT_POS_CMD)

### 0.0.15
* (homecineplexx) bugfix - write permissions for slatposition

### 0.0.14
* (homecineplexx) added autmatic mode to following devices:
* 35003064 DuoFern-Heizkörperstellantrieb-9433
* 35000262 DuoFernUniversal-Aktor2-Kanal-9470-2
* 14234511 DuoFern-RolloTronStandard
* 14236011 DuoFern-RolloTron-Pro-Comfort-9800
* 35000864 DuoFern-Connect-Aktor-9477
* 32000064 DuoFern-Umweltsensor-9475
* 32501812 DuoFern-Raumthermostat-9485
* 35001164 DuoFern-Zwischenstecker-Schalten-9472
* 35000662 DuoFern-Rohrmotor-Aktor
* 35002414 ZWave-RepeaterMitSchaltfunktion-8434

### 0.0.13
* (homecineplexx) added SLATPOSITION setting for DuoFern-TrollBasis-5615 (testversion)

### 0.0.12
* (homecineplexx) Support of the Bridge

### 0.0.11
* (homecineplexx) Support for INC_CMD and DEC_CMD

### 0.0.10
* (homecineplexx) bugfix for version 0.0.9

### 0.0.9
* (homecineplexx) bugfix for version 0.0.8

### 0.0.8
* (homecineplexx) added 1 more devices:
* 99999982 Philips Hue Ambiance Spot
* changed the warn log to debug for not included devices

### 0.0.7
* (homecineplexx) added 1 more devices:
* 99999981 Philips Hue White Lamp

### 0.0.6
* (homecineplexx) added 5 more devices:
* 99999980 Philips Hue Bridge
* 99999983 Philips Hue RGB Lamp
* 32004219 HD Kamera (innen) 9486
* 32501973 DuoFern Wandtaster 1-Kanal 9494-3
* 23602075 DuoFern-S-Line-Motor-Typ-SLDM-10/16-PZ

### 0.0.5
* (homecineplexx) added 3 more devices:
* 32480361 DuoFern Handsender Standard 9491-2
* 32004119 IP Kamera 9483
* 45059071 RolloPort SX5 DuoFern RP-SX5DF-900N-3

### 0.0.4
* (homecineplexx) fixed wrong unreach state of Homepilot 2

### 0.0.3
* (homecineplexx) added device error messages to datapoints
* (homecineplexx) added scenes from Homepilot2
* (homecineplexx) documentation adapted (README)

### 0.0.2
* (homecineplexx) a lot of bug fixes

### 0.0.1
* (homecineplexx) initial release

## License
MIT License

Copyright (c) 2024-2026 Christian Koller-Kink <chris.homecineplexx@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
