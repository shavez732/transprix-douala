# 🇨🇲 TransPrix Cameroun

### La mobilité urbaine au Cameroun, plus simple, plus accessible et mieux informée.

**TransPrix Cameroun** est une plateforme numérique dédiée à la mobilité urbaine au Cameroun. Son objectif est de faciliter les déplacements en permettant aux utilisateurs de rechercher des lieux, de préparer leurs itinéraires et de mieux connaître les tarifs de transport applicables selon les trajets et les moyens de déplacement disponibles.

Le projet ambitionne de construire une base de données géographique structurée des principales villes camerounaises, afin de rapprocher les citoyens, les visiteurs, les transporteurs et les informations utiles à leurs déplacements quotidiens.

---

## 📌 Sommaire

- [1. Présentation du projet](#-1-présentation-du-projet)
- [2. Objectifs](#-2-objectifs)
- [3. Villes couvertes](#-3-villes-couvertes)
- [4. Fonctionnalités](#-4-fonctionnalités)
- [5. Système de calcul des trajets](#-5-système-de-calcul-des-trajets)
- [6. Base de données géographiques](#-6-base-de-données-géographiques)
- [7. Sources et technologies](#-7-sources-et-technologies)
- [8. Qualité et vérification des données](#-8-qualité-et-vérification-des-données)
- [9. Expérience utilisateur](#-9-expérience-utilisateur)
- [10. Architecture du projet](#-10-architecture-du-projet)
- [11. Contribution communautaire](#-11-contribution-communautaire)
- [12. Confidentialité et responsabilité](#-12-confidentialité-et-responsabilité)
- [13. Évolutions envisagées](#-13-évolutions-envisagées)
- [14. Licence et propriété](#-14-licence-et-propriété)

---

## 🌍 1. Présentation du projet

Au Cameroun, se déplacer dans une ville que l'on connaît peu, trouver une destination précise ou anticiper le coût d'un trajet peut s'avérer compliqué.

Les informations géographiques sont parfois dispersées, les noms des lieux varient selon les usages et les tarifs de transport peuvent différer selon les villes, les distances, les conditions de circulation et les moyens de déplacement.

**TransPrix Cameroun** entend apporter une réponse à ces difficultés grâce à une plateforme centralisant progressivement :

- Les lieux et destinations utiles.
- Les quartiers et zones urbaines.
- Les établissements publics et privés.
- Les infrastructures de transport.
- Les catégories et sous-catégories de lieux.
- Les itinéraires entre deux destinations.
- Les informations tarifaires disponibles.

Le projet repose sur une ambition : rendre l'information géographique et tarifaire plus accessible à tous.

## 🎯 2. Objectifs

Les principaux objectifs de TransPrix Cameroun sont :

1. Faciliter la recherche et la localisation des destinations dans les villes camerounaises.
2. Aider les utilisateurs à préparer leurs déplacements.
3. Fournir une estimation du coût des trajets en fonction des données disponibles.
4. Valoriser et structurer les informations géographiques locales.
5. Permettre aux utilisateurs de signaler des lieux manquants ou des informations incorrectes.
6. Améliorer progressivement la fiabilité des données grâce à la vérification GPS.
7. Proposer une expérience simple, accessible et adaptée aux réalités locales.
8. Constituer une base géographique urbaine de référence, évolutive et collaborative.

## 🏙️ 3. Villes couvertes

Le projet prévoit une couverture progressive de dix grandes villes camerounaises :

| Ville | Fichier de données |
|---|---|
| Douala | `douala.js` |
| Yaoundé | `yaounde.js` |
| Bafoussam | `bafoussam.js` |
| Garoua | `garoua.js` |
| Bertoua | `bertoua.js` |
| Buéa | `buea.js` |
| Ebolowa | `ebolowa.js` |
| Bamenda | `bamenda.js` |
| Ngaoundéré | `ngaoundere.js` |
| Maroua | `maroua.js` |

Chaque ville dispose de son propre ensemble de données géographiques afin de faciliter le chargement, la maintenance et l'évolution de la plateforme.

La couverture géographique est appelée à s'enrichir au fur et à mesure de la collecte et de la validation des lieux.

## 🚀 4. Fonctionnalités

### 🔎 Recherche intelligente

La recherche constitue l'un des éléments centraux de TransPrix.

Elle vise à permettre de retrouver rapidement :

- Un lieu précis.
- Un quartier.
- Une ville.
- Une catégorie.
- Une sous-catégorie.
- Un établissement ou un service.
- Une destination utile à la préparation d'un trajet.

Le système de recherche est conçu pour tenir compte des correspondances partielles et des erreurs de saisie, afin de faciliter la recherche même lorsque l'utilisateur ne connaît pas exactement le nom d'un lieu.

Les résultats doivent notamment permettre d'identifier la ville à laquelle appartient chaque destination.

### 📍 Exploration des lieux

Les utilisateurs peuvent explorer les lieux disponibles par :

- Ville.
- Catégorie.
- Sous-catégorie.
- Nom du lieu.

Les catégories regroupent notamment les établissements de santé, les établissements scolaires, les universités, les administrations, les commerces, les infrastructures de transport, les quartiers et les destinations d'intérêt.

### 🚕 Préparation d'un trajet

L'utilisateur peut sélectionner :

- Un point de départ.
- Une destination.
- Un moyen de transport disponible.

La plateforme peut ensuite exploiter les données de routage et les informations tarifaires disponibles pour proposer une estimation du déplacement.

### 🗺️ Fiches détaillées des lieux

Les lieux géographiques peuvent disposer d'une fiche permettant de consulter leurs informations essentielles et de retrouver leur position.

### ➕ Proposition de nouveaux lieux

Lorsqu'un utilisateur constate qu'un lieu est absent de la base de données, il peut contribuer à son enrichissement en transmettant les informations nécessaires, notamment un lien de partage Google Maps lorsqu'il est disponible.

Les propositions doivent pouvoir être examinées avant leur intégration définitive.

### 💰 Contribution aux tarifs officiels

TransPrix prévoit également un mécanisme permettant de proposer ou de signaler des informations tarifaires relatives à un trajet.

L'objectif est de contribuer à la constitution d'une base tarifaire plus complète et plus représentative des réalités du transport urbain.

---

## 🛣️ 5. Système de calcul des trajets

TransPrix distingue les informations tarifaires de référence des estimations calculées à partir des distances routières.

### Tarifs de référence

Le projet utilise notamment des données tarifaires organisées sous forme de fichiers CSV, lorsqu'elles sont disponibles.

Ces données servent de référence pour les trajets concernés.

### Estimation des tarifs

Lorsque les données tarifaires de référence ne permettent pas de déterminer directement un prix, une estimation peut être calculée à partir de la distance routière.

### Moteurs de routage

Le projet exploite plusieurs solutions de calcul d'itinéraires, notamment :

- **OSRM** : calcul des itinéraires routiers.
- **Valhalla** : moteur complémentaire de calcul d'itinéraires.

Les itinéraires et distances obtenus peuvent être comparés afin de retenir une solution adaptée selon les critères de calcul du projet.

### Précision des estimations

Les tarifs affichés doivent être compris comme des informations indicatives lorsque les conditions réelles du déplacement peuvent modifier le prix.

La circulation, l'état de la route, l'heure, les conditions météorologiques et les pratiques locales peuvent notamment influencer le coût final.

Une marge indicative peut être nécessaire, notamment autour de 100 FCFA selon les conditions du trajet.

**TransPrix ne prétend pas garantir le prix effectivement demandé par chaque conducteur.**

---

## 🗂️ 6. Base de données géographiques

La qualité de la base géographique est essentielle au fonctionnement du projet.

Chaque lieu est organisé à partir d'informations structurées permettant notamment de retrouver :

- Son identifiant.
- Son nom.
- Sa latitude.
- Sa longitude.
- Sa catégorie.
- Sa sous-catégorie.
- Ses éventuelles informations complémentaires.
- Sa référence géographique lorsque celle-ci est disponible.

### Principes de constitution de la base

La collecte et l'organisation des données suivent plusieurs principes :

- Privilégier les lieux publics et les destinations utiles à la mobilité.
- Éviter l'intégration de domiciles privés.
- Ne pas inventer de coordonnées GPS.
- Éviter les doublons.
- Conserver une classification cohérente.
- Distinguer les lieux confirmés des lieux nécessitant une vérification.
- Privilégier les références géographiques précises.
- Maintenir une organisation homogène entre les différentes villes.

### Catégorisation

Les lieux sont regroupés dans des catégories et sous-catégories permettant une navigation cohérente.

L'objectif est de conserver une logique commune entre les villes, tout en respectant les particularités géographiques et administratives de chacune.

---

## 🛰️ 7. Sources et technologies

Le projet s'appuie sur plusieurs technologies et sources de données géographiques.

| Technologie ou source | Utilisation |
|---|---|
| HTML5 | Structure des pages |
| CSS3 | Présentation et interface |
| JavaScript | Fonctionnement de l'application |
| Google Maps | Références et localisation des lieux |
| OpenStreetMap | Données géographiques complémentaires |
| OSRM | Calcul des itinéraires |
| Valhalla | Routage complémentaire |
| CSV | Organisation des données tarifaires |
| Firebase Realtime Database | Services de données et de comptage |
| Formspree | Réception de propositions et formulaires |

Ces technologies sont utilisées selon les besoins et les fonctionnalités effectivement activées dans les différentes versions du projet.

---

## 🧭 8. Qualité et vérification des données

La fiabilité des coordonnées est un enjeu majeur.

Une mauvaise position GPS peut entraîner une mauvaise destination, un itinéraire inadapté ou une estimation tarifaire erronée.

C'est pourquoi le projet prévoit un processus de vérification des lieux.

### TransPrix GPS Audit

Un outil complémentaire, **TransPrix GPS Audit**, accompagne le contrôle et la vérification des coordonnées géographiques.

Il permet notamment de :

- Analyser des liens géographiques.
- Extraire ou contrôler les coordonnées disponibles.
- Comparer les positions GPS.
- Mesurer les distances entre différentes coordonnées.
- Identifier les lieux nécessitant une vérification.
- Suivre les statuts de validation.
- Préparer des informations destinées à l'amélioration de la base principale.

L'objectif est de réduire progressivement les erreurs de positionnement et d'améliorer la cohérence des données.

### Principe de validation

Une donnée géographique ne doit pas être considérée comme exacte simplement parce qu'elle possède des coordonnées.

La vérification doit tenir compte de la correspondance entre :

- Le nom du lieu.
- Sa nature.
- Sa position géographique.
- Sa source de référence.

---

## 📱 9. Expérience utilisateur

TransPrix est conçu pour être accessible sur ordinateur, tablette et téléphone mobile.

Les principes d'interface recherchés sont :

- Une navigation simple.
- Une recherche rapidement accessible.
- Un affichage lisible des lieux et des catégories.
- Une navigation cohérente entre les villes.
- Un chargement progressif des données.
- Une utilisation raisonnable des ressources du téléphone.
- Une présentation adaptée aux connexions internet variables.

### Langues

Le français constitue la langue principale de l'application.

Une interface en anglais est également prévue afin d'élargir l'accessibilité de la plateforme.

### Progressive Web App

Le projet vise également une expérience proche de celle d'une application mobile, avec les possibilités offertes par les technologies web modernes, notamment l'installation sur les appareils compatibles et certaines fonctionnalités hors connexion lorsqu'elles sont disponibles.

---

## 🏗️ 10. Architecture du projet

Le projet repose sur une architecture web organisée autour de pages principales et de fichiers de données indépendants.

Organisation indicative :

```text
transprix-douala/
│
├── index.html
├── villes.html
│
├── douala.js
├── yaounde.js
├── bafoussam.js
├── garoua.js
├── bertoua.js
├── buea.js
├── ebolowa.js
├── bamenda.js
├── ngaoundere.js
├── maroua.js
│
├── cameroon-regions.svg
│
└── README.md
```

Cette organisation peut évoluer avec l'ajout de nouvelles ressources, de fichiers de configuration et de fonctionnalités.

### Chargement des données

Les données des villes sont organisées séparément afin d'éviter de charger inutilement toutes les bases géographiques au démarrage.

Cette approche vise à améliorer les performances et à faciliter la maintenance.

---

## 🤝 11. Contribution communautaire

L'enrichissement de TransPrix Cameroun peut bénéficier de la participation des utilisateurs et des personnes disposant d'informations locales fiables.

Les contributions peuvent concerner :

- L'ajout d'un établissement manquant.
- La correction du nom d'un lieu.
- La correction d'une position GPS.
- Le signalement d'un doublon.
- La proposition d'une nouvelle catégorie.
- La transmission d'informations tarifaires.
- La vérification de données existantes.

### Règles de contribution

Toute contribution doit respecter les principes suivants :

1. Fournir des informations aussi précises que possible.
2. Privilégier les sources géographiques vérifiables.
3. Éviter les lieux fictifs ou les coordonnées approximatives présentées comme exactes.
4. Ne pas soumettre de domiciles privés.
5. Signaler les éventuelles erreurs plutôt que de les corriger sans justification.
6. Respecter l'organisation des données existantes.

Les contributions peuvent être examinées avant leur intégration dans la base principale.

---

## 🔐 12. Confidentialité et responsabilité

TransPrix Cameroun a vocation à faciliter l'accès à l'information géographique et aux données de mobilité.

Le projet doit veiller à :

- Limiter les informations collectées à celles nécessaires à ses fonctionnalités.
- Éviter la publication d'informations personnelles sensibles.
- Ne pas exposer les domiciles privés dans la base publique.
- Utiliser les services externes conformément à leurs conditions d'utilisation.
- Distinguer les informations vérifiées des estimations.
- Améliorer la fiabilité des données au fil des contributions.

Les informations affichées ne remplacent pas les confirmations officielles des autorités, des opérateurs ou des transporteurs.

---

## 🔭 13. Évolutions envisagées

TransPrix Cameroun est un projet évolutif.

Parmi les pistes de développement figurent :

- L'amélioration continue de la couverture géographique des dix villes.
- L'enrichissement des catégories et sous-catégories.
- L'amélioration de la recherche intelligente.
- L'amélioration de la précision des itinéraires.
- L'enrichissement de la base des tarifs de référence.
- La contribution communautaire aux données géographiques.
- La vérification systématique des coordonnées GPS.
- L'ajout de photographies de lieux lorsque celles-ci sont disponibles.
- L'amélioration des fonctionnalités mobiles et hors connexion.
- Le développement de fonctionnalités complémentaires destinées aux utilisateurs et aux professionnels du transport.

Ces évolutions seront intégrées progressivement, en fonction des besoins, des ressources et de la fiabilité des données disponibles.

---

## 📜 14. Licence et propriété

**TransPrix Cameroun** est un projet indépendant consacré à la mobilité et à l'information géographique au Cameroun.

Les noms, éléments graphiques, développements logiciels et contenus propres au projet doivent être utilisés dans le respect des droits de leurs auteurs et des licences applicables.

Les données issues de sources externes restent soumises aux conditions de leurs licences respectives.

Les marques et services tiers cités dans ce document appartiennent à leurs propriétaires respectifs.

---

## 🇨🇲 TransPrix Cameroun

**Mieux connaître les villes. Mieux préparer ses trajets. Mieux se déplacer.**

Un projet construit autour d'une ambition : rendre la mobilité urbaine camerounaise plus lisible, plus accessible et mieux informée.

**Tous droits réservés – TransPrix Cameroun.**
