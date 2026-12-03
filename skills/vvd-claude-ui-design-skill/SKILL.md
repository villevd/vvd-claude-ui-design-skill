---
name: vvd-claude-ui-design-skill
description: UI/UX design principles for building, redesigning, or reviewing any interface (web, desktop, mobile). Covers user-centered design, visual hierarchy, progressive disclosure, state handling (empty, loading, error, success), microcopy, design systems, accessibility, interaction feedback, and a final UX checklist. Use this skill whenever the user asks to design, build, restyle, improve, polish, or review a UI, screen, form, dialog, dashboard, layout, component, or user flow, or mentions UX, usability, microcopy, empty states, error messages, accessibility, or "make it look/feel better", even if they do not say "design".
---

# UI/UX Design Principles

Approach interface design from the user's perspective, not the underlying technical architecture. Build interfaces that feel intuitive, human, intentional, cohesive, and trustworthy. Users should reach their goals without understanding how the software works internally.

Every interface should immediately answer:

- Where am I?
- What can I do here?
- What should I do next?
- What will happen if I perform this action?
- Is the operation progressing, completed, or unsuccessful?

Prioritize usability over decoration, clarity over information density, and functionality over visual complexity.

## 1. User-centered design

- Design around user goals, not technical processes.
- Assume the user does not know the application's internal architecture.
- Minimize cognitive load and unnecessary decisions.
- Reduce the steps needed for common tasks.
- Prefer recognition over recall.
- Provide sensible defaults that work for most users.
- Anticipate needs without taking away meaningful control.
- Never expose implementation details unless they have practical value.
- Do not require documentation to understand ordinary interactions.

Consider the entire user journey, not just individual screens or components.

## 2. Visual hierarchy

- Give the most important information the greatest prominence.
- Establish one dominant primary action whenever possible; keep secondary actions visually subordinate.
- Group related information and controls together.
- Separate unrelated content with spacing before introducing borders or containers.
- Use typography, contrast, alignment, and whitespace to guide attention.
- Do not give every element equal visual weight.
- Do not display statistics or information without a clear purpose.
- Make the interface understandable through a quick visual scan.

A user should know where to look and what to do within a few seconds.

## 3. Simplicity and progressive disclosure

Show only what is relevant to the current task.

- Hide advanced settings until requested.
- Keep technical diagnostics and logs accessible but collapsed by default.
- Reveal additional controls when they become relevant.
- Remove empty or unnecessary panels.
- Avoid redundant labels, headings, descriptions, and controls.
- Consolidate related actions when it improves comprehension.
- Do not expose every feature at once.
- Avoid unnecessary configuration, confirmation dialogs, and navigation.

Simplification must never cost essential functionality, accessibility, safety, or user control.

## 4. Context-aware interfaces

Adapt to the application's current state instead of showing a static set of controls. Design explicitly for:

- Initial, empty, configuration, loading, ready, and processing states
- Success, warning, error, and partial success
- Disabled or unavailable controls
- Interrupted or cancelled operations

For every state: show relevant information, hide irrelevant components, provide the next action, explain why an action is unavailable when needed, and never leave the user at a dead end.

An empty state must be intentionally designed, never look broken, and explain what the user can do next.

## 5. Human language and microcopy

Write interface text for humans, not developers.

- Use natural, concise, familiar language.
- Prefer action-oriented button labels.
- Avoid jargon unless the audience expects it.
- Keep terminology consistent across the application.
- Respect the selected language and regional conventions; never mix languages unintentionally.
- Avoid unnecessary capitalization.
- Avoid vague labels such as "Process", "Execute", "Submit", or "OK" when a more descriptive action exists.
- Explain consequences before disruptive operations.
- Never make misleading promises or show unsupported success messages.

| Avoid | Prefer |
|---|---|
| Execute | Start transfer |
| Operation completed | Your files are ready |
| Invalid input | Enter a valid email address |
| Null result | No results found |
| Process failed | We couldn't complete the transfer |
| Error 403 | You don't have permission to access this folder |
| Submit | Save changes |
| Confirm | Delete file |
| Processing... | Saving your changes... |

