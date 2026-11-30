# Vérification de la livraison

Validation effectuée le 30 novembre 2026.

La finition visuelle utilise la palette Deep Forest Green `#071713`, Dark Green `#10251E`, Neon Lime `#B8F36B`, Emerald `#1E6B50` et Warm White `#F7F6F0`. Les captures ont été renouvelées après simplification du hero, des commandes et des annotations, réduction des effets lumineux et mise en place d’une section de contact claire. Les trois modèles, le parcours technologique et le dossier d’étude restent accessibles.

- `npm test` : 11 tests réussis. Intégrité des trois GLB, orientation et centrage, ventilateurs isolés, normales de surface, matériaux et géométries propres aux instances, pivots de déploiement, validation et réponses de l’API de contact.
- `npm run test:e2e -- --config playwright.production.config.js` : 6 parcours réussis contre le build de production servi sur le port 4173.
- `npm run build` : réussi. Le cœur Three.js reste un fichier conséquent (environ 688 Ko minifié, 178 Ko gzip), chargé à la demande. L’avertissement de taille Vite est informatif ; le mode éco et le repli sans WebGL ne chargent pas ce moteur.
- `git diff --check` : réussi.

## Parcours navigateur

Chromium / Google Chrome en mode invisible, WebGL activé avec rendu logiciel pour l’automatisation :

1. Chargement du GLB HOME dans le hero, puis des trois modèles dans la collection. Zoom vérifié par changement effectif du rendu, rotation, recentrage, ouverture / pliage, détails et flux d’air.
2. Changement des quatre étapes technologiques par le scroll et vérification des ancres internes.
3. Graphiques, focus par ville, onglets stratégiques, scénario de marge négative puis positive, questionnaire complet, réinitialisation, téléchargement d’un message non envoyé et confirmation après réponse serveur simulée.
4. Absence de débordement horizontal sur toutes les sections aux dimensions 360 × 800, 390 × 844, 768 × 1024, 1024 × 768 et 1440 × 900. Menu mobile vérifié.
5. 3D à 390 × 844 avec réduction des mouvements ; étapes technologiques accessibles par boutons.
6. WebGL indisponible : WebP, contenus et préférence éco persistante. Le moteur Three.js n’est pas téléchargé.

Les vérifications mobiles sont des émulations de viewport et de préférences sous Chrome ; aucun appareil physique ni Safari n’a été utilisé. Aucun débit d’air, temps de séchage ou objectif de FPS matériel n’est revendiqué à partir de ces tests.

Les modèles, les images, le dossier académique et le favicon répondent en HTTP 200. L’API de contact répond en 405 à GET et en 400 à une requête invalide. Les tests d’acceptation et de refus du fournisseur d’e-mails sont simulés, sans livraison réelle. L’activation de la messagerie reste conditionnée aux trois variables serveur documentées.

## Captures contrôlées

- [Hero desktop](desktop-hero.png)
- [Collection interactive](desktop-collection.png)
- [Technologie](desktop-technology.png)
- [Hero mobile en 3D](mobile-3d.png)
- [Alternative mobile en mode éco](mobile-hero.png)
- [Contact avec messagerie non configurée](desktop-contact.png)
