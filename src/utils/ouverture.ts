// Le restaurant est-il ouvert ? Sinon, quand ouvre-t-il ?
type Service = { debut: string; fin: string } | null;
export type Jour = { jour: string; midi: Service; soir: Service };

const minutes = (h: string) => {
  const [hh, mm] = h.split(':').map(Number);
  return hh * 60 + mm;
};

/**
 * @param jours      la semaine, du lundi au dimanche (infos.yaml)
 * @param jour       aujourd'hui : 0 = lundi … 6 = dimanche
 * @param maintenant minutes depuis minuit
 * @returns ouvert + heure de fermeture, ou prochaine ouverture (« dans » n jours)
 */
export function statutOuverture(jours: Jour[], jour: number, maintenant: number) {
  for (let dans = 0; dans <= 7; dans++) {
    for (const service of ['midi', 'soir'] as const) {
      const s = jours[(jour + dans) % 7][service];
      if (!s) continue;
      if (dans === 0 && maintenant >= minutes(s.fin)) continue; // déjà passé
      const ouvert = dans === 0 && maintenant >= minutes(s.debut);
      return { ouvert, dans, service, heure: ouvert ? s.fin : s.debut };
    }
  }
  return null; // tout est fermé
}
