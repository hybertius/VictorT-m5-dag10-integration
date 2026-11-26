
# Förslag på validering

## Steg 6. Följ och prova integrationen i `src/main.ts`

Starta sidan och följ hur `src/main.ts` kopplar ihop stadsvalet, väderhämtningen, rekommendationen och menyn. Kontrollera att:

- När sidan öppnas hämtas menyn och vädret för den valda staden.
- När du byter stad visas *Laddar...*, därefter vädret, rekommendationen och markeringarna.
- När du byter filter ska de rekommenderade rätterna som visas fortfarande vara markerade.
- Om du byter stad snabbt flera gånger ska sidan visa vädret för den senast valda staden, även om en tidigare väderhämtning blir klar senare. Äldre svar får inte skriva över det nyare resultatet.

Peka ut var `senasteVinner` används och förklara hur det hanterar äldre svar.

*Förslag formulerat tillsammans av Victor och Luna.*

Plocka gärna upp det som passar.
