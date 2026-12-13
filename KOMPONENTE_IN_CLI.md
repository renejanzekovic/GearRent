# Komponente GearRent in Angular CLI

V projektu je 17 lastnih Angular standalone komponent.

| Komponenta | Vloga |
|---|---|
| AppComponent | Korensko ogrodje z router-outlet |
| AppHeaderComponent | Zgornja navigacija |
| AppFooterComponent | Noga aplikacije |
| PageTitleComponent | Ponovljiv naslov in opis strani |
| MetricCardComponent | Številčni povzetek v administraciji |
| StatusBadgeComponent | Status opreme in rezervacij |
| EquipmentCardComponent | Kartica opreme v pregledu in katalogu |
| ReservationRowComponent | Vrstica rezervacije |
| InfoPanelComponent | Informativni panel z ikono |
| DashboardPageComponent | Javna začetna stran izposoje |
| EquipmentPageComponent | Katalog opreme |
| EquipmentDetailPageComponent | Podrobnosti opreme |
| ReservationsPageComponent | Moje rezervacije |
| AdminPageComponent | Administratorski pogled |
| LoginPageComponent | Vizualni obrazec prijave |
| RegisterPageComponent | Vizualni obrazec registracije |
| AboutPageComponent | Informacije o aplikaciji |

## Angular CLI ukazi
V terminalu odpri mapo, v kateri je `package.json`:

```powershell
npm.cmd install
npx.cmd ng generate component shared/example-card --standalone
npm.cmd start
npm.cmd run build
```

Zgornji ukaz `generate` je samo primer za dodatno komponento. Komponente tega projekta so že ustvarjene v `src/app/shared` in `src/app/pages`.