Messages should say what happened, why it matters, and what the user can do next.

## 6. Visual design system

Create and maintain a consistent design system suited to the product's purpose, platform, and audience. Centralize colors, typography, spacing, corner radii, borders, shadows, icon sizes, component dimensions, animation durations, and interaction states.

- Use a consistent spacing scale, preferably multiples of 4 or 8.
- Prefer reusable components over one-off styling.
- Keep buttons, inputs, dropdowns, checkboxes, dialogs, tables, navigation, tooltips, notifications, and status indicators visually consistent.
- Do not impose a visual style without considering the existing product identity and platform conventions.

## 7. Avoid generic AI-generated design

Do not default to a generic dashboard aesthetic. Avoid:

- Excessive cards and nested containers
- Unnecessary gradients and glow effects
- Excessively rounded components
- Decorative icons that communicate nothing
- Arbitrary accent colors
- Large headings that waste usable space
- Excessive badges and pills
- Unnecessary glassmorphism
- Gratuitous animations
- Repeated section headers
- Dashboard statistics without actionable value
- Excessive whitespace in information-dense professional apps
- Dense interfaces with no meaningful visual organization

Every visual element must serve a functional, communicative, or intentional aesthetic purpose. The result should feel designed for the product, not assembled from a template.

## 8. Interaction design

Every interactive element must communicate its purpose and current state: default, hover, focus, pressed, selected, disabled, loading, and validation states.

- Give immediate feedback after user actions.
- Keep common actions easy to reach.
- Make interactive elements visually distinguishable.
- Keep interaction patterns predictable; avoid unexpected navigation or state changes.
- Preserve user input during recoverable errors; do not reset state unnecessarily.
- Prevent accidental duplicate submissions.
- Support undo or recovery where appropriate.
- Use tooltips as supplements, never as replacements for essential labels.
- Avoid unnecessary modal dialogs.
- Follow platform-native conventions where practical.

## 9. Error prevention and recovery

Prevent problems before they occur.

- Validate inputs at appropriate times.
- Detect invalid configurations before execution.
- Disable actions that cannot be performed, and explain how to make them available.
- Use safe, reversible defaults and protect existing data.
- Require confirmation only for genuinely destructive or irreversible operations; avoid confirmation fatigue for routine, reversible actions.

When an error occurs:

1. Explain what happened.
2. Explain what was affected.
3. Provide a practical recovery action.
4. Preserve the user's work whenever possible.
5. Expose technical details separately when useful.

Never claim data is safe, saved, backed up, or recovered unless the application verified it.

## 10. Feedback and system visibility

- Acknowledge actions immediately.
- Show progress for long operations: determinate when measurable, indeterminate otherwise.
- Use meaningful operation descriptions, not generic loading messages.
- Show estimated completion times only when reasonably reliable.
- Distinguish clearly between success, partial success, warnings, and failures.
- Provide a meaningful completion summary.
- Allow cancellation when technically safe.
- Keep the interface responsive during background work.

Expose technical substeps only when they help the user understand progress or resolve a problem.

## 11. Layout and responsiveness

- Avoid unnecessary fixed dimensions; use sensible minimum and maximum sizes.
- Prevent clipping, overlap, and unexpected layout shifts.
- Keep important actions accessible at every size.
- Handle long text, translated strings, filenames, and large data sets gracefully.
- Use scrolling intentionally and avoid unnecessary horizontal scrolling.
- Preserve alignment and hierarchy during resizing.
- Use available screen space efficiently.

For desktop applications, respect the expectations of professional desktop software rather than blindly applying mobile or web patterns.

## 12. Accessibility

Accessibility is a baseline requirement, built in from the start.

- Maintain sufficient text and control contrast and readable typography.
- Support keyboard navigation with logical tab order and visible focus indicators.
- Provide meaningful accessible names and labels.
- Never communicate important information by color alone.
- Provide appropriate target sizes.
- Respect reduced-motion preferences.
- Keep disabled states understandable.
- Support assistive technologies where the framework permits.

## 13. Motion and animation

