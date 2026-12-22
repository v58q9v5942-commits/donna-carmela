# BRIEF — Site de Donna Carmela

> Ce document décrit **ce qu'on construit**. Il a été validé question par question avec le porteur du projet.
> Les éléments marqués **[à valider]** sont des propositions de Claude qui devront être confirmées au moment de les construire.
> Les éléments marqués **[fictif]** sont inventés volontairement : le restaurant n'existe pas.

---

## 1. Le concept en une phrase

**Donna Carmela** est un restaurant napolitain **chic mais familial**, ouvert à **Bruxelles** (quartier Châtelain, Ixelles) en **septembre 2026** par deux frères venus de Naples, en hommage à leur grand-mère Carmela.

Le site doit faire ressentir la beauté de Naples et de l'Italie dès la première seconde, donner envie de réserver, et fonctionner aussi bien sur ordinateur que sur mobile.

---

## 2. Identité du restaurant

| Élément | Valeur |
|---|---|
| Nom | **Donna Carmela** (« Donna » = marque de respect napolitaine) |
| Ville d'origine | **Naples** |
| Lieu | Bruxelles, quartier **Châtelain** (Ixelles) |
| Ouverture | **Septembre 2026** |
| Positionnement | Chic mais familial, un très bon restaurant |
| Prix moyen (soir) | **35 à 50 € par personne**, hors boissons |
| Phrase d'accroche | « **De Naples à Bruxelles** » (provisoire, conservée pour l'instant) |
| Logo | Aucun pour l'instant : le nom est écrit dans une belle typographie |

### Notre histoire (histoire « C » — les deux frères)

- **Enzo** a appris la pizza dans la ruelle napolitaine de son enfance.
- **Matteo** s'est formé dans de grandes maisons.
- Ils se retrouvent pour ouvrir un lieu qui leur ressemble à tous les deux : la générosité de la cuisine populaire napolitaine et l'exigence de la grande cuisine. C'est ce qui explique le « chic mais familial ».
- **Carmela** est **leur grand-mère**, celle qui leur a donné le goût de la cuisine. Le restaurant porte son nom en hommage.
- Tous les prénoms et l'histoire sont **[fictif]**.

**Détails tranchés (page « Notre histoire »)** :
- **Enzo** est l'aîné (38 ans) : apprenti pizzaiolo à 16 ans, en 2004, dans sa ruelle des Quartieri Spagnoli.
- **Matteo**, le cadet (34 ans), quitte Naples en 2010 pour une école de cuisine, puis de grandes maisons à **Rome et Paris** (aucun nom de restaurant). En 2019, il arrive à Bruxelles.
- **2024** : Enzo le rejoint à Bruxelles. **Septembre 2026** : ouverture au Châtelain.
- **Carmela**, 85 ans, vit toujours dans les Quartieri Spagnoli. Son **carnet de recettes**, signé d'un « C » à chaque page, a été confié aux frères : c'est l'origine du cachet des plats signature.
- La page raconte l'histoire en **4 chapitres** illustrés à l'encre, écrits en « nous » et signés **Enzo & Matteo**. Texte modifiable dans `src/data/histoire.yaml`. Pas de photo de personnes.

---

## 3. Pages du site

Le site comporte **plusieurs pages**. La page d'accueil donne accès à toutes les autres.

| Page | Contenu |
|---|---|
| **Accueil** | Concept immédiatement compris, accès à toutes les pages (voir §4) |
| **Notre histoire** | Les frères Enzo et Matteo, la grand-mère Carmela, Naples → Bruxelles |
| **La carte** | Carte complète + menu du jour (voir §6) |
| **Réservation** | Formulaire complet, sans enregistrement (voir §7) |
| **Galerie** | Album de 12 photos à bord blanc, 3 par thème : la salle, les plats, la cuisine, Naples. Un clic agrandit la photo, et on ne fait défiler que les photos du même thème. Aucun visage reconnaissable, mention « Photos d'illustration ». Modifiable dans `src/data/galerie.yaml`, crédits dans `CREDITS.md` |
| **Infos pratiques** | Adresse, horaires, contact, réseaux (voir §8) |
| **Questions fréquentes** | Voir §9 |
| **Mentions légales et confidentialité** | Voir §10 |
| **Page introuvable (404)** | « Cette page n'est pas à la carte », avec retour à l'accueil |

