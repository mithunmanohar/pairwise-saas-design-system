# Guidelines

Rules that apply to every screen. The README has the short version; this file has the reasoning and the tables.

## Rules against information overload

1. **The 5-second rule.** Each page's top band answers its main question without scrolling or hovering. Everything else goes below the fold or behind a tab.
2. **Exceptions first; healthy is quiet.** Healthy states render in neutral ink with a small check icon. Only non-healthy states get filled colour. A wall of green is noise and hides the one red.
3. **Colour budget per view:** status hues + at most 6 categorical series. A 7th series becomes "Other", or the chart becomes a table.
4. **Severity ordering is fixed** everywhere: Critical → Warning → Unknown/No data → Info → Healthy. Lists sort worst-first by default.
5. **Max 8 charts per page** before tabs.
6. **No gauges or pies for operational data.** Use bullet bars (value vs target) and 100 % stacked bars. Gauges spend area on one number, and pies can't be compared across time.
7. **No dead ends.** Every number is a link to the filtered list behind it.
8. **Show freshness.** Each card shows "updated 20 s ago". Data older than 2× the refresh interval switches the card to the degraded state.
9. **Change markers on by default.** Every time series shows the changes in its window (merges, deploys, config changes).
10. **Units and baselines always visible.** No unitless y-axes. Thresholds are drawn as bands, not just colour.

## Status (state of a thing)

| Status | Meaning | Icon / shape | Label | Colour role | Visual weight |
|---|---|---|---|---|---|
| **Critical** | Failing, blocked, breaching a limit | Filled octagon with `!` | "Critical" / "Failed" | `status-critical` | Filled tint + bold label |
| **Warning** | Degraded, at risk, retrying | Triangle with `!` | "Warning" / "Degraded" | `status-warning` | Filled tint |
| **Healthy** | Operating normally | Circle with check | "Healthy" / "Passed" | `status-healthy` | **Outline only**, quiet |
| **Unknown / No data** | No signal, stale, insufficient data | Dashed circle with `?` | "No data" / "Unknown" | `status-unknown` | Outline, dashed |
| **Info** | In progress, queued, scheduled | Circle with `i` (in progress: spinner ring) | "Running" / "Queued" | `status-info` | Outline |

Never colour alone: every badge is **icon + label** (WCAG 1.4.1). In charts, status series also use a decal pattern or dash style.

## Severity (how urgent an issue is)

Severity is separate from status. A run has a *status*; a problem has a *severity*.

| Level | Glyph | Colour |
|---|---|---|
| 4: most severe | ▮▮▮▮ | `status-critical` |
| 3 | ▮▮▮▯ | `status-critical` (lighter weight) |
| 2 | ▮▮▯▯ | `status-warning` |
| 1: least severe | ▮▯▯▯ | `status-unknown` ink |

Bar count, not just colour, carries the level. Aggregates show the levels most severe first, each with a count that links to the filtered list.

## Trend direction

- **Arrow = direction** (▲ up / ▼ down / ▬ flat within ±2 %).
- **Colour = goodness**, set by the metric's declared polarity. For latency, failures and cost, *up is bad*; for pass rate, throughput and adoption, *up is good*.
- Bad → `status-critical` ink when past threshold, otherwise `status-warning`. Good → neutral ink (healthy is quiet). Neutral or unknown polarity → neutral ink.
- Always print the delta and the comparison window: "▲ 38 % vs prev 1 h".

## Chart colour rule

Status hues are **reserved**. Categorical series use a separate colour-blind-safe palette (`chart-1`…`chart-n`) that avoids the status hues. A chart that shows *states* (run outcomes, check results) uses only status colours plus their decals.

## Contrast and colour-blind method

Every colour token is checked in both themes on every surface it can sit on (`surface`, `surface-raised`, `surface-sunken`, `surface-overlay`):