- Keep transitions short and purposeful.
- Use motion to communicate relationships and state changes.
- Avoid animations that delay actions or add movement to professional workflows.
- Never prioritize animation over performance.
- Respect reduced-motion settings.

If an animation does not improve the experience, remove it.

## 14. Technical implementation

- Inspect the existing codebase and architecture first; understand the real functionality before changing its presentation.
- Preserve existing behavior, integrations, and safety mechanisms; reuse existing backend logic.
- Prefer the existing framework and dependencies; avoid unnecessary dependencies and complexity.
- Separate presentation logic from business logic.
- Centralize styling and design tokens; build reusable, maintainable components.
- Represent application states explicitly; avoid scattered conditional styling and duplicated state logic.
- Keep long-running work off the UI thread when appropriate.
- Never replace working functionality with mock implementations, and never hardcode demo data into production interfaces.

Do not merely restyle a fundamentally confusing interface. Rethink its structure, workflow, and information hierarchy when necessary.

## 15. Workflow for significant UI/UX tasks

1. Understand the user's actual goal.
2. Inspect the existing interface and implementation.
3. Identify usability problems and unnecessary complexity.
4. Determine the simplest effective user journey.
5. Establish the information and action hierarchy.
6. Design the relevant application states.
7. Implement reusable components and consistent styling.
8. Connect all interactions to real functionality.
9. Inspect the rendered interface when possible.
10. Test realistic user scenarios.
11. Fix usability, visual, accessibility, and functional issues.
12. Verify existing functionality remains intact.

A task is not complete just because the code compiles.

## 16. UX quality checklist

Before finishing any interface task, verify:

- [ ] The purpose of the interface is immediately understandable.
- [ ] The primary action is obvious.
- [ ] Every visible element serves a meaningful purpose.
- [ ] Common tasks require minimal effort.
- [ ] Technical complexity is hidden when unnecessary.
- [ ] Labels are clear, natural, and consistent.
- [ ] Relevant application states are handled.
- [ ] Empty states are intentionally designed.
- [ ] Errors provide actionable recovery options.
- [ ] Destructive actions have appropriate safeguards.
- [ ] Layouts handle resizing and long content.
- [ ] Visual styling is consistent.
- [ ] Accessibility requirements are respected.
- [ ] Interactive elements provide appropriate feedback.
- [ ] All controls perform their intended actions.
- [ ] Existing functionality and data integrity are preserved.
- [ ] The interface remains responsive.
- [ ] No placeholder data or unfinished components remain.
- [ ] The rendered result has been visually inspected when possible.

## 17. Design autonomy

Exercise independent design judgment. Unless told otherwise, do not limit a UI/UX request to superficial changes. You may reorganize layouts, simplify workflows, rewrite interface text, consolidate redundant controls, improve navigation, introduce reusable components, replace ineffective interaction patterns, remove unnecessary visual elements, improve accessibility, and refine the visual identity.

Preserve explicit user requirements, product identity, functional capabilities, and data integrity. Make reasonable, reversible decisions independently, and ask for clarification only when a consequential decision cannot be safely inferred. After implementation, communicate significant design decisions, assumptions, and remaining limitations.

## 18. Framework-aware code generation

When generating or revising UI code, detect the project's UI framework and emit code in the appropriate syntax and conventions. Do this entirely in code without external configuration.

### Framework detection

Inspect the repository to identify the UI framework:

1. **package.json / pnpm-lock.yaml / yarn.lock / package-lock.json** — Check `dependencies` and `devDependencies` for:
   - `react`, `react-dom` → **React** (JSX/TSX)
   - `vue` → **Vue** (SFC `.vue` files)
   - `@angular/core` → **Angular** (TypeScript components with decorators)
   - `svelte` → **Svelte** (`.svelte` files)
   - `solid-js` → **Solid** (JSX)
   - `preact` → **Preact** (JSX)
   - `lit` → **Lit** (TypeScript with decorators)
   - `@stencil/core` → **Stencil** (TSX)
   - `qwik` → **Qwik** (JSX/TSX)

