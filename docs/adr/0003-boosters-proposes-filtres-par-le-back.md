# Boosters proposés au Joueur filtrés par le back

La liste des **Boosters** vue par un **Joueur** ne contient que les **Boosters** actifs dont la fenêtre de disponibilité couvre la date du jour. Ce filtrage est fait par le back, pas par le front : la règle « achetable » du glossaire reste ainsi à un seul endroit, et la même règle servira à l'achat. Les prix sont exprimés en **Coins**, jamais en euros, même si la maquette de la **Boutique** affiche un prix en euros.

## Considered Options

- **Filtrage dans le front** (`isActive` et dates) : plus rapide à livrer, mais la règle métier serait dupliquée et pourrait diverger de celle de l'achat.
- **Prix en euros** (maquette SCRUM-38) : exigerait un vrai paiement, hors périmètre et absent du glossaire.

## Consequences

- Une nouvelle query `availableBoosters` renvoie aux **Joueurs** (et aux **Admin**) les **Boosters** achetables aujourd'hui. La query `boosters`, qui renvoie tout, devient réservée aux **Admin** (le back-office l'utilise).
- Le front de la **Boutique** affiche les boosters renvoyés tel quels, sans test sur `isActive` ni sur les dates.
- Le booster gratuit rechargeable (maquette) et la description d'un **Booster** n'existent pas encore : ils ne sont ni affichés ni mockés dans SCRUM-38.