- **Text:** contrast ≥ 4.8:1 (above the 4.5:1 AA floor, so rounding and anti-aliasing can't drop it below).
- **Control borders and non-text UI** (`border-strong`, focus ring, the accent fill, chart marks): ≥ 3:1.
- **Accent presets:** every preset in `tokens.json` passes the same floors in both themes: its accent text (`accent-ink`)
  and the inks on every surface and on `accent-surface`, `on-accent` on the accent fill and its hover, and the branded
  nav's text on each of its fills. The accent and its text colour also stay at least ΔE2000 20 from each status hue, so
  an accent can never be mistaken for critical, warning or healthy.
- **Categorical chart colours:** each adjacent pair is simulated for protanopia, deuteranopia and tritanopia. The worst-case CIEDE2000 ΔE between adjacent series must be **≥ 11** in light and in dark. The current set (`chart-1`…`chart-5`, then `chart-other`) has a worst case of 14.9 (light) and 16.2 (dark). A new colour is accepted only if it keeps every adjacent pair ≥ 11 and stays clear of the status hues.
- Status is never encoded by colour alone, so a missed hue still leaves the icon and label.

- **Perceived contrast (APCA):** WCAG 2's ratio overrates dark-on-light and underrates light-on-dark, so a palette can pass 4.8:1 everywhere and still have a weaker hierarchy in dark. Each text tier is also checked with APCA Lc (SAPC 0.0.98G, the WCAG 3 candidate) on every surface of every accent preset: `ink` 84–90 in dark (a ceiling too, so text never glares) and ≥ 90 in light, `ink-muted` ≥ 70 light / ≥ 62 dark, warning, healthy and `accent-ink` ≥ 60, `status-critical` ≥ 48 and `status-unknown` ≥ 52 (saturated red and grey can't be lighter without losing their hue; both keep ≥ 4.8:1), `ink-disabled` ≥ 28 and at least 20 below muted; the `ink` to `ink-muted` gap stays ≤ 35. Status text and ink on a status tint reach 4.8:1 (DECISIONS #33).

These checks are unit tests on `tokens.json`; a token change that fails them fails CI.

## Typography and text colour

Text should read as calm: one clear thing to read first on every block, nothing shouting, and the same order in light and dark.

| Role | Size / line | Weight | Use for |
|---|---|---|---|
| `title` | 24 / 32 | 600, −0.012em | Page title, once per page |
| `heading` | 20 / 28 | 600, −0.008em | Section heading; figures inside answers |
| `subheading` | 16 / 24 | 600 | Panel and dialog titles, an answer's lead |
| `body` | 14 / 20 | 400 | Running text, cells, values |
| `label` | 14 / 20 | 500 | Buttons, field labels, metric labels, selected tab and nav |
| `small` | 13 / 18 | 400 | Secondary lines in dense lists, badges |
| `label-small` | 13 / 18 | 500 | Eyebrows, kind labels, compact controls |
| `caption` | 12 / 16 | 400 | Meta lines, axis labels, timestamps |
| `micro` | 11 / 16 | 600, +0.01em | Counts in pills only; never sentences |
| `figure` | 28 / 36 | 600, −0.02em, tabular | Metric figures |
| `data` | 13 / 20 | 400 mono | Identifiers and code; inline mono is 0.92em |

- **Weights:** 400 reads, 500 acts or labels, 600 structures. If a screen looks bold everywhere, a label is using 600. Selection is shown by colour and an indicator; weight steps at most from 400 to 500 (a jump to 600 reads as shouting in dark), and the width is reserved so nothing moves.
- **Colour tiers:** `ink` for what to read, `ink-muted` for context and labels of values, `ink-disabled` only for unavailable things and placeholders. Status colours are for status words, never for whole sentences. No other text colours.
- **Size in CSS:** only `var(--text-<role>-size)`, `em`/`%` relative to a role, or `inherit`; weights only `var(--weight-…)`. The tokens lint enforces both.
- **Case and wrapping:** sentence case everywhere, no uppercase labels. Headings use `text-wrap: balance`, lead sentences `pretty`. Keep running text under about 75 characters.
- **Dark mode:** the same weights as light (per-theme weights were rejected, #33); the dark ink is an off-white (Lc ≤ 90), never pure white, and the tiers below it keep light's steps. Status colours stay saturated: attention must be obvious in an operations tool. Glare is fixed in the text, not by dulling colour.

## Forms

- **Every control is a Field:** a visible label (or a hidden one, for a lone search box), an optional hint and an
  optional error. Build custom controls with `<Field>` so they get the same wiring: `aria-describedby` for the hint
  and error, `aria-invalid`, `aria-required`.
- **Required:** mark it with `required`, which shows a muted "Required" and sets `aria-required`. If most fields are
  required, mark the optional ones in the hint instead.
- **Errors:** say what to do ("Use an https:// URL so the payload is encrypted."), in `status-critical`, with an icon
  and under the field. Validate on blur or submit, never on every keystroke. On submit, focus the first invalid field;
  every control forwards its ref for this.
- **Read-only vs disabled:** read-only values stay focusable and copyable. Use disabled only when the field doesn't
  apply, and say why in the hint.
- **Saving:** a form saves with one primary button (verb + object). A single value saves in place with `InlineEdit`.
  Async saves show "Saving…", keep focus where it is, and keep the person's input on failure.
- **Choosing the control:**

| Choice | Use |
|---|---|
| On or off, takes effect now | `Switch` |
| On or off, saved with the form; or select-all | `Checkbox` (`indeterminate` for some) |
| One of 2–5, differences need words | `RadioGroup` |
| One of 2–5 views or intervals, in a toolbar | `SegmentedControl` |
| One of a short fixed list | `Select` |
| One or several of a long list, or free tags | `Combobox` (`multiple`, `creatable`) |
| A filter value in a toolbar | `MenuSelect` / `FilterBar` |
| A date / a date range | `DatePicker` / `DateRangePicker` (`TimeRangePicker` for the global time window) |
| Files | `FileUpload` |

## Overlays and layering

- **One primitive per job.** Decisions that block the page: `Modal`. Investigation next to the list: `Drawer`. A small
  panel anchored to a control: `Popover`. Commands: `ActionMenu`. A choice: `MenuSelect`, `Select` or `Combobox`.
  A hint: `Tooltip`. Feedback after the fact: `toast()`.
- **Floating layers portal to `<body>`** and stack by the `layer` tokens only: `z-overlay` (modal, drawer) <
  `z-popover` (menus, selects, popovers, which also work inside a modal) < `z-toast` < `z-tooltip`.
- **Escape closes one layer at a time**, top first. Focus returns to whatever opened the layer. Clicking outside
  closes non-modal layers; a critical modal ignores outside clicks.
- **Never nest a modal in a modal.** Replace the content, or move the second step into the same dialog.
- **Phones:** popovers flip and shift to stay on screen; the time and date pickers stack their columns.

## Motion

- **Functional only.** Floating layers fade in 4 px from their trigger (`duration-base`, 160 ms). Dialogs fade in and
  drawers slide in from the edge (`duration-slow`, 220 ms). Hover and press feedback uses `duration-fast` (120 ms).
  Nothing bounces, nothing loops except progress.
- **Reduced motion** sets every duration to 0 ms and turns off the overlay animations; indeterminate progress becomes
  a still, half-tone bar.
- **No raw durations or z-index values** in component CSS: the lint fails on them.

## Ownership, scope and hierarchy

For apps whose content is owned in a hierarchy (company → business function → squad → initiative → project, with
repositories, pipelines, services and other resources at any level). **Organise by ownership, navigate by scope,
operate by capability.**

1. **Three independent contexts**, all in the top bar and the URL, kept on every page:
   - **ownership scope:** a node in the hierarchy (`ScopePicker`);
   - **runtime scope:** environment, region, cluster (`ScopeSwitcher` with `dimensions`);
   - **time range** (`TimeRangePicker`).
   Ownership and runtime never mix in one tree or one picker.
2. **The full hierarchy appears in two places only:** the Resource Explorer (`SplitView` + `TreeView`) and the
   scope picker's popover. Everywhere else shows the current node once (icon, name and kind), with the full path on
   hover. Don't repeat the levels above the scope on every page.
3. **The side nav lists capabilities, never entities:** Explore, Build, Operate, Finance, Manage. Every capability
   page reads the ownership scope. A page that stays organisation-wide (a landing overview) says so in its header.
4. **Say what a page covers.** A `ScopeNote` ("Showing AI transformation and its 2 projects, in prod / region-a")
   sits above the scoped table. A figure that stays organisation-wide on a scoped page says so ("whole
   organisation").
5. **Aggregate up, detail down.**
   - Higher levels show rollups; lower levels show the resources.
   - Every count says whether it is direct or includes descendants ("0 direct · 7 with everything below").
   - Scoped pages include descendants by default, with Direct only one click away.
6. **Status rolls up worst-first** with a count ("1 failing below") that leads to the cause; healthy stays quiet.
   It is the status grammar applied to the tree.
7. **Tables of owned items offer List and Tree** (`DataTable getPath`).
   - **List:** each row's path *below the scope* as a muted line; rows the scope owns read "Owned by …".
   - **Tree:** grouped by that path, with rollups on collapsed rows ("–" where a column doesn't add up).
8. **The tree shows ownership only.** Relationships between resources (a repository's pipelines, a service's
   infrastructure) are "Related" lists on the resource's page, not tree edges.
9. **Resources never become tree leaves one by one.** A node ends in "Resources" groups by type (Services 2,
   Repositories 1), loaded when opened.
10. **Kinds are told apart by icon and word, never by colour** (`entityIcon`, `entityLabel`). Not even the accent:
    it marks interaction and the selected place, not what kind of thing something is.
11. **Access:** people see the nodes they can open. A parent they can't open shows as greyed context with a lock,
    so the shape of the organisation still reads.
12. **Narrow screens:** below 1024 px the tree opens in a drawer that closes once a node is picked; the workspace's
    child list and its breadcrumb drill down from there.

## The assistant and AI content

For apps that add a contextual assistant (DECISIONS #29). The aim: AI is part of the app, not a separate chat
product with its own look.

1. **One assistant, in the shell.** Put an `AssistantPanel` in `AppShell`'s `assistant` slot.
   - At 1280 px and wider it docks beside the content (`assistant-width` 400 px).
   - Below 1280 px it is a modal drawer.
   - Expanded, it covers the content area.

   It is never a floating action button: that would cover table rows and the toasts.
2. **Ways in.** All of them open the same panel.
   - The top-bar launcher (`TopBar assistant`), and Ctrl+I / ⌘I.
   - "Ask the assistant" in existing page and row menus (`ActionMenu`, `rowActions`), with the row passed as extra
     context.
   - A command in the palette.
3. **AI content is marked by an icon, a label and its layout, never by colour.**
   - The assistant: `Avatar icon="assistant"` + "Assistant".
   - Agents: initials on the neutral fill + the agent's name.
   - No colour of its own, gradient, glow, shimmer or sparkle in AI content. Links and controls inside it use the
     app's accent like everywhere else.
   - The person's own messages sit on the right in a bordered box.
   - **The way in is tinted.** The top-bar launcher sits on the accent's soft tint (`accent-surface`, DECISIONS #30
     and #31) and shows its shortcut, so it is easy to find. The `assistant` tokens are aliases of the accent tokens.
4. **Show what it can see.** A `ContextBar` above the composer lists the page, the selected entity, filters, the
   ownership scope, the runtime scope, the time range and the person's access.
   - Items are icon + word, never a colour.
   - The person can remove items, add ones from the page, and inspect each with its path.
   - Ownership and runtime stay separate items.
   - The full tree never appears in the panel: the ownership scope changes through the existing `ScopePicker`.
   - Pages declare their items with `useAssistantContext`.
5. **Say what it may do.** The access item is always sent and can't be removed ("Read only").
   - Read-only steps, proposed changes and real changes are told apart in words.
   - A real change waits for an `ApprovalCard` (see "Agents that act"). A destructive one also asks again in the
     danger confirm `Modal`.
6. **Grounded answers.**
   - Cite claims with `Citation` ("[1]" in `Markdown` with `sources`) and list the sources under the answer.
   - Show referenced resources as `ResourceCard`.
   - Put the working ("How this was worked out") in a `Disclosure`, as concise steps, never raw reasoning.
   - Code is mono with copy, and diffs use `CodeBlock diff`. There is no multi-hue syntax theme.
7. **Answers are blocks, not articles.** Agents present a lot of information, so the shape does the work. Ask the
   model for typed blocks (`AnswerBlock`) and draw them with `AssistantAnswer`:
   - `summary` first: the conclusion in one or two sentences, with its status. Someone who reads only this knows what
     to do.
   - Things to look at become `items` (an `AttentionList`): rows, worst first, at most 5, one action each. Never a
     paragraph of names.
   - Numbers become `metrics` (a `MetricStrip`): at most 4, with their trend. Not numbers inside sentences.
   - One `next` step (a `NextStep`), on a neutral tint, with buttons that open or prepare. It says it is a proposal.
   - Evidence as `code` (diffs), `steps` (folded) or `custom` (a chart, a `DataTable`), and sources under the answer.
   - `text` (Markdown) only for the few sentences between blocks. Name each identifier once; identifiers become
     `EntityRef` chips (kind icon + mono name on a neutral tint) through `entities`.
   - Neutral tints only: `surface-selected` for identifiers, `surface-hover` for the next step. Colour stays for status.
   Ask, explore, investigate, generate and recommend are the same blocks in a different order, not separate
   implementations.
8. **States.**
   - Streaming: indeterminate `ProgressBar` + "Responding…", with no pulsing dots or shimmer.
   - Stopped: an unknown badge + Regenerate.
   - Failed: critical text + Retry.
   - The panel has loading, empty (what it can help with here), error (the rest of the page still works) and no-access
     states.
   - Disabled composers say why.
9. **Screen readers.**
   - One polite live region per panel announces a finished, stopped or failed answer once.
   - Streamed words are never announced. A streaming message is `aria-busy`.
   - Focus moves to the composer on open and back to the launcher on close.
10. **Feedback is icon + label:** "Helpful", "Not helpful", Copy, Regenerate, Report (a dialog with a reason), and
    "About" (when, which model, which context and tools).
11. **The app owns the model.** The components take messages and state as props and never call a model.
    `AssistantProvider`'s `onAsk` hands the prompt and context to your code.

## Agents that act

When an assistant or agent does more than answer: it plans, calls tools and changes things (DECISIONS #32).

1. **Plan before acting.** Show the steps as an `AgentPlan` before anything runs. A proposed plan says "Proposed.
   Nothing has run yet." Titles are verb + object; the target goes in the detail line.
2. **Every step declares its risk, and the risk is drawn with the status grammar:**

   | Risk | Means | Drawn as |
   |---|---|---|
   | `read` | reads data, changes nothing | quiet words ("Read only"), no badge |
   | `change` | creates or changes a resource | warning badge "Changes resources" |
   | `destructive` | deletes, or can't be undone | critical badge "Destructive" |

   The plan's header sums them up ("2 of 5 steps change resources") and shows the worst.
3. **Nothing changes without an approval.** The first step that changes anything waits (`state: 'awaiting'`) behind
   an `ApprovalCard`:
   - what will happen, what it touches (`facts`), the change itself (`diff`);
   - whether it can be undone, in words;
   - who asks, and when the request lapses.

   Destructive approvals ask again in the critical `Modal`. If the person can't approve, say why (`disabledReason`)
   instead of showing buttons that will fail. The app records who decided; the card shows it.
4. **Show tool calls as evidence, not reasoning.** Each call is a folded `ToolCall`: what it was for in words, the
   tool in mono, its arguments and output. Mask secrets before passing them.
5. **States are glyph + word.**
   - Queued: a clock. Running: a spinner, still under reduced motion. Needs approval: a pause glyph, in bold.
   - Done: a check, quiet. Failed: an octagon, in critical. Skipped and cancelled: muted.
   - A running plan shows "2 of 5" as determinate progress. Nothing shimmers or pulses.
6. **The order in an answer:** `summary`, `plan`, the `approval` that is waiting, then `tools` as evidence.
7. **The app runs the agent.** The components take state as props and report decisions through callbacks. DECISIONS
   #32.5 maps agent protocol events (AG-UI and similar) to props.

## Containers, not only the window

A part that appears in more than one width, like an answer in the 400 px panel, in the expanded panel and on a page,
lays out by the width it is given (CSS container queries):
- `.pw-answer`, `.pw-plan` and `.pw-approval` are size containers;
- inside them, a four-figure `MetricStrip` becomes two by two under 440 px, `KeyValueList` rows stack under 280 px,
  and plan rows and approval buttons re-flow;
- page layout (the shell, page header, tabs) still follows the window: phone layout at 640 px and below.

## Principles

1. **Exceptions first; healthy is quiet.** Problems get filled colour and sort to the top.
2. **One time range, one scope, everywhere.** The time range, the ownership scope and the runtime scope live in the top bar and the URL, travel through every drill-down, and survive back navigation and shared links.
3. **Every chart shows what changed.** Change markers appear on every time series by default.
4. **Status is word + shape + colour.** Badges are icon + label, charts use decals, and severity uses bar count.
5. **No dead ends.** Every number links to the list behind it. Every object links to its parent, its changes and its problems.
6. **Same shell, different front door.** Role sets the landing page; permissions, not role, limit what's reachable.

## Visual philosophy

- **Density:** compact by default on working surfaces (32 px rows), comfortable on overview and reporting pages (40 px rows). Users can toggle it. Both use the same tokens; only the spacing set changes.
- **Tone:** calm, precise, engineering-grade. No decorative illustration, gradients or glass. Hairline borders separate surfaces, and dividers are felt, not seen: data tables keep row lines, other lists (key-value rows, attention lists, plan steps, panel footers) are separated by space alone. The side nav sits on the page colour, below the panels, so the content leads; shadow is only for things that float (menus, drawers, toasts).
- **Theme parity.** Light and dark are both designed and contrast-tested; the default follows the OS.
- **Colour budget:** neutrals, tinted with a trace of the accent, carry about 90 % of the pixels. The accent marks what
  you can act on and where you are (the primary button, links, checked controls, the selected tab and nav item, focus).
  Status and data series keep their own colours, and nothing else gets chroma.
- **Numbers:** tabular figures wherever numbers line up; the mono face for identifiers and code.
