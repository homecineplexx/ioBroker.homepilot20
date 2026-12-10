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
* (homecineplexx)  added new device 16901001 HomePilot Garagentorantrieb premium smart (#97)
* (homecineplexx)  added new device 10771001 HomePilot Wettersensor smart (#81)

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

Older changes can be found in [CHANGELOG_OLD.md](CHANGELOG_OLD.md)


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
