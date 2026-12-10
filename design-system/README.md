# Pairwise design system

Pairwise is a design system for agentic coding tools: products where developers start, watch, review and approve AI coding agents working on their repositories. It covers sessions, runs, tool calls, file diffs, test and check results, approvals, usage and cost. It's built for long working sessions and fast reviews: dense but calm, and colour appears only where status or data needs a person.

**Direction: Signal.** Quiet chrome with one accent hue for interaction and the selected place (Ocean by default, chosen per app with `data-accent`). Panels are softened on a lightly tinted page, with one hairline per surface and generous spacing. The only colour that asks for action is `status-critical`.

See also: [`GUIDELINES.md`](GUIDELINES.md) (status grammar, overload rules, chart and contrast method) and [`DECISIONS.md`](DECISIONS.md) (why the rules are what they are).

## Content

- Write facts, not feelings. "Failed after 3 / 3 retries: `pnpm test` exited 1", not "Something went wrong".
- Name real objects in mono, and only those: run IDs (`run_8f3k2`), commit SHAs (`a1b2c3d`), file paths (`src/retry.ts`), branch names (`feature/add-retry`), repositories (`example-org/sample-repo`). Truncate hashes in the middle. Numbers, times and labels are never mono.
- Metadata is labelled fields (Repository `sample-repo`, Branch `feature/add-retry`), never a string joined with middle dots.
- Every number has a unit and a comparison: "412 ms, SLO 300 ms", "▲ 38 % vs prev 1 h".
- Times, dates, numbers and currency follow the user's locale and time zone (see `format` in the package). Absolute times always state the zone. Use `HH:mm:ss` inside a run trace and `DD Mon HH:mm` in feeds.
- Money: the account currency by default. Converted figures always show the rate and its date ("€ at 0.92, reference rate 28 Oct 2026").
- Buttons are verb + object: "Approve changes", "Re-run checks", "Stop run". Never "OK" or "Submit".
- Sentence case everywhere. No emoji. No "seamless", "unlock", "supercharge" or "effortless".
- Name the source system on every external fact, using its role: "from your CI provider", "your Git host returned 403", "linked in your issue tracker".

## Colour

