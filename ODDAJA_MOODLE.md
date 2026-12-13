# Oddaja projektne naloge GearRent v Moodle

To mapo pripravi kot dokazila za nalogo »Vaja 2: Komponente v Angularju«.

## Vsebina ZIP arhiva
- Angular izvorna koda in konfiguracija (`src/`, `package.json`, `angular.json`, `tsconfig*.json`)
- `README.md` z opisom projekta, ciljno skupino, funkcionalnostmi, vlogami, podatkovnim modelom, komponentami, tehnologijami, zagonom, dnevnikom in nadaljnjim razvojem
- pet konceptualnih osnutkov zaslonov v `mockups/`
- podatkovni model in hierarhija komponent v `dokumentacija/`
- podrobna projektna dokumentacija v Word in PDF obliki
- šesttedenski načrt dela in vsebina Trello kartic
- povezava do dejanske Trello table
- navodila za objavo kode na GitHub

## Zahtevana dokazila po navodilih Moodle
| Zahtevano | Kje je / kaj še narediti |
|---|---|
| Izvorna koda v dostopnem Git repozitoriju | Koda je v ZIP-u. Repozitorij je `https://github.com/renejanzekovic/GearRent`. |
| README.md | V korenski mapi projekta. |
| Osnutki zaslonov | Pet slik v `mockups/`. |
| Načrt dela / orodje za organizacijo | `TRELLO_POVEZAVA.md` vsebuje povezavo do table. Tabla je zasebna; omogoči učitelju dostop ali priloži posnetek zaslona. |
| Posnetki zaslona končnega uporabniškega vmesnika | **Še jih moraš narediti po lokalnem zagonu aplikacije.** Osnutki iz `mockups/` niso posnetki dejansko delujoče aplikacije. |
| ZIP brez `node_modules` | Ta ZIP ne vsebuje `node_modules`. |

## Končni lokalni pregled

V PowerShell terminalu, odprtem v mapi `GearRent`, izvedi:

```powershell
node -v
npm.cmd -v
npm.cmd install
npm.cmd start
```

Odpri `http://localhost:4200/` in preveri glavne strani. V drugem terminalu preveri še produkcijski build: `npm.cmd run build`.

Ko aplikacija deluje, naredi resnične posnetke zaslona vsaj začetne strani, kataloga, podrobnosti opreme, rezervacij in administracije. Shrani jih v novo mapo `dokazila/posnetki-aplikacije/`.

## Pomembno
Ta ZIP je pripravljena projektna mapa in paket za oddajo, vendar ne more nadomestiti lokalnega zagona, resničnih posnetkov končnega vmesnika ali javno dostopne GitHub povezave. Te korake je treba potrditi na uporabnikovem računalniku in računih.
