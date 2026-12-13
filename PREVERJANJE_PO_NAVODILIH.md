# Preverjanje GearRent po navodilih učitelja

**Podlaga:** Moodle »Vaja 2: Komponente v Angularju«  
**Projekt:** GearRent – sistem za izposojo in rezervacijo opreme

## Povzetek
Projekt vsebuje načrt aplikacije, podatkovni model, osnutke zaslonov, Angular izvorno kodo, dokumentacijo in šesttedenski plan. V kodi je 17 lastnih standalone komponent in 8 vsebinskih poti. Več komponent je ponovno uporabljenih. Uporabljeni so Angular Material moduli in Font Awesome ikone prek TypeScripta ter `<fa-icon>`.

Osnovna struktura 2. tedna je pripravljena kot statični komponentni okvir. V končni kodi so `@if` in `@for` uporabljeni v razširitvah poznejših tednov. V HTML ni `*ngIf` ali `*ngFor`.

## Preverjanje zahtev

| Zahteva | Vsebina v projektu | Kaj še potrditi |
|---|---|---|
| Ideja, problem in ciljna skupina | GearRent, sistem za evidenco in rezervacijo skupne opreme. | Potrditev ideje pri učitelju, če je zahtevana. |
| Funkcionalnosti in vloge | Načrt kataloga, rezervacij, administracije; vlogi uporabnik in administrator. | Vloge so načrtovane, ne povezane s pravo avtentikacijo. |
| Podatkovni model | User, Category, Location, Equipment, Reservation, Handover. | Model je načrt, baza ni vzpostavljena. |
| Osnutki zaslonov | Pet PNG osnutkov v Moodle ZIP-u. | Osnutki niso posnetki končne aplikacije. |
| Angular komponente | 17 lastnih standalone komponent, 8 poti. | Lokalno preveri zagon. |
| Ponovna uporaba | EquipmentCard, StatusBadge, PageTitle, InfoPanel in druge skupne komponente. | Preglej dejanski prikaz strani. |
| Angular Material | Gumbi, kartice, form-field, input, select in tabs. | Potrdi delovanje v brskalniku. |
| Font Awesome | Ikone so uvožene v TypeScript in prikazane prek `fa-icon`. | Potrdi prikaz ikon v brskalniku. |
| README in dnevnik | README, DNEVNIK_DELA.md in dodatna dokumentacija. | Dopolni z dejanskimi datumi in rezultati. |
| Organizacija dela | [Trello tabla GearRent](https://trello.com/b/dp02UxVX/gearrent-projektna-naloga). | Tabla je zasebna; omogoči učitelju dostop ali dodaj posnetek. |

## Odprti lokalni koraki
- [ ] `npm.cmd install` se uspešno zaključi.
- [ ] `npm.cmd start` zažene aplikacijo na `http://localhost:4200/`.
- [ ] `npm.cmd run build` se uspešno zaključi.
- [ ] Ročno preveri vseh osem poti.
- [ ] Preveri prikaz na računalniku in telefonu.
- [ ] Naredi resnične posnetke zaslona delujoče aplikacije.
- [ ] Omogoči učitelju dostop do GitHub repozitorija in Trello table.
- [ ] Oddaj zahtevana dokazila v Moodle.

## Kaj ni zahtevano
Backend, podatkovna baza, REST API, dejanska prijava/registracija, avtorizacija in trajno shranjevanje niso zahtevani v tej vaji. Te funkcionalnosti morajo biti načrtovane in dokumentirane za nadaljnji razvoj.

**Pomembno:** v pripravljalnem okolju lokalni npm install in Angular build nista bila potrjena. Zato ju ne označujemo kot uspešna, dokler ju ne izvedeš na svojem računalniku.
