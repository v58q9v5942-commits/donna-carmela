// ============================================================
//  Petits outils de dates pour la réservation.
//  Les dates sont des « jours de calendrier » (AAAA-MM-JJ), sans fuseau :
//  le 14 octobre reste le 14 octobre, quel que soit le pays du visiteur.
//  « Aujourd'hui » et « maintenant » sont pris à l'heure de Bruxelles,
//  celle du restaurant.
// ============================================================

const FUSEAU = 'Europe/Brussels';

/** Date du jour à Bruxelles, au format AAAA-MM-JJ. */
export function aujourdhuiBruxelles(): string {
  // Le format suédois (sv-SE) écrit justement les dates en AAAA-MM-JJ
  return new Intl.DateTimeFormat('sv-SE', { timeZone: FUSEAU }).format(new Date());
}

/** Heure actuelle à Bruxelles, en minutes depuis minuit (ex. 14h30 → 870). */
export function maintenantMinutesBruxelles(): number {
  const [h, m] = new Intl.DateTimeFormat('fr-BE', { timeZone: FUSEAU, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .format(new Date())
    .split(':')
    .map(Number);
  return h * 60 + m;
}

// Calculs sur un jour de calendrier : on passe par midi UTC,
// ce qui évite tout décalage lié aux changements d'heure.
const versDate = (jour: string) => {
  const [a, m, j] = jour.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, j, 12));
};

/** Ajoute des jours à une date AAAA-MM-JJ. */
export function ajouterJours(jour: string, n: number): string {
  const d = versDate(jour);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Jour de la semaine : 0 = lundi … 6 = dimanche (ordre du fichier infos.yaml). */
export function jourDeLaSemaine(jour: string): number {
  return (versDate(jour).getUTCDay() + 6) % 7;
}

/** « samedi 9 janvier 2027 » */
export function dateEnToutesLettres(jour: string, langue = 'fr-BE'): string {
  return new Intl.DateTimeFormat(langue, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(
    versDate(jour),
  );
}
