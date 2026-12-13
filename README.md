# GearRent – sistem za izposojo in rezervacijo opreme

GearRent je komponentno zasnovana spletna aplikacija za pregled, izposojo in rezervacijo skupne opreme. Namenjena je šolam, društvom in organizacijam, ki želijo na enem mestu spremljati inventar, razpoložljivost in rezervacije.

## Problem in namen

Pri ročnem vodenju izposoje je težko hitro preveriti, kdo si je opremo izposodil, kdaj bo vrnjena in ali je trenutno na voljo. GearRent predvideva enoten pregled inventarja in zahtevkov za izposojo.

## Ciljna skupina

- dijaki, študenti in zaposleni, ki si izposojajo skupno opremo;
- učitelji, mentorji in organizatorji dogodkov;
- administratorji oziroma skrbniki inventarja.

## Uporabniške vloge

**Uporabnik:** pregled in iskanje opreme, preverjanje razpoložljivosti, oddaja zahtevka za rezervacijo ter pregled lastnih rezervacij in zgodovine.

**Administrator:** upravljanje uporabnikov, kategorij, lokacij in opreme; pregled, potrditev ali zavrnitev rezervacij; evidentiranje prevzema in vračila.

## Načrtovane funkcionalnosti

1. Katalog opreme z iskanjem in filtriranjem po kategorijah.
2. Podrobnosti inventarne enote: opis, inventarna številka, lokacija, stanje in cena izposoje.
3. Vizualni obrazec zahtevka za rezervacijo z datumom prevzema, datumom vračila in namenom izposoje.
4. Pregled rezervacij in statusov.
5. Administratorski pregled inventarja in rezervacij.
6. Informativna stran s pravili uporabe.
7. Prijava in registracija uporabnikov – načrtovana, brez prave avtentikacije v tej različici.

## Podatkovni model (načrt)

- **User** – uporabnik, e-pošta, geslo in vloga.
- **Category** – kategorija opreme.
- **Location** – lokacija opreme.
- **Equipment** – inventarna enota, kategorija, lokacija, stanje, razpoložljivost in dnevna cena.
- **Reservation** – uporabnik, oprema, obdobje, status in namen.
- **Handover** – prevzem in vračilo opreme ter stanje ob predaji.

Povezave: Category 1:N Equipment; Location 1:N Equipment; User 1:N Reservation; Equipment 1:N Reservation; Reservation 1:0..1 Handover.

## Angular komponente in strani

Projekt vsebuje **17 lastnih standalone komponent**:
- ogrodje: AppComponent, AppHeaderComponent in AppFooterComponent;
- skupne komponente: PageTitleComponent, MetricCardComponent, StatusBadgeComponent, EquipmentCardComponent, ReservationRowComponent in InfoPanelComponent;
- vsebinske strani: DashboardPageComponent, EquipmentPageComponent, EquipmentDetailPageComponent, ReservationsPageComponent, AdminPageComponent, LoginPageComponent, RegisterPageComponent in AboutPageComponent.

Aplikacija ima osem vsebinskih poti: pregled, katalog, podrobnosti opreme, rezervacije, administracija, prijava, registracija in informacije o aplikaciji.

## Tehnologije

- Angular 21.2.x in Angular Router
- TypeScript 5.9.x
- Angular Material/CDK
- Font Awesome Angular in Solid Icons
- HTML5 in CSS3

## Namestitev in zagon (Windows PowerShell)

V terminalu odpri mapo, v kateri je `package.json`, in zaženi:

```powershell
node -v
npm.cmd -v
npm.cmd install
npm.cmd start
```

Odpri `http://localhost:4200/`.

Produkcijski build:

```powershell
npm.cmd run build
```

Če PowerShell blokira `npm.ps1`, uporabi `npm.cmd`.

## Dokumentacija in načrt dela

- [Dnevnik dela za šest tednov](DNEVNIK_DELA.md)
- [Šesttedenski načrt](dokumentacija/PLAN_TEDNI.md)
- [Preverjanje po navodilih učitelja](PREVERJANJE_PO_NAVODILIH.md)
- [Kontrolni seznam za preverjanje in oddajo](PREVERJANJE_IN_ODDAJA.md)
- [Trello kartice in načrt](TRELLO_KARTICE.md)
- [Trello tabla GearRent](https://trello.com/b/dp02UxVX/gearrent-projektna-naloga)
- [Predstavitev projekta](PREDSTAVITEV.md)
- [Navodila za GitHub](KAKO_ODDAS_GITHUB.md)

## Omejitve trenutne različice

To je **frontend z lokalnimi predstavitvenimi podatki**. Iskanje in filtriranje delujeta na vzorčnih podatkih. Obrazci prijave, registracije in rezervacije prikazujejo uporabniški tok, vendar podatkov ne pošiljajo na strežnik in jih ne shranjujejo v bazo. Ni Node.js backenda, REST API-ja, podatkovne baze, dejanske avtentikacije ali avtorizacije. To je skladno z obsegom te vaje; te funkcionalnosti so načrtovane za nadaljnji razvoj.

## Osnutki in projektno poročilo

Pet PNG osnutkov zaslonov, diagram podatkovnega modela, diagram hierarhije komponent ter Word/PDF projektno poročilo so priloženi v ZIP paketu za Moodle. Ti binarni dodatki v tem GitHub repozitoriju trenutno niso naloženi. Resnične posnetke delujoče aplikacije je treba narediti po lokalnem zagonu; osnutkov ne zamenjuj z dejanskimi posnetki aplikacije.

## Dnevnik napredka

- **1. teden:** načrt aplikacije, funkcionalnosti, vlogi, podatkovni model, osnutki zaslonov, seznam komponent in začetni projekt.
- **2. teden:** osnovno ogrodje Angular, glava, navigacija, noga, poti in povezane komponente.
- **3. teden:** katalog, podrobnosti, rezervacije, administracija in vizualni obrazci.
- **4. teden:** ponovna uporaba komponent, enoten videz in odzivnost.
- **5. teden:** Angular Material in Font Awesome.
- **6. teden:** pripravljena kontrolna lista za zagon, build, ročno preverjanje in oddajo. Lokalni zagon in build mora izvajalec potrditi na svojem računalniku.
