# GearRent – sistem za izposojo in rezervacijo opreme

GearRent je Angular spletna aplikacija za pregled, izposojo in rezervacijo skupne opreme. Namenjena je organizacijam, šolam in društvom.

## Zagon projekta (Windows PowerShell)

```powershell
node -v
npm.cmd -v
npm.cmd install
npm.cmd start
```

Aplikacija se odpre na `http://localhost:4200/`. Produkcijski build: `npm.cmd run build`.

## Pomembno

To je čelni del aplikacije z lokalnimi predstavitvenimi podatki. Prijava, rezervacije in administratorske funkcije niso povezane z zalednim strežnikom ali podatkovno bazo, saj to v tej vaji ni zahtevano.

## Dokumentacija

- `DNEVNIK_DELA.md` – dnevnik dela za šest tednov.
- `dokumentacija/PLAN_TEDNI.md` – šesttedenski načrt dela.
- `PREVERJANJE_PO_NAVODILIH.md` – matrika zahtev in stanje preverjanja.
- `PREDSTAVITEV.md` – predlog predstavitve projekta.
- `ODDAJA_MOODLE.md` – seznam gradiv za oddajo.
- `mockups/` – osnutki zaslonov.
- `dokumentacija/` – podatkovni model, hierarhija komponent in projektno poročilo.

## Razvoj

```powershell
npm.cmd run build
```

Za popolne informacije o vlogah, funkcionalnostih, podatkovnem modelu, Angular komponentah in omejitvah trenutne različice glej ta README in datoteke v korenski mapi.
