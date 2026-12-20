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