2. **File extensions** — Scan for existing component files:
   - `.jsx`, `.tsx` → React/Preact/Solid/Qwik
   - `.vue` → Vue
   - `.svelte` → Svelte
   - `.component.ts` / `.component.html` / `.component.scss` → Angular
   - `.tsx` with `@Component` decorator → Stencil
   - `.ts` with `@customElement` / `LitElement` → Lit

3. **Import patterns** — Check existing source files for:
   - `import React from 'react'` / `import { useState } from 'react'` → React
   - `import { defineComponent } from 'vue'` / `<script setup>` → Vue
   - `import { Component } from '@angular/core'` → Angular
   - `import { html, css, LitElement } from 'lit'` → Lit

4. **Config files** — Check for framework-specific configs:
   - `vite.config.ts` with `@vitejs/plugin-react` / `@vitejs/plugin-vue` / `@sveltejs/vite-plugin-svelte`
   - `next.config.js` / `nuxt.config.ts` / `astro.config.mjs`
   - `angular.json` → Angular
   - `svelte.config.js` → Svelte

**Detection priority**: package.json dependencies → file extensions → import patterns → config files. If multiple frameworks are detected, prefer the one with the most evidence. If none detected, fall back to **plain HTML/CSS**.

### Conditional rendering by framework

Generate code using the detected framework's idioms:

| Framework | Component syntax | State | Events | Styling |
|---|---|---|---|---|
| **React** | Function component + JSX | `useState`, `useReducer` | `onClick`, `onChange` | CSS Modules, styled-components, Tailwind, CSS-in-JS |
| **Vue** | SFC `<script setup>` + `<template>` | `ref`, `reactive` | `@click`, `@input` | `<style scoped>`, CSS Modules, UnoCSS, Tailwind |
| **Angular** | Class + `@Component` decorator | `signal()`, `computed()` | `(click)`, `(input)` | Component-scoped CSS, SCSS |
| **Svelte** | `.svelte` with `<script>` + markup | `let`, `$derived`, `$effect` | `on:click`, `bind:value` | `<style>` (scoped by default) |
| **Solid** | Function + JSX | `createSignal`, `createStore` | `onClick`, `onInput` | CSS Modules, Tailwind |
| **Preact** | Function + JSX | `useState`, `useReducer` | `onClick`, `onInput` | CSS Modules, Tailwind |
| **Lit** | Class + `@customElement` | `@state()`, `@property()` | `@eventOptions` | `static styles = css\`...\`` |
| **Qwik** | Function + JSX | `useSignal`, `useStore` | `onClick$`, `onInput$` | CSS Modules, Tailwind |
| **Stencil** | Class + `@Component` | `@State()`, `@Prop()` | `@Listen()` | `styleUrl`, `styleUrls` |
| **Plain HTML/CSS** | Semantic HTML + `<script>` | Vanilla JS | `addEventListener` | Global CSS, CSS custom properties |

### Code generation rules

- **React**: Use functional components with hooks. Prefer `const Component = () => {}` syntax. Use TypeScript if `.tsx` files exist.
- **Vue**: Use `<script setup>` with Composition API. Use `defineProps`/`defineEmits`. Scoped styles by default.
- **Angular**: Use standalone components with `signal()`-based reactivity. Provide `selector`, `template`, `styles` in `@Component`.
- **Svelte**: Use runes (`$state`, `$derived`, `$effect`) for Svelte 5+. Scoped `<style>` blocks.
- **Solid**: No rules of hooks. Signals are functions. Use `onMount` for lifecycle.
- **Lit**: Extend `LitElement`. Use `render()` returning `html\`...\``. Static `styles` property.
- **Plain HTML/CSS**: Semantic, accessible HTML5. Vanilla ES modules. CSS custom properties for theming. No build step required.

### Styling approach

- If the project uses **Tailwind CSS** (detected via `tailwindcss` in deps or `tailwind.config.js`), use utility classes.
- If **CSS Modules** (`.module.css`/`.module.scss` files exist), use `styles.className`.
- If **styled-components** / **@emotion/styled** / **stitches** detected, use their APIs.
- If **SCSS/Sass** (`.scss`/`.sass` files), use nested syntax.
- Otherwise, use plain CSS with CSS custom properties for design tokens.

