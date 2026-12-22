# Mesures Lighthouse — Donna Carmela

Version finale du site (`npm run build` + `npm run preview`), jamais le serveur de développement.
Chaque valeur est la **médiane de 3 mesures**. Outil : `node audit/mesurer.mjs http://localhost:4322 <pages>`.

**Objectifs minimum** (mobile et ordinateur) : Performance ≥ 90 · Accessibilité ≥ 95 · Bonnes pratiques ≥ 95 · SEO ≥ 95 · LCP < 2,5 s · CLS < 0,1 · TBT < 200 ms.

---

## Étape 1 — Fondations (couleurs, polices, menu, pied de page)

**Date** : 20 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : accueil et `/carte`. Toutes les autres pages sont pour l'instant des pages provisoires identiques à `/carte`.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.93 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /carte | mobile | 100 | 100 | 100 | 100 | 0.93 | 0.000 | 0 |
| /carte | ordinateur | 100 | 100 | 100 | 100 | 0.21 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.
**Remarque** : le très léger décalage sur ordinateur (CLS 0,009) vient du menu, qui démarre replié puis se déplie en ligne une fois la place mesurée. C'est très en dessous de la limite (0,1). À surveiller quand la page d'accueil aura du contenu.

---

## Étape 2 — Page d'accueil (table de Carmela, annonce, menu du jour, horaires du jour)

**Date** : 20 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : accueil (page modifiée) et `/carte` (contrôle).

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.92 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /carte | mobile | 100 | 100 | 100 | 100 | 0.93 | 0.000 | 0 |
| /carte | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints. La nappe et les objets sont dessinés en code (aucune photo), ce qui garde la page très légère.

### Étape 2 (suite) — Prototype « dessins à l'encre » + plongée vers la Carte

**Date** : 20 décembre 2026 · **Lighthouse** 13.9.1
Menu dessiné (SVG) sur la table, transition de page vers `/carte` (le dessin grandit et devient le haut de la page).

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.91 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /carte | mobile | 100 | 100 | 100 | 100 | 0.94 | 0.000 | 0 |
| /carte | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints. La transition n'ajoute aucune bibliothèque et ne ralentit pas les pages.

### Étape 2 (suite) — Les 4 objets dessinés + plongée vers leurs pages

**Date** : 20 décembre 2026 · **Lighthouse** 13.9.1
Menu, parchemin, carton d'invitation et appareil photo dessinés à l'encre ; haut de page commun avec le grand dessin sur Carte, Notre histoire, Réservation et Galerie.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.24 | 0.009 | 0 |
| /carte | mobile | 100 | 100 | 100 | 100 | 0.75 | 0.000 | 0 |
| /carte | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /notre-histoire | mobile | 100 | 100 | 100 | 100 | 0.93 | 0.000 | 0 |
| /notre-histoire | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /reservation | mobile | 100 | 100 | 100 | 100 | 0.94 | 0.000 | 0 |
| /reservation | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /galerie | mobile | 100 | 100 | 100 | 100 | 0.94 | 0.000 | 0 |
| /galerie | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.

---

## Étape 3 — La carte (plats, menu du jour, boissons, allergènes)

**Date** : 20 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : `/carte` (page construite) et l'accueil (le bloc « Menu du jour » utilise le nouveau format de prix).

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 1.09 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.24 | 0.009 | 0 |
| /carte | mobile | 100 | 100 | 100 | 100 | 0.99 | 0.000 | 0 |
| /carte | ordinateur | 100 | 100 | 100 | 100 | 0.27 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints, malgré 45 plats et une centaine de pictos sur la page (tout est en SVG léger, aucune bibliothèque ajoutée).

---

## Étape 4 — Notre histoire (4 chapitres illustrés)

