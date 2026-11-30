# Lancer l?exp?rience immersive

```sh
npm ci
npm run dev
```

Validation : `npm test`, `npm run test:e2e`, `npm run build`. Pr?visualisation : `npm run preview`.

Le projet est pr?par? pour Vercel avec `vercel.json` et une fonction de contact. Pour activer les e-mails, renseigner `RESEND_API_KEY`, `CONTACT_TO` et `CONTACT_FROM` c?t? serveur. Sans ces param?tres, le formulaire indique l?indisponibilit? et permet de t?l?charger le message.

[Documentation technique et d?ploiement](docs/DEVELOPMENT.md) ? [Analyse de l?architecture initiale](docs/ARCHITECTURE.md) ? [Dossier acad?mique initial int?gral](public/etude-nchaf.md)

---

# NCHAF — Une technologie. Trois façons de sécher.

**Projet entrepreneurial de séchage intelligent, pensé pour les usages des ménages marocains.**

NCHAF propose de repenser le séchage du linge à travers une gamme de trois concepts : **HOME**, une installation fixe pour la maison ; **GO**, un séchoir compact transportable en format valise ; et **CLASSIC+**, un étendoir traditionnel enrichi d’une assistance au séchage.

L’idée centrale est d’associer une structure adaptée au logement, une circulation d’air assistée et, à terme, un contrôle par capteur d’humidité. Le projet cherche à déterminer si cette approche peut simplifier le quotidien à un prix acceptable pour les utilisateurs.

La présentation actuelle permet de découvrir la gamme en 3D, de comprendre son positionnement, d’explorer des hypothèses économiques et de préparer une enquête terrain. **NCHAF est au stade du concept : les produits physiques, les performances, les coûts et la demande restent à valider.**

## Sommaire

