# GitHub – objava GearRent

**Repozitorij:** https://github.com/renejanzekovic/GearRent

Projekt se objavlja kot izvorna koda in dokumentacija, ne kot ZIP datoteka. V GitHubu mora biti v korenski mapi `package.json`, `angular.json`, `README.md` in mapa `src/`.

## Lokalna objava prek Git
Če želiš posodobiti repozitorij iz svojega računalnika:

```powershell
git --version
git status
git add .
git commit -m "GearRent - posodobitev projektne naloge"
git push
```

Odpri mapo `GearRent` v VS Code; ne odpri nadrejene mape ZIP-a. Repozitorij že obstaja, zato ne ponavljaj `git init` ali `git remote add origin`, če sta že nastavljena.

## Kaj ne objavljati
- `node_modules/`
- `dist/`
- `.angular/`
- lokalnih datotek z gesli ali skrivnostmi

Projektni `.gitignore` te mape že izključuje.
