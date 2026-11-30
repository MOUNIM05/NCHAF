# Analyse initiale et choix de réalisation

## Base conservée

Application monopage React 18 / JavaScript, montée par `src/main.jsx`, construite avec Vite 6. Aucune route serveur ou API de contact existante. La navigation initiale utilise des ancres.

Dépendances initiales : Three.js 0.170, Fiber 8, Drei 9, Framer Motion 11, Lucide et Recharts 2. Le composant App initial regroupe toutes les sections. `Models.jsx` charge `PrototypeScene.jsx` à la demande ; `prototypeModel.js` remet les GLB Z-up à la verticale et isole les ventilateurs. Les tests vérifient les trois fichiers réels et la préservation des sources.

Ressources : trois GLB (HOME 81 Ko / GO 70 Ko / CLASSIC+ 91 Ko), sans textures externes ni animations embarquées, avec couleurs de sommets et composants nommés. HOME comprend portes, rails, vêtements, ventilateurs et commande. GO comprend coque, rabat, articulations et structure déployée. CLASSIC+ comprend pieds croisés, axes et module supérieur. Douze variantes WebP et trois images produit sont conservées. Aucun modèle industriel validé n’est fourni.

## Contenus et fonctionnalités conservés

Trois fiches produit, rotation / zoom / recentrage, activation de la ventilation ; contexte HCP RGPH 2024 ; plan de collecte de 300 questionnaires et 12 entretiens sur six villes ; comparaison ; segmentation ; concurrence ; PESTEL ; SWOT ; Porter ; simulateur coût/prix/quantité ; marketing mix ; questionnaire de démonstration ; faisabilité et étapes de développement. Le dossier académique initial est également disponible intégralement dans `public/etude-nchaf.md`.

Les valeurs HCP sont liées à leur source officielle. Les quotas de collecte, segments et hypothèses financières ne sont jamais présentés comme des résultats terrain. Pas de prix commercial, de durée de séchage ou d’économie énergétique inventés.

## Expérience ajoutée

Scènes Three.js séparées de l’interface. Même source GLB partagée via le cache Drei, instances et matériaux de présentation isolés. Éclairage de studio généré localement (pas de HDR réseau), matériaux métalliques et portes transparentes, pivots conceptuels ajoutés aux composants existants. GSAP / ScrollTrigger pilote caméra et séquençage, Lenis synchronise le défilement. Le modèle GO fourni reste une valise verticale : son animation de rabat et de structure illustre ce concept, sans prétendre résoudre sa cinématique industrielle.

Chargement de la 3D et des graphiques à la demande ; observation de visibilité ; arrêt des boucles hors écran et dans les onglets masqués ; DPR plafonné ; mode éco et vues WebP de remplacement ; réduction des mouvements ; commandes clavier et tactiles. Deux scènes maximum restent montées pendant le parcours.

API de contact Vercel distincte, validation serveur, absence de secrets côté client. La livraison réelle d’e-mails nécessite une adresse de réception, un expéditeur autorisé et une clé Resend côté serveur. Aucune réussite d’envoi n’est affichée si le serveur ne l’a pas confirmé.