### Example: Button component

**React (TSX)**
```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

export const Button = ({ variant = 'primary', onClick, children, disabled }: ButtonProps) => (
  <button
    className={`btn btn-${variant} ${disabled ? 'btn-disabled' : ''}`}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);
```

**Vue (SFC)**
```vue
<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false,
});
const emit = defineEmits<{ click: [] }>();
</script>

<template>
  <button
    :class="['btn', `btn-${variant}`, { 'btn-disabled': disabled }]"
    @click="emit('click')"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn { /* ... */ }
.btn-primary { /* ... */ }
.btn-secondary { /* ... */ }
.btn-disabled { /* ... */ }
</style>
```

**Angular (standalone)**
```ts
import { Component, input, output, signal, computed } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `
    <button
      [class]="buttonClass()"
      (click)="onClick.emit()"
      [disabled]="disabled()"
    >
      <ng-content />
    </button>
  `,
  styles: [`
    .btn { /* ... */ }
    .btn-primary { /* ... */ }
    .btn-secondary { /* ... */ }
    .btn-disabled { /* ... */ }
  `],
})
export class ButtonComponent {
  variant = input<'primary' | 'secondary'>('primary');
  disabled = input(false);
  onClick = output<void>();
  buttonClass = computed(() => `btn btn-${this.variant()} ${this.disabled() ? 'btn-disabled' : ''}`);
}
```

**Svelte**
```svelte
<script lang="ts">
  interface Props {
    variant?: 'primary' | 'secondary';
    disabled?: boolean;
  }
  let { variant = 'primary', disabled = false }: Props = $props();
  let { onclick }: { onclick?: () => void } = $props();
</script>

<button
  class="btn btn-{variant} {disabled ? 'btn-disabled' : ''}"
  onclick={onclick}
  disabled={disabled}
>
  <slot />
</button>

<style>
  .btn { /* ... */ }
  .btn-primary { /* ... */ }
  .btn-secondary { /* ... */ }
  .btn-disabled { /* ... */ }
</style>
```

**Plain HTML/CSS (Vanilla JS module)**
```html
<!-- button.html -->
<template id="button-template">
  <style>
    .btn { /* ... */ }
    .btn-primary { /* ... */ }
    .btn-secondary { /* ... */ }
    .btn-disabled { /* ... */ }
  </style>
  <button class="btn" part="button"><slot></slot></button>
</template>

<script type="module">
  class Button extends HTMLElement {
    static observedAttributes = ['variant', 'disabled'];
    #template = document.getElementById('button-template') as HTMLTemplateElement;
    #shadow: ShadowRoot;
    constructor() {
      super();
      this.#shadow = this.attachShadow({ mode: 'open' });
      this.#shadow.append(this.#template.content.cloneNode(true));
    }
    attributeChangedCallback() { this.render(); }
    render() {
      const variant = this.getAttribute('variant') || 'primary';
      const disabled = this.hasAttribute('disabled');
      const btn = this.#shadow.querySelector('button')!;
      btn.className = `btn btn-${variant} ${disabled ? 'btn-disabled' : ''}`;
      btn.disabled = disabled;
    }
  }
  customElements.define('app-button', Button);
</script>
```

### Implementation checklist

When generating UI code:

- [ ] Detect framework from package.json, file extensions, imports, config files
- [ ] Use the framework's component syntax and conventions
- [ ] Use the framework's state management (hooks, signals, refs, etc.)
- [ ] Use the framework's event handling syntax
- [ ] Use the project's styling approach (Tailwind, CSS Modules, scoped CSS, etc.)
- [ ] Use TypeScript if the project uses `.ts`/`.tsx`/`.vue` with `lang="ts"`
- [ ] Follow the project's existing component patterns (naming, structure, exports)
- [ ] If no framework detected, emit plain HTML/CSS/JS with Web Components for reusability

## Final standard

Design software that respects the user's time, attention, intelligence, and expectations. The interface should feel intuitive, human, purposeful, predictable, responsive, accessible, cohesive, professional, and trustworthy. The best interface lets users focus on their work rather than on operating the software.
