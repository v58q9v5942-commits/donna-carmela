# CLAUDE.md — Règles du projet Donna Carmela

Ce fichier dit **comment travailler** sur ce projet. Ce qu'on construit est décrit dans `BRIEF.md` : lis-le avant toute tâche.

---

## 1. Avec qui on travaille

- Le porteur du projet a un **niveau de code bas**. Claude écrit **tout le code**, à partir de ses demandes.
- **Toujours répondre en français**, avec des mots simples.
- **Expliquer brièvement ce que tu fais et pourquoi**, sans jargon (ou en expliquant le jargon). Le but est qu'il comprenne son site, pas qu'il apprenne à coder.

---

## 2. Règle d'or : ne rien inventer sans demander

- Dès qu'une information n'est pas précisée dans `BRIEF.md` ou dans la conversation, **pose la question** au lieu de deviner.
- Si tu proposes quelque chose (texte, couleur, réponse de FAQ…), présente-le comme une **proposition à valider**, avec ta recommandation.
- Les éléments marqués **[à valider]** dans `BRIEF.md` doivent être confirmés avant d'être considérés comme définitifs.
- Exception connue : les **plats de la carte** et les **données fictives** (adresse, téléphone, société…) sont inventés volontairement, dans le cadre fixé par le brief.

### Poser des questions
- Regrouper les questions **par thème**.
- **5 questions maximum à la fois**.
- **Attendre les réponses** avant de continuer.
- Pour chaque question, donner une **recommandation** quand c'est possible.

---

## 3. Façon de travailler : étape par étape

Pour chaque étape (en général une page ou un élément) :

1. **Annoncer** ce que tu vas faire, en quelques lignes.
2. **Consulter les guides** modern-web-guidance liés à la tâche (voir §6.1).
3. **Le faire.**
4. **Le montrer** : lancer le site en local et vérifier le rendu **sur ordinateur et sur mobile**.
5. **Mesurer avec Lighthouse** la version finale et noter les résultats (voir §6.2 à §6.5).
6. **Attendre la validation** avant de passer à l'étape suivante.
7. Une fois validé et les objectifs atteints, **enregistrer l'étape avec Git** (commit avec un message clair en français).

Ne jamais enchaîner plusieurs étapes sans validation. Ne jamais faire de modifications hors du périmètre demandé sans en parler d'abord.

Mettre à jour `BRIEF.md` dès qu'une décision change ou qu'un point **[à valider]** est tranché.

---

## 4. Technique

| Sujet | Choix |
|---|---|
| Outil | **Astro** (site statique) |
| Langages | HTML, CSS, un peu de JavaScript (seulement si utile) |
| Données | Fichiers **YAML** séparés du code |
| Historique | **Git** |
| Mise en ligne | **Vercel** (pas Netlify) |
| Prérequis | **Node.js** : guider le porteur du projet pas à pas pour l'installer |

- **Pas de base de données, pas de serveur, pas d'envoi d'e-mail** : le formulaire de réservation n'enregistre rien.
- Ajouter le moins de dépendances (bibliothèques externes) possible. Toute nouvelle dépendance doit être expliquée et justifiée.

### Données modifiables
- **La carte** (plats, menu du jour, boissons) est dans un fichier de données dédié, par exemple `src/data/carte.yaml`. **Aucun plat ne doit être écrit directement dans le code d'une page.**
- Les infos pratiques (adresse, horaires, contact) sont aussi dans un fichier de données, pour être modifiées à un seul endroit.
- Ces fichiers doivent rester **lisibles par un non-codeur** : noms de champs en français, commentaires explicatifs en tête de fichier.

### Préparer la traduction
- Au lancement, **français uniquement**.
- Traductions prévues : **néerlandais, anglais, italien**.
- Organiser dès le départ le site pour que l'ajout d'une langue ne demande pas de tout réécrire : textes de l'interface regroupés hors des composants, structure d'adresses prête pour `/nl`, `/en`, `/it`.

---

## 5. Qualité attendue

### Responsive
- Le site doit être **beau et fonctionnel sur ordinateur et sur mobile**. Penser mobile dès le départ.
- La page d'accueil « table de Carmela » a une version mobile spécifique (voir `BRIEF.md` §4).

