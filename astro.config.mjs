// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Configuration générale du site Donna Carmela
// https://astro.build/config
export default defineConfig({
  // Adresse du site en ligne : sert à l'aperçu quand on partage un lien.
  site: 'https://donna-carmela.vercel.app',

  // Langues du site.
  // Pour l'instant : français uniquement.
  // Plus tard, on ajoutera 'nl', 'en' et 'it' dans la liste `locales`.
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
    routing: {
      // Le français reste à la racine du site (/carte), les autres langues
      // auront un préfixe (/nl/..., /en/..., /it/...).
      prefixDefaultLocale: false,
    },
  },

  // Polices du site, téléchargées et servies par le site lui-même
  // (pas d'appel à Google à chaque visite).
  fonts: [
    {
      // Police des titres : Bodoni, créée par l'Italien Giambattista Bodoni.
      provider: fontProviders.google(),
      name: 'Bodoni Moda',
      cssVariable: '--police-titre',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      // Police du texte : simple et très lisible, y compris sur mobile.
      provider: fontProviders.google(),
      name: 'Jost',
      cssVariable: '--police-texte',
      weights: ['400 600'],
      styles: ['normal'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
