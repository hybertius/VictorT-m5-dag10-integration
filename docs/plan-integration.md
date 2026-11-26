# Integrationsplan

## Integrationsflödet

### Händelse

När sidan öppnas startar hämtningen av menyn och vädret för den valda staden.
När användaren ändrar stad eller skickar väderformuläret startar en ny väderhämtning.

### Hämtning

Menyn och vädret hämtas oberoende av varandra. Vädret hämtas för den valda stadens koordinater.
Om flera väderanrop pågår samtidigt används bara svaret från det senaste.
Om vädret kommer före menyn räknas rekommendationen om när menyn har laddats.

### Siduppdateringar

Under hämtningen visas ett laddningstillstånd.
När hämtningen lyckas visas vädret, rekommendationen och markeringarna på de rekommenderade rätterna.
Vid fel visas felmeddelandet och en knapp för att försöka igen.
Efter ett filterbyte läggs rekommendationens markeringar tillbaka på menyn.

## Flödesschema

**Textbeskrivning:** När sidan öppnas startar hämtningen av menyn och vädret för den valda staden, oberoende av varandra. När användaren byter stad eller skickar väderformuläret startar en ny väderhämtning. Under hämtningen visas laddning. Svar från äldre anrop ignoreras. Vid fel visas ett felmeddelande med en knapp för att försöka igen. När vädret har hämtats visas det. När både menyn och vädret är klara beräknas och visas rekommendationen och rätterna markeras. När filtret ändras ritas menyn om och rekommendationsmarkeringarna läggs tillbaka.

<details>
<summary>Visa flödesschemat</summary>

```mermaid
flowchart TD
    Start["Sidan öppnas"] --> Menu["Hämta menyn"]
    Start --> WeatherRequest["Hämta vädret för vald stad"]
    CityChange["Användaren byter stad eller skickar formuläret"] --> WeatherRequest
    WeatherRequest --> Loading["Visa laddning"]
    Loading --> Latest{"Är svaret från det senaste väderanropet?"}
    Latest -->|Nej| Ignore["Ignorera svaret"]
    Latest -->|Ja| Success{"Lyckades hämtningen?"}
    Success -->|Nej| Error["Visa felmeddelande och Försök igen"]
    Error -->|Försök igen| WeatherRequest
    Success -->|Ja| ShowWeather["Visa vädret"]
    Menu --> Both["Meny och väder klara"]
    ShowWeather --> Both
    Both --> Recommendation["Beräkna och visa rekommendationen"]
    Recommendation --> Mark["Markera rekommenderade rätter"]
    Filter["Användaren ändrar filtret"] --> Redraw["Rita om menyn"]
    Redraw --> Mark
```

</details>

## Testnoteringar

- **Snabba stadsbyten:** Med en simulerad långsam väderhämtning för Göteborg och en snabbare för Kiruna kom Kiruna-svaret först. När Göteborgs äldre svar kom senare visade sidan fortfarande Kiruna.
- **Offline och återförsök:** Offline visades en felruta med *Försök igen*. När nätet var tillbaka fungerade knappen och Malmö-vädret visades.
- **Filter:** Rekommendationsraden fanns kvar när filtret ändrades till lunch. Inga lunchrätter markerades för det kalla testvädret. När filtret ändrades till drycker markerades Bryggkaffe, Latte och Varm choklad igen.
- **Omladdning:** Efter omladdning hämtades menyn och vädret för den förvalda staden Stockholm, och rekommendationen visades.
- **Rättningar:** Inga funktionsrättningar behövdes i `main.ts`; integrationen fungerade redan. Kommentaren om äldre svar flyttades intill kontrollen som ignorerar dem.

Laserpekare ej inkluderad - inväntar godkännande av inköpsorder
