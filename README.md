<p align="center"><img src="icon-256.png" width="128" alt="VOLTIQ"></p>

# VOLTIQ

Electric car diagnostics for Mac. VOLTIQ reads state of health, every cell, live drive data
and trouble codes from a fully electric car through an OBD adapter. It reads: codes are never
cleared and no setting of the car is written. The Full Check report is saved as a PDF.

New in 1.2: **Light Show** for the Nissan Leaf (2013 to 2015). It flashes the low beams of
a parked car in a pattern, stays off until you allow it, and is not yet confirmed on a
real car.

**Website and download:** <https://cdavio.github.io/VOLTIQ/>

![VOLTIQ showing the battery of a Nissan Leaf](shots/battery.jpg)

## Install

Download [VOLTIQ.dmg](https://github.com/CDAVIO/VOLTIQ/releases/latest/download/VOLTIQ.dmg),
open it and drag VOLTIQ into Applications. For MacBook, iMac and Mac mini with macOS 13 or
later, Apple silicon or Intel.

The app is not notarised by Apple yet, so macOS asks once on first open: System Settings,
Privacy and Security, Open Anyway. Or install from Terminal in one line:

```bash
curl -fsSL https://cdavio.github.io/VOLTIQ/install.sh | bash
```

## Cars

| Profile | Cars | What you get |
| --- | --- | --- |
| Full | Nissan Leaf and e-NV200 (2011 onwards), Nissan Ariya | State of health, all cell voltages, temperatures, charging data, every control unit |
| Standard | Every other electric car | Basic live data and emission-related codes over standard OBD-II; some cars answer little or nothing |

Version 1.0 is new. It has been checked end to end against a simulated Leaf, and
confirmation on real cars is in progress.

## Adapter

Any ELM327-compatible adapter. The simple choice for a Mac is Bluetooth LE, the kind sold
for iPhone: look for Bluetooth 4.0, BLE or "for iOS" on the box. Vgate vLinker MC+, Vgate
iCar Pro BLE 4.0, LELink 2, Veepeak OBDCheck BLE+ and OBDLink CX are of this kind. Avoid
classic Bluetooth adapters (2.0, 3.0, "Android only") and unbranded clones marked v2.1.
Wi-Fi adapters and USB cables work as well.

Not affiliated with or endorsed by any car maker.

Copyright © 2026 CDAV.IO
