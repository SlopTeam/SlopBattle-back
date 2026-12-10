# Médias stockés sur disque local

Les images des cartes sont envoyées en base64 via GraphQL (2 Mo max, PNG/JPEG/WebP), écrites dans un dossier local (`UPLOAD_DIR`, un volume Docker en déploiement) et servies par le back sous `/media/<clé>`. On a choisi la simplicité : aucun service externe à configurer ni à payer.

## Considered Options

- **Stockage objet (S3, Cloudinary…)** : écarté pour l'instant, car il ajoute un service externe pour un projet de petite taille. La table `Media` ne stocke que la clé du fichier, et l'URL est construite à la volée, ce qui permet de migrer plus tard sans toucher aux données.

## Consequences

- Le back est stateful : le volume doit être conservé et sauvegardé, et on ne peut pas multiplier les instances sans stockage partagé.
