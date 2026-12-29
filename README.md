<p align="center"><img src="icon-256.png" width="128" alt="VOLTIQ"></p>

# VOLTIQ

Electric car diagnostics for Mac. VOLTIQ reads state of health, every cell, live drive data,
tire pressures and trouble codes from a fully electric car through an OBD adapter. It reads,
and it clears trouble codes only when you ask. No setting of the car is written. The Full
Check report is saved as a PDF.

New in 1.4: a **full profile for Hyundai and Kia** (IONIQ 5, IONIQ 6, Kona Electric, EV6,
Niro EV) with state of health, every cell voltage, temperatures, charge counters, tire
pressures and trouble codes. It follows publicly documented read requests and has not been
on a real car yet, and the app says so. The list of makes now shows under each one whether
it opens with a full or a standard profile.

New in 1.3.2: the app opens clean, without the car of the last session, and clears the car
from every screen after a disconnect.

New in 1.3.1: a **widget** at the top of every screen with battery charge, charger power
and consumption, a plain battery platform picture without a make, and the marks of BYD,
Cupra and Lexus.

New in 1.3: a **Tires** screen, the battery with charge and power in one picture, range at
a full charge, consumption per 100 km, energy use split into battery, regeneration, 12 V
equipment, heater and A/C, the version of every control unit, and **Clear codes** with the
reason for every code that stays. Light Show has been removed: it did not switch the lamps
on a real car. Clear codes and ECU versions are not yet confirmed on a real car.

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
| Full | Nissan Leaf and e-NV200 (2011 onwards), Nissan Ariya, Hyundai IONIQ 5, IONIQ 6 and Kona Electric, Kia EV6 and Niro EV | State of health, all cell voltages, temperatures, charging data, every control unit |
| Standard | Every other electric car | Basic live data and emission-related codes over standard OBD-II; some cars answer little or nothing |

Every profile has been checked end to end against simulated cars. Confirmation on real
cars is in progress, and the Hyundai and Kia profile has not been on a real car yet: if a
value looks wrong on your car, trust the car's own display.

## Adapter

Any ELM327-compatible adapter. The simple choice for a Mac is Bluetooth LE, the kind sold
for iPhone: look for Bluetooth 4.0, BLE or "for iOS" on the box. Vgate vLinker MC+, Vgate
iCar Pro BLE 4.0, LELink 2, Veepeak OBDCheck BLE+ and OBDLink CX are of this kind. Avoid
classic Bluetooth adapters (2.0, 3.0, "Android only") and unbranded clones marked v2.1.
Wi-Fi adapters and USB cables work as well.

Not affiliated with or endorsed by any car maker.

Copyright © 2026 CDAV.IO
