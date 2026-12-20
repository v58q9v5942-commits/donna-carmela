// Déclare les fichiers de données du site pour qu'Astro sache les lire.
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';

// Infos pratiques : adresse, contact, horaires, réseaux (src/data/infos.yaml)
const infos = defineCollection({
  loader: file('src/data/infos.yaml'),
});

export const collections = { infos };
