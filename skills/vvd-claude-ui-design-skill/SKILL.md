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

## Most common mistakes

Check these before finishing any interface task. Each one is a frequent, visible failure.

- Text cut off with an ellipsis, content clipped by its box, or two elements overlapping.
- ALL CAPS in buttons, pills, badges, headers, labels, tabs or toasts.
- A missing state: no empty state, no loading state, no error recovery, no reason on a disabled control.
- Vague labels such as "Submit", "OK", "Execute" or "Processing...".
- A success message, or a "saved" or "backed up" claim, that the app did not verify.
- An outside number with no source or time, an estimate shown as a fact, or a missing value shown as `0`.
- Hover or press that changes size or position instead of colour.
- Hardcoded text or colours inside a screen instead of i18n files and shared tokens and components.
- A table without icons, sorting, search or remembered columns.
- A dialog, tab, filter or sort that does not change the URL.
- A control that does nothing yet.
- A change reported as fixed after editing CSS, without looking at the rendered screen.

## 1. User-centered design and simplicity

- Design around user goals, not technical processes. Assume the user does not know the application's internal architecture, and never expose implementation details unless they have practical value.
- Minimize cognitive load and unnecessary decisions. Reduce the steps needed for common tasks.
- Prefer recognition over recall. Provide sensible defaults that work for most users. Anticipate needs without taking away meaningful control.
- Show only what is relevant to the current task. Hide advanced settings until requested. Keep technical diagnostics and logs accessible but collapsed by default. Reveal additional controls when they become relevant.
- Remove empty or unnecessary panels, redundant labels, headings, descriptions and controls. Consolidate related actions when it improves comprehension.
- Avoid unnecessary configuration, confirmation dialogs and navigation. Do not require documentation to understand ordinary interactions.
- Simplification must never cost essential functionality, accessibility, safety, or user control.
- Consider the entire user journey, not just individual screens or components.

## 2. Visual hierarchy

- Give the most important information the greatest prominence.
- Establish one dominant primary action whenever possible; keep secondary actions visually subordinate.
- Group related information and controls together. Separate unrelated content with spacing before introducing borders or containers.
- Use typography, contrast, alignment, and whitespace to guide attention. Do not give every element equal visual weight.
- Do not display statistics or information without a clear purpose.

A user should know where to look and what to do within a few seconds.

## 3. States, feedback and errors

Design explicitly for initial, empty, configuration, loading, ready, processing, success, warning, partial success, error, disabled or unavailable, interrupted, and cancelled states. For every state: show relevant information, hide irrelevant components, provide the next action, explain why an action is unavailable when needed, and never leave the user at a dead end.

### Empty, loading and error views

- An empty state is designed on purpose, never looks broken, and explains what the user can do next.
- Empty table: say why it is empty and give the next action. Loading: skeleton rows. Error: keep the last good rows visible.
- Use determinate progress when the work is measurable and indeterminate otherwise. Use meaningful operation descriptions, not generic loading messages. Show estimated completion times only when they are reasonably reliable.
- Keep the interface responsive during background work. Allow cancellation when it is technically safe.
- Show long visual jobs (stitching, scanning, syncing) as live progress, with zoom, pan and hover, rather than a spinner.
- Expose technical substeps only when they help the user understand progress or resolve a problem.

### Feedback on actions

- Acknowledge actions immediately. Give every interactive element immediate feedback.
- Prevent accidental duplicate submissions.
- Distinguish clearly between success, partial success, warnings, and failures. Provide a meaningful completion summary.
- Support undo or recovery where appropriate.
- Show connectivity honestly. When the local server or network goes away, say so in plain words ("Server went down") and recover on its own when it returns.

### Errors

When an error occurs:

1. Explain what happened.
2. Explain what was affected.
3. Provide a practical recovery action.
4. Preserve the user's work whenever possible.
5. Expose technical details separately when useful.

A failed action leaves the screen exactly as it was and says what failed. Preserve user input during recoverable errors; do not reset state unnecessarily.

Never claim data is safe, saved, backed up, or recovered unless the application verified it. Never show unsupported success messages.

### Prevention

- Validate inputs at appropriate times. Detect invalid configurations before execution.
- Disable actions that cannot be performed, and explain how to make them available.
- Use safe, reversible defaults and protect existing data.
- Require confirmation only for genuinely destructive or irreversible operations; avoid confirmation fatigue for routine, reversible actions.
- Actions that change something outside the screen ask first and show what will change.
- Allow a cancelled operation to stop cleanly when it is technically safe.

## 4. Human language and microcopy

