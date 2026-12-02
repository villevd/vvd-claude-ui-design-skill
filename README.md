# vvd-claude-ui-design-skill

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

Restart Claude Code (or start a new session) so the skill is picked up. To update later, pull the repo and copy the folder again.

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
