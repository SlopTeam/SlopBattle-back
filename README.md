# SlopBattle (back)

API du jeu de cartes à collectionner SlopBattle, sur le thème brainrot / mèmes. Les joueurs collectionnent des cartes obtenues via des boosters. Les combats ne sont pas encore couverts.

Le vocabulaire du projet est défini dans [GLOSSARY.md](./GLOSSARY.md), et les décisions d'architecture dans [docs/adr](./docs/adr).

## Stack

NestJS, GraphQL (Apollo, schéma code-first), MikroORM, PostgreSQL. Authentification par JWT, avec connexion Google pour les joueurs.

## Démarrage

```bash
npm install
cp .env.example .env   # puis renseigner les variables
docker compose up -d db
npm run migration:up
npm run start:dev
```

L'API écoute sur le port 3000. Pour lancer toute la stack (API et base) dans Docker : `docker compose up --build`.

## Variables d'environnement

Voir [.env.example](./.env.example). Les principales :

| Variable | Rôle |
| --- | --- |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Connexion PostgreSQL |
| `JWT_SECRET` | Signature des jetons |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL` | Connexion Google des joueurs |
| `FRONT_URL`, `CORS_ORIGINS` | Origines du front autorisées |
| `PUBLIC_URL` | Origine publique du back, utilisée pour construire les URLs des médias |
| `UPLOAD_DIR` | Dossier des médias uploadés (`./uploads` par défaut) |

## Créer un admin du back-office

```bash
npm run build
npm run admin:create -- admin@example.com 'un-mot-de-passe-solide'
```

## Initialiser les raretés

```bash
npm run build
npm run db:seed
```

Idempotent : les raretés existantes (retrouvées par nom) sont mises à jour, jamais dupliquées.

## Migrations

```bash
npm run migration:generate   # génère une migration depuis les entités
npm run migration:up         # applique les migrations
```

## Tests et qualité

```bash
npm run test       # tests unitaires
npm run test:e2e   # tests e2e : API réelle sur la base <DB_NAME>_e2e (ou E2E_DB_NAME), vidée à chaque lancement
npm run test:cov   # couverture
npm run lint
npm run format
```
