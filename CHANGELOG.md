# Changelog
## 2026-12-10
- The design skill now bans emojis as icons and uppercase micro-labels, and adds a keyboard walkthrough: tab through the whole page, check the order, trap focus in dialogs, restore focus on close, and add a skip link.
  fr: Le skill de design interdit maintenant les émojis comme icônes et les micro-étiquettes en majuscules, et ajoute un parcours au clavier : parcourir toute la page avec Tab, vérifier l’ordre, piéger le focus dans les boîtes de dialogue, le rétablir à la fermeture et ajouter un lien d’évitement.
- Both skills now require three more standard pages for every web app: `/status` (is everything working now), `/health` (version, uptime, dependencies) and `/performance` (measured response times and Core Web Vitals).
  fr: Les deux skills exigent maintenant trois pages standard de plus pour toute app web : `/status` (tout fonctionne-t-il maintenant), `/health` (version, disponibilité, dépendances) et `/performance` (temps de réponse mesurés et Core Web Vitals).
- New skill `prepare-open-source`: audits a project for secrets, personal data and private hostnames, moves private values into secrets, adds the license, sorts the folder and builds a fresh public history without ever pushing for you.
  fr: Nouveau skill `prepare-open-source` : audite un projet (secrets, données personnelles, noms d’hôtes privés), déplace les valeurs privées dans des secrets, ajoute la licence, range le dossier et construit un nouvel historique public sans jamais pousser à votre place.

## 2026-12-10
- The design skill is shorter and easier to scan: a checklist of the most common mistakes at the top, related rules grouped together, and duplicate rules merged. The project is now released under the MIT license.
  fr: Le skill de design est plus court et plus facile à parcourir : une liste des erreurs les plus fréquentes en tête, des règles liées regroupées et les doublons fusionnés. Le projet est maintenant publié sous la licence MIT.
- The design skill now covers patterns learned from the Autobots app: undo notices instead of confirmations, a vetoed section with Restore, one shared dialog pattern, progress estimates from history, bulk operations with one row per item, AI-written text marked as such, color themes as token sets, translation keys and `data-notr`, and a "More" sheet on phones.
  fr: Le skill de design couvre maintenant des motifs tirés de l’app Autobots : avis d’annulation au lieu de confirmations, section des éléments rejetés avec « Restaurer », boîte de dialogue commune, estimations de progression tirées de l’historique, opérations groupées avec une ligne par élément, texte écrit par l’IA marqué comme tel, thèmes de couleurs en jetons, clés de traduction et `data-notr`, et une feuille « Plus » sur téléphone.
- The design skill now covers patterns learned from the Cards app: actionable errors with Copy error and recent actions, less text, spinner on the button only, resizable remembered panels, command palette, phone and safe-area rules, storage quota handling, accessibility announcements, and auditing by defect class.
  fr: Le skill de design couvre maintenant des motifs tirés de l’app Cards : erreurs actionnables avec « Copier l’erreur » et actions récentes, moins de texte, indicateur sur le bouton seulement, panneaux redimensionnables et mémorisés, palette de commandes, règles pour téléphone et zones sûres, gestion du quota de stockage, annonces d’accessibilité et audit par classe de défaut.

## 2026-12-09
- Both skills now standardize page titles as "App name · Page" with a middle dot, in the page's language (for example "Management · Brand", "Autobots · Marque").
  fr: Les deux skills standardisent les titres de page sous la forme « Nom de l’app · Page » avec un point médian, dans la langue de la page (par exemple « Management · Brand », « Autobots · Marque »).
- Both skills now require `/brand`, `/changelog` and `/tests` pages in every web app, and URLs that change as the user interacts (open menu, dialog, tab, filter, selection) so a refresh restores the same state.
  fr: Les deux skills exigent maintenant des pages `/brand`, `/changelog` et `/tests` dans chaque application web, et des URL qui changent selon les interactions (menu ouvert, boîte de dialogue, onglet, filtre, sélection) pour qu’un rafraîchissement retrouve le même état.
- The design skill now requires every table to have icons, sortable headers, search and editable columns, bans ALL CAPS in buttons, pills and headers, and adds rules on provenance, remembered state, URL state and shared tokens learned from the other VVD projects.
  fr: Le skill de design exige maintenant que chaque tableau ait des icônes, des en-têtes triables, une recherche et des colonnes modifiables, interdit les MAJUSCULES dans les boutons, pastilles et en-têtes, et ajoute des règles sur la provenance, la mémoire des choix, l’état dans l’URL et les jetons partagés, tirées des autres projets VVD.

## 2026-12-07
- `ensure-high-quality` now checks for Photothèque-style debugging: aligned colored server console, rotating log file, live log endpoint, browser console that traces every request, connectivity overlay and crash report.
  fr: `ensure-high-quality` vérifie maintenant le débogage façon Photothèque : console serveur alignée et colorée, journal rotatif, journal en direct, console du navigateur qui trace chaque requête, alerte de connexion et rapport de plantage.
- New skill `ensure-high-quality`: audits a project and adds build version and time in Settings > About, hot reload, handoff files, logs, backups, URL state, CI and bilingual READMEs.
  fr: Nouveau skill `ensure-high-quality` : audite un projet et ajoute la version et l'heure de compilation dans Réglages > À propos, le rechargement à chaud, les fichiers de passation, les journaux, les sauvegardes, l'état dans l'URL, la CI et des README bilingues.
