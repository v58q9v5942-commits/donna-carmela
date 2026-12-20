// Astro range les entrées d'un fichier de données par ordre alphabétique.
// Cette fonction retrouve l'ordre dans lequel elles sont écrites dans le
// fichier YAML, pour afficher les éléments dans le même ordre.
import { readFileSync } from 'node:fs';

export function ordreDuFichier(chemin: string): string[] {
  return [...readFileSync(chemin, 'utf8').matchAll(/^([a-z_]+):/gm)].map((m) => m[1]);
}
