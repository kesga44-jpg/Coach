# COACH-UI-01 — UI-audit en uitvoeringsplan

## Baseline
Versie 2.11.0 volgens package.json en index.html; README noemt nog 2.10.1. Statische PWA, vanilla JS, geen buildstap. Broninspectie van index.html, style.css, functienamen in app.js, AGENTS.md en architectuur/datamodeldocumentatie. Geen visuele browseraudit of testuitvoering in deze fase.

## Bevindingen
- Desktop heeft 15 navigatieknoppen; mobiel vijf, inclusief Meer. Behoud alle routes en data-page-contracten.
- Vandaag, spelersprofiel, trainingsdag, wedstrijddag en statistieken hebben bestaande renderfuncties. Verbeter deze in plaats van parallelle modules te bouwen.
- style.css bevat centrale tokens maar ook 165 unieke zes-cijferige hexkleurstrings en 28 mediaregels (inclusief reduced motion). Niet alle kleuren zijn merkkleuren: veld, status en export moeten apart blijven.
- Bestaande focus-visible en reduced-motion-regels behouden. Kleine icon buttons (40px) en tabellen met min-width 680px verdienen mobiele verificatie.
- app.js is omvangrijk (circa 506k tekens); houd uitbreidingen lokaal en volg AGENTS.md.
- Groen blijft de huisstijl; rood-wit vereist afzonderlijk akkoord. Wedstrijdblad blijft ongemoeid tenzij specifiek gevraagd.

## Uitvoering
| PR | Scope | Basis |
|---|---|---|
| UI-01 | Audit (dit document) | main |
| UI-02 | Visueel neutrale tokens voor componenten | UI-01 |
| UI-03 | Mobiele bediening en navigatie | UI-02 |
| UI-04 | Vandaag: eerstvolgende acties en gebeurtenissen | UI-03 |
| UI-05 | Spelersprofiel: samenvatting en details | UI-03 |
| UI-06 | Aanwezigheid: snelle registratie | UI-03 |
| UI-07 | Trainingsdag en planning | UI-03 |
| UI-08 | Wedstrijddag en voorbereiding | UI-03 |
| UI-09 | Statistieken en leesbare grafieken | UI-03 |
| UI-10 | Feedback en micro-interacties | geïntegreerde UI-04–09 |
| UI-11 | Lokale dashboardvoorkeuren | UI-04 |
| UI-12 | Geïntegreerde regressiecontrole | alle voorgaande |

Parallel alleen bij daadwerkelijk gescheiden wijzigingen; gedeelde app.js/style.css en versiebestanden kunnen conflicten geven. Retarget afhankelijke PR's naar main na integratie en controleer diff/CI. Eigenaar merget; geen automatische merges.

## Acceptatie
- npm run check en npm test groen voor codewijzigingen; browsercontrole op 375, 768 en 1280 px, plus offline start en navigatie.
- Alle bestaande routes, teamselectie, zoekfunctie, undo, modals, opslag, kennisbank en exports behouden.
- Rekenregels, trainingsgroepen, gastspelers, aanmelddatum, wedstrijdstatus en rugnummers niet wijzigen.
- Geen productie-SQL, externe AI, nieuwe CDN-scripts of koppelingen met andere apps.
- UI-02 moet visueel neutraal zijn; screenshots vóór/na vergelijken. Latere wijzigingen per onderwerp testen.
- Volg versie- en cachecontract uit AGENTS.md bij releases. Deze documentatie-PR verandert geen runtime en vereist geen versieophoging.

## Open punten
Werkelijke mobiele weergave, contrast, toetsenbordbediening, CI-status en regressies nog verifiëren. Oorspronkelijke inspiratievideo's niet opnieuw bekeken; ontwerpprincipes komen uit de besproken samenvatting.