### Accessibilité
- Contraste suffisant entre texte et fond. L'**or** et le **jaune** de la palette servent à la décoration, pas pour du texte sur fond blanc.
- Textes alternatifs sur les images, navigation possible au clavier, champs de formulaire avec étiquettes.
- Les pictos d'allergènes ont toujours un nom accessible (pas seulement une icône).

### Performance
- Images optimisées (formats modernes, tailles adaptées), chargement rapide sur mobile.

### Code
- Code propre et organisé, avec des **commentaires en français** aux endroits utiles.
- Couleurs et polices définies **à un seul endroit** (variables), pour pouvoir les changer facilement.

---

## 6. Bonnes pratiques web (Chrome)

Sur le projet précédent, ces outils n'ont été utilisés qu'à la fin et il a fallu beaucoup corriger après coup. Ici, on les utilise **dès le début**.

### 6.1 Consulter les guides avant de coder
Avant **chaque tâche HTML, CSS ou JavaScript**, consulter le skill **modern-web-guidance** (guides de Google Chrome) :
1. chercher les guides liés à la tâche (`search`) ;
2. lire ceux qui s'appliquent (`retrieve`) ;
3. appliquer leurs recommandations, y compris les solutions de repli prévues pour les navigateurs plus anciens ;
4. dire en fin d'étape quels guides ont été utilisés et ce qu'ils ont changé.

### 6.2 Mesurer avec Lighthouse à la fin de chaque étape
À la fin de chaque étape, **avant le commit** :
- construire la **version finale** du site (`npm run build`), puis la servir avec `npm run preview` ;
- **ne jamais mesurer le serveur de développement** (`npm run dev`), qui n'est pas représentatif ;
- lancer Lighthouse **sur mobile et sur ordinateur**, sur **les pages touchées par l'étape + la page d'accueil** ;
- faire **3 mesures** par page et par appareil et retenir la **médiane** (le résultat du milieu), car les scores varient un peu d'une mesure à l'autre.

Ces règles s'appliquent aussi aux **fondations** (couleurs, polices, menu, pied de page), avant leur premier commit.

### 6.3 Objectifs minimum

| Indicateur | Objectif |
|---|---|
| Performance | **≥ 90** |
| Accessibilité | **≥ 95** |
| Bonnes pratiques | **≥ 95** |
| SEO | **≥ 95** |
| LCP (affichage du plus gros élément) | **< 2,5 s** |
| CLS (décalages de mise en page) | **< 0,1** |
| TBT (temps de blocage) | **< 200 ms** |

Ces objectifs valent **sur mobile et sur ordinateur**.

### 6.4 Suivre l'évolution
Noter les résultats de chaque étape dans **`audit/mesures.md`** : date, étape, page mesurée, appareil (mobile / ordinateur), les 4 scores et les 3 indicateurs. On garde tout l'historique pour voir l'évolution.

### 6.5 Si un objectif n'est pas atteint
**Ne pas faire le commit.** D'abord :
1. expliquer **en mots simples** pourquoi l'objectif n'est pas atteint ;
2. proposer une correction ;
3. attendre l'accord, corriger, puis mesurer à nouveau.

---

## 7. Contenus et images

- **Images** : uniquement **libres de droits**, **sans filigrane apparent** (type Unsplash, Pexels). Noter pour chaque image sa **source et sa licence** dans un fichier de crédits.
- **Données fictives** : utiliser exclusivement celles du brief.
  - Téléphone : `+32 2 000 00 00`
  - E-mail : `ciao@donnacarmela.example`
  - Adresse : `Rue des Majoliques 12, 1050 Ixelles`
  - Société : signalée comme fictive dans les mentions légales
- **Ne jamais** utiliser de vrai numéro, de vraie adresse e-mail, de vrai nom d'entreprise ou de vraie personne.
- Les **réseaux sociaux** restent non cliquables tant que les comptes n'existent pas.
- Le site doit indiquer que la réservation **n'est pas encore réelle**.

---

## 8. Ce qu'il ne faut pas faire sans accord explicite

- Mettre le site en ligne (Vercel) ou pousser le code sur un service externe (GitHub…).
- Créer un compte sur un service.
- Changer un choix déjà validé dans `BRIEF.md` (couleurs, pages, technique…).
- Ajouter une page ou une fonctionnalité non prévue.
- Supprimer des fichiers.
