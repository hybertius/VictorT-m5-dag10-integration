// Dag 10: hantera att svar kan komma i fel ordning (race condition).
//
// Problem: användaren väljer Stockholm och sedan snabbt Kiruna. Svaret för Stockholm råkar komma
// SIST och skriver över Kiruna. Sidan visar fel stad.
//
// senasteVinner(fn) tar en async funktion och returnerar en ny async funktion som anropar fn med
// samma argument. Varje anrop får ett löpnummer. När svaret kommer ska den kolla om det
// fortfarande är det senaste anropet.
//   Svaret kom för det SENASTE anropet:  returnera { gammal: false, data }
//   Ett nyare anrop har startat sedan:   returnera { gammal: true }   (utan data)
//   fn kastar ett fel och anropet är det senaste: kasta felet vidare.
//   fn kastar ett fel och anropet är gammalt:     returnera { gammal: true } (felet spelar ingen roll längre)
// Tips: en variabel utanför den returnerade funktionen som räknar upp vid varje anrop.
// Resultatet: antingen "gammal" (ett nyare anrop har startat) eller datan.
// time →
// Stockholm: start #1 ─────────────────── response → stale, ignore
// Kiruna:               start #2 ── response → latest, use

export type SenasteSvar<T> = { gammal: true } | { gammal: false; data: T };

export function senasteVinner<A extends unknown[], T>(fn: (...args: A) => Promise<T>): (...args: A) => Promise<SenasteSvar<T>> {
  let senasteAnropsNummer = 0;
  return async (...args: A): Promise<SenasteSvar<T>> => {
    const anropsNummer = ++senasteAnropsNummer;
    try {
      const data = await fn(...args);
      if (anropsNummer !== senasteAnropsNummer) {
        return { gammal: true };
      }
      return { gammal: false, data };
    } catch (fel) {
      if (anropsNummer !== senasteAnropsNummer) {
        return { gammal: true };
      }
      throw fel;
    }
  };
}

