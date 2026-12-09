# Comptes Admin séparés des Joueurs

Les **Admin** vivent dans une table dédiée, avec leur propre authentification (e-mail et mot de passe, stratégie JWT et guards distincts), et ne sont liés à aucun **Joueur**. On a choisi cette séparation plutôt qu'un rôle sur `User` pour isoler le back-office : une faille côté Joueur (inscription, connexion Google) ne peut jamais donner de droits admin, et les jetons des deux mondes ne sont pas interchangeables.

## Considered Options

- **Rôle `admin` sur `User`** : plus simple, mais un seul compte ou jeton compromis côté Joueur suffirait à atteindre le back-office.

## Consequences

- Un Admin ne peut pas jouer avec le même compte : il lui faut un compte Joueur distinct.
- Les Admin sont créés par script (`npm run admin:create`), pas par inscription.