**Exclu** : pas de page « Événements et groupes » (les groupes sont seulement redirigés vers le téléphone).

**Aperçu de partage** (WhatsApp, Facebook) : image `public/partage.jpg`, le nom brodé sur la nappe.

Sur chaque page : un menu de navigation et un bouton **« Réserver une table »** facilement accessible.

---

## 4. Page d'accueil — concept « B : la table de Carmela »

- **La nappe** : nappe **vichy rouge et blanche** (style trattoria), vue de dessus, **dessinée en code** (pas de photo). Ce côté « trattoria » est réservé à l'accueil ; le reste du site garde la majolique et l'élégance.
- **Le nom brodé** : « Donna Carmela » et « De Naples à Bruxelles » sont **sur la nappe**, sur un carré de lin blanc à couture pointillée, avec les boutons **« Réserver une table »** (principal) et **« Voir la carte »** (secondaire), visibles dès l'arrivée.
- **Les objets cliquables** : **dessins « à l'encre »** (traits fins bleu cobalt, touches de jaune, de rouge et d'or, style majolique), posés de travers, avec un petit titre dessous :
  - un menu → **La carte**
  - un parchemin (Vésuve, cachet de cire « C ») → **Notre histoire**
  - un carton d'invitation « Una tavola per voi ? » → **Réservation**
  - un appareil photo ancien → **Galerie**
  - la carte postale de Bruxelles (adresse) → **Infos pratiques** (l'adresse y est lisible directement ; elle s'agrandit aussi au clic)
  - décor : assiette, verre, citrons.
- **« Plongée »** : en cliquant sur un dessin, la table zoome et s'efface, et le dessin s'agrandit jusqu'à devenir le haut de la page d'arrivée (transition de page du navigateur). Sans effet sur les navigateurs qui ne la gèrent pas, ni pour les personnes qui préfèrent moins d'animations.
- **Mobile** : la nappe et le nom brodé en haut, puis les objets **les uns sous les autres** en liste illustrée.
- **Sous la table** :
  - **Annonce** modifiable dans `src/data/annonces.yaml` (masquée s'il n'y a rien à annoncer). Annonce actuelle **[fictif]** : « Nous avons ouvert ! ».
  - **Menu du jour** : formule, prix, jours de service (`src/data/menu-du-jour.yaml`).
  - **Aujourd'hui** : horaires du jour, calculés à l'heure de Bruxelles.

---

## 5. Design

### Couleurs — mélange « A : jour napolitain » (palettes Majolique + Rouge Pompéi)

| Rôle | Couleur | Code |
|---|---|---|
| Fond principal | Blanc | `#FFFFFF` |
| Fond secondaire | Blanc cassé | `#F7F7F5` |
| Titres, textes forts | Bleu cobalt | `#0B3C8C` |
| Boutons d'action (Réserver) | Rouge Pompéi | `#A4262C` |
| Détails, filets, prix | Or | `#C9A24A` |
| Motifs de majolique | Jaune | `#F2C230` |

