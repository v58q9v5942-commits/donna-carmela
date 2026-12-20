// ==============================================================
//  TEXTES DE L'INTERFACE (menu, boutons, pied de page…)
//  Tous les petits textes communs à plusieurs pages sont ici.
//  Pour traduire le site plus tard, on ajoutera un bloc `nl`,
//  `en` et `it` avec les mêmes clés.
// ==============================================================

export const langues = {
  fr: 'Français',
  // nl: 'Nederlands',
  // en: 'English',
  // it: 'Italiano',
} as const;

export type Langue = keyof typeof langues;
export const langueParDefaut: Langue = 'fr';

export const ui = {
  fr: {
    'lien.evitement': 'Aller au contenu',
    'nav.titre': 'Navigation principale',
    'nav.menu': 'Menu',
    'nav.accueil': 'Accueil',
    'nav.histoire': 'Notre histoire',
    'nav.carte': 'La carte',
    'nav.galerie': 'Galerie',
    'nav.infos': 'Infos pratiques',
    'nav.faq': 'Questions fréquentes',
    'nav.mentions': 'Mentions légales et confidentialité',
    'bouton.reserver': 'Réserver une table',
    'bouton.carte': 'Voir la carte',
    'pied.adresse': 'Adresse',
    'pied.horaires': 'Horaires',
    'pied.contact': 'Contact',
    'pied.suivre': 'Suivez-nous',
    'pied.bientot': 'bientôt disponible',
    'pied.ferme': 'Fermé',
    'pied.horaires-legende': "Horaires d'ouverture",
    'pied.jour': 'Jour',
    'pied.midi': 'Midi',
    'pied.soir': 'Soir',
    'pied.fictif':
      'Restaurant fictif : ce site est un projet de démonstration. Adresse, téléphone et e-mail sont inventés.',
    'pied.droits': 'Tous droits réservés.',

    // --- Page d'accueil ---
    'accueil.sous-titre': 'Restaurant napolitain · Ixelles',
    'accueil.objets': 'Découvrir Donna Carmela',
    'accueil.menu.titre': 'La carte',
    'accueil.histoire.titre': 'Notre histoire',
    'accueil.carton.titre': 'Réserver une table',
    'accueil.galerie.titre': 'Galerie',
    'accueil.postale.titre': 'Infos pratiques',
    'accueil.postale.texte': 'Adresse, horaires et contact.',
    'accueil.postale.cachet': 'Bruxelles',
    'accueil.annonce': 'Annonce',
    'accueil.menu-jour.lien': 'Voir la carte',
    'accueil.aujourdhui.titre': "Aujourd'hui",
    'accueil.aujourdhui.repli': 'Consultez nos horaires d’ouverture.',
    'accueil.aujourdhui.lien': 'Tous les horaires',
    'accueil.aujourdhui.ferme': 'Fermé aujourd’hui',
    'accueil.aujourdhui.et': 'et',

    // --- Page « La carte » ---
    'carte.titre': 'La carte',
    'carte.intro': 'Les recettes de Carmela et les pizzas d’Enzo, comme à Naples.',
    'carte.categories': 'Catégories de la carte',
    'carte.menu-jour.titre': 'Menu del giorno',
    'carte.menu-jour.service': 'Servi',
    'carte.menu-jour.entree': 'Entrée',
    'carte.menu-jour.plat': 'Plat',
    'carte.menu-jour.dessert': 'Dessert',
    'carte.allergenes': 'Allergènes',
    'carte.signature': 'Plat signature : une recette de la famille',
    'carte.legende.titre': 'Allergènes et plats signature',
    'carte.legende.texte':
      'Touchez ou survolez une icône pour voir son nom. Une allergie ou une question ? Parlez-en à notre équipe avant de commander.',
    'carte.vin': 'Vin',
    'carte.verre': 'Verre',
    'carte.bouteille': 'Bouteille',
    'carte.pas-au-verre': 'Non servi au verre',
    'carte.navigation': 'Aller à',

    // --- Page « Notre histoire » ---
    'histoire.titre': 'Notre histoire',
    'histoire.intro': 'Deux frères, une grand-mère et un carnet de recettes : de Naples à Bruxelles.',
    'histoire.chapitre': 'Chapitre',
    'histoire.fin': 'Venez goûter aux pages du carnet de Carmela.',

    // --- Les 14 allergènes (règlement européen) ---
    'allergene.gluten': 'Gluten',
    'allergene.crustaces': 'Crustacés',
    'allergene.oeufs': 'Œufs',
    'allergene.poissons': 'Poissons',
    'allergene.arachides': 'Arachides',
    'allergene.soja': 'Soja',
    'allergene.lait': 'Lait',
    'allergene.fruits_a_coque': 'Fruits à coque',
    'allergene.celeri': 'Céleri',
    'allergene.moutarde': 'Moutarde',
    'allergene.sesame': 'Graines de sésame',
    'allergene.sulfites': 'Sulfites',
    'allergene.lupin': 'Lupin',
    'allergene.mollusques': 'Mollusques',
  },
} as const;

// Adresses (URL) des pages. Pourront être traduites plus tard.
export const chemins = {
  fr: {
    accueil: '/',
    histoire: '/notre-histoire',
    carte: '/carte',
    reservation: '/reservation',
    galerie: '/galerie',
    infos: '/infos-pratiques',
    faq: '/faq',
    mentions: '/mentions-legales',
  },
} as const;

export type Page = keyof (typeof chemins)['fr'];

/** Renvoie une fonction `t('cle')` qui donne le texte dans la bonne langue. */
export function useTranslations(langue: Langue = langueParDefaut) {
  return function t(cle: keyof (typeof ui)['fr']): string {
    return ui[langue][cle] ?? ui[langueParDefaut][cle];
  };
}

/** Renvoie l'adresse d'une page dans la bonne langue. */
export function cheminVers(page: Page, langue: Langue = langueParDefaut): string {
  return chemins[langue][page];
}
