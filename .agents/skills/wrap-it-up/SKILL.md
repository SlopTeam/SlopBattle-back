---
name: wrap-it-up
description: Finalise une session de travail sur un dépôt git en l'emballant proprement pour la revue - renomme/déplace sur la bonne branche (fix/feat/hotfix), commit les changements avec un message conventionnel, pousse la branche et ouvre une Pull Request GitHub assignée à l'utilisateur courant avec les bons labels, puis fait transitionner le ticket Jira associé vers REVUE DE CODE si le MCP Atlassian est connecté. Utilise ce skill dès que l'utilisateur dit "wrap it up", "termine/finalise le travail", "prépare la PR", "ouvre une pull request pour ça", ou veut envoyer son travail en revue, même sans dire explicitement "skill".
---
 
# Wrap It Up
 
Ce skill emballe une session de travail terminée pour l'envoyer en revue : bonne branche, commit propre, Pull Request GitHub, et transition du ticket si possible. Suis les étapes dans l'ordre ; chacune dépend du résultat de la précédente.
 
Si le dépôt a un fichier d'agent (`AGENTS.md`, `CLAUDE.md`...) qui documente ses propres conventions de tracker d'issues, de labels ou de workflow git, privilégie ces conventions-là quand elles existent et ne contredisent pas explicitement ce qui suit.
 
Avant de commencer, repère le numéro de ticket si l'utilisateur en a mentionné un dans la conversation (ex: `SCRUM-1234`, `#123`). S'il n'y en a pas, utilise un nom de module court et parlant à la place du ticket partout où `<ticket|module>` apparaît ci-dessous.
 
## Étape 1 — Se mettre sur la bonne branche
 
`develop` et `release/*` sont des branches partagées : jamais de commit de travail dessus. Vérifie la branche courante (`git branch --show-current`).
 
Si la branche courante est `develop` ou `release/*`, crée une nouvelle branche à partir d'ici avec le format :
 
- `fix/<ticket>-<description-très-courte>` — correction d'une anomalie
- `feat/<ticket>-<description-très-courte>` — nouvelle fonctionnalité
- `hotfix/<ticket>-<description-très-courte>` — correctif urgent parti d'une branche `release/*`
 
Déduis le type (fix/feat/hotfix) de la nature des changements et du point de départ : si on part d'une `release/*`, c'est un hotfix même si ça ressemble à un fix classique. La description est un slug court (2-4 mots, minuscules, tirets), pas une phrase.
 
Si la branche courante est déjà une `fix/`, `feat/` ou `hotfix/` existante, reste dessus — pas besoin d'en recréer une.
 
## Étape 2 — Committer les changements
 
Stage tous les fichiers déjà suivis par git (`git add -u`) puis commit. N'ajoute pas de nouveaux fichiers non suivis sans vérifier rapidement qu'ils sont bien voulus dans ce commit — s'il y en a, demande confirmation avant de les stager.
 
Format du message, en un seul commit couvrant l'ensemble des changements de la session (sauf si l'utilisateur demande explicitement plusieurs commits distincts) :
 
```
<feat|fix|hotfix>(<ticket|module>): <courte description du commit>
```
 
Le préfixe correspond au type de branche utilisé à l'étape 1. La description est à l'impératif, en une ligne.
 
## Étape 3 — Pousser et ouvrir la Pull Request
 
Pousse la branche vers `origin` (`git push -u origin <branche>`).
 
Avant de créer la PR, détermine la branche cible : demande à l'utilisateur, en recommandant `develop` par défaut, ou la branche `release/*` courante si c'est un hotfix parti de cette release. N'invente pas la cible sans confirmation de l'utilisateur.
 
Crée la PR avec `gh pr create` (flags `--title`, `--body`, `--base`, `--assignee`, `--label`) :
 
- **Titre** : `<feat|fix|hotfix>(<ticket|module>): <Description>` — même type que la branche et le commit, description plus complète qu'un message de commit mais toujours concise.
- **Description** : description détaillée des changements (quoi, pourquoi, comment tester si pertinent). Utilise un heredoc ou `--description -` pour le contenu multi-lignes.
- **Assigné** : l'utilisateur courant (`--assignee @me`).
- **Labels** : toujours `PR`, et en plus `Hotfix` si la branche est de type `hotfix/`. Ces labels existent généralement déjà sur le projet ; ne pas en créer de nouveaux sans vérifier qu'ils manquent vraiment.
- **Cible** : la branche confirmée avec l'utilisateur.
 
## Étape 4 — Transitionner le ticket (si applicable)
 
Cette étape est **uniquement** déclenchée si un ticket a été identifié au début (pas un simple nom de module), ET que le MCP Atlassian est disponible et connecté.
 
Si ces deux conditions sont réunies :
 
1. Récupère le ticket Jira et ses transitions disponibles.
2. Si une transition vers un statut "REVUE DE CODE" (ou équivalent proche selon le workflow du projet) existe, applique-la.
3. Si cette transition n'existe pas dans le workflow du ticket (par exemple il est déjà dans un autre état qui ne permet pas ce saut), ne force rien — laisse le ticket tel quel et signale-le simplement à l'utilisateur.
 
Si le MCP Atlassian n'est pas connecté, ou qu'aucun ticket n'a été identifié, saute complètement cette étape sans le signaler comme une erreur — c'est un comportement normal, pas un échec.