Write interface text for humans, not developers.

- Use natural, concise, familiar language. Prefer action-oriented button labels. Avoid jargon unless the audience expects it.
- Keep terminology consistent across the application. One name per thing: the nav label and the page title use the same word.
- Respect the selected language and regional conventions; never mix languages unintentionally.
- Avoid unnecessary capitalization (see "No ALL CAPS" in section 5).
- Explain consequences before disruptive operations.
- Never make misleading promises or show unsupported success messages.
- Messages should say what happened, why it matters, and what the user can do next.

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

## 5. Visual design system

Create and maintain a consistent design system suited to the product's purpose, platform, and audience. Centralize colours, typography, spacing, corner radii, borders, shadows, icon sizes, component dimensions, animation durations, and interaction states.

- Put the tokens first: one block at the top of the stylesheet holding neutral surfaces, one accent for action and selection, semantic colours that only ever mean success, warning, or error, and a single type scale and spacing scale on a 4px grid (multiples of 4 or 8). Everything below uses them.
- Prefer reusable components over one-off styling. Keep buttons, inputs, dropdowns, checkboxes, dialogs, tables, navigation, tooltips, notifications, and status indicators visually consistent. Reuse the project's shared components; never restyle a component inside one screen.
- Do not impose a visual style without considering the existing product identity and platform conventions.
- Hover, press and selection change colour only, never size or position.
- Never communicate important information by colour alone.

### No ALL CAPS

Never use all capitals in the interface: not in buttons, pills, badges, chips, table headers, section labels, tabs, menus, wordmarks, or toasts. Write sentence case ("Start transfer", "Last modified"). Do not use `text-transform: uppercase` (or `small-caps`) and do not type words in capitals, including in letter-spaced micro labels. Acronyms that are normally capitals (PDF, USB, QR) stay as they are. Review existing code for `text-transform: uppercase` and remove it.

## 6. Avoid generic AI-generated design

Do not default to a generic dashboard aesthetic. Avoid:

- Excessive cards and nested containers
- Unnecessary gradients, glow effects, and glassmorphism
- Excessively rounded components
- Decorative icons that communicate nothing
- Arbitrary accent colours
- Large headings that waste usable space
- Excessive badges and pills
- Gratuitous animations
- Repeated section headers
- Dashboard statistics without actionable value
- Excessive whitespace in information-dense professional apps
- Dense interfaces with no meaningful visual organization

Every visual element must serve a functional, communicative, or intentional aesthetic purpose. The result should feel designed for the product, not assembled from a template.

## 7. Interaction design

Every interactive element must communicate its purpose and current state: default, hover, focus, pressed, selected, disabled, loading, and validation.

- Keep common actions easy to reach. Make interactive elements visually distinguishable.
- Keep interaction patterns predictable; avoid unexpected navigation or state changes.
- Use tooltips as supplements, never as replacements for essential labels.
- Avoid unnecessary modal dialogs.
- Follow platform-native conventions where practical.

## 8. Layout, responsiveness and content fit

- Avoid unnecessary fixed dimensions; use sensible minimum and maximum sizes.
- Prevent clipping, overlap, and unexpected layout shifts.
- Keep important actions accessible at every size, including large kiosk and wall displays, not only a laptop.
- Handle long text, translated strings, filenames, and large data sets gracefully.
- Use scrolling intentionally and avoid unnecessary horizontal scrolling.
- Preserve alignment and hierarchy during resizing. Use available screen space efficiently.
- For desktop applications, respect the expectations of professional desktop software rather than blindly applying mobile or web patterns.

### Zero tolerance for cut-off and overlapping elements

Clipped or colliding content is the most visible defect a user can see. Treat it as a bug, never as polish left for later.

- Never truncate content the user needs to read (times, titles, places, names, numbers, labels). Wrap onto more lines, shrink the type with a floor, or give the container more room. Ellipsis (`text-overflow`) is only for secondary text that is also available in full elsewhere (tooltip, detail view).
- Every card must fit its content at the smallest size it can be given. If it cannot, hide the least important parts (container queries or a size tier) rather than letting them overflow or collide.
- A container with `overflow: hidden` must have padding or an inset so nothing touches the edge: text, focus rings, shadows, selected outlines, and large numerals can all be sliced by the box that holds them.
- Never let fixed-size boxes, absolutely positioned elements, floating controls (toolbars, badges, chips) or `position: sticky` layers sit on top of content. Reserve their space in the layout.
- Give flex and grid children `min-width: 0` and a real wrapping strategy. Test with the longest realistic string, not the sample one.
- Do not stack decoration (seasonal effects, ambient glow, particles) over readable content.
- Spare space must be distributed on purpose. A large empty hole inside a card, or a tiny element lost in a large panel, is also a layout bug: cap the size of sparse cards or balance their content.

