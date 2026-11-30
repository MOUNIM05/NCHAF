# NCHAF — développement et déploiement

## Démarrer

Node.js 20.19+ ou 22.12+ conseillé. Depuis la racine du projet :

```sh
npm ci
npm run dev
```

Ouvrir l’adresse affichée par Vite, généralement `http://localhost:5173`.

```sh
npm test
npm run test:e2e
npm run build
npm run preview
```

Pour vérifier le build servi sur le port 4173 : `npm run preview -- --port 4173`, puis `npm run test:e2e -- --config playwright.production.config.js` dans un autre terminal.

Les tests navigateur utilisent Google Chrome installé sur la machine. Pour Edge, définir `PLAYWRIGHT_CHANNEL=msedge`. Pour tester un serveur de prévisualisation, définir `PLAYWRIGHT_BASE_URL`. La suite vérifie la 3D réelle sous Chromium, les interactions, les étapes ScrollTrigger, cinq tailles de viewport, l’étude, le calcul des scénarios, le questionnaire et le formulaire. Les envois d’e-mails sont simulés dans les tests : aucune transmission réelle n’est effectuée.

## Organisation

- `src/components/` : navigation, hero, récit, collection, technologie, comparaison, étude, simulation, questionnaire, vision, contact.
- `src/scene/` : instances de présentation des GLB, éclairage, caméra, articulations et flux d’air Three.js.
- `src/prototypeModel.js` : préparation originelle des modèles, conservée et couverte par les tests initiaux.
- `src/content/project.js` : contenus et données de l’application initiale.
- `src/hooks/useExperience.js` : préférences et observation de visibilité.
- `src/styles/` : styles partagés, scènes, étude et responsive.
- `api/contact.js` : fonction Node Vercel ; également disponible avec Vite en développement et prévisualisation grâce au middleware local.
- `public/etude-nchaf.md` : dossier académique initial intégral, proposé au téléchargement.
- `docs/ARCHITECTURE.md` : analyse réalisée avant les modifications.

Les anciens composants `Models.jsx`, `PrototypeScene.jsx` et `HeroBackgroundCarousel.jsx` restent dans le dépôt comme références du travail initial. Le nouveau parcours utilise `ProductStage` et `scene/ProductCanvas`.

## Contact

Copier `.env.example` vers `.env.local`, puis renseigner côté serveur :

```dotenv
RESEND_API_KEY=...
CONTACT_TO=adresse-qui-recoit-les-messages
CONTACT_FROM=NCHAF <adresse-sur-votre-domaine-verifie>
```

Le contrat de livraison suit l’[API officielle Resend](https://resend.com/docs/api-reference/emails/send-email). L’expéditeur doit être autorisé par le compte Resend. Les variables ne doivent jamais être préfixées par `VITE_` : aucune clé ne doit être intégrée au JavaScript public. Redémarrer Vite après modification du fichier d’environnement.

Le formulaire valide les champs et le consentement. Le serveur valide à nouveau les données et traite l’envoi via l’API. Sans configuration, il renvoie une indisponibilité explicite : le visiteur peut télécharger son message, sans fausse confirmation. Les réponses du questionnaire de démonstration restent uniquement en mémoire dans la page et ne sont jamais collectées.

## Vercel

Importer ce dépôt dans un projet Vercel. Le fichier `vercel.json` configure Vite, la construction `npm run build` et le dossier `dist`. La fonction `api/contact.js` est détectée séparément. Aucun déploiement n’est effectué par cette livraison.

Définir `RESEND_API_KEY`, `CONTACT_TO` et `CONTACT_FROM` dans les variables d’environnement Vercel pour les environnements concernés, puis déployer. La navigation utilise les ancres d’une page unique ; aucune réécriture SPA n’est nécessaire et `/api/contact` reste une véritable route serveur. Le build ne contient aucun secret. Vercel sert les ressources construites avec des noms hachés et les caches configurés pour les GLB et WebP.

## Interactions et limites du concept

Dans la collection : glisser pour tourner, utiliser deux doigts pour zoomer sur tactile, ou les boutons de zoom et recentrage. Le défilement à la molette reste disponible pour la page. La zone « CLAVIER » accepte les flèches gauche/droite, `+`, `-` et `Home`. Les boutons permettent aussi d’ouvrir HOME, d’animer le rabat et la structure GO, de replier CLASSIC+, de visualiser les composants et le flux d’air.

Les articulations ajoutées aux fichiers fournis illustrent des intentions de conception ; ce sont des animations conceptuelles. Les mécanismes, les dimensions, les performances et la sécurité des produits physiques restent à valider. Les courbes d’air ne constituent pas une simulation de mécanique des fluides. Le contrôle d’humidité est une fonctionnalité envisagée ; aucune application mobile ou connexion à un appareil réel n’est simulée.

Les données HCP sont reprises du [RGPH 2024](https://www.hcp.ma/Recensement-general-RGPH_r518.html) : 9 275 038 ménages et 62,8 % de population urbaine. Elles décrivent le contexte national. Les 300 questionnaires, les quotas par ville et les 12 entretiens sont des objectifs d’étude. Les valeurs financières restent des hypothèses illustratives ; la marge brute exclut les autres charges indiquées dans l’interface.

## Performance et accessibilité

GLB originaux de moins de 100 Ko chacun, sans textures externes. Les normales absentes des GLB sont calculées sur des copies de géométrie. Le cache GLTF conserve les sources ; les matériaux et géométries des instances sont libérés au démontage. Les scènes sont chargées à la demande et démontées hors du voisinage de la zone visible. Le rendu s’arrête dans un onglet masqué. Le DPR est plafonné à 1,65 sur desktop et 1 sur mobile. L’environnement de studio est généré localement.

Les bibliothèques 3D et les graphiques sont séparés du démarrage React. Le mode éco persiste localement et utilise les WebP existants. Il est proposé automatiquement pour l’économie de données ou une mémoire déclarée très faible. La préférence `prefers-reduced-motion` désactive les mouvements automatiques et le smooth scrolling ; les étapes technologiques restent sélectionnables. En l’absence de WebGL 2 ou après perte de contexte, le visuel produit et les informations restent accessibles. Les graphiques possèdent une table de données et des contrôles clavier équivalents.
