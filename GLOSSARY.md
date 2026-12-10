# SlopBattle

Jeu de cartes à collectionner sur le thème brainrot / mèmes. Les **Joueurs** obtiennent des **Cartes** via des **Boosters** et les conservent dans leur **Collection**. Les combats sont hors périmètre pour l'instant.

## Language

### Comptes

**Joueur**:
Personne qui joue et possède une **Collection** et des **Coins**. Dans le code, il s'appelle `User`.
_Avoid_: User, utilisateur, compte

**Admin**:
Personne qui gère le contenu du jeu depuis le back-office. Un **Joueur** n'est jamais **Admin**.
_Avoid_: Administrateur, modérateur

**Coins**:
Monnaie du jeu, détenue par un **Joueur** et dépensée pour obtenir des **Boosters**.
_Avoid_: Pièces, crédits, argent

### Cartes

**Carte**:
Élément collectionnable, défini par un titre, une description, une image, une **Rareté**, des **Catégories** et des **Types**.
_Avoid_: Card (en français), item

**Rareté**:
Niveau de rareté d'une **Carte**, ordonné du plus commun au plus rare.
_Avoid_: Rarity (en français), tier

**Catégorie**:
Thème ou univers d'une **Carte** (brainrot, mème FR…). Une **Carte** peut en avoir plusieurs.
_Avoid_: Genre, thème

**Type**:
Classe de jeu d'une **Carte**, destinée aux combats futurs. Une **Carte** peut en avoir plusieurs.
_Avoid_: Classe, famille

**Média**:
Fichier uploadé (image) rattaché à une **Carte**.
_Avoid_: Image, asset, fichier

### Collection

**Collection**:
Ensemble des **Cartes** possédées par un **Joueur**, avec la quantité de chacune et la date de première obtention.
_Avoid_: Inventaire, deck

**Doublon**:
Exemplaire supplémentaire d'une **Carte** déjà présente dans la **Collection**. Il augmente la quantité au lieu de créer une nouvelle entrée.
_Avoid_: Duplicate, copie

### Boosters

**Booster**:
Pochette de **Cartes** achetée avec des **Coins**, disponible sur une fenêtre de dates et activable ou non. Il n'est achetable que s'il est actif et si la date du jour est dans sa fenêtre de disponibilité.
_Avoid_: Pack, paquet

**Boutique**:
Écran où un **Joueur** consulte les **Boosters** achetables, leur prix en **Coins** et leurs **Taux de drop**. Accessible depuis le header et la page d'accueil. Dans la maquette, il s'intitule « Ouvrir un booster ».
_Avoid_: Shop, magasin, store

**Taux de drop**:
Probabilité d'obtenir une **Rareté**, ou une **Carte** précise, en ouvrant un **Booster**. Chaque **Rareté** d'un **Booster** doit avoir un taux de drop. Si une **Carte** du **Booster** a le sien, il remplace celui de sa **Rareté**. Il s'exprime en millièmes (0 à 1000, 1000 = 100 %) et la somme des taux des **Raretés** d'un **Booster** vaut 1000.
_Avoid_: Drop rate, probabilité, loot rate

**Carte en vedette**:
**Carte** mise en avant dans un **Booster**.
_Avoid_: Banner, bannière, featured card