- Neutrals carry the interface: `surface` (page), `surface-raised` (panels, nav, top bar), `surface-sunken` (table headers, inputs, logs, code), and `ink` / `ink-muted` for text. The surfaces carry a trace of the accent's hue.
- **The accent is for interaction and place, never for status.** `accent` fills the primary button, checked checkboxes, switches and radios, the selected tab's underline, the selected calendar day and progress; `on-accent` is the text on it. `accent-ink` colours links, the selected nav item and the assistant launcher; `accent-surface` is the soft tint behind the selected nav item and tree row, the launcher, a date range and a drop target. Use it for nothing else: not for headings, icons, kinds or decoration.
- **Accent presets.** One attribute on `<html>` sets the accent, the tinted surfaces and the branded nav together: `data-accent="ocean"` (default, a deep blue-cyan), `steel` (muted slate blue), `aubergine` (deep violet), `plum` (red-violet) or `graphite` (no hue: the ink-only look before 2.3). Each preset is generated from one OKLCH hue and chroma (`packages/ui/scripts/accent-presets.mjs`) and tested like every other token.
- **Branded side nav (opt-in).** `data-nav="brand"` on `<html>` sets the side nav in a deep shade of the accent (`nav-brand` tokens), with light text; it is a calm dark tint in dark mode. The top bar and the content stay neutral.
- **The one colour that asks for action is `status-critical`: needs action now.** Use it for critical badges (the only solid pill, with `ink-inverse` text), critical row tint (`status-critical-surface`), threshold lines and bad trends past threshold. Nothing decorative is ever red.
- `status-warning` is for degraded and at risk. Healthy, running and no data are icon + text with no box, because healthy is quiet; only critical and warning sit on a tint. Table rows are never tinted. `status-unknown` (dashed) is for no or stale data and is never shown as healthy. `status-info` is neutral grey: running or queued work needs no attention.
- Status is always **icon + label + colour**. Shapes: octagon `!`, triangle `!`, check circle, dashed `?`, open ring.
- Severity is separate from status: `SeverityMark` bar count (4 = most severe … 1 = least).
- Trends: the arrow shows direction, and colour comes from the metric's polarity. Good changes stay `ink`.
- Charts: one series = `ink`, no legend. Comparison = `chart-other` dashed. Categories = `chart-1`…`chart-5` in order (validated: worst adjacent ΔE2000 across normal, protan, deutan and tritan vision 14.9 light, 16.2 dark), then "Other". Use 3 or fewer where you can. Never use status colours for categories. Heatmaps use one hue, light to dark. Textures are opt-in (print, forced colours).
- Chart marks: 2 px lines with round joins, bars ≤ 24 px with a 4 px rounded end and 2 px gaps, and 8 px end dots with a 2 px surface ring. Labels and values use text colours, never the series colour. Every chart offers a table view.
- Primary action = `accent` fill with `on-accent` text (one per view). Links are `accent-ink` with an underline.
- Focus: a 2 px solid `focus-ring` (the accent's text colour), offset 2 px, on every interactive element.
- Contrast is checked: text ≥ 4.8:1 and control borders (`border-strong`) ≥ 3:1 on every surface, in light and dark; text tiers also keep APCA levels (dark ink Lc 84–90, never pure white; muted ≥ 70 light / 62 dark; status and accent text ≥ 60, vivid critical ≥ 50) so dark mode keeps the same hierarchy as light.

## Type

- **Atkinson Hyperlegible Next** for interface text. It's designed so that I/l/1 and O/0 can't be confused, which matters when reading SHAs and run IDs at speed. **Atkinson Hyperlegible Mono** for identifiers and code: run IDs, SHAs, paths, branch names, log lines, diffs.
- **Font presets.** Atkinson is the default. An app can set another preset for everyone, and a person can choose their own, with `data-font` on `<html>`: `inter` (Inter with IBM Plex Mono), `plex` (IBM Plex Sans and Mono) or `system` (the device font). Presets change the family only; sizes, line heights and weights stay the same, so layouts hold.
- **Roles, not sizes** (GUIDELINES "Typography and text colour"): `title` 24, `heading` 20, `subheading` 16, `body` 14, `label` 14 medium, `small` 13, `label-small` 13 medium, `caption` 12, `micro` 11 (counts only), `figure` 28, `data` 13 mono. Each is a class (`.pw-label`) and a set of variables (`--text-label-size`, `-line`, `-weight`, `-tracking`); component CSS uses only these (the lint fails otherwise).
- **Three weights, one job each:** 400 for reading, 500 for things you act on or scan (buttons, field labels, table headers, selected tab and nav), 600 for structure and emphasis (titles, headings, figures, a critical badge). Selection is shown by colour and an indicator; its weight steps only from 400 to 500, with the width reserved so nothing moves. Every font preset ships all three.
- Display sizes are tracked in slightly (title −0.012em, figure −0.02em); headings balance their lines (`text-wrap: balance`).
- Big figures use the sans face with proportional digits; tables and axes use tabular figures. Keep running text under about 75 characters per line.
- Hierarchy comes from size, weight and placement, never from extra colour. Text colour has three tiers only: `ink` (read this), `ink-muted` (context), `ink-disabled` (unavailable); each keeps the same perceived step in light and dark (APCA, DECISIONS #33).
- No uppercase labels: eyebrows and kind labels are sentence case at `label-small`.

## Space, radius, density

- 4 px base: `space-1`…`space-12`. Panels pad `space-5`, pages gutter `space-8`, and sections sit `space-5` apart.
- Radius is semantic: `radius-sm` 4 px for controls and badges, `radius-md` 6 px for containers (panels, drawers, menus, modals), and `radius-0` inside data grids.
- Panels have a `border` and no shadow. Floating layers (menus, popovers, drawers, modals, toasts) use `surface-overlay` + `shadow-overlay` and no border. Never both.
- Density: `compact` (`row-compact` 32 px) for working views such as traces, diffs and queues. `comfortable` (`row-comfortable` 40 px) for overview and reporting pages. Set `data-density` on `<html>` or on `AppShell`.
- Put an object's kind or owner as a muted second line under its name rather than adding a column. Aim for 4 to 6 columns per table.

## Layout

- One shell (`AppShell`): `SideNav` + `TopBar` + page. The rail is expanded at ≥ 1360 px, collapsed to icons at 1024–1359 px, and behind a menu below 1024 px. At phone width (≤ 640 px) the top bar takes two rows and page headers stack.
- Three contexts are global: the **ownership scope** (a team, initiative or project, `ScopePicker`), the **runtime scope** (environment / region / cluster, `ScopeSwitcher`) and the **time range**. They live in the URL and travel through every drill-down. Back navigation restores them, along with page filters. The ownership hierarchy is shown in full only in the Resource Explorer and the scope picker (see "Ownership, scope and hierarchy" in [`GUIDELINES.md`](GUIDELINES.md)).
- The side nav lists capabilities (Explore, Build, Operate, Finance, Manage), never entities.
- The assistant docks on the right of the content at ≥ 1280 px (a drawer below), opened from the top bar, Ctrl+I / ⌘I, menus or the palette. AI content is marked by icon, label and layout, never colour; only the launcher has its own tint. Answers are typed blocks: the conclusion, rows, figures, one next step (see "The assistant and AI content" in [`GUIDELINES.md`](GUIDELINES.md)). Agents that change things show a plan and wait for an approval; risk is read-only (quiet), changes (warning) or destructive (critical) (see "Agents that act").
- **One focal section per page**, full width or in the wide column: the thing the person came for (what needs review, the failing check, the run's diff). Context goes in a narrower right column. Use three to five panels per page and no rows of equal tiles.
- Lists sort worst-first. Every number links to the filtered list behind it. Every time series shows change markers.
- Design all five non-happy states for every panel: loading (skeleton), empty (why + next step), error (which source; the rest still works), degraded (stale values, greyed, with their age), and no access (owner + request path).

## Iconography

- One 16 px line set drawn for this system (`Icon`, see `iconNames`), with a 1.5 stroke and square terminals. Five filled status glyphs.
- Icons only where they aid scanning: nav, status, trace event kinds, entity kinds (`entityIcon`: building, briefcase, users, flag, folder, git-repo…, always beside the kind's word), and icon-only buttons (with `aria-label`). Never decorate headings.

## Using the components

Apps install `@pairwise/ui` (ESM + types); see `packages/ui/README.md`. The preview cards here load the same code as a generated `components/bundle.js` (`window.Pairwise`).

Charts are lightweight SVG and the table is our own; both are enough for operational dashboards. Every overlay, menu, tab, toast and form primitive is Radix; search, commands and comboboxes are cmdk; calendars are react-day-picker; trees are React Aria Components. All are styled with the `pw-` classes and tokens, never their own styles. Runtime dependencies are MIT, Apache-2.0 or OFL; axe-core (MPL-2.0) is a dev-only test tool (DECISIONS #19).

Forms, overlays and motion each have rules in [`GUIDELINES.md`](GUIDELINES.md).
