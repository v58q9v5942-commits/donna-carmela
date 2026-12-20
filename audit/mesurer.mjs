// ==============================================================
//  Mesure Lighthouse de la version finale du site.
//  Utilisation (le site doit tourner avec `npm run preview`) :
//    node audit/mesurer.mjs http://localhost:4322 / /carte
//  Pour chaque page : 3 mesures sur mobile et 3 sur ordinateur,
//  puis on garde la médiane (le résultat du milieu).
// ==============================================================
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [base = 'http://localhost:4322', ...pages] = process.argv.slice(2);
const listePages = pages.length ? pages : ['/'];
const ESSAIS = 3;
const lighthouse = join('node_modules', '.bin', 'lighthouse');
const dossier = mkdtempSync(join(tmpdir(), 'lh-'));

const mediane = (valeurs) => {
  const triees = [...valeurs].sort((a, b) => a - b);
  return triees[Math.floor(triees.length / 2)];
};

const resultats = [];

for (const page of listePages) {
  for (const appareil of ['mobile', 'ordinateur']) {
    const essais = [];
    for (let i = 0; i < ESSAIS; i++) {
      const sortie = join(dossier, `r-${i}.json`);
      const options = [
        base + page,
        '--quiet',
        '--output=json',
        `--output-path=${sortie}`,
        '--chrome-flags=--headless=new',
        '--only-categories=performance,accessibility,best-practices,seo',
      ];
      if (appareil === 'ordinateur') options.push('--preset=desktop');
      execFileSync(lighthouse, options, { stdio: 'ignore' });
      const r = JSON.parse(readFileSync(sortie, 'utf8'));
      essais.push({
        performance: Math.round(r.categories.performance.score * 100),
        accessibilite: Math.round(r.categories.accessibility.score * 100),
        bonnesPratiques: Math.round(r.categories['best-practices'].score * 100),
        seo: Math.round(r.categories.seo.score * 100),
        lcp: r.audits['largest-contentful-paint'].numericValue / 1000,
        cls: r.audits['cumulative-layout-shift'].numericValue,
        tbt: r.audits['total-blocking-time'].numericValue,
      });
    }
    const cle = (k) => mediane(essais.map((e) => e[k]));
    resultats.push({
      page,
      appareil,
      performance: cle('performance'),
      accessibilite: cle('accessibilite'),
      bonnesPratiques: cle('bonnesPratiques'),
      seo: cle('seo'),
      lcp: cle('lcp').toFixed(2),
      cls: cle('cls').toFixed(3),
      tbt: Math.round(cle('tbt')),
    });
  }
}

rmSync(dossier, { recursive: true, force: true });

// Tableau prêt à coller dans audit/mesures.md
console.log('| Page | Appareil | Perf. | Access. | Bonnes prat. | SEO | LCP (s) | CLS | TBT (ms) |');
console.log('|---|---|---|---|---|---|---|---|---|');
for (const r of resultats) {
  console.log(
    `| ${r.page} | ${r.appareil} | ${r.performance} | ${r.accessibilite} | ${r.bonnesPratiques} | ${r.seo} | ${r.lcp} | ${r.cls} | ${r.tbt} |`,
  );
}
