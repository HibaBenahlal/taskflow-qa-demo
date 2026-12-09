# Démo de tests logiciels : gestionnaire de tâches

Petit projet présentable en entretien ou dans un portfolio. Il comprend une interface web, une API HTTP et plusieurs niveaux de tests.

## Compétences démontrées

- **Tests unitaires** : règles métier de création et de validation dans `test/unit/`.
- **Tests d’intégration** : échanges HTTP entre les routes Express et le service métier dans `test/integration/`.
- **Tests API** : collection Postman avec scénarios positifs et négatifs dans `postman/`.
- **Automatisation navigateur** : scénario utilisateur avec Playwright dans `test/e2e/`.
- **CI/CD** : GitHub Actions lance les quatre suites sur les push et pull requests; sur `main`, le pipeline peut déclencher le déploiement Render.

## Prérequis

- Node.js 22 ou plus récent et npm.
- Git et un compte GitHub pour publier le dépôt et voir la CI.
- Pour activer le déploiement automatique : un compte Render, un service créé depuis `render.yaml` et son Deploy Hook enregistré comme secret GitHub `RENDER_DEPLOY_HOOK_URL`.
- Postman Desktop est facultatif pour ouvrir et modifier la collection. Newman l’exécute en ligne de commande.

## Démarrer

```bash
npm install
npx playwright install chromium
npm start
```

Ouvrir ensuite <http://127.0.0.1:3000>.

## Lancer les tests

```bash
npm run test:unit
npm run test:integration
npm run test:api
npm run test:e2e
```

Ou lancer tout le parcours avec `npm test`. La suite API démarre et arrête le serveur automatiquement; Playwright démarre également le serveur nécessaire au parcours navigateur.

Pour exécuter l’API à la main, lancer `npm start`, puis `npm run api:newman` dans un autre terminal.

Le pipeline CI fonctionne sans compte Render. Le déploiement est activé après ajout du secret `RENDER_DEPLOY_HOOK_URL` au dépôt GitHub.

## Suite possible

Ajouter une base SQLite, des tests d’authentification, des tests d’accessibilité, des rapports JUnit et un déploiement automatique après validation de la branche principale.
