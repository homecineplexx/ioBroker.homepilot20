![Logo](admin/homepilot.png)
# ioBroker.homepilot20

[![NPM version](https://img.shields.io/npm/v/iobroker.homepilot20.svg)](https://www.npmjs.com/package/iobroker.homepilot20)
[![Downloads](https://img.shields.io/npm/dm/iobroker.homepilot20.svg)](https://www.npmjs.com/package/iobroker.homepilot20)
![Number of Installations](https://iobroker.live/badges/homepilot20-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/homepilot20-stable.svg)
[![Test and Release](https://github.com/homecineplexx/ioBroker.homepilot20/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/homecineplexx/ioBroker.homepilot20/actions/workflows/test-and-release.yml)

[![NPM](https://nodei.co/npm/iobroker.homepilot20.png?downloads=true)](https://nodei.co/npm/iobroker.homepilot20/)

## homepilot20 adapter for ioBroker

This adapter connects ioBroker with the Rademacher **HomePilot 2 (9496-2)**, **HomePilot 3 (9496-3)** and the **Start2Smart Bridge**
(firmware 5.0.39 or newer) via the local REST API of the station. It reads and controls the devices that are paired with the HomePilot,
e.g. DuoFern roller shutters, belt winders, switches, dimmers, thermostats, sensors and wall transmitters, as well as scenes.

Manufacturer website: [Rademacher](https://www.rademacher.de)

This adapter is independent of the older adapter `homepilot`; it uses the REST API that is available since HomePilot firmware 5.0.39.

### Device types
* **Actuator** – devices that can be controlled (e.g. roller shutters, switches, dimmers, thermostats)
* **Sensor** – devices that report values (e.g. weather, sun, smoke, door/window sensors)
* **Transmitter** – wall transmitters and remote controls (e.g. key press events)
* **Scenes** – scenes of the HomePilot can be activated and executed (not with the Start2Smart Bridge)

Additional attributes (e.g. automatic mode, time, sun, dawn, dusk, wind, rain) are created for devices that support them and can be switched from ioBroker.

### Configuration
| Setting | Description |
|---|---|
| IP address or hostname | Address of the HomePilot. If left empty, `homepilot.local` is used. |
| Port | Only needed if the HomePilot is not reachable on the default port. |
| Password | Only needed if a password is set on the HomePilot. It is stored encrypted. |
| Device is Bridge | Activate for a Start2Smart Bridge: scenes and additional device attributes are not read. |
| Synchronization intervals | Polling intervals in seconds for actuators (default 4), sensors (3), transmitters (1) and scenes (5). `0` deactivates the polling of that type. |

Commands from ioBroker are sent to the HomePilot immediately.

### Connection states
* `info.connection` – `true` if the HomePilot is reachable
* `info.lastSuccessfulPoll` – time of the last successful poll
* `info.failedRequests` – number of request sources whose last request failed
* `station.UNREACH` – `true` if at least one request failed

### Supported devices
The list of supported devices can be found in the [documentation (German)](docs/de/doc_homepilot20_de.md).
If your device is missing, please open an [issue](https://github.com/homecineplexx/ioBroker.homepilot20/issues) with the output of
`http://<HomePilot-IP>/v4/devices?devtype=Actuator` (or `Sensor` / `Transmitter`) for this device.

:de: [Dokumentation](docs/de/doc_homepilot20_de.md)

## Support me
If you like my work, please consider a personal donation  
(this is a personal Donate link for homecineplexx, no relation to the ioBroker Project !)  
[![Donate](https://raw.githubusercontent.com/DrozmotiX/ioBroker.sourceanalytix/master/admin/button.png)](http://paypal.me/kollerkink)


## Changelog
### **WORK IN PROGRESS**
* (homecineplexx)  setting "homepilotport" renamed to "port" (ioBroker requirement), an existing value is migrated automatically
* (homecineplexx)  README in English, type iot-systems

### 0.0.80 (2026-12-10)
* (homecineplexx)  added additional attributes (automatic, time, sun, dawn, dusk) for device 35140462 DuoFern UniversalDimmer (#57, #82)
* (homecineplexx)  less state writes: json states only on change, overall sync time only when something was polled (#80)

### 0.0.79 (2026-12-10)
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