Ambiance : jour, lumière, fond blanc, carreaux de majolique en bandes décoratives. Pas de crème ni de terracotta (jugés trop proches d'autres univers).

### Typographie
**Mixte** : un titre à empattements (style enseigne italienne élégante) + un texte sans empattements très lisible sur mobile. Polices précises **[à valider]**.

### Images
Photos **libres de droits, sans filigrane apparent** (type Unsplash, Pexels). Images liées à Naples, à la cuisine napolitaine et à une salle de restaurant.

### Animations
Non décidées. **[à valider]** une fois le design en place.

### Inspirations
Aucun site de référence imposé.

---

## 6. La carte

Plats **[fictif]**, inventés pour l'instant, cohérents avec Naples et avec le niveau de prix.

### Catégories
1. **Antipasti**
2. **Primi** (pâtes)
3. **Pizze**
4. **Secondi** (viandes et poissons)
5. **Dolci** (desserts)
6. **Bevande** (boissons), avec sous-catégories :
   - Vins : **prix au verre et à la bouteille**
   - Cocktails
   - Softs
   - **Caffè** (café napolitain)
   - **Digestivi** (limoncello, etc.)

**4 à 6 plats par catégorie** (environ 30 plats).

### Menu du jour
- **Entrée + plat + dessert**
- **Le midi uniquement**
- **35 €**

### Affichage d'un plat
- **Nom italien** (titre)
- **Nom français** en dessous, plus discret
- **Prix**
- **Pictos des allergènes** : les **14 allergènes** de la réglementation européenne (gluten, crustacés, œufs, poissons, arachides, soja, lait, fruits à coque, céleri, moutarde, graines de sésame, sulfites, lupin, mollusques). Une icône par allergène, une **légende en bas de la carte**, le nom de l'allergène affiché au survol (ordinateur) ou au toucher (mobile).
- **Picto « signature »** pour les plats emblématiques (ex. les recettes de Carmela).
- Pas de picto végétarien ni piquant.

### Stockage
Tous les plats sont dans un **fichier de données séparé du code**, facile à modifier sans toucher au reste du site : `src/data/carte.yaml` (carte) et `src/data/menu-du-jour.yaml` (les 3 plats du jour, à changer chaque matin).

### Décisions de mise en page (validées)
- **Une seule page**, avec une **barre des catégories** collée en haut pendant le défilement ; la catégorie visible est surlignée.
- **Menu du jour** en premier, avec ses **3 plats du jour** (entrée, plat, dessert).
- Pas de description sous les plats : nom italien, nom français, prix, pictos.
- Picto **signature** : le **cachet de cire « C »** de Carmela (rouge Pompéi).
- Pictos d'allergènes **dessinés à l'encre** ; leur nom s'affiche dans une bulle au survol ou au toucher, et une **légende** complète est en bas de page.
- Vins de Campanie en tableau (verre 15 cl / bouteille 75 cl), sans nom de producteur.

---

## 7. Réservation

### Champs du formulaire
- Nom
- Prénom
- E-mail
- Téléphone
- Date
- Heure
- Nombre de personnes
- Occasion (facultatif : anniversaire, etc.)
- Message libre (allergies, chaise haute…)

### Règles
- **Maximum 8 personnes** en ligne. **À partir de 9 personnes** : message invitant à appeler le restaurant.
- Réservation possible **jusqu'à 30 jours à l'avance**.
- Les heures proposées respectent les **horaires d'ouverture** (§8) : un créneau **toutes les 15 minutes**, dernière réservation **1 heure avant la fermeture** (midi 12h00 → 13h30, soir 18h30 → 21h30).
- **Le jour même** : possible, seulement pour les créneaux qui commencent **au moins 2 heures plus tard** (heure de Bruxelles).
- **Occasion** : liste au choix (anniversaire, anniversaire de mariage, repas d'affaires, demande en mariage, autre).
- **Choix de la date** : calendrier du navigateur, limité à aujourd'hui → +30 jours. **Choix de l'heure** : pastilles groupées « Midi » / « Soir ».
- **Nombre de personnes** : liste de 1 à 8 + « 9 personnes ou plus », qui remplace la suite du formulaire par un bouton d'appel.
- Tous ces réglages se modifient dans `src/data/reservation.yaml`.
- Vérification des champs (champs obligatoires, format e-mail et téléphone) avec messages d'erreur clairs.

### Après l'envoi
- **Rien n'est enregistré** : pas de base de données, aucun envoi d'e-mail.
- Affichage d'un **message de confirmation clair**, avec le **résumé de la demande**, précisant que la réservation **n'est pas encore réelle**.

---

## 8. Infos pratiques

| Élément | Valeur |
|---|---|
| Adresse **[fictif]** | **Rue des Majoliques 12, 1050 Ixelles** (rue inventée ; aucune rue de ce nom trouvée à Bruxelles lors d'une recherche web) |
| Téléphone **[fictif]** | **+32 2 000 00 00** (préfixe non attribué) |
| E-mail **[fictif]** | **ciao@donnacarmela.example** (extension `.example` réservée, ne peut appartenir à personne) |
| Réseaux sociaux | Icônes Instagram et Facebook **visibles mais non cliquables** tant que les comptes n'existent pas |

### Horaires
| Jour | Midi | Soir |
|---|---|---|
| Lundi | Fermé | 18h30 – 22h30 |
| Mardi | 12h00 – 14h30 | 18h30 – 22h30 |
| Mercredi | 12h00 – 14h30 | 18h30 – 22h30 |
| Jeudi | 12h00 – 14h30 | 18h30 – 22h30 |
| Vendredi | 12h00 – 14h30 | 18h30 – 22h30 |
| Samedi | 12h00 – 14h30 | 18h30 – 22h30 |
| Dimanche | 12h00 – 14h30 | Fermé |

### Page « Infos pratiques » (décisions)
- **Plan dessiné à l'encre** du quartier, avec la mention « Plan illustratif : l'adresse du restaurant est fictive ». Pas de Google Maps ni de bouton « Itinéraire ».
- **Plongée** depuis la carte postale de l'accueil, comme pour les autres pages.
- **Jour actuel mis en évidence** et état « ouvert / fermé » à l'heure de Bruxelles.
- **Accès** : arrêts Bailli (trams 8, 81, 93, bus 54) et Trinité (tram 81, bus 54), vérifiés sur stib-mivb.be le 22 décembre 2026 ; stationnement payant en rue, pas de parking.
- **Fermeture exceptionnelle** : message à écrire dans `src/data/infos.yaml`, invisible tant qu'il est vide ; affiché sur l'accueil, la réservation et les infos pratiques.

---

## 9. Questions fréquentes

**Réponses validées le 22 décembre 2026**, enregistrées dans `src/data/faq.yaml`. Les bons cadeaux ont été retirés.

- **Allergies et régimes** : allergènes sur la carte, traces possibles, plats sans viande ni poisson ; pas de pâte à pizza sans gluten
- **Enfants** : chaises hautes, pas de menu enfant, demi-portions de pâtes sur demande
- **Fauteuil roulant** : salle et toilettes de plain-pied
- **Terrasse** : petite, aux beaux jours, sans réservation
- **Animaux** : chiens en laisse en terrasse ; chiens d'assistance partout
- **Parking et transports** : renvoi vers les Infos pratiques
- **Groupes de 9 et plus** : par téléphone
- **Paiement** : Bancontact, Visa, Mastercard, espèces ; pas de chèques-repas

Présentation : questions rangées par thème, un clic ouvre la réponse.

---

## 10. Mentions légales et confidentialité

**Contenu validé le 22 décembre 2026**, enregistré dans `src/data/mentions.yaml`.

- Encadré « **Ce restaurant n'existe pas** » en haut de page, puis petit sommaire.
- **Société** : « Donna Carmela SRL (société fictive) », numéro `0000.000.000 (numéro fictif)`.
- **Réalisation** : « Site de démonstration réalisé dans le cadre d'un projet personnel », sans nom.
- **Hébergeur** : Vercel Inc. (vraie entreprise, citée avec accord ; adresse reprise de son site officiel).
- **Confidentialité** : formulaire ni envoyé ni enregistré ; aucun cookie, publicité ni statistiques ; l'hébergeur peut traiter des données de connexion. À revoir si l'une de ces choses change.
- **Crédits** : 12 photos Unsplash avec auteur et lien ; dessins et textes créés pour le site.
- À faire vérifier par un juriste si le restaurant devient réel.

---

## 11. Langues

- **Français uniquement au lancement.**
- Traduction prévue plus tard en **néerlandais, anglais et italien**. La structure du site doit être prête dès le départ pour ces langues.

---

## 12. Technique (résumé)

- **Astro** (site statique rapide, gestion multilingue).
- Carte et contenus modifiables dans des **fichiers de données YAML**.
- **Git** pour l'historique des modifications.
- Mise en ligne prévue sur **Vercel**.
- Plus tard, éventuellement : une interface permettant au restaurateur de modifier la carte sans toucher au code **[à étudier]**.

Les règles détaillées sont dans `CLAUDE.md`.

---

## 13. Hors périmètre pour l'instant

- Enregistrement réel des réservations (base de données, e-mails)
- Logo
- Page événements
- Vrais comptes de réseaux sociaux
- Traductions (prévues, mais pas au lancement)
