---
name: vvd-claude-ui-design-skill
description: UI/UX design principles for building, redesigning, or reviewing any interface (web, desktop, mobile). Covers user-centered design, visual hierarchy, progressive disclosure, state handling (empty, loading, error, success), microcopy, design systems, accessibility, interaction feedback, console and terminal output, and a final UX checklist. Use this skill whenever the user asks to design, build, restyle, improve, polish, or review a UI, screen, form, dialog, dashboard, layout, component, or user flow, or mentions UX, usability, microcopy, empty states, error messages, accessibility, or "make it look/feel better", even if they do not say "design".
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
- ALL CAPS in buttons, pills, badges, headers, labels, tabs or toasts, including small wide-tracked micro-labels ("NAVIGATION", "PAID THIS MONTH").
- An emoji used as an icon.
- An unmotivated flourish (section 6): a glow, gradient, pulsing badge, tracked mono eyebrow or "Verified"/"Live" pill that communicates no state, or copy that leaks the build, the brief or the server's view.
- A page that cannot be used with the keyboard alone, or a dialog that loses focus.
- A missing state: no empty state, no loading state, no error recovery, no reason on a disabled control.
- Vague labels such as "Submit", "OK", "Execute" or "Processing...".
- An error in internal language, or with no fix beside it.
- A success message, or a "saved" or "backed up" claim, that the app did not verify.
- An outside number with no source or time, an estimate shown as a fact, or a missing value shown as `0`.
- Hover or press that changes size or position instead of color.
- Hardcoded text or colors inside a screen instead of i18n files and shared tokens and components.
- A table without icons, sorting, search or remembered columns.
- A graph that is static: no hover values, no zoom, no pan, no click for detail, or unreadable in dark mode (section 9a).
- A dialog, tab, filter or sort that does not change the URL.
- A control that does nothing yet.
- A native browser popup (`alert`, `confirm`, `prompt`, "127.0.0.1 says"), or a popup where an inline control or an Undo would do.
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
- Group settings by purpose, and keep ordinary settings apart from advanced ones. Explain a setting that has consequences, and never put unrelated options in one panel.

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
- Pending work shows a spinner on the control that started it. Never freeze the page or grey out the whole screen for one action.
- Long operations must not block the UI thread; a button that starts a slow job stays responsive and the rest of the app stays usable.
- Saving is automatic with a visible "Saved" state. Ctrl+S (Cmd+S) still works, and standard shortcuts (undo, redo, cut, copy, paste) behave as in any native app.
- Generated files go to a sensible folder without asking, with "Open" and "Show in folder" actions.
- Loading screens are designed (logo, blurred or skeleton background), not a blank page. Use shared `Skeleton`, `EmptyState` and `ProgressLine` components, and give indeterminate progress a label that says what is happening.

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

Make errors actionable and fix them where they appear:

- No internal language ("Sheet sheet-1 is 296 × 210 mm", "command cannot change history"). Say what is wrong in plain words, show it visually, and put the fix button on the same row.
- If the app can fix it safely, it fixes it without asking (counts that disagree: update the dependent value). Out-of-range input snaps to the nearest valid value instead of showing a red error.
- Edit values on the row that reports the problem (name the recipient on the preflight row, show a thumbnail beside a low-resolution warning). One click per fix.
- Setup (API key, sign-in, printer) appears where it is first needed, not buried in Settings, and external sign-ins open and complete automatically.
- Surface every error to the user, never only in the console. Every error banner has a "Copy for AI" button that copies a ready-to-paste prompt, so the user can hand it to an AI assistant and get a fix without explaining anything. Add "Retry" where it applies. The prompt is plain text and holds:
  - One opening line that says what to do: "This error happened in <app name> <version>. Find the cause and fix it."
  - What the user was doing and what they expected, then what happened instead, in plain words.
  - The exact error message, error code and stack trace (or the HTTP status, request URL without secrets, and response body).
  - Context: time, screen or URL, app version and build, browser or OS, and the last 10 user actions.
  - Where to look: the likely file or endpoint, when the app knows it.
  - Never secrets, tokens, passwords or personal data; redact them before copying.
  Show a short confirmation ("Copied") on click. A button that copies only the message is not enough.
- No black screens, silent failures or disabled buttons with no reason. A startup failure has its own designed screen with the same copy and retry actions.
- Guard every global key handler: `event.key` can be undefined (autofill, synthetic events), so `e.key?.toLowerCase()`. Fix the same bug in every handler, not just the one that crashed.
- Browser storage has quotas. Keep large binary data (images, textures) in IndexedDB and only references in localStorage, catch `QuotaExceededError`, tell the user plainly that changes were not saved, and never drop the data silently.

### Prevention

- Validate inputs at appropriate times. Detect invalid configurations before execution.
- Disable actions that cannot be performed, and explain how to make them available.
- Use safe, reversible defaults and protect existing data.
- Require confirmation only for genuinely destructive or irreversible operations; avoid confirmation fatigue for routine, reversible actions.
- Actions that change something outside the screen ask first and show what will change.
- Allow a cancelled operation to stop cleanly when it is technically safe.

### Progress that tells the truth

- Estimate from history: the remaining time of a step is the average of earlier finished runs of that same step on this machine. Until one has finished, show "estimating…", never a guess.
- Show elapsed time that counts up every second, and "about 2 min left" beside it.
- When the estimate runs out, say "longer than usual" and keep the bar moving with a slow sweep. Do not park it at 100% while the job is still running.
- A progress line opens the full list of steps when clicked, so the summary never hides the detail.

