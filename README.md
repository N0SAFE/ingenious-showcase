# Portfolio — Mathis Sebille

Portfolio de compétences et de réalisations en ingénierie logicielle.

**Site :** https://portfolio.sebille.net

## Stack

- TanStack Start / React 19
- TypeScript, Tailwind CSS
- Vite
- Contenu centralisé dans `src/data/portfolio.ts`

## Développement

```bash
npm install
npm run dev      # http://localhost:80 (configuration Vite)
```

Si le port 80 est déjà utilisé ou nécessite des droits élevés :

```bash
npx vite dev --port 3000
```

## Vérification et build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run preview
```

Le build génère `dist/client` et `dist/server`.

## Structure éditoriale

- `/` — accueil, portrait et résumé de la présentation
- `/about` — article de présentation générale (valeurs, projet, qualités, intérêts)
- `/skills` — schéma comparatif des 10 compétences (6 techniques, 4 humaines)
- `/skills/:id` — article détaillé par compétence
- `/projects` — les 5 réalisations
- `/projects/:id` — article détaillé par réalisation
- `/journey` — parcours antéchronologique avec détail en second niveau
- `/contact` — coordonnées

## Navigation circulaire

Chaque compétence renvoie à ses réalisations ; chaque réalisation renvoie à ses compétences. Les liens sont définis dans `src/data/portfolio.ts` (`relatedProjectIds` / `relatedSkillIds`).

## Déploiement

Le site est servi sur `https://portfolio.sebille.net`. Le build doit être régénéré et publié après chaque changement de contenu :

```bash
npm run build
```

Le service local est maintenu par deux agents launchd :

- `com.mathis.portfolio` : `npm run preview` sur `http://127.0.0.1:4173`
- `com.mathis.cloudflared-portfolio` : tunnel Cloudflare `portfolio-local` (`~/.cloudflared/portfolio-local.yml`)

Après un rebuild, redémarrer le service :

```bash
launchctl kickstart -k gui/$(id -u)/com.mathis.portfolio
```
