# Audit teamcyclus

| Prioriteit | Onderdeel | Vooraf | Bron en wijziging | Controle |
|---|---|---|---|---|
| P0 | Aanwezigheid | Gedeeltelijk | Eén selectiefilter voor instroom, vertrek, gastrol en afgelasting. Historische vertrekdatums worden niet geschat. | Fixture van 17 september met de oude code zonder de afgelaste training opnieuw berekend |
| P0 | Rollen en opslag | Bestaand | Teamstate, back-up en bestaande autorisatie blijven leidend. Geen externe verwerking. | Tests voor sync en herstel, geen productieproef |
| P1 | Wedstrijd en training | Gedeeltelijk | Dagpagina’s, selectie, wedstrijdblad, vormen, minuten, afwezigheid en evaluatie hergebruikt. Uitvoering in trainingEvaluation.actual. | Browserroutes en duplicatietests |
| P1 | Periodisering en spelprincipes | Gedeeltelijk | Ingesteld weekaccent, wedstrijddatum en analyse gekoppeld. Methodiek blijft ongewijzigd. | Browserroutes |
| P2 | Dashboard, beslissingen en staf | Gedeeltelijk | Acties uit planning, analyse en staf. Clubbrede staf zonder teamcode blijft in de toolkit. | Browserroutes |
| P2 | Radar en spelershistorie | Gedeeltelijk | Drempel per team, maximaal zes registraties, doelen, minuten en notities. Geen inzetbaarheidsadvies. | Selectietests en browserroutes |
| P2 | Weekreview | Ontbrak | Negen verwijzingen en vinkjes per team en maandag. Evaluatietekst blijft in de bron. | Teamtest en herladen |
| P3 | Mobiel | Gedeeltelijk | Flexibele actiekaarten en titels | Zeven breedtes |
| P4 | Bibliotheek en seizoensoverdracht | Gedeeltelijk | Bestaande templates, dupliceren, archief en exports behouden. Favorieten, nieuwe overdracht en uitgebreidere trendregels blijven open. | Bestaande regressietests |

Een tweede takenlijst, dubbel evaluatieformulier en nieuw belastingsmodel zijn overbodig. De radar gebruikt ingevulde statussen. Het seizoenpercentage gebruikt alle relevante trainingen. Een ontbrekende registratie is dus geen geregistreerde afwezigheid.