1. [Le problème à résoudre](#1-le-problème-à-résoudre)
2. [La vision et les objectifs](#2-la-vision-et-les-objectifs)
3. [Le principe de la solution](#3-le-principe-de-la-solution)
4. [Les trois modèles NCHAF](#4-les-trois-modèles-nchaf)
5. [Les utilisateurs et leurs besoins](#5-les-utilisateurs-et-leurs-besoins)
6. [La proposition de valeur](#6-la-proposition-de-valeur)
7. [L’expérience de découverte du projet](#7-lexpérience-de-découverte-du-projet)
8. [L’étude de marché envisagée](#8-létude-de-marché-envisagée)
9. [Le positionnement et la concurrence](#9-le-positionnement-et-la-concurrence)
10. [L’analyse stratégique](#10-lanalyse-stratégique)
11. [Le modèle économique](#11-le-modèle-économique)
12. [La commercialisation envisagée](#12-la-commercialisation-envisagée)
13. [Les étapes de développement](#13-les-étapes-de-développement)
14. [Les critères de réussite](#14-les-critères-de-réussite)
15. [L’état actuel et l’ambition du projet](#15-létat-actuel-et-lambition-du-projet)

## 1. Le problème à résoudre

Faire sécher son linge peut devenir contraignant lorsque le logement offre peu d’espace, que l’accès à un balcon ou à une terrasse est limité, ou que les conditions météorologiques rendent le séchage extérieur difficile.

NCHAF part de plusieurs difficultés possibles :

- **L’attente** : du linge qui reste longtemps sur l’étendoir peut compliquer l’organisation des lessives.
- **L’encombrement** : une installation de séchage peut occuper une partie de la pièce de vie.
- **Les conditions ambiantes** : l’humidité et une faible circulation de l’air peuvent rendre le séchage moins pratique.
- **La mobilité** : les étudiants, colocataires ou personnes en déplacement peuvent avoir besoin d’une solution facile à ranger et à transporter.
- **Le budget** : le prix d’achat et le coût d’utilisation peuvent limiter l’adoption d’un nouvel équipement.

Ces difficultés constituent le point de départ de l’étude. Leur fréquence, leur intensité et leur importance selon les logements doivent être mesurées auprès des utilisateurs.

## 2. La vision et les objectifs

La vision de NCHAF est de proposer **un séchage domestique plus pratique, adapté aux usages et aux contraintes de chaque foyer**.

Le projet poursuit cinq objectifs :

1. Comprendre les difficultés de séchage réellement rencontrées au Maroc.
2. Concevoir des solutions adaptées à plusieurs types de logement et de mode de vie.
3. Évaluer l’intérêt d’une ventilation assistée et d’un fonctionnement piloté par l’humidité.
4. Trouver un équilibre entre efficacité, simplicité, encombrement et prix.
5. Identifier le modèle à développer en priorité à partir des résultats du terrain et des essais.

La gamme constitue une vision d’ensemble. Le lancement des trois modèles en même temps n’est pas acquis : un premier produit pourrait être retenu, puis la gamme élargie progressivement.

## 3. Le principe de la solution

Le concept repose sur trois éléments complémentaires :

| Élément | Rôle envisagé |
| --- | --- |
| **Une structure pour étendre le linge** | Répondre à un usage fixe, mobile ou traditionnel. |
| **Un module de ventilation** | Favoriser la circulation de l’air autour du linge. |
| **Un capteur et une commande intelligente** | Adapter le fonctionnement aux conditions d’humidité, selon une logique à définir et à tester. |

Dans l’usage envisagé, la personne installe le produit, étend son linge puis active l’assistance au séchage. Le système pourrait ensuite adapter la ventilation aux mesures du capteur.

Le terme **« intelligent »** désigne ici cette possibilité d’adaptation et d’automatisation. Une application mobile, une connexion à Internet ou un pilotage à distance ne font pas partie des fonctionnalités actuellement présentées.

Le gain de temps, la consommation électrique, le niveau sonore et les modalités d’arrêt restent à mesurer. La ventilation seule ne retire pas l’humidité de la pièce : les conditions d’aération du logement devront aussi être prises en compte lors des essais.

## 4. Les trois modèles NCHAF

### NCHAF HOME — Une installation fixe pour la maison

**L’idée :** disposer d’un espace de séchage permanent, intégré à l’organisation du logement.

HOME est pensé pour les familles et les foyers disposant d’un coin buanderie ou d’un emplacement dédié au linge. Il associe une structure stable, un module de ventilation supérieur et un contrôle d’humidité envisagé.

- **Usage principal :** les lessives régulières à domicile.
- **Bénéfice recherché :** organiser le séchage autour d’un équipement installé durablement.
- **Points à valider :** dimensions, capacité de linge, installation, stabilité, bruit, alimentation et circulation de l’air.

### NCHAF GO — Un séchoir qui se transporte

**L’idée :** proposer une solution compacte dont le socle se referme en petite valise.

GO s’adresse aux étudiants, aux colocataires, aux personnes vivant dans de petits logements et aux utilisateurs qui ont besoin de déplacer ou de ranger facilement leur équipement. Le concept prévoit un format pliable, une poignée de transport et un module de ventilation compact.

- **Usage principal :** les espaces temporaires, partagés ou limités.
- **Bénéfice recherché :** déployer le séchoir au moment utile, puis le ranger ou le transporter.
- **Points à valider :** poids, mécanisme de pliage, résistance, capacité, alimentation et éventuelle autonomie. Le caractère portable ne signifie pas qu’une batterie est déjà prévue ou validée.

### NCHAF CLASSIC+ — Le geste habituel, avec une assistance

**L’idée :** conserver la forme familière de l’étendoir tout en ajoutant un module de ventilation et une commande intelligente.

CLASSIC+ vise les ménages attachés à la simplicité de l’étendoir traditionnel et attentifs au budget. Son positionnement recherche une amélioration de l’usage quotidien avec peu de changements dans les habitudes.

- **Usage principal :** le séchage domestique sur un étendoir pliable.
- **Bénéfice recherché :** faciliter l’adoption grâce à un format déjà connu.
- **Points à valider :** efficacité du module, rangement, solidité, sécurité et possibilité de proposer un prix accessible.

### Comparaison de la gamme

| Critère | HOME | GO | CLASSIC+ |
| --- | --- | --- | --- |
| Logique d’usage | Installation fixe | Mobilité et rangement | Usage traditionnel amélioré |
| Public prioritaire | Familles avec un espace dédié | Étudiants, colocataires, petits logements | Ménages sensibles au budget |
| Format envisagé | Structure domestique stable | Structure repliable en valise | Étendoir classique pliable |
| Ventilation | Module supérieur | Module compact | Module intégré à l’étendoir |
| Promesse à tester | Confort d’un espace organisé | Facilité de transport et de rangement | Simplicité et accessibilité |
| Prix de vente | À déterminer | À déterminer | À déterminer |
| Stade du produit | Concept à prototyper | Concept à prototyper | Concept à prototyper |

## 5. Les utilisateurs et leurs besoins

La segmentation repose d’abord sur les usages du linge et les contraintes du logement.

| Profil envisagé | Besoin à explorer | Concept à évaluer |
| --- | --- | --- |
| Une famille avec des lessives fréquentes | Organiser un espace de séchage régulier et disponible | HOME |
| Un étudiant ou un colocataire | Sécher du linge dans peu d’espace et ranger l’équipement facilement | GO |
| Une personne qui change souvent de logement | Transporter et installer le produit simplement | GO |
| Un ménage utilisant déjà un étendoir | Améliorer le séchage avec un usage familier et un budget maîtrisé | CLASSIC+ |

Ces profils sont des hypothèses de travail. Une même personne peut être intéressée par plusieurs modèles. L’enquête devra préciser les besoins selon le type de logement, la taille du foyer, les habitudes de lessive et le budget.

## 6. La proposition de valeur

La proposition de valeur de NCHAF est la suivante : **offrir une assistance au séchage dans un format qui correspond à la vie de l’utilisateur**.

La différenciation recherchée repose sur :

- Une gamme organisée autour de trois usages identifiables.
- Une circulation d’air assistée dont l’intérêt sera mesuré sur des essais comparatifs.
- Un fonctionnement potentiellement adapté à l’humidité.
- Une attention portée à la facilité d’installation, de rangement et d’entretien.
- Une démarche de conception guidée par les retours des utilisateurs marocains.

Une consommation réduite, un séchage plus rapide ou un meilleur rapport qualité-prix sont des objectifs à évaluer. Le projet ne dispose pas encore de mesures permettant de les présenter comme des avantages démontrés.

## 7. L’expérience de découverte du projet

La présentation numérique de NCHAF permet de comprendre l’idée avant la réalisation des produits physiques. Son identité visuelle associe des tons sombres, des accents verts et des rendus de la gamme pour mettre en avant l’univers de la marque.

Le visiteur suit un parcours en sept étapes :

1. **Découvrir la marque et sa promesse** à travers les visuels des trois modèles.
2. **Explorer les concepts en 3D** : choisir HOME, GO ou CLASSIC+, faire tourner le modèle, zoomer et observer l’animation des ventilateurs.
3. **Comprendre le problème étudié** : temps de séchage, humidité, circulation de l’air et contraintes d’espace.
4. **Consulter le projet d’étude de marché** et sa répartition sur six villes.
5. **Comparer les positionnements** et parcourir les analyses stratégiques.
6. **Faire varier des hypothèses économiques** dans un simulateur de chiffre d’affaires et de marge brute.
7. **Essayer un questionnaire de démonstration** et découvrir les étapes de développement envisagées.

Les vues 3D et les animations servent à expliquer le concept. Elles ne prouvent pas le fonctionnement ou la faisabilité d’un appareil physique. Le questionnaire actuel est une démonstration : ses réponses ne sont ni envoyées ni enregistrées.

## 8. L’étude de marché envisagée

### Objectif de l’enquête

L’étude doit déterminer **qui rencontre un besoin suffisamment important, quel modèle paraît pertinent et quel prix pourrait être accepté**.

Le périmètre proposé couvre six villes marocaines. Le contexte démographique présenté dans le projet aide à situer l’étude ; il ne permet pas de déduire le nombre de clients potentiels de NCHAF.

### Répartition prévue

| Ville | Questionnaires visés | Angle d’exploration |
| --- | ---: | --- |
| Casablanca | 75 | Diversité des ménages et logements urbains |
| Rabat | 50 | Contraintes d’espace et pratiques domestiques |
| Tanger | 50 | Perception de l’humidité côtière |
| Marrakech | 50 | Choix entre séchage intérieur et extérieur selon la saison |
| Fès | 40 | Habitudes de séchage selon les saisons |
| Agadir | 35 | Usage du balcon et sensibilité au prix |
| **Total** | **300** | **Exploration de besoins et de profils variés** |

La méthodologie prévoit également **12 entretiens** pour approfondir les réponses et comprendre les objections. Ces nombres sont des objectifs de collecte. Aucune enquête réalisée ni représentativité statistique n’est revendiquée.

### Questions à explorer

Le questionnaire de démonstration aborde cinq thèmes :

- La méthode de séchage utilisée actuellement.
- La fréquence des difficultés rencontrées.
- Le principal problème : attente, espace, humidité, odeurs ou météo.
- L’intérêt pour HOME, GO, CLASSIC+ ou aucun des modèles.
- Le prix maximum envisagé.

Pour l’étude réelle, il faudra aussi préciser le type de logement, la taille du foyer et les attentes propres à chaque modèle. Les entretiens pourront approfondir le bruit acceptable, la consommation, le rangement, la confiance dans le produit et les raisons de ne pas acheter.

### Résultats attendus

L’étude devra aider à choisir un segment prioritaire, un premier modèle à développer, les fonctionnalités indispensables et une fourchette de prix à confronter aux coûts réels. L’intérêt déclaré devra ensuite être confronté aux essais du produit et à la décision d’achat.

## 9. Le positionnement et la concurrence

NCHAF cherche sa place parmi les solutions déjà utilisées pour sécher le linge.

| Alternative | Atout à prendre en compte | Question pour NCHAF |
| --- | --- | --- |
| Étendoir classique | Simplicité et absence de consommation électrique | L’assistance apporte-t-elle un gain suffisant pour justifier son prix ? |
| Balcon ou terrasse | Utilisation d’un espace extérieur lorsqu’il est disponible | Dans quelles situations une solution intérieure devient-elle utile ? |
| Étendoir chauffant | Assistance électrique au séchage | Comment comparer efficacité, consommation, sécurité et prix ? |
| Sèche-linge | Séchage mécanisé | Quels besoins peuvent être couverts par un autre format et un autre budget ? |

Le positionnement final dépendra des prix réellement pratiqués au Maroc, des performances mesurées et des préférences des utilisateurs. La fabrication locale et les partenariats de distribution sont des pistes à explorer.

## 10. L’analyse stratégique

### SWOT — Forces, faiblesses, opportunités et menaces

| Dimension | Lecture du projet |
| --- | --- |
| **Forces envisagées** | Trois usages complémentaires, gamme lisible et possibilité d’automatisation. |
| **Faiblesses actuelles** | Absence de prototype physique validé, coûts inconnus et service après-vente à organiser. |
| **Opportunités à explorer** | Besoins domestiques en milieu urbain, vente en ligne, distribution et fabrication locale. |
| **Menaces** | Alternatives économiques, concurrence des importations, variation du coût des composants et efficacité encore à démontrer. |

### PESTEL — L’environnement du projet

| Dimension | Sujet à étudier |
| --- | --- |
| **Politique** | Dispositifs de soutien à l’entrepreneuriat et à l’innovation, selon l’éligibilité du projet. |
| **Économique** | Pouvoir d’achat, coûts de production, transport, énergie et prix des alternatives. |
| **Sociale** | Habitudes de lessive, composition du foyer, logement et acceptation du produit. |
| **Technologique** | Fiabilité des ventilateurs, capteurs, commandes et mécanismes de pliage. |
| **Environnementale** | Consommation réelle, durabilité, choix des matériaux et possibilité de réparation. |
| **Légale** | Exigences applicables à la sécurité, à la conformité, à la garantie et à l’information du consommateur. |

### Les cinq forces de Porter

- **Rivalité entre les offres :** plusieurs solutions de séchage répondent déjà à une partie du besoin.
- **Pouvoir des clients :** les utilisateurs peuvent comparer les prix ou conserver leur équipement actuel.
- **Produits de substitution :** étendoir, extérieur, étendoir chauffant et sèche-linge constituent des alternatives.
- **Nouveaux entrants :** la différenciation devra s’appuyer sur une utilité démontrée, la qualité et le service.
- **Pouvoir des fournisseurs :** la disponibilité, le prix et la qualité des composants restent à évaluer.

Ces analyses structurent la réflexion. Elles devront évoluer avec les résultats de l’enquête, les devis et les essais.

## 11. Le modèle économique

### Origine des revenus envisagée

Le scénario principal repose sur **la vente des équipements NCHAF**. Chaque modèle devra disposer de son propre coût de revient, de son prix et de ses conditions de distribution.

Le projet n’établit pas encore de prix définitif, de prévision de ventes validée ou de rentabilité démontrée.

### Les coûts à chiffrer

Le coût du produit devra intégrer la structure, le module de ventilation, le capteur, l’électronique de commande, l’alimentation, l’assemblage, l’emballage et le contrôle qualité.

L’évaluation économique devra aussi prendre en compte le développement, les essais, la conformité, le transport, le stockage, les commissions de distribution, le marketing, les retours, la garantie et le service après-vente.

### Le rôle du simulateur

Le simulateur permet de modifier le coût unitaire supposé, le prix de vente supposé et la quantité vendue pour observer l’effet sur le chiffre d’affaires et la marge brute.

| Hypothèse illustrative de départ | Valeur |
| --- | ---: |
| Coût unitaire supposé | 450 DH |
| Prix de vente supposé | 799 DH |
| Quantité du scénario | 100 unités |
| Chiffre d’affaires correspondant | 79 900 DH |
| Marge brute correspondante | 34 900 DH |
| Part de marge brute dans les ventes | Environ 43,7 % |

Cet exemple illustre une relation entre prix, coût et volume. **La marge brute affichée n’est pas un bénéfice net** : elle exclut notamment les frais fixes, les taxes, le marketing, les retours, le transport, les commissions et le service après-vente.

La sélection d’un modèle dans le simulateur sert à situer le scénario. Les hypothèses ne proviennent pas de devis spécifiques à HOME, GO ou CLASSIC+.

## 12. La commercialisation envisagée

La stratégie commerciale s’organise autour des quatre dimensions du marketing mix :

| Dimension | Orientation envisagée |
| --- | --- |
| **Produit** | Une gamme répondant à trois usages, avec un modèle prioritaire à choisir après validation. |
| **Prix** | Un montant fondé sur les coûts réels, les alternatives disponibles et la disposition à payer. |
| **Distribution** | Vente en ligne, magasins partenaires et démonstrations pilotes. |
| **Promotion** | Présentations du produit, vidéos d’essais mesurés et retours d’utilisateurs vérifiés. |

Le lancement pilote devra permettre de comprendre les conditions d’achat et d’utilisation avant une diffusion plus large. Les arguments commerciaux devront s’appuyer sur les performances effectivement observées.

## 13. Les étapes de développement

| Étape | Travail prévu | Résultat recherché |
| --- | --- | --- |
| **1. Étude terrain** | Réaliser les questionnaires, les entretiens et la comparaison des offres disponibles. | Identifier les besoins, les objections et les segments à privilégier. |
| **2. Prototypage** | Concevoir les versions physiques et tester les principes de ventilation, de structure et de commande. | Vérifier la faisabilité et mesurer les performances. |
| **3. Tests utilisateurs** | Faire essayer les concepts et observer l’installation, le séchage, le rangement et l’entretien. | Améliorer l’ergonomie et confirmer l’utilité perçue. |
| **4. Pré-série et devis** | Chiffrer la fabrication, préparer la conformité, la garantie et le service après-vente. | Définir une offre réalisable et un coût complet. |
| **5. Lancement pilote** | Retenir le modèle le mieux validé et le proposer à petite échelle. | Observer les ventes, l’usage réel, la satisfaction et les difficultés rencontrées. |

L’élargissement de la gamme dépendra des résultats de ces étapes. Aucun calendrier de production ou de lancement commercial n’est confirmé.

## 14. Les critères de réussite

Le projet sera évalué sur des résultats concrets :

- **Besoin utilisateur :** un problème fréquent et suffisamment important pour motiver un achat.
- **Efficacité :** des essais comparatifs de temps de séchage dans des conditions documentées.
- **Confort :** un niveau sonore, un encombrement et une manipulation acceptables.
- **Usage :** une installation, un rangement et un entretien simples.
- **Qualité :** une structure stable, des composants fiables et une utilisation sûre.
- **Économie :** un prix accepté compatible avec le coût complet et le service proposé.
- **Durabilité :** une consommation mesurée et une conception dont l’entretien et la réparation sont étudiés.

Les seuils de réussite devront être définis avant les essais. Aucune durée de séchage, économie d’énergie ou capacité de linge n’est annoncée comme acquise à ce stade.

## 15. L’état actuel et l’ambition du projet

| Déjà présenté | Encore à construire ou à valider |
| --- | --- |
| Une identité de marque et une vision de gamme | La demande réelle et la décision d’achat |
| Trois représentations 3D conceptuelles | Des prototypes physiques fonctionnels |
| Une première segmentation et des analyses stratégiques | Les performances, les dimensions et la sécurité |
| Une méthodologie d’enquête sur six villes | Une collecte terrain et l’analyse de ses résultats |
| Un simulateur économique illustratif | Des devis, des prix et une économie de produit validés |
| Une présentation interactive du projet | La fabrication, la distribution, la garantie et le service après-vente |

La présentation actuelle ne permet pas de commander ou de payer un équipement et ne pilote aucun appareil réel.

L’ambition de NCHAF est de transformer une difficulté domestique identifiée sur le terrain en un produit utile, simple et économiquement viable. Le choix du premier modèle reposera sur la convergence entre **un besoin confirmé, une efficacité mesurée et un prix acceptable**.