### Bulk operations

Running one action on many items (commit, sync, retry) uses one dialog with one row per item.

- Each row has its own state: waiting, working, done, nothing to do, or failed. Each working row has its own spinner, bar and time.
- A strip above the rows shows the counts, the time spent, the time left and one overall bar.
- One failed item does not stop the rest. Failed rows sort to the top with "Try again" on that row only.

### Notices

- A plain notice stays about 3.5 seconds, an error 7 seconds, and an Undo notice 9 seconds. Hovering or focusing it keeps it, and it fades before it disappears.
- Errors use `role="alert"`; every other notice uses `role="status"`.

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

- Translation keys are the English text itself. Every string is written in plain English at the call site, and the catalog maps it to each language. Placeholders (`{0}`, `{1}`) cover text with a count or name in it, and a test fails when a catalog entry is missing. Never mix two languages in one sentence: a short pattern must not translate a piece of an English sentence.
- Mark text that must stay as it is in every language (names, ids, paths, branch names, the language's own name in the picker) so the translator never touches it: `data-notr`.

Less text is the default. Audit every screen for these:

- Delete subtitles, reassurances ("Your key stays on this computer"), implementation notes and status prose that gives the user nothing to do.
- Prefer an icon or a drawing to a sentence. Sizes, margins, page fit and equipment are shown, not described.
- Labels say what the control does now ("Edit"), never its history or implementation ("Moved from the header"). If a hint would be useless, omit it.
- Use human formats: relative times ("3 hours ago"), versions as "v1.446", measurements in the user's unit (cm or inches), limits in the unit people think in (stapler capacity in pages, not millimetres).
- A picker shows what it picks: fonts in their own face, colors as swatches, icons beside values. Long lists are searchable.
- Offer a unit toggle (mm, cm, in) on numeric fields. Store one native unit and convert only for display and typing, so switching never changes saved data.

## 5. Visual design system

Create and maintain a consistent design system suited to the product's purpose, platform, and audience. Centralize colors, typography, spacing, corner radii, borders, shadows, icon sizes, component dimensions, animation durations, and interaction states.

- Put the tokens first: one block at the top of the stylesheet holding neutral surfaces, one accent for action and selection, semantic colors that only ever mean success, warning, or error, and a single type scale and spacing scale on a 4px grid (multiples of 4 or 8). Everything below uses them.
- Prefer reusable components over one-off styling. Keep buttons, inputs, dropdowns, checkboxes, dialogs, tables, navigation, tooltips, notifications, and status indicators visually consistent. Reuse the project's shared components; never restyle a component inside one screen. Put every UI string in the i18n files so a missing key fails the build, and test that no text is hardcoded.
- Do not impose a visual style without considering the existing product identity and platform conventions.
- Hover, press and selection change color only, never size or position.
- Never communicate important information by color alone.
- Ship color themes as token sets only. A theme gallery lists each theme by name with a one-line note and a row of three swatches (background, accent, text), and "Match my computer" comes first. A theme changes tokens, never component code, so every theme gets the same buttons, dialogs and tables.
- Use the monospace token for ids, hashes, file paths, branch names and version numbers, so a user can tell at a glance which text they can copy as data.

### No ALL CAPS

Never use all capitals in the interface: not in buttons, pills, badges, chips, table headers, section labels, tabs, menus, wordmarks, or toasts. Write sentence case ("Start transfer", "Last modified"). Do not use `text-transform: uppercase` (or `small-caps`) and do not type words in capitals, including in letter-spaced micro labels. Acronyms that are normally capitals (PDF, USB, QR) stay as they are. Review existing code for `text-transform: uppercase` and remove it.

**No uppercase micro-labels.** A small, letter-spaced, capitalised caption above a value or section ("NAVIGATION", "PAID THIS MONTH", "STATUS") is a typical AI-template tell. Write it in sentence case at a normal size, and get the hierarchy from weight, size or color, not from capitals and tracking. Remove `letter-spacing` that exists only to dress up such labels.

### No emojis as icons

Never use an emoji as an icon, bullet, button glyph, status marker or empty-state picture. Emojis render differently on every operating system, ignore the theme colors, cannot be sized or aligned to the text, and read as unfinished. Use the product's own SVG icon set (one family, one stroke weight, sized to the text and colored with `currentColor`). Emojis are fine only inside text the user wrote. Review existing code and remove them from the interface.

## 6. Avoid generic AI-generated design: the motivated move

In film, an unmotivated camera move ("look at me, I'm a director") is the worst sin: a pan must follow something that matters to the story. The UI equivalent is a flourish that exists only to show the creator knew the trick: parallax for its own sake, glowing orbs, glass blur, a pulsing dot, a tiny technical tag above a heading. Every visual element must orient the user, communicate a state, or reduce effort. If a choice only exists to announce that it could be made, delete it.

Ask of each gradient, border, animation, badge and label: "Does this communicate a state change or guide attention to the next action?" If not, cut it. "It looked too plain without it" is the red flag.

Why models produce slop, so you can catch it in your own output:

- **Statistical mean.** Unconstrained, choices converge on the average 2019 to 2024 template: indigo or violet buttons, 135-degree gradients, rounded cards, Inter, a 3-column feature grid.
- **Flamboyance reward.** Output that looks busy and complete at a glance scores better than quiet restraint, so decoration piles up.
- **Context leakage.** Instructions given to you ("run it in the browser", "one app for the whole campus") leak onto the screen as copy. The user never saw the brief.
- **Over-correction.** Avoiding the purple template lands on the next average (see "Second-order slop" below).

### Smells to remove

- **Tactical furniture.** Small tracked monospace eyebrows, numbered section tags, `//` prefixes and fake system strings ("01 / Configuration module", "System status: optimal") above headings. If the heading says it, the tag is noise. Monospace is for real ids, paths, serial numbers and terminal output only.
- **Context leakage in copy.** Never explain the build tool, architecture, privacy mechanics or the brief ("Built with X", "Processed locally in your browser" on an internal tool, "Real services, no mocks"). Never show the server's or database's view instead of the person's: "Your upload is in the queue" and "Not processed yet" become what it means for them; a button "Save 3 contacts as known people" names a database field, so use the person's words. Audit every string through the user's eyes.
- **Fake telemetry.** Pulsing green dots and badges such as "Active", "Verified", "Live", "Synced" or "System ready" on things that are always in that state. A badge appears only for an exceptional or changing state ("Disconnected", "Syncing, 3 left", "Failed"). Never animate a badge unless it stands for work in flight right now.
- **Purple and aurora.** No default indigo or violet, no diagonal gradients, no blurry background blobs. Ground the palette in neutrals plus one deliberate accent taken from the product's identity, and prefer a flat solid color to a gradient.
- **Fingernail cards and card inception.** No tab or pill sticking out of a card's top edge, no cards inside cards inside an `auto-fit` grid of identical bordered boxes. Separate content with spacing, divider rules and type contrast. Make the primary workspace large and secondary detail compact; equal boxes mean no priority was chosen.
- **Emoji and icon decoration.** See "No emojis as icons" in section 5. An icon is kept only when it adds meaning, from one family and one weight.
- **Marketing voice.** Elevate, supercharge, unleash, streamline, empower, unlock, transform, seamless, intuitive, "your command center", "not just X, it's Y", welcome banners with enthusiasm, login screens with several slogans. Write literal, humble copy: "Assign bugs, track progress, ship updates", not "Supercharge your team's velocity". A hint that repeats its button, and a disabled button that holds an instruction ("Select items to import"), are the same smell: name the action, show the reason in a tooltip.
- **Second-order slop.** Cream or oatmeal paper, a high-contrast editorial serif with a monospace pairing, terracotta or sage accents, `//` on tech headings. It is the new average. Match the look to the real medium and domain: an inventory tracker should not look like an antique catalogue.

### Also avoid

- Glow effects, glassmorphism and scroll parallax with no job to do
- Excessively rounded components and shadows on everything
- Large headings that waste usable space
- Repeated section headers and dashboard statistics without actionable value
- Excessive whitespace in information-dense professional apps, and dense interfaces with no visual organization

The result should feel designed for the product, not assembled from a template. Build tools that get out of the way.

## 7. Interaction design

Every interactive element must communicate its purpose and current state: default, hover, focus, pressed, selected, disabled, loading, and validation.

- Keep common actions easy to reach. Make interactive elements visually distinguishable.
- Keep interaction patterns predictable; avoid unexpected navigation or state changes.
- Use tooltips as supplements, never as replacements for essential labels.
- Avoid unnecessary modal dialogs.
- Follow platform-native conventions where practical.

### Undo instead of confirmation

Reversible actions happen at once and show a notice with an Undo button. Ask for confirmation only before what cannot be undone.

- Change the screen first, then ask the server. If the server refuses, put the old value back and say why in the same notice. Example: "Auto-merge on for alpha", with Undo; if the runner is offline, the switch flips back and the notice reads "Could not change alpha: the runner is offline".
- Keep an Undo notice up about 9 seconds, longer than a plain notice, and keep it up while the pointer or focus is on it.
- Hide a rejected item instead of deleting it. Put it in a collapsed "Vetoed" section with a Restore button, and state what the veto does: "Never queued, never proposed again".
- Reordering, renaming and toggling never need a dialog. A reset that loses user work gets one, with a note on what stays.

### No native browser popups

Never call `alert()`, `confirm()` or `prompt()`, and never rely on `beforeunload` prompts for routine use. They show the host name ("127.0.0.1:8790 says"), cannot be styled, translated or themed, block the page, and look broken. Use the shared in-app dialog, notice or inline field instead. Search the code for these calls and replace every one.

Use a dialog only when it is truly needed: an irreversible action, or a choice the app cannot make for the user. Everything else is part of the app itself:
- Reversible action: do it and show an Undo notice.
- Result or failure: a notice, or a message on the row or field concerned.
- Missing input: an inline field in place, not a prompt.
- Publishing or sending many items: show the count and what will change in the screen (a review step or a summary bar with one named button such as "Publish 62 corrections"), not a "Are you sure?" popup.

### Dialogs

A dialog asks one question, in plain words, and every dialog is built by one shared helper, never per screen.

- The title is the question: "Reset the project order?". One sentence of message says what happens. A scrollable list under "Applies to 3 projects" shows what it touches. A short note says what it will not do: "Tasks still run by priority".
- The confirm button names the action: "Reset to A to Z", "Delete file". Never "OK" or "Yes". Red is for destructive, irreversible actions only.
- Esc, a click on the backdrop and Cancel all say no. Enter submits a single-line field. A required field left empty shows its message beside the field with `role="alert"` and keeps focus there.
- A text field the AI drafted follows the provenance rule in section 10.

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
- **Zoom and text size.** Check every screen at 200% browser zoom (a 1280 px window then behaves like 640 px) and with the OS or browser font size set larger. Nothing may overlap, clip, hide behind a sticky bar or force sideways scrolling, and every action stays reachable. Size text and spacing in `rem`, `em` and `ch`, never fixed `px` heights on boxes that hold text, so boxes grow with their content. Never block zoom (`user-scalable=no`, `maximum-scale=1`). Fixed-height rows, toolbars and badges are the usual failures: let them wrap or grow, and use the same container-query tiers as for small sizes.
- Treat screen space as a limited resource: the largest area goes to the primary task, not to headers or configuration panels. Use columns when the content allows. The primary action never needs scrolling to reach: use a sticky or fixed action bar when it helps, and reserve its space so it covers nothing.
- Spare space must be distributed on purpose. A large empty hole inside a card, or a tiny element lost in a large panel, is also a layout bug: cap the size of sparse cards or balance their content.

### Hierarchy and structure patterns

- Put blocking items first and expanded; warnings and passes collapsed. Failures sort to the top.
- Reading pages (status, roadmap, tests, logs, history) are centered, narrow and padded, never stretched edge to edge.
- Nothing eats the workspace: no oversized headers, gutters or tab previews, and nothing too small to use.
- Sections are collapsible and remember their state. Menus and popovers close on click outside and on Escape.
- Side panels (layers, inspector, library) can be resized with a splitter, hidden, and restored with their width remembered. Clamp widths to a min and max, fall back to defaults when the stored value is unreadable, and give the splitter arrow-key control (Shift for a larger step).
- Navigation bars that can overflow scroll horizontally instead of wrapping or clipping, and keep the current item visible. The most-used global control (Settings) stays always visible.
- Group navigation the way the user's real task is grouped (cover, spreads, back), not the way the code is organized.

### Phones and small screens

The app must work as well on a phone as on a desktop. Design both from the start, and look at both.

- Use container queries or size tiers so each card hides its least important parts rather than overflowing.
- Respect `env(safe-area-inset-*)` for fixed bars, and keep targets at least 40 to 44 px.
- Panels become drawers or sheets, tables become cards or scroll with a pinned first column, and hover-only affordances get a visible tap alternative.
- Four main destinations go in a bottom tab bar, and everything else sits behind a "More" tab that opens a sheet: a grab handle, one row per destination with its icon and a chevron. The current destination carries `aria-current`, even when it is inside the sheet.
- Never rely on hover, right-click or keyboard shortcuts alone for an action.

## 9. Data tables

Every table, in every app, is a working tool, not a static grid. Build it once as a shared component and reuse it everywhere (storage's `SortHeader` and column state, management's shared table engine).

- **Icons.** Give each row a leading icon or avatar that identifies the kind of thing (file type, provider, status), icons on column headers where they help scanning, and icons on row actions. Icons come with text or an accessible name, never alone for anything important.
- **Sortable.** Click a header to sort, click again to reverse, show the active column and direction with a chevron, and shift-click to add a second sort. Sort numbers as numbers and dates as dates.
- **Searchable.** A search box above the table filters rows as you type; `/` focuses it. It matches every visible field, not just the first column. Show the match count and a "Clear search" action in the empty result.
- **Editable columns.** The user can show or hide columns, reorder them, resize them, and reset the view. The choice is remembered per table (and per user where accounts exist). Offer a compact and comfortable density toggle.
- **Export.** "Export CSV" downloads exactly the rows shown, in the sort and filter order. Prefix cells starting with `=`, `+`, `-` or `@` so a spreadsheet does not run them.
- **Selection and bulk actions.** Selection is obvious. Offer select-all and a partial state, show "3 selected", and keep the selection when the user filters or searches. Bulk actions appear in context, only when something is selected. A selected group looks different from individually selected items.
- **Large lists.** Virtualize long tables and lists so they stay fast.
- **Keyboard.** Arrow keys move between cells; headers are buttons with focus rings.
- **Footer.** Totals only for numeric columns, counting only cells that have a value.
- **Status.** Use a dot or icon plus a word, never color alone. A feature that is simply not installed or not configured is quiet grey, not red: red means something failed.
- **Look.** No zebra stripes and no heavy header chips. Light row separators, sentence-case headers, and numbers right-aligned in a tabular font.
- Empty, loading and error states follow section 3.

## 9a. Nicer graphs
Every chart, graph, sparkline and map in an app is an instrument to explore, not a picture. When a task touches graphs, or asks for "nicer graphs", first find them all, then bring each one up to this list.

- **Find them.** Search the code for chart libraries (`chart.js`, `recharts`, `d3`, `echarts`, `plotly`, `apexcharts`, `visx`, `uPlot`), `<canvas>`, hand-drawn `<svg>` with `path` or `rect` data, and CSS bar charts. List each graph with its page and what it shows. Build one shared chart component or theme and reuse it, never a per-screen copy.
- **Light and dark.** Colors come from tokens that switch with the theme: series, axes, grid, labels, tooltip, selection and background. Gridlines are quiet, series keep 3:1 contrast against the background in both themes, and the chart redraws when the theme changes without a reload. Canvas charts re-read the tokens on theme change. Look at both screenshots.
- **Hover to see the data.** Hovering (or keyboard focus) shows a tooltip with the exact value, unit, label and time, plus a crosshair or highlighted mark. For several series, show all values at that point in one tooltip, sorted. The tooltip stays inside the viewport and never hides the mark.
- **Zoom.** Wheel or pinch zooms, a drag selects a range to zoom into, and double-click or a "Reset zoom" button returns to the full view. On time axes, zoom changes the tick detail (months, days, hours). Show the current range in words.
- **Pan.** Drag moves the zoomed view, with arrow keys as the keyboard equivalent. Panning stops at the edges of the data.
- **Time scale.** Every graph over time has a range bar: `1h`, `1d`, `7d`, `1m`, `3m`, `6m`, `1y`, `2y`, `5y`, `All time`. Offer only the presets the data can fill, and always `All time`. Picking one animates the view to that range (same motion as zoom). The range is dynamic: zooming or panning moves the highlight to the nearest preset or to "Custom", and picking a preset resets the zoom. The choice is remembered per graph and lives in the URL (`?range=3m`). Ticks and tooltip precision follow the range (minutes for `1h`, days for `3m`, years for `All time`).
- **Scroll out for more.** Zooming out or panning past the loaded edge reveals older (or newer) data, never a wall. The view keeps moving at once on what is already loaded; the missing range is fetched in the background and drawn as it arrives, chunk by chunk, with no jump or redraw from scratch. While a chunk loads, show a quiet shimmer or "Loading older data" at that edge, never a blocking spinner. Cache chunks, fetch coarser resolution first for wide ranges (hourly, daily, monthly) then refine when zoomed in, cancel requests the user has already moved past, and say plainly when the start of the data is reached.
- **Click for more.** Where a mark stands for something (a bar, a slice, a point, a node, an event), clicking opens its detail: a side panel or the filtered table of the rows behind it. The detail state is in the URL. A mark with nothing behind it is not clickable and does not look clickable.
- **Legend.** A legend toggles series on click and isolates one on double-click. The state is remembered.
- **Honest scales.** Bars start at zero. Axes have labels with units, numbers use thousands separators and a tabular font, and time shows its zone. A missing value is a gap, never `0`. Say where the data comes from and when it was fetched (section 10).
- **States.** Every graph has loading (skeleton of the same size, no layout shift), empty (what is missing and how to get data), error (plain words, Retry) and "too many points" (downsample, say so).
- **Accessibility.** Never color alone: vary shape, dash or label too. The chart has a text summary, a "View as table" toggle and "Export CSV" or "Download PNG". Keyboard: Tab to the chart, arrows between points, Enter opens detail, `+`, `-` and `0` zoom and reset. Respect `prefers-reduced-motion`.
- **Fit.** The chart fills its card, resizes with it, and never clips labels or overlaps its legend. On a phone, touch pan and pinch work, tooltips open on tap, and the page can still scroll past the chart.
- **Fast.** Thousands of points stay smooth: canvas, decimation and no redraw on every mouse move.
- **Prove it.** Screenshot each graph in light and dark, then drive hover, wheel zoom, drag pan, a click and Reset in the browser and confirm each reacts.

## 9b. Console output

The terminal window of a server, launcher or script is a screen of the product: someone reads it to learn whether it works and what to do. Design it like one. For one-off scripts, `beautify-cli` has ready-made kits.

- **Banner first.** The app name in large block letters (80 columns at most), then a few grey facts: version and commit, data folder, log file.
- **A clear "ready" box** once the server really listens (not before): the URL to open, and what closing the window stops. Open the browser from that same moment, never on a fixed delay.
- **Boxed notices** for anything that needs a person: already running, port taken, start-up failed, old process stopped. Plain words, then the exact command or key that fixes it. Check the port and the single-instance lock before starting, so a bind error never reaches the screen as a stack trace.
- **Aligned log lines:** `HH:MM:SS LEVEL   module.function:line   message`, padded so messages start in the same column. Timestamp on every line. HTTP lines read `POST 403 /api/posts`.
- **Color has one meaning each.** Green done, cyan structure and time, grey secondary, yellow look at this, red failure only. Bright variants: dim blue and dark grey are unreadable in Windows PowerShell. The level word carries the meaning when color is off.
- **Quiet console, complete file.** Hide framework start and stop chatter and successful page and asset reads; keep writes, 4xx, 5xx, warnings and errors. The rotating log file gets everything, in plain text without color codes. Route the server's own loggers (uvicorn: `log_config=None`) through the same handlers, and silence libraries that print URLs holding tokens.
- **Long work announces itself:** a line when it starts and one when it ends, with the count or the file it produced. A silent window looks frozen.
- **Degrade cleanly.** No color when the output is not a terminal or `NO_COLOR` is set; force UTF-8 (`chcp 65001`, `PYTHONUTF8=1`, reconfigure stdout); `.bat` and `.ps1` sources stay ASCII. Set the window title. Banner and color code never raises: decoration must not stop the program.
- **The window stays open on failure** (`pause` in the launcher), so the reason can be read.
- **One language**, the product's, in banners, boxes, prompts and messages.
- **Prove it.** Run it, including the already-running and port-taken paths, render the output to a PNG and look at it.

## 10. Trust, provenance and remembered state

- **Say where a number comes from and when.** Show the source and fetch time of figures that come from outside the screen (a "fetched 10:42" caption, a tooltip, a provenance chip). A missing value reads "not reported", never `0`, `-`, or a guess.
- **Never show an estimate as confirmed.** Keep exact values and estimates visually distinct and labelled (an estimated window is not an exact date).
- **Every view is a link, and the URL changes as the user interacts.** Page, tab, filter, sort, search text, open menu, drawer, dialog, expanded section and selected item are written to the URL the moment they change, so a refresh, Back, or a pasted link returns to the same state (open menu included). Push a history entry for navigation and overlays (Back closes the dialog), replace it for typing and dragging, and omit defaults to keep URLs short.
- **Standard pages.** Every web app has `/brand` (a living style guide built from the real tokens and components), `/changelog` (the changelog in the user's language, newest first), `/tests` (the latest generated test report), `/status` (is everything working now), `/health` (version, uptime and dependency details) and `/performance` (measured response times and Core Web Vitals). See `ensure-high-quality`. A shared link to an item opens it and highlights it for a moment, even if the current filters would have hidden it. Add a "Copy link" action to cards.
- **App pages.** Beside the standard pages, an app has these, in one shared layout with the same navigation, theme, languages and a way back to the app:
  - `/wiki`: what the app is for and how to do the common tasks, with `/wiki/technical` (architecture, data, security, how to check it) and `/wiki/competitors` (similar products, with source and fetch date).
  - `/api`: the API that controls the app, listed from the running routes (never a hand-kept copy), searchable, with a copy-ready example for reading and one for writing. Everything the screen can do, the API can do.
  - `/settings`: only settings that change something, saved automatically with a visible Saved state and also writable through the API. `/settings/theme`: mode, color theme and text size, applied at once on every page.
  - `/profile`: the user's own details, validated, never required to use the app.
  - `/help`: the common tasks and the keyboard shortcuts.
- **Attributed text.** A field the AI drafted says so beneath it: "Written by AI from your changes. Edit it freely." The draft fills the box only when it is empty, never over what the user typed. "Write again" replaces the text on request, and a failed draft says "Could not write one. Type your own." beside the field.
- **Estimates are marked.** Projections carry "est." in the label ("week average, est."). A locked switch or disabled control gives its reason in its tooltip ("Locked by your team policy").
- **Remember choices.** Reopen on the last tab, keep the last filters, columns and density, and remember wizard answers, scoped per browser. Offer "Reset view" where memory could confuse.
- **Page titles: "App name · Page".** Every page's `<title>` (and `og:title`) is the app name, a middle dot (U+00B7) with a space on each side, then the page name in the page's language: "Management · Brand", "Autobots · Marque", "Chess XP · Brand". The landing page is the app name alone. Never a hyphen, dash, pipe, or colon, and never the page name first. One shared helper sets it, and it updates when the language changes.
- **One name per thing.** The nav label and the page title use the same word ("Runs", not "Workflow runs" in one place and "Runs" in another).
- **Fewer chrome bands.** One top bar, not a dark header plus a grey nav plus a banner before the content. Big KPI numbers carry their own context (a proportion bar, a label next to the number), and leave no dead gap below them.
- **Cards share one design.** In a feed, use one card layout in a uniform 4, 3, 2 or 1 column grid, make the whole card the link, show filters as removable chips, and make the sort order a visible choice.
- **Show the work as it happens** is covered in section 3.

### Power-user patterns worth having

- **Command palette.** Ctrl+K (Cmd+K) opens search from anywhere: projects, pages, settings and actions in one ranked list, arrow keys and Enter to run, Escape to close. Every open starts with an empty query. Rank exact and prefix matches first and tolerate camelCase and typos. If the search is semantic, fall back to plain matching when the key or network is missing.
- **Context menus.** Right-click gives text fields the native cut, copy, paste and select all (in desktop shells that lack them), and items elsewhere their own actions. Disabled entries stay visible and say why. Group copy actions under one "Copy" submenu (task id, title, link, pull request link), each with its own short confirmation ("Link copied"), instead of a flat list.
- **Icons carry meaning.** Page titles, nav items, header buttons, table columns, filter pills and every dropdown value have a meaningful icon sized to the text (sun for light, moon for dark). Redraw any icon that is generic, ugly or physically wrong, and use the product's own icon, never the framework default.
- **Filter pills** start all selected with the count inside, and a click toggles them.
- **Light and dark** are both finished: no dark leftovers in light mode or the reverse. Check every popover, dialog and chart.
- **Previews tell the truth.** 2D, 3D, thumbnails and printed or exported output agree (corners, textures, fonts, cutouts, positions, mirroring). Changing a setting updates the preview at once. Wherever 3D is shown it can rotate, and a selection handle sits on its object, follows it and hides with it. Hovering a layer in a list highlights it on the canvas.
- **Sensible defaults.** The default new item is clean (no sample text or decoration). Never ask for what the app does not need, and never hard-code what belongs to the user (their printer, their name).
- **Do not remove a capability while merging or simplifying screens.** Merging two views must keep what each could do (rotation, export, filters).
- **Graphs** have readable scales, labelled series, a legend you can click to isolate a series, and values on hover.
- **Live developer feedback.** Show the build version and time, a "new version available" banner and an honest connectivity state in a status bar, so users and testers know which build they are looking at.

## 11. Accessibility and motion

Accessibility is a baseline requirement, built in from the start.

- Maintain sufficient text and control contrast and readable typography.
- Support keyboard navigation with a logical tab order and visible focus indicators.
- **Keyboard walkthrough.** Before finishing any screen, put the mouse aside and Tab through the whole page, then Shift+Tab back:
  - The focus order follows the visual and reading order, and every control, link and row action is reachable. Nothing reachable is invisible, and nothing useful is unreachable.
  - Every focused element shows a visible focus ring (at least 3:1 contrast against its surroundings). Never remove `outline` without a replacement.
  - Add a "Skip to content" link as the first focusable element. It is hidden until focused, then jumps past the header and navigation to the main region.
  - A dialog, drawer or menu traps focus: Tab and Shift+Tab cycle inside it, the first control gets focus on open, Esc closes it, and the page behind is inert.
  - On close, focus returns to the control that opened it (or to the next sensible element if that control is gone). Focus is never lost to the page body.
  - Use native `<button>`, `<a>` and form controls, not clickable `div`s. Enter and Space activate buttons, arrow keys move inside menus, tabs and tables.
- Provide meaningful accessible names and labels.
- Provide appropriate target sizes.
- Keep disabled states understandable.
- Support assistive technologies where the framework permits.
- Announce changing status text with `role="status"` or `aria-live="polite"` (zoom level, progress, save state, toasts). Errors that block use `role="alert"`.
- Mark purely decorative icons and skeletons `aria-hidden`; give icon-only buttons an accessible name.
- Put one global `@media (prefers-reduced-motion: reduce)` rule in the stylesheet that disables transitions, animations and smooth scrolling.
- **Motion budget.** Small state changes (hover, press, toggle, focus) take 100 to 200 ms. Menus, popovers, toasts and dialogs take 150 to 250 ms. Large panels and page transitions stay under 400 ms. Nothing decorative loops forever, and nothing delays an action: the control responds at once and the animation follows. Animate only `opacity` and `transform`, never `width`, `height`, `top`, `left`, `margin` or `padding`, so an animation never pushes neighbouring content. Exit animations are shorter than entrances.
- **Loading must not move the layout (CLS).** Reserve the final space before content arrives: images and video get `width` and `height` or an `aspect-ratio`, skeletons match the size of the real content, and a spinner replaces a label inside a button of fixed width. Banners, toasts and late-loading elements overlay or use a reserved slot, never push the page down. Web fonts use `font-display: swap` with a size-matched fallback. A page's Cumulative Layout Shift stays at 0.1 or lower (report it on `/performance`).
- Motion: keep transitions short and purposeful, and use motion only to communicate relationships and state changes. Avoid animations that delay actions or add movement to professional workflows. Never prioritize animation over performance. If an animation does not improve the experience, remove it.

## 12. Technical implementation

- Inspect the existing codebase and architecture first; understand the real functionality before changing its presentation.
- Preserve existing behavior, integrations, and safety mechanisms; reuse existing backend logic.
- Prefer the existing framework and dependencies; avoid unnecessary dependencies and complexity.
- Separate presentation logic from business logic.
- Centralize styling and design tokens; build reusable, maintainable components.
- Represent application states explicitly; avoid scattered conditional styling and duplicated state logic.
- Keep long-running work off the UI thread when appropriate.
- Performance is part of the design. Avoid needless re-renders, expensive work during render, redundant network requests and extra DOM depth. Never add architecture for a marginal visual gain. A slow interface is a bad interface, however good it looks.
- Put every UI string in the i18n files so a missing key fails the build, and test that no text is hardcoded.
- Never replace working functionality with mock implementations, and never hardcode demo data into production interfaces. Ship no placeholder data, no unfinished components, and no control whose action does not work yet.

Do not merely restyle a fundamentally confusing interface. Rethink its structure, workflow, and information hierarchy when necessary.

## 13. Workflow for significant UI/UX tasks

Analyze before redesigning. Never start by changing CSS or moving components. First answer: what is the app for, what is the user's most frequent task, what is the expected workflow, which elements matter most, which add cognitive load, which actions are hard to find, what is missing, which components take too much space, and which existing patterns to keep.

Sort what you find into usability problems, visual inconsistencies, missing functionality, technical limits and personal taste. Do not redesign something because you prefer another look. Every change needs a reason, and it should pass this test: easier task (usability), easier to understand (clarity), less time or effort (efficiency), same as the rest of the app (consistency), more people can use it (accessibility), still fast (performance), still simple to build (maintainability).

Rank changes by user impact: CRITICAL prevents errors, confusion or a broken workflow; HIGH clearly improves usability, clarity or speed; MEDIUM improves polish or consistency. Do not invent low-value changes to make the list longer.

1. Understand the user's actual goal.
2. Inspect the existing interface and implementation.
3. Identify usability problems and unnecessary complexity.
4. Determine the simplest effective user journey.
5. Establish the information and action hierarchy.
6. Design the relevant application states.
7. Implement reusable components and consistent styling.
8. Connect all interactions to real functionality.
9. Open the rendered interface when possible, at the user's real display size.
10. Test realistic user scenarios, including the empty, populated, loading and error states and a narrow screen.
11. Fix usability, visual, accessibility, and functional issues.
12. Verify existing functionality remains intact.

A task is not complete just because the code compiles. Editing CSS and reporting "fixed" without having looked at the rendered result is not done. Open the real screen (browser pane, screenshot) at the user's real window size, including large kiosk and wall displays, not only a laptop. Then scan every card for cut-off text, clipped outlines, overlaps, and empty holes. If the screen cannot be opened, say so plainly and fix the problem at its source (a tool that returns "retry", a server on the wrong port) instead of delivering unchecked changes.

When the user sends a screenshot, every visible defect in it is in scope, not only the one they named. Look at the whole image and list what you find before fixing.

### Audit by class, not by screen

A report about one screen is a report about all screens. When the user reports a defect, name its class (cut-off text, missing icon, jargon error, dead control, lost setting), search the whole app for every instance, and fix it in the shared component so it cannot come back. Add a test for anything that regressed before. Walk every flow as a first-time user, in light and dark, on desktop and phone, clicking every control and triggering every error and empty state. List each violation as screen, rule, what you saw. If you would hesitate to say "this looks good", it is a violation. Report what you fixed and what is still broken, and never claim a fix you did not see working.

Judge flows, not just stills: minimize clicks, keep context during navigation, make important actions reversible, use sensible defaults, remember preferences, and never leave a control that looks functional but does nothing.

### Briefing another agent

When you direct other agents to build or fix a UI, write a brief another agent can execute without guessing. Never "make it cleaner", "more modern" or "use better spacing". Give:

1. **Diagnosis.** What is wrong and why it hurts the user.
2. **Direction.** The intended structure, hierarchy and interaction.
3. **Changes, ranked** CRITICAL, HIGH, MEDIUM, each with its reason and expected effect.
4. **Instructions.** What to change and how it should behave. Leave the technical method open when several are valid.
5. **Constraints.** What must stay unchanged, what must not be added, and technical limits. Keep existing functionality unless told otherwise, and invent no feature to look sophisticated.
6. **Acceptance criteria.** Checks anyone can verify: states shown, widths tested, keyboard path, no overlap, no regression.

The implementing agent inspects the rendered result, compares it with the brief and fixes the gaps before reporting done.

## 14. UX quality checklist

Before finishing any interface task, verify:

- [ ] The purpose of the interface is immediately understandable, and the primary action is obvious.
- [ ] Every visible element serves a meaningful purpose; no placeholder data or unfinished component remains.
- [ ] Common tasks require minimal effort, and technical complexity is hidden when unnecessary.
- [ ] Labels are clear, natural, and consistent. No ALL CAPS anywhere, and no `text-transform: uppercase`.
- [ ] Relevant application states are handled, empty states are designed, and errors give an actionable recovery.
- [ ] Destructive actions have appropriate safeguards.
- [ ] No `alert`, `confirm` or `prompt` call remains, and dialogs appear only where an action is irreversible or the app cannot decide.
- [ ] Layouts handle resizing and long content. No text is cut off when the user needs it, and no outline, shadow, or numeral is clipped by its container.
- [ ] At 200% zoom and with a larger font size nothing overlaps, clips or scrolls sideways.
- [ ] Animations stay within the duration budget and animate only opacity and transform; loading content does not shift the layout.
- [ ] No element overlaps another (toolbars, badges, chips, and decorations included). No card has a large empty hole or a tiny lost element.
- [ ] I looked at the rendered screen at the real display size, and checked the whole screenshot the user sent.
- [ ] Visual styling is consistent, built from shared tokens and components.
- [ ] Every table has icons, sortable headers, search, and editable (show, hide, reorder, resize) columns that are remembered.
- [ ] Every graph works in light and dark, shows values on hover, zooms, pans (and loads more data in the background when scrolled out), has a 1h to All time range bar, and opens detail on click, and has loading, empty and error states.
- [ ] Numbers from outside say their source and time; estimates are labelled; missing values read "not reported".
- [ ] I tabbed through the whole page: logical order, visible focus ring, skip link, focus trapped in dialogs and restored on close.
- [ ] No emoji is used as an icon, and no uppercase or letter-spaced micro-label remains.
- [ ] Every animation, gradient, border and badge communicates a state or guides attention. No eyebrow tag, no badge for a permanent normal state, no pulsing dot that is not live work.
- [ ] No copy leaks the tech stack, the architecture, the brief or the server's state; no marketing verbs (elevate, supercharge, unleash, seamless); no hint that repeats its button.
- [ ] The palette is neutrals plus one deliberate accent: no default indigo, no aurora blobs, no cream-serif "tasteful" template, no wall of identical bordered cards.
- [ ] The URL changes as I interact (menu, dialog, tab, filter, sort, selection); after a refresh the same state returns.
- [ ] The app has `/brand`, `/changelog`, `/tests`, `/wiki`, `/api`, `/settings`, `/settings/theme`, `/profile` and `/help` pages.
- [ ] A disabled control says why, and a failed action leaves the screen unchanged.
- [ ] No subtitle, reassurance or implementation note remains that gives the user nothing to do.
- [ ] Every error is in plain words, has its fix beside it, and is shown to the user, and offers "Copy for AI": a ready-to-paste prompt with what happened, the exact error, context and recent actions.
- [ ] Pending work shows a spinner on its own button; no screen is frozen or greyed out.
- [ ] Settings, panel sizes and choices persist across restarts; saving is automatic and visible.
- [ ] The screen works on a phone: safe areas, 44 px targets, no hover-only actions.
- [ ] Light and dark are both finished, and previews match the real output.
- [ ] Accessibility requirements are respected, and interactive elements give appropriate feedback.
- [ ] All controls perform their intended actions, and existing functionality and data integrity are preserved.
- [ ] The interface remains responsive: long lists are virtualized, with no needless re-renders or repeated requests.
- [ ] Each change has a stated reason and a priority, and no change is made only for taste.
- [ ] The console has a banner, a ready box with the URL, aligned colored lines, boxed failures with their fix, a plain log file, and no start-up stack trace for a known cause.

## 15. Design autonomy

Exercise independent design judgment. Unless told otherwise, do not limit a UI/UX request to superficial changes. You may reorganize layouts, simplify workflows, rewrite interface text, consolidate redundant controls, improve navigation, introduce reusable components, replace ineffective interaction patterns, remove unnecessary visual elements, improve accessibility, and refine the visual identity.

Preserve explicit user requirements, product identity, functional capabilities, and data integrity. Make reasonable, reversible decisions independently, and ask for clarification only when a consequential decision cannot be safely inferred. After implementation, communicate significant design decisions, assumptions, and remaining limitations.

## Final standard

Design software that respects the user's time, attention, intelligence, and expectations. The interface should feel intuitive, human, purposeful, predictable, responsive, accessible, cohesive, professional, and trustworthy. The best interface lets users focus on their work rather than on operating the software.
