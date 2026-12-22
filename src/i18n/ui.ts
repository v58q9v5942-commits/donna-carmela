// ==============================================================
//  TEXTES DE L'INTERFACE (menu, boutons, pied de page…)
//  Tous les petits textes communs à plusieurs pages sont ici.
//  Pour traduire le site plus tard, on ajoutera un bloc `nl`,
//  `en` et `it` avec les mêmes clés.
// ==============================================================

import { typoFr } from '../utils/format';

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

    // --- Page « Réservation » ---
    'resa.titre': 'Réservation',
    'resa.intro': 'Réservez votre table en ligne, jusqu’à 30 jours à l’avance.',
    'resa.demo': 'Site de démonstration : ce formulaire n’enregistre rien et n’envoie aucun e-mail. Votre demande ne sera pas transmise au restaurant.',
    'resa.formulaire': 'Demande de réservation',
    'resa.obligatoire': 'Tous les champs sont obligatoires, sauf ceux marqués « facultatif ».',
    'resa.facultatif': 'facultatif',
    'resa.table': 'Votre table',
    'resa.personnes': 'Nombre de personnes',
    'resa.personnes.choisir': 'Choisissez…',
    'resa.personne': 'personne',
    'resa.personnes.pluriel': 'personnes',
    'resa.groupe.option': 'personnes ou plus',
    'resa.groupe.titre': 'Vous êtes un groupe ?',
    'resa.groupe.texte': 'Pour les tables de plus de 8 personnes, appelez-nous : nous préparerons votre venue ensemble.',
    'resa.date': 'Date',
    'resa.date.aide': 'Aujourd’hui ou dans les 30 prochains jours.',
    'resa.heure': 'Heure',
    'resa.heure.aide': 'Choisissez d’abord une date : les heures disponibles s’afficheront ici.',
    'resa.midi': 'Midi',
    'resa.soir': 'Soir',
    'resa.complet': 'Plus aucune heure disponible ce jour-là. Choisissez une autre date.',
    'resa.coordonnees': 'Vos coordonnées',
    'resa.prenom': 'Prénom',
    'resa.nom': 'Nom',
    'resa.email': 'E-mail',
    'resa.telephone': 'Téléphone',
    'resa.precisions': 'Précisions',
    'resa.occasion': 'Occasion',
    'resa.occasion.aucune': 'Aucune en particulier',
    'resa.message': 'Message',
    'resa.message.aide': 'Allergies, chaise haute, fauteuil roulant…',
    'resa.envoyer': 'Envoyer ma demande',
    'resa.sans-js': 'Pour essayer ce formulaire de démonstration, activez JavaScript dans votre navigateur.',
    'resa.erreur.personnes': 'Choisissez le nombre de personnes.',
    'resa.erreur.date': 'Choisissez une date entre aujourd’hui et les 30 prochains jours.',
    'resa.erreur.heure': 'Choisissez une heure.',
    'resa.erreur.prenom': 'Indiquez votre prénom.',
    'resa.erreur.nom': 'Indiquez votre nom.',
    'resa.erreur.email': 'Indiquez une adresse e-mail valide, par exemple prenom.nom@courriel.example.',
    'resa.erreur.telephone': 'Indiquez un numéro de téléphone valide (au moins 8 chiffres), par exemple +32 2 000 00 00.',
    'resa.merci': 'Merci',
    'resa.recu': 'Voici le résumé de votre demande.',
    'resa.demo.fin': 'Ceci est une démonstration : aucune réservation n’a été enregistrée et aucun e-mail n’a été envoyé. Donna Carmela est un restaurant fictif.',
    'resa.recommencer': 'Faire une autre demande',

    // --- Page « Galerie » ---
    'galerie.titre': 'Galerie',
    'galerie.intro': 'La salle, les plats, la cuisine et Naples : notre album de souvenirs.',
    'galerie.illustration': 'Photos d’illustration : Donna Carmela est un restaurant fictif.',
    'galerie.agrandir': 'Agrandir la photo',
    'galerie.visionneuse': 'Photo agrandie',
    'galerie.precedente': 'Photo précédente',
    'galerie.suivante': 'Photo suivante',
    'galerie.fermer': 'Fermer',
    'galerie.photo-par': 'Photo',

    // --- Page « Infos pratiques » ---
    'infos.titre': 'Infos pratiques',
    'infos.intro': 'Nous trouver, nos horaires et comment nous joindre.',
    'infos.trouver': 'Nous trouver',
    'infos.horaires': 'Nos horaires',
    'infos.contact': 'Nous joindre',
    'infos.telephone': 'Téléphone',
    'infos.email': 'E-mail',
    'infos.plan': 'Plan du quartier du Châtelain',
    'infos.plan-description': 'La rue du Bailli relie l’avenue Louise, à l’est, à l’église de la Trinité, à l’ouest. La place du Châtelain est juste au sud. Le restaurant est placé près de la place.',
    'infos.plan-note': 'Plan illustratif : l’adresse du restaurant est fictive.',
    'infos.fin': 'On vous garde une table ?',
    'infos.ouvert': 'Ouvert en ce moment, jusqu’à',
    'infos.ferme': 'Fermé pour l’instant. Ouvre',
    'infos.ce-midi': 'ce midi',
    'infos.ce-soir': 'ce soir',
    'infos.demain-midi': 'demain midi',
    'infos.demain-soir': 'demain soir',
    'infos.a': 'à',

    // --- Page « Questions fréquentes » ---
    'faq.intro': 'Ouvrez une question pour lire la réponse.',
    'faq.lien-carte': 'Voir la carte et les allergènes',
    'faq.lien-infos': 'Voir le plan et les lignes de tram et de bus',
    'faq.fin': 'Une autre question ?',

    // --- Page « Mentions légales » ---
    'mentions.sommaire': 'Sommaire',
    'mentions.fictif.titre': 'Ce restaurant n’existe pas',
    'mentions.numero': 'Numéro d’entreprise',
    'mentions.par': 'par',

    // --- Page introuvable (404) ---
    '404.titre': 'Cette page n’est pas à la carte',
    '404.texte': 'L’adresse est peut-être mal écrite, ou la page a changé de place.',
    '404.accueil': 'Retour à l’accueil',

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
    return typoFr(ui[langue][cle] ?? ui[langueParDefaut][cle]);
  };
}

/** Renvoie l'adresse d'une page dans la bonne langue. */
export function cheminVers(page: Page, langue: Langue = langueParDefaut): string {
  return chemins[langue][page];
}
