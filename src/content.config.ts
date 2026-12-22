// Déclare les fichiers de données du site pour qu'Astro sache les lire.
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typoDonnees } from './utils/format';

// Apostrophes et espaces sont corrigés automatiquement dans tous les textes :
// on peut écrire normalement dans les fichiers YAML.
const textes = z.any().transform(typoDonnees);

// Infos pratiques : adresse, contact, horaires, réseaux (src/data/infos.yaml)
const infos = defineCollection({
  loader: file('src/data/infos.yaml'),
  schema: textes,
});

// Annonces de la page d'accueil (src/data/annonces.yaml)
const annonces = defineCollection({
  loader: file('src/data/annonces.yaml'),
  schema: textes,
});

// La carte : plats et boissons (src/data/carte.yaml)
const carte = defineCollection({
  loader: file('src/data/carte.yaml'),
  schema: textes,
});

// Menu du jour (src/data/menu-du-jour.yaml)
const menuDuJour = defineCollection({
  loader: file('src/data/menu-du-jour.yaml'),
  schema: textes,
});

// Le récit de la page « Notre histoire » (src/data/histoire.yaml)
const histoire = defineCollection({
  loader: file('src/data/histoire.yaml'),
  schema: textes,
});

// Réglages de la réservation en ligne (src/data/reservation.yaml)
const reservation = defineCollection({
  loader: file('src/data/reservation.yaml'),
  schema: textes,
});

// Galerie photos (src/data/galerie.yaml)
const galerie = defineCollection({
  loader: file('src/data/galerie.yaml'),
  schema: textes,
});

// Questions fréquentes (src/data/faq.yaml)
const faq = defineCollection({
  loader: file('src/data/faq.yaml'),
  schema: textes,
});

// Mentions légales et confidentialité (src/data/mentions.yaml)
const mentions = defineCollection({
  loader: file('src/data/mentions.yaml'),
  schema: textes,
});

export const collections = { infos, annonces, menuDuJour, carte, histoire, reservation, galerie, faq, mentions };
