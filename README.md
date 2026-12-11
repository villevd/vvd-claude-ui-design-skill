# vvd-claude-ui-design-skill

🇫🇷 Français · [🇬🇧 English](README.en.md)

Un skill Claude qui applique des principes de design UI/UX pour créer, refondre ou réviser des interfaces : hiérarchie visuelle, divulgation progressive, gestion des états, textes d'interface, système de design, accessibilité et liste de vérification UX.

## Installation

Dans Claude Code, une seule commande :

```
/plugin install vvd --marketplace villevd/vvd-claude-ui-design-skill
```

Le dépôt est public : aucun compte n'est requis. Pour mettre à jour : `/plugin marketplace update villevd`.

## Utilisation

### Automatique

Claude charge le skill de lui-même quand la demande concerne le design d'interface. Exemples de phrases qui le déclenchent :

- « Refais la page des paramètres »
- « Crée un formulaire de connexion »
- « Révise l'UX de cet écran »
- « Améliore l'état vide et les messages d'erreur »
- « Rends ce tableau de bord plus agréable »

### Explicite

Tapez le nom du skill dans la zone de message :

```
/vvd:vvd-claude-ui-design-skill refais la boîte de dialogue d'exportation
```

### Ce qu'il fait

Pour une tâche d'interface, Claude va :

1. Examiner l'interface et le code existants avant de changer quoi que ce soit.
2. Simplifier le parcours de l'utilisateur et définir une action principale claire.
3. Concevoir chaque état pertinent (vide, chargement, erreur, succès, désactivé).
4. Réécrire les textes de l'interface dans un langage simple et humain.
5. Réutiliser un système de design cohérent et respecter les bases de l'accessibilité.
6. Vérifier le résultat avec la liste de vérification UX et expliquer ses choix de design.

### Conseils

- Dites qui sont les utilisateurs et ce qu'ils veulent accomplir : le skill conçoit autour des objectifs.
- Mentionnez la plateforme et l'image de marque existante pour que le résultat s'harmonise avec le produit.
- Demandez une révision seulement (« audite cet écran, ne modifie pas le code ») pour obtenir des constats sans modifications.

## Deuxième skill : ensure-high-quality
Audite un projet et le met au niveau : version et heure de compilation dans Réglages > À propos, bannière « Nouvelle version disponible », rechargement à chaud, `launch.bat` en un clic, `AGENTS.md` et fichiers de passation pour les agents, journaux dans un fichier, rapport de plantage, sauvegardes, aucune perte de fichiers ni de saisie, annulation, état dans l'URL, favicon, CI, documentation OpenAPI, README bilingues et journal des modifications.

Claude présente d'abord un tableau (réussi, échec, sans objet), puis corrige les échecs par ordre de priorité.

```
/vvd:ensure-high-quality
```
Phrases qui le déclenchent : « Assure la qualité de ce projet », « Fais une passe qualité », « Prépare ce nouveau projet ».

## Troisième skill : prepare-open-source
Prépare un projet privé à la publication : analyse les fichiers et l'historique git (secrets, données personnelles, noms d'hôtes privés), déplace les valeurs privées dans des secrets ignorés par git, retire du suivi les fichiers d'agents internes, les bases de données locales et les exports, ajoute la licence, range le dossier, rédige de vrais README bilingues et construit un nouvel historique d'un seul commit sur une nouvelle branche, après une sauvegarde. Il ne publie jamais et ne force jamais un push : le propriétaire reçoit la commande exacte à exécuter.

```
/vvd:prepare-open-source
```
Phrases qui le déclenchent : « Prépare l'ouverture du code », « Rends ce dépôt public », « Est-ce sécuritaire de publier? ».

## Quatrième skill : setup-multi-agent
Prépare un dépôt pour que plusieurs agents (Claude, Codex, Cursor) et le propriétaire travaillent en même temps sans rien perdre : tout atterrit sur `main` en petits commits, chaque agent tire souvent, les conflits de fusion sont résolus fichier par fichier selon leur sens, le travail parallèle passe par des worktrees git, les fichiers à ajout seulement ne créent jamais de conflit, et un script `sync` fait fetch, fusion, vérifications et push. Aucune commande destructrice, jamais.

```
/vvd:setup-multi-agent
```
Phrases qui le déclenchent : « Prépare le dépôt pour plusieurs agents », « Les agents se marchent dessus », « Pousse sur main et tire souvent ».

## Cinquième skill : ui-critique-loop
Prend une capture de votre app en marche et l'envoie à un modèle OpenAI par votre passerelle Autobots locale (la clé ne quitte jamais Autobots). La première passe demande quoi corriger, la deuxième transforme la réponse en prompt pour une IA qui implémente, puis Claude applique les corrections, revérifie la capture et rapporte le coût. Le modèle est toujours nommé explicitement, et le skill refuse toute réponse d'un autre fournisseur.

```
/vvd:ui-critique-loop
```
Phrases qui le déclenchent : « Critique mon interface avec ChatGPT », « Fais une capture de l'app et améliore-la », « Donne-moi un deuxième avis sur ce design ».

## Sixième skill : beautify-cli
Transforme une sortie de script brute et bruyante en un déroulement clair et coloré : bannière encadrée, étapes numérotées, coches vertes, notes grises, avertissements jaunes, encadré de résumé et encadré rouge réservé aux échecs. Inclut des modules prêts à l'emploi pour PowerShell 5.1, bash et Node, et un outil qui dessine la sortie dans un PNG pour la voir avant de rien exécuter.

```
/vvd:beautify-cli
```
Phrases qui la déclenchent : « Embellis la ligne de commande », « Rends la sortie du script jolie », « Ajoute des couleurs à la sortie ».

## Pourquoi une vision commune

Un agent repart d'une page blanche à chaque session : la qualité de son travail dépend de ce que vous avez pensé à lui dire. Écrire vos standards une seule fois, là où chaque session les lit (`AGENTS.md`, ces skills), rend votre jugement transférable : un agent l'applique même quand vous ne regardez pas. Gardez des règles permanentes courtes et séparées de l'historique, nommez les erreurs déjà payées, et faites monter une leçon d'une ligne de mémoire à une règle, puis à un script, à mesure qu'elle se répète. Chaque projet part alors de votre standard plutôt que de zéro.

## Licence

Ce projet est publié sous la licence MIT. Voir le fichier [LICENSE](LICENSE).