## 9. Data tables

Every table, in every app, is a working tool, not a static grid. Build it once as a shared component and reuse it everywhere (storage's `SortHeader` and column state, management's shared table engine).

- **Icons.** Give each row a leading icon or avatar that identifies the kind of thing (file type, provider, status), icons on column headers where they help scanning, and icons on row actions. Icons come with text or an accessible name, never alone for anything important.
- **Sortable.** Click a header to sort, click again to reverse, show the active column and direction with a chevron, and shift-click to add a second sort. Sort numbers as numbers and dates as dates.
- **Searchable.** A search box above the table filters rows as you type; `/` focuses it. It matches every visible field, not just the first column. Show the match count and a "Clear search" action in the empty result.
- **Editable columns.** The user can show or hide columns, reorder them, resize them, and reset the view. The choice is remembered per table (and per user where accounts exist). Offer a compact and comfortable density toggle.
- **Export.** "Export CSV" downloads exactly the rows shown, in the sort and filter order. Prefix cells starting with `=`, `+`, `-` or `@` so a spreadsheet does not run them.
- **Keyboard.** Arrow keys move between cells; headers are buttons with focus rings.
- **Footer.** Totals only for numeric columns, counting only cells that have a value.
- **Status.** Use a dot or icon plus a word, never colour alone. A feature that is simply not installed or not configured is quiet grey, not red: red means something failed.
- **Look.** No zebra stripes and no heavy header chips. Light row separators, sentence-case headers, and numbers right-aligned in a tabular font.
- Empty, loading and error states follow section 3.

## 10. Trust, provenance and remembered state

