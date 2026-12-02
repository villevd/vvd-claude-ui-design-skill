# vvd-claude-ui-design-skill

Un skill Claude qui applique des principes de design UI/UX pour créer, refondre ou réviser des interfaces : hiérarchie visuelle, divulgation progressive, gestion des états, textes d'interface, système de design, accessibilité et liste de vérification UX.

## Installation

Clonez le dépôt, puis copiez le dossier `vvd-claude-ui-design-skill` dans un dossier de skills :

- Personnel (tous les projets) : `%USERPROFILE%\.claude\skills\`
- Un seul projet : `<projet>\.claude\skills\`

PowerShell, installation personnelle :

```powershell
git clone https://github.com/villevd/vvd-claude-ui-design-skill.git
Copy-Item -Recurse .\vvd-claude-ui-design-skill\vvd-claude-ui-design-skill $env:USERPROFILE\.claude\skills\
```

Redémarrez Claude Code (ou ouvrez une nouvelle session) pour que le skill soit pris en compte. Pour le mettre à jour, faites un `git pull` du dépôt et copiez de nouveau le dossier.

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
/vvd-claude-ui-design-skill refais la boîte de dialogue d'exportation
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

<details>
<summary><strong>English version</strong></summary>

## What it is

A Claude skill that applies UI/UX design principles when building, redesigning, or reviewing interfaces: visual hierarchy, progressive disclosure, state handling, microcopy, design systems, accessibility, and a final UX checklist.

## Install

Clone the repo, then copy the `vvd-claude-ui-design-skill` folder into a skills directory:

- Personal (all projects): `%USERPROFILE%\.claude\skills\`
- One project only: `<project>\.claude\skills\`

PowerShell, personal install:

```powershell
git clone https://github.com/villevd/vvd-claude-ui-design-skill.git
Copy-Item -Recurse .\vvd-claude-ui-design-skill\vvd-claude-ui-design-skill $env:USERPROFILE\.claude\skills\
```

Restart Claude Code (or start a new session) so the skill is picked up. To update later, `git pull` the repo and copy the folder again.

## Use

### Automatically

Claude loads the skill on its own when a request is about interface design. Phrases that trigger it:

- "Redesign this settings page"
- "Build a login form"
- "Review the UX of this screen"
- "Improve the empty state and error messages"
- "Make this dashboard feel better"

### Explicitly

Type the skill name in the message box:

```
/vvd-claude-ui-design-skill redesign the export dialog
```

### What it does

For a UI task Claude will:

1. Inspect the existing interface and code before changing anything.
2. Simplify the user journey and set a clear primary action.
3. Design every relevant state (empty, loading, error, success, disabled).
4. Rewrite interface text in plain, human language.
5. Reuse a consistent design system and meet accessibility basics.
6. Check the result against the UX quality checklist and report its design decisions.

### Tips

- Say who the users are and what they want to do; the skill designs around goals.
- Mention platform and existing branding so the result matches the product.
- Ask for a review only ("audit this screen, don't change code") to get findings without edits.

</details>
