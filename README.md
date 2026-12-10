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

## Initialiser le catalogue (seed)

```bash
npm run build
npm run db:seed
```

`db:seed` prepare une base neuve : Raretés, Catégories, Types, Cartes (sans image) et un Booster « Starter » achetable (100 Coins, fenêtre de disponibilité de maintenant à +1 an, recalculée à chaque exécution). `npm run db:seed:rarities` ne seed que les Raretés.

Pour tester sans Google, `npm run db:seed:demo` crée un Joueur `demo@slopbattle.local` avec 1000 Coins et une Collection (dont un Doublon). Le mot de passe est lu dans `DEMO_USER_PASSWORD` (commande en échec s'il est absent), et la commande refuse de tourner si `NODE_ENV=production`. Lancer `db:seed` d'abord.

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