- **Say where a number comes from and when.** Show the source and fetch time of figures that come from outside the screen (a "fetched 10:42" caption, a tooltip, a provenance chip). A missing value reads "not reported", never `0`, `-`, or a guess.
- **Never show an estimate as confirmed.** Keep exact values and estimates visually distinct and labelled (an estimated window is not an exact date).
- **Every view is a link, and the URL changes as the user interacts.** Page, tab, filter, sort, search text, open menu, drawer, dialog, expanded section and selected item are written to the URL the moment they change, so a refresh, Back, or a pasted link returns to the same state (open menu included). Push a history entry for navigation and overlays (Back closes the dialog), replace it for typing and dragging, and omit defaults to keep URLs short.
- **Standard pages.** Every web app has `/brand` (a living style guide built from the real tokens and components), `/changelog` (the changelog in the user's language, newest first) and `/tests` (the latest generated test report). See `ensure-high-quality`. A shared link to an item opens it and highlights it for a moment, even if the current filters would have hidden it. Add a "Copy link" action to cards.
- **Remember choices.** Reopen on the last tab, keep the last filters, columns and density, and remember wizard answers, scoped per browser. Offer "Reset view" where memory could confuse.
- **Page titles: "App name · Page".** Every page's `<title>` (and `og:title`) is the app name, a middle dot (U+00B7) with a space on each side, then the page name in the page's language: "Management · Brand", "Autobots · Marque", "Chess XP · Brand". The landing page is the app name alone. Never a hyphen, dash, pipe, or colon, and never the page name first. One shared helper sets it, and it updates when the language changes.
- **One name per thing.** The nav label and the page title use the same word ("Runs", not "Workflow runs" in one place and "Runs" in another).
- **Fewer chrome bands.** One top bar, not a dark header plus a grey nav plus a banner before the content. Big KPI numbers carry their own context (a proportion bar, a label next to the number), and leave no dead gap below them.
- **Cards share one design.** In a feed, use one card layout in a uniform 4, 3, 2 or 1 column grid, make the whole card the link, show filters as removable chips, and make the sort order a visible choice.
- **Show the work as it happens** is covered in section 3.

## 11. Accessibility and motion

Accessibility is a baseline requirement, built in from the start.

- Maintain sufficient text and control contrast and readable typography.
- Support keyboard navigation with a logical tab order and visible focus indicators.
- Provide meaningful accessible names and labels.
- Provide appropriate target sizes.
- Keep disabled states understandable.
- Support assistive technologies where the framework permits.
- Motion: keep transitions short and purposeful, and use motion only to communicate relationships and state changes. Avoid animations that delay actions or add movement to professional workflows. Never prioritize animation over performance. Respect reduced-motion preferences. If an animation does not improve the experience, remove it.

## 12. Technical implementation

- Inspect the existing codebase and architecture first; understand the real functionality before changing its presentation.
- Preserve existing behaviour, integrations, and safety mechanisms; reuse existing backend logic.
- Prefer the existing framework and dependencies; avoid unnecessary dependencies and complexity.
- Separate presentation logic from business logic.
- Centralize styling and design tokens; build reusable, maintainable components.
- Represent application states explicitly; avoid scattered conditional styling and duplicated state logic.
- Keep long-running work off the UI thread when appropriate.
- Put every UI string in the i18n files so a missing key fails the build, and test that no text is hardcoded.
- Never replace working functionality with mock implementations, and never hardcode demo data into production interfaces. Ship no placeholder data, no unfinished components, and no control whose action does not work yet.

Do not merely restyle a fundamentally confusing interface. Rethink its structure, workflow, and information hierarchy when necessary.

## 13. Workflow for significant UI/UX tasks

1. Understand the user's actual goal.
2. Inspect the existing interface and implementation.
3. Identify usability problems and unnecessary complexity.
4. Determine the simplest effective user journey.
5. Establish the information and action hierarchy.
6. Design the relevant application states.
7. Implement reusable components and consistent styling.
8. Connect all interactions to real functionality.
9. Open the rendered interface when possible, at the user's real display size.
10. Test realistic user scenarios.
11. Fix usability, visual, accessibility, and functional issues.
12. Verify existing functionality remains intact.

A task is not complete just because the code compiles. Editing CSS and reporting "fixed" without having looked at the rendered result is not done. Open the real screen (browser pane, screenshot) at the user's real window size, including large kiosk and wall displays, not only a laptop. Then scan every card for cut-off text, clipped outlines, overlaps, and empty holes. If the screen cannot be opened, say so plainly and fix the problem at its source (a tool that returns "retry", a server on the wrong port) instead of delivering unchecked changes.

When the user sends a screenshot, every visible defect in it is in scope, not only the one they named. Look at the whole image and list what you find before fixing.

## 14. UX quality checklist

Before finishing any interface task, verify:

- [ ] The purpose of the interface is immediately understandable, and the primary action is obvious.
- [ ] Every visible element serves a meaningful purpose; no placeholder data or unfinished component remains.
- [ ] Common tasks require minimal effort, and technical complexity is hidden when unnecessary.
- [ ] Labels are clear, natural, and consistent. No ALL CAPS anywhere, and no `text-transform: uppercase`.
- [ ] Relevant application states are handled, empty states are designed, and errors give an actionable recovery.
- [ ] Destructive actions have appropriate safeguards. A disabled control says why, and a failed action leaves the screen unchanged.
- [ ] Layouts handle resizing and long content. No text is cut off when the user needs it, and no outline, shadow, or numeral is clipped by its container.
- [ ] No element overlaps another (toolbars, badges, chips, and decorations included). No card has a large empty hole or a tiny lost element.
- [ ] I looked at the rendered screen at the real display size, and checked the whole screenshot the user sent.
- [ ] Visual styling is consistent, built from shared tokens and components.
- [ ] Every table has icons, sortable headers, search, and editable (show, hide, reorder, resize) columns that are remembered.
- [ ] Numbers from outside say their source and time; estimates are labelled; missing values read "not reported".
- [ ] The URL changes as I interact (menu, dialog, tab, filter, sort, selection); after a refresh the same state returns.
- [ ] The app has `/brand`, `/changelog` and `/tests` pages.
- [ ] Accessibility requirements are respected, and interactive elements give appropriate feedback.
- [ ] All controls perform their intended actions, and existing functionality and data integrity are preserved.
- [ ] The interface remains responsive.

## 15. Design autonomy

Exercise independent design judgment. Unless told otherwise, do not limit a UI/UX request to superficial changes. You may reorganize layouts, simplify workflows, rewrite interface text, consolidate redundant controls, improve navigation, introduce reusable components, replace ineffective interaction patterns, remove unnecessary visual elements, improve accessibility, and refine the visual identity.

Preserve explicit user requirements, product identity, functional capabilities, and data integrity. Make reasonable, reversible decisions independently, and ask for clarification only when a consequential decision cannot be safely inferred. After implementation, communicate significant design decisions, assumptions, and remaining limitations.

## Final standard

Design software that respects the user's time, attention, intelligence, and expectations. The interface should feel intuitive, human, purposeful, predictable, responsive, accessible, cohesive, professional, and trustworthy. The best interface lets users focus on their work rather than on operating the software.