**Date** : 20 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : `/notre-histoire` (page construite) et l'accueil.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.91 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /notre-histoire | mobile | 100 | 100 | 100 | 100 | 0.94 | 0.000 | 0 |
| /notre-histoire | ordinateur | 100 | 100 | 100 | 100 | 0.26 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.

---

## Étape 5 — Réservation (formulaire de démonstration)

**Date** : 20 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : `/reservation` (page construite) et l'accueil.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.24 | 0.009 | 0 |
| /reservation | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.000 | 0 |
| /reservation | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.

**Correction du 21 décembre 2026** (titre du résumé caché sous l'en-tête) : `/` et `/reservation` mesurées à nouveau, résultats identiques au tableau ci-dessus.

---

## Étape 6 — Galerie (album de 12 photos)

**Date** : 22 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : `/galerie` (page construite) et l'accueil.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.91 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /galerie | mobile | 100 | 100 | 100 | 100 | 1.36 | 0.000 | 0 |
| /galerie | ordinateur | 100 | 100 | 100 | 100 | 0.31 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.

---

## Étape 7 — Infos pratiques (plan dessiné, horaires, contact)

**Date** : 22 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : `/infos-pratiques` (page construite) et l'accueil.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.24 | 0.009 | 0 |
| /infos-pratiques | mobile | 100 | 100 | 100 | 100 | 0.75 | 0.000 | 0 |
| /infos-pratiques | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.

---

## Galerie — agrandissement limité au thème de la photo

**Date** : 22 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : `/galerie` (page modifiée) et l'accueil.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.24 | 0.009 | 0 |
| /galerie | mobile | 100 | 100 | 100 | 100 | 1.35 | 0.000 | 0 |
| /galerie | ordinateur | 100 | 100 | 100 | 100 | 0.30 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.

---

## Étape 8 — Questions fréquentes

**Date** : 22 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : `/faq` (page construite) et l'accueil.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.24 | 0.009 | 0 |
| /faq | mobile | 100 | 100 | 100 | 100 | 0.75 | 0.000 | 0 |
| /faq | ordinateur | 100 | 100 | 100 | 100 | 0.24 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.

---

## Étape 9 — Mentions légales et confidentialité

**Date** : 22 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : `/mentions-legales` (page construite) et l'accueil.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.24 | 0.009 | 0 |
| /mentions-legales | mobile | 100 | 100 | 100 | 100 | 0.75 | 0.000 | 0 |
| /mentions-legales | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.

---

## Étape 10 — Relecture complète du site français

**Date** : 22 décembre 2026 · **Lighthouse** 13.9.1
**Pages mesurées** : les 8 pages. La page introuvable (404) n'est pas mesurée.

| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.000 | 0 |
| / | ordinateur | 100 | 100 | 100 | 100 | 0.24 | 0.009 | 0 |
| /carte | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.000 | 0 |
| /carte | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /notre-histoire | mobile | 100 | 100 | 100 | 100 | 0.75 | 0.000 | 0 |
| /notre-histoire | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /reservation | mobile | 100 | 100 | 100 | 100 | 0.93 | 0.000 | 0 |
| /reservation | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /galerie | mobile | 100 | 100 | 100 | 100 | 1.36 | 0.000 | 0 |
| /galerie | ordinateur | 100 | 100 | 100 | 100 | 0.31 | 0.009 | 0 |
| /infos-pratiques | mobile | 100 | 100 | 100 | 100 | 0.93 | 0.000 | 0 |
| /infos-pratiques | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |
| /faq | mobile | 100 | 100 | 100 | 100 | 0.75 | 0.000 | 0 |
| /faq | ordinateur | 100 | 100 | 100 | 100 | 0.20 | 0.009 | 0 |
| /mentions-legales | mobile | 100 | 100 | 100 | 100 | 0.75 | 0.000 | 0 |
| /mentions-legales | ordinateur | 100 | 100 | 100 | 100 | 0.25 | 0.009 | 0 |

**Résultat** : ✅ tous les objectifs atteints.
