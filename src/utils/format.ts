// Petits outils de mise en forme partagés par plusieurs pages.

/** Prix en euros à la belge : 9 → « 9 € », 4.5 → « 4,50 € ». */
export function formaterPrix(prix: number): string {
  const entier = Number.isInteger(prix);
  return (
    new Intl.NumberFormat('fr-BE', {
      minimumFractionDigits: entier ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(prix) + ' €'
  );
}

/** Jours où le restaurant sert le midi, en toutes lettres : « du mardi au dimanche ». */
export function periodeMidi(jours: { jour: string; midi: unknown }[]): string {
  const midis = jours.filter((j) => j.midi).map((j) => j.jour.toLowerCase());
  return midis.length > 1 ? `du ${midis[0]} au ${midis[midis.length - 1]}` : (midis[0] ?? '');
}

/**
 * Typographie française : remplace l'espace devant « : ; ! ? » » et après « « »
 * par une espace insécable, pour que ces signes ne se retrouvent jamais
 * seuls en début de ligne.
 */
export function typoFr(texte: string): string {
  return texte.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
}
