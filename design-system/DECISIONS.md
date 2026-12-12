# Decision record

The decisions behind Pairwise, in the order they were made. Each entry keeps the decision and its reason.

| # | Decision | Why |
|---|---|---|
| 1 | **One shell for every role**; role picks the landing page, permissions limit reach | Separate tools for each role drift apart. A shared shell keeps navigation, scope and time consistent, and role-based landing pages still give each person a fast front door. |
| 2 | **Signal direction**: quiet chrome; `status-critical` is the only colour that asks for action (amended in 2.3 by #31: one accent hue for interaction) | When the chrome has little colour, any status colour on screen is a signal. It makes "exceptions first" structural rather than a convention. |
| 3 | **Status grammar**: icon + label + colour; healthy is quiet | Meets WCAG 1.4.1 without relying on colour, and keeps the one red visible on busy screens. |
| 4 | **Severity separate from status**, shown by bar count | Status says what state a thing is in; severity says how urgent a problem is. Mixing them overloads one colour scale. |
| 5 | **Theme parity**, default follows the OS | Long sessions and night work want dark; reports and screenshots want light. Both are tested from day one. |
| 6 | **Two densities from one token set** | Working views need 32 px rows; overview pages read better at 40 px. Swapping only the spacing set keeps components identical. |
| 7 | **Atkinson Hyperlegible Next + Mono** (OFL) | Unambiguous I/l/1 and O/0 for SHAs and IDs. Open licence, self-hostable. |
| 8 | **Contrast floors**: text ≥ 4.8:1, non-text ≥ 3:1, categorical ΔE ≥ 11 | A margin above AA so rendering differences can't fail it; the ΔE floor keeps adjacent series apart for common colour-vision deficiencies. |
| 9 | **Behaviour from Radix primitives**, styled with our own classes and tokens | Accessible keyboard and focus behaviour without inheriting another system's look. Radix ships no styles and is MIT. |
| 10 | **Charts stay lightweight SVG** with a table view (was: ECharts) | Operational dashboards don't need canvas performance; no dependency to upgrade. Revisit if a project needs it. |
| 11 | **DataTable is our own** (was: TanStack Table + Virtual) | Sorting, expansion and paging cover the current projects. Revisit if a project needs virtualisation. |
| 12 | **Permissive licences only** (MIT, Apache-2.0, OFL) | No commercial or source-available dependencies in a design system that others build on. |
| 13 | **Locale-driven formatting** via `Intl`, browser locale and time zone by default | No hard-coded zone, currency or digit grouping. Indian digit grouping and a fixed FX rate with its date remain available as explicit options. |
| 14 | **Five categorical chart colours**, used in order | Two were added (purple `chart-4`, green `chart-5`) after a search that kept every adjacent pair ≥ 11 ΔE under all four vision types and kept clear of the status hues. Green is never used for status; healthy is teal and stays icon + text. |
| 15 | **No gauges or pies** for operational data | They spend area on one number and can't be compared over time; bullet bars and stacked bars can. |
| 16 | **Fonts self-hosted** from @fontsource (OFL), never a CDN | No third-party request at runtime, works offline and behind strict CSP. Glyphs render marginally differently from the CDN build (≤ 0.71 % of pixels on any card, no layout shift); accepted in Phase 2. |
| 17 | **Stable layout: switching never moves the chrome** | Changing a tab, a scope or filter value, the time range or a page must not move anything else. Selected labels reserve their bold width, menus and the time picker keep the width of their widest option, the content area reserves a stable scrollbar gutter, and figures use tabular digits (was: proportional) so live values don't jitter. Checked by measuring every switch in the demo at 1440, 1024 and 390 px, with and without classic scrollbars. |
| 18 | **Font presets, chosen by the app or the person** (`data-font`: atkinson, inter, plex, system) | Apps want their own voice and people have reading preferences. A small, tested set keeps every screen consistent: each preset swaps only `--font-sans` and `--font-mono`, all are OFL and self-hosted, and only the chosen one downloads. Atkinson stays the default for its legibility. Every demo page was checked in each preset at 1440, 1024, 390 and 360 px. |
| 19 | **Behaviour and accessibility tests in real Chromium** (`@playwright/test`, Apache-2.0) with **axe-core** (MPL-2.0) as a dev-only exception to #12 | Keyboard, focus and screen-reader semantics can only be trusted in a real browser. axe-core is the reference WCAG rules engine; it is a devDependency, never bundled or published, so consumers don't inherit its licence. Every catalogue card and e2e fixture is checked in light and dark. Existing violations are a shrinking ledger (`test/e2e/a11y-known.json`), never an allow-list. |
| 20 | **Pairwise 2.0: interaction on Radix, cmdk and react-day-picker (all MIT); the look stays ours** | Hand-rolled popovers, listboxes and tooltips had no arrow keys, focus return, typeahead or portals. Radix now covers every overlay, menu, tab, toast and form primitive. cmdk covers search, commands and comboboxes. react-day-picker covers the calendar grid. None ships styles, so Signal is unchanged; a pixel diff reviewed every visible change. |
| 21 | **shadcn/ui as patterns, not code** | Its components assume Tailwind and class-variance-authority, which would break the tokens-only CSS rule (#9) and add a second styling system. Pairwise adopts its compositions (Popover + cmdk = Combobox, Popover + DayPicker = DatePicker, `asChild` via Radix Slot) on its own classes and tokens. |
| 22 | **Motion and layer tokens** (`motion`, `layer` in tokens.json) | Durations and stacking were magic numbers spread across components, with tooltips below popovers. As tokens, they're one scale, the lint enforces them, and reduced motion is a single token override. |
| 23 | **GlobalSearch is the command palette** | One box for finding and doing (Ctrl+K). A separate palette would compete for the same shortcut and duplicate the matching and keyboard model. Commands are search items with `onRun`. |
| 24 | **Evidence-led scope for 2.0** (amended in 2.1) | New components were added where the demo already hand-built them (avatars, details lists, tag input, pagination) or where common SaaS forms need them (radio, combobox, dates, inline edit, upload). NotificationCenter, Stepper, FilterBuilder and WorkspaceSwitcher wait for a project that needs them; the account menu already switches organizations. TreeView waited too, until 2.1: an ML platform organised by ownership needed it (#25–28). |
| 25 | **Ownership scope is separate from runtime scope** (2.1) | "Which team's work" and "which environment" are independent questions: an initiative runs in prod and staging, and a cluster hosts many teams. One combined tree would force a false nesting and double the levels. So the top bar holds two labelled groups (ownership first, then runtime) plus the time range, each in the URL. |
| 26 | **Trees on React Aria Components** (Apache-2.0; 2.1) | Radix has no tree. A tree needs arrow-key focus, expand and collapse, typeahead, lazy children, disabled nodes and treegrid semantics; hand-rolling them breaks the "don't hand-roll focus or keyboard" rule. React Aria's `Tree` provides all of them and ships no styles, so Signal is unchanged. It is the first Adobe dependency, limited to trees. Selection uses toggle behaviour, so arrows move focus and only Enter, Space or a click changes the scope. |
| 27 | **The hierarchy is shown in full in two places only** (2.1) | Repeating "Company › Function › Squad › Initiative" on every page spends the top of every screen on context the person already chose. The Resource Explorer and the scope picker show the whole tree. Everywhere else shows the current node once, with its path on hover, as a folded breadcrumb on entity pages, and as a muted line *below the scope* in tables. |
| 28 | **Direct versus rolled-up numbers are always labelled** (2.1) | Rollups are only trustworthy when you can tell what they include. Pages include descendants by default (that's what a lead asks about), with Direct only one click away. Counts say both ("0 direct · 7 with everything below"), Tree-view group rows total only columns that add up ("–" otherwise), and figures that stay organisation-wide on a scoped page say so. |
| 29 | **An assistant built from Pairwise parts** (2.2) | AI must feel native: the same chrome, status grammar and ownership model as the rest of the app, not a separate chat product. Extend existing components first (TopBar, AppShell, Drawer, CodeBlock, FileUpload, Avatar), add only the assistant-specific parts, and mark AI content with an icon and a label, never a colour. Markdown comes from markdown-to-jsx (MIT). Audit, contracts and the deferred list are below. |
| 30 | **Structured answers, and a tinted way in** (2.2) | Agents produce a lot of information, and one long Markdown answer reads like an article. Answers are typed blocks (summary, rows, figures, next step, evidence) drawn by `AssistantAnswer`, with built-in limits, so the shape guides attention and an agent can't flood the panel. Identifiers and the next step get neutral tints. The launcher gets the system's only non-status tint (`assistant`, `assistant-surface`), at the owner's request, so the way in is easy to find; it is a deliberate exception to #2, and AI content itself stays neutral. |
| 31 | **One accent hue, chosen per app** (2.3; amends #2 and #30) | Teams found the ink-only look dull, especially in light mode: under 1 % of the pixels on most demo screens carried any colour, and primary actions, links and the current page were told apart only by weight. Most of the systems we compared spend a colour on interaction (a blue accent, a brand role, or a seed colour). Pairwise now has one `accent` for interaction and place: the primary button, links, checked controls, the selected tab, nav item and tree row, progress and focus. The greys carry a trace of the same hue. Status keeps its own colours and the accent is tested to stay at least ΔE2000 20 from every status hue, so red still means "act now". Apps pick a preset with `data-accent` (Ocean by default; Steel, Aubergine, Plum, and Graphite for the old ink-only look) and can opt in to a branded side nav with `data-nav="brand"`. The assistant launcher follows the accent instead of its own indigo, so an app has one hue, not two. |
| 32 | **Agents that act, and parts that respond to their container** (2.4) | Leading systems and agent protocols (Carbon for AI, Polaris, AG-UI, human-oversight rules) now expect agents to show a plan, their tool calls and an approval before a change, and components to adapt to the space they are given. Pairwise adds `AgentPlan`, `ToolCall` and `ApprovalCard` in its own status grammar, answer blocks for them, and container queries for answers. Nothing in its philosophy changes: no AI colour, the app owns the model, behaviour from proven libraries. [32](#32--pairwise-for-agents-benchmark-proposal-and-the-first-slice-24) has the benchmark and the gate decisions. |

## 29 · The assistant: audit, proposal and what was built (2.2)

**Goal.** Product teams can add a contextual assistant to any Pairwise app (developer portal, cost dashboard, admin
tool) without designing chat layouts, response layouts, context handling or AI states. The assistant reads as
Pairwise:
- AI-authored content is marked with an icon, a label ("Assistant" or the agent's name) and its layout;
- it gets no colour, gradient, glow, shimmer or sparkle;
- risk and permission reuse the status grammar;
- the full ownership tree never appears inside it.

Phase 1 (this audit and proposal) was approved with every recommendation in 29.6, and Priority 1 shipped in 2.2.0
(29.7 lists where the build differs from the proposal). Priority 2 and 3 are candidates, not commitments.

### 29.1 Audit: what already exists

| Need | Existing part | Verdict |
|---|---|---|
| Launcher, send, stop, regenerate, feedback | `Button` (icon, ghost, `loading`), icon-only `Button` + `Tooltip` | **Reuse.** Feedback toggles are Buttons with `aria-pressed`, as icon + label. |
| "Ask the assistant" on pages, rows, cards | `ActionMenu` items, `DataTable rowActions`, `PageHeader actions` | **Reuse.** An item `{ label: "Ask the assistant", icon: "assistant" }`; no new prop. |
| Command palette entry | `GlobalSearch` (cmdk) commands with `onRun`, `onQueryChange` | **Reuse.** The app adds an item `Ask the assistant: "<query>"` in an "Assistant" group from `onQueryChange`. It matches because it contains the query. No new prop. |
| Docked panel, phone panel | `Drawer` (Radix Dialog; `contained` is already non-modal), `SplitView` (tree on the left) | **Extend `Drawer`** with `docked`. `SplitView` is a page-level layout with its pane on the left. The assistant persists across pages, so it belongs in `AppShell`, not `SplitView`. |
| Shell slot | `AppShell` (nav, top bar, content) | **Extend:** an `assistant` slot. |
| Top-bar entry and activity | `TopBar` (alerts button + count) | **Extend:** an `assistant` launcher with an activity state. |
| Composer input | `Textarea` + `Field` (label, hint, error, required) | **Reuse** inside the new `PromptComposer`. |
| @mentions, slash commands, templates | `Combobox` / `GlobalSearch` (cmdk), `Popover` | **Reuse cmdk** inside `PromptComposer`. |
| Attachments | `FileUpload` (validation, item rows, retry) | **Extend:** `variant: 'button'`, so a composer gets a paperclip button instead of a dropzone, with the same rules and rows. |
| Context: scope, paths, kinds | `ScopeNote`, `ScopePicker`, `entityIcon` / `entityLabel`, `PathSegment`, `Tag` | **Reuse.** Context items are icon + word, and paths are drawn as ScopeNote's line. Changing scope opens the existing `ScopePicker`, one of the two places where the tree is allowed (#27). |
| Structured answers | `DataTable` (List view), `KeyValueList`, `Metric`, `TimeSeriesChart`, `BarChart`, `Sparkline`, `StatusBadge`, `Timeline` | **Reuse as response content.** A message body is plain children, so any of them can sit in it. Check `DataTable` at 400 px (its wrapper already scrolls). |
| Code with copy | `CodeBlock` (copy, wrap, line numbers, highlight), `CopyButton` | **Reuse.** **Extend** `CodeBlock` with `diff` for diff and config previews. |
| Author identity | `Avatar` (neutral fill, initials) | **Extend:** `icon` instead of initials, for "Assistant". Agents use initials of their name and neutral fills. |
| Working / streaming | `ProgressBar` (indeterminate; still under reduced motion), `StatusBadge` | **Reuse.** "Responding…" uses indeterminate progress plus text, with no pulsing dots or shimmer. |
| Loading, empty, error, no access | `StateBlock` (all five kinds), `Skeleton` | **Reuse** for panel and history states. |
| Report, confirm | `Modal` + `RadioGroup` + `Textarea`, the critical confirm pattern | **Reuse.** Report is a Modal. Real changes are Priority 2 and use the existing danger confirm. |
| After-the-fact feedback | `toast()` ("Copied", "Thanks, feedback sent") | **Reuse.** |
| Conversation history | `ActionMenu` (headings, `checked`), `MenuSelect` | **Reuse.** History is a menu of recent conversations, checked = current, with "Show all" opening the expanded view's list. |
| Provenance | `Popover` + `KeyValueList` | **Reuse:** an "About this answer" popover. |
| Tabs | `Tabs` | Not needed in Priority 1. It is a candidate for the expanded view's "Conversation / Activity" in Priority 2. |
| Expandable details | none (`DataTable renderExpanded` is table-only) | **Gap:** `Disclosure`. |
| Markdown | none | **Gap:** `Markdown` (needs a dependency, see 29.4). |

### 29.2 Gap analysis

**Extensions to existing components**, preferred over new ones. All are additive. No prop is renamed or removed.

- **Icons:** `assistant` (a speech bubble with a prompt mark, never a sparkle), `send`, `stop`, `attach`,
  `thumb-up`, `thumb-down`, `history`, `expand`, `collapse`.
- **`TopBar assistant`:** a launcher left of alerts. It shows an icon, plus the label "Assistant" at ≥ 1360 px. It has
  `aria-expanded`, `aria-keyshortcuts` and an activity state:
  - working: the label reads "Working…" and a status glyph, with no animation;
  - needs input: an info count badge, like alerts;
  - unread: a dot plus accessible text.
- **`AppShell assistant`:** the panel's place in the shell.
  - Docked as a right-hand column at ≥ 1280 px. A new size token, `assistant-width`, is 400 px, and the content area
    keeps the rest.
  - A modal `Drawer` below 1280 px, full width on phones.
  - `expanded` gives the panel the whole content area. The page stays mounted and `inert`, so closing restores its
    scroll.
- **`Drawer docked`:**
  - Rendered in place, not portalled.
  - Built on the same Radix Dialog with `modal={false}`, ignoring outside clicks.
  - A border and no shadow, because it is a panel, not a floating layer.
  - Radix still moves focus in on open, returns it to the launcher on close, and closes on Escape. So no focus or
    dismissal logic is hand-written.
- **`FileUpload variant: 'button'`:** the same validation and item rows behind a button.
- **`CodeBlock diff`:**
  - `+` and `−` lines get a sign column and visually hidden "Added" / "Removed".
  - Both kinds get a neutral surface tint.
  - No red and green: red is reserved for action (#2), and the sign plus text carries the meaning.
- **`Avatar icon`:** shown instead of initials, neutral fill.

**New components** (one new file, `assistant.tsx`, plus `Disclosure` and `ResourceCard` where they are generic):

1. `AssistantPanel`: the panel's chrome and states.
2. `AssistantMessage`: one turn, with its actions.
3. `PromptComposer`: the input and everything around it.
4. `ContextBar`: what the assistant can see, with add, remove and inspect.
5. `Markdown`: model text rendered as Pairwise elements.
6. `Citation` (inline) and `SourceList`: grounded answers.
7. `ResourceCard`: a referenced resource as icon + kind word, name, status, path and facts. It is generic enough for
   "Related" lists too.
8. `Disclosure`: expandable details on native `<details>` / `<summary>`, so there is no hand-written keyboard
   logic. It is also generic.
9. `AssistantProvider` + `useAssistant()` + `useAssistantContext(items)`: a small React context that holds:
   - open and expanded;
   - `ask(prompt?, extraContext?)`, which launchers, menus and the palette call;
   - the page's context items.

   It makes no model calls. The app gets `onAsk` and streams messages back as props.

Not new: metric cards (`Metric`), tables, charts and key-value answers. They are content placed inside
`AssistantMessage`.

### 29.3 Priority 1 contracts (`types.ts` style)

```ts
/* ---------- Assistant (2.2, proposed) ---------- */
/** What the assistant can see. Ownership and runtime are separate kinds and never merge into one item. */
export type AssistantContextKind = 'page' | 'entity' | 'filter' | 'ownership' | 'runtime' | 'time' | 'permission' | 'attachment';
export interface AssistantContextItem {
  id: string; kind: AssistantContextKind;
  /** "Usage and cost", "checkout-api", "env: prod", "Last 24 hours", "Read only" */ label: string;
  /** entities and ownership: icon + word from entityIcon / entityLabel */ entity?: EntityKind;
  /** the path below the ownership scope, drawn like ScopeNote's line */ path?: PathSegment[];
  /** a muted line in the inspector, e.g. "3 filters: status, owner, region" */ detail?: string;
  /** false for items the page always sends (the page, permissions); default true */ removable?: boolean;
}
export interface ContextBarProps {
  items: AssistantContextItem[]; onRemove?: (id: string) => void;
  /** offered by "Add context" (a cmdk list): entities on the page, recent resources */ available?: AssistantContextItem[];
  onAdd?: (item: AssistantContextItem) => void;
  /** the ownership item's "Change scope" opens the existing ScopePicker */ scope?: Pick<ScopePickerProps, 'nodes' | 'value' | 'onChange' | 'loadChildren'>;
  /** chips shown before "+N more" (default 3); "Context" opens an inspector listing every item */ max?: number;
}
export interface PromptSuggestion { label: string; /** what is sent or inserted (default label) */ prompt?: string; icon?: IconName; /** templates insert with the caret at the first "…" instead of sending */ insert?: boolean }
export interface PromptCommand { value: string; label: string; description?: string; group?: string; keywords?: string[]; icon?: IconName; entity?: EntityKind }
export interface PromptComposerProps extends Pick<FieldProps, 'hint' | 'error'> {
  value?: string; defaultValue?: string; onChange?: (v: string) => void;
  /** Enter sends, Shift+Enter adds a line; empty or over maxLength never sends */ onSubmit: (prompt: string) => void;
  /** a response is streaming: Send becomes Stop */ busy?: boolean; onStop?: () => void;
  /** accessible name (default "Ask the assistant") */ label?: string; placeholder?: string; maxLength?: number;
  disabled?: boolean; /** shown instead of the hint when disabled, e.g. "You have read-only access to this project" */ disabledReason?: string;
  /** chips above the input (empty conversation and follow-ups) */ suggestions?: PromptSuggestion[]; onSuggestion?: (s: PromptSuggestion) => void;
  /** a "Templates" menu */ templates?: PromptSuggestion[];
  /** typing "@": resources, people, agents (cmdk list); onMentionQuery fetches */ mentions?: PromptCommand[]; onMentionQuery?: (q: string) => void; mentionsLoading?: boolean;
  /** typing "/" at the start: commands such as /explain, /summarise */ commands?: PromptCommand[];
  /** a paperclip button: FileUpload's rules and rows */ attachments?: Pick<FileUploadProps, 'accept' | 'maxSize' | 'maxFiles' | 'files' | 'onFiles' | 'onRemove' | 'onRetry'>;
  /** a ContextBar, shown above the input */ context?: React.ReactNode;
}
export interface AssistantAuthor { name: string; kind: 'assistant' | 'agent' | 'person'; /** agents: what it does, read after the name */ description?: string; avatar?: string }
export type AssistantMessageStatus = 'streaming' | 'done' | 'stopped' | 'error';
export interface AssistantSource { id: string; title: string; /** "Runbook", "Incident", "Repository" */ kind?: string; entity?: EntityKind; href?: string; path?: PathSegment[]; excerpt?: string; updated?: string }
export interface AssistantProvenance { /** when it was generated */ generated: string; model?: string; /** the context item labels it used */ context?: string[]; /** the tools it called, by name (Priority 2 adds tool-call cards) */ tools?: string[] }
export type AssistantFeedback = 'helpful' | 'not-helpful' | null;
export interface AssistantMessageProps {
  author: AssistantAuthor; status?: AssistantMessageStatus; time?: string;
  /** Markdown, CodeBlock, DataTable, Metric, charts, ResourceCard, Disclosure… */ children?: React.ReactNode;
  /** numbered sources; <Citation n> in the body points at them */ sources?: AssistantSource[];
  /** under a streaming body (default "Responding…"); error text for status error */ statusText?: string; onRetry?: () => void;
  followUps?: PromptSuggestion[]; onFollowUp?: (s: PromptSuggestion) => void;
  /** assistant and agent messages only */ feedback?: AssistantFeedback; onFeedback?: (f: AssistantFeedback) => void;
  /** "Report" opens a Modal (reason + detail) */ onReport?: (report: { reason: string; detail: string }) => void;
  /** what Copy copies (default the text content) */ copyText?: string; onRegenerate?: () => void;
  provenance?: AssistantProvenance;
}
export interface CitationProps { /** 1-based, matches the message's sources */ n: number; /** the source's title, read as "Source 1: <title>" */ title: string; href?: string; onOpen?: () => void }
export interface SourceListProps { sources: AssistantSource[]; /** collapsed behind "3 sources" (default true) */ collapsible?: boolean; onOpen?: (s: AssistantSource) => void }
export interface MarkdownProps {
  /** model output; raw HTML and images are never rendered (images become links) */ children: string;
  /** the last block may be incomplete: an unclosed code fence renders as code */ streaming?: boolean;
  /** in-app navigation; return false to let the browser follow the link */ onLink?: (href: string) => boolean | void;
  /** the top heading level used (default 3) */ headingLevel?: 2 | 3 | 4;
}
export interface ResourceCardProps {
  kind: EntityKind; name: string; mono?: boolean; href?: string; onOpen?: () => void;
  status?: Status; statusLabel?: string; /** the path below the scope, drawn like ScopeNote's line */ path?: PathSegment[];
  /** two to four facts, KeyValueList inline layout */ facts?: KeyValueItem[]; actions?: ActionMenuEntry[];
}
export interface DisclosureProps { summary: React.ReactNode; /** muted text on the right of the summary, e.g. "4 steps" */ meta?: React.ReactNode; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; children?: React.ReactNode }
export interface AssistantConversation { id: string; title: string; updated: string; /** what it is about, e.g. "checkout-api" */ about?: string }
export interface AssistantPanelProps {
  /** default "Assistant" */ title?: string;
  expanded?: boolean; onExpandedChange?: (e: boolean) => void; onClose?: () => void;
  conversations?: AssistantConversation[]; activeId?: string | null; onSelectConversation?: (id: string) => void; onNewConversation?: () => void;
  state?: 'ready' | 'loading' | 'empty' | 'error' | 'no-access'; errorDetail?: string; onRetry?: () => void;
  /** the empty state's body: what it can help with on this page */ empty?: React.ReactNode;
  /** a polite live region reads this once: "Assistant replied: …", "Response stopped" */ announcement?: string;
  /** a PromptComposer */ composer: React.ReactNode;
  /** AssistantMessage elements, oldest first */ children?: React.ReactNode;
}
/** TopBar */ export interface TopBarAssistant { open: boolean; onToggle: () => void; activity?: 'idle' | 'working' | 'needs-input' | 'unread'; /** default "Assistant" */ label?: string; /** Ctrl+I / ⌘I toggles it (default true) */ shortcut?: boolean }
//   TopBarProps.assistant?: TopBarAssistant
//   AppShellProps.assistant?: React.ReactElement<AssistantPanelProps>; assistantOpen?: boolean; onAssistantOpenChange?: (open: boolean) => void
//   DrawerProps.docked?: boolean · FileUploadProps.variant?: 'dropzone' | 'button' · CodeBlockProps.diff?: boolean · AvatarProps.icon?: IconName
export interface AssistantProviderProps {
  /** called by ask(): the prompt (if any) and the context it was asked with (page items + extras) */ onAsk?: (prompt: string | undefined, context: AssistantContextItem[]) => void;
  defaultOpen?: boolean; children?: React.ReactNode;
}
// useAssistant(): { open, setOpen, expanded, setExpanded, ask(prompt?, extra?: AssistantContextItem[]), context: AssistantContextItem[] }
// useAssistantContext(items: AssistantContextItem[]): a page declares what it shows; it is replaced on navigation
```

**What each component composes:**

| Component | Composes |
|---|---|
| `AssistantPanel` | `Drawer` (docked or modal), `Button`, `ActionMenu` (history), `StateBlock`, `Avatar`, a polite live region |
| `AssistantMessage` | `Avatar`, `StatusBadge` (stopped: unknown; error: critical), `ProgressBar` (indeterminate), `SourceList`, `Button` (follow-ups, feedback, regenerate), `CopyButton`, `ActionMenu` (report), `Modal` + `RadioGroup` + `Textarea`, `Popover` + `KeyValueList` (provenance), `toast()` |
| `PromptComposer` | `Field` + `Textarea`, cmdk (`@` and `/` lists in a `Popover`), `ActionMenu` (templates), `FileUpload variant="button"`, `Button` (send / stop) |
| `ContextBar` | `Tag`-styled chips with `entityIcon` + word, `Popover` + cmdk ("Add context"), `Popover` (inspector, ScopeNote-style path lines), `ScopePicker` |
| `Markdown` | the Markdown library's element overrides → `CodeBlock` (fences; `diff` fences use `diff`), `pw-` text styles, a plain styled table (no sorting) for GFM tables |
| `SourceList` / `Citation` | `Disclosure`, `entityIcon`, `Button` / links, ScopeNote-style path |
| `ResourceCard` | `Panel` styles, `entityIcon` + `entityLabel`, `StatusBadge`, `KeyValueList layout="inline"`, `ActionMenu` |
| `Disclosure` | native `<details>` / `<summary>`, the `chevron-right` icon |

**States and accessibility:**

| Component | States |
|---|---|
| Panel | ready, loading (skeleton messages), empty (suggestions), error (`StateBlock` + retry), no-access |
| Message | streaming (`aria-busy`, "Responding…"), done, stopped ("Stopped" + Regenerate), error (critical + Retry) |
| Composer | default, focus, busy (Stop), disabled with a reason, validation error (empty, too long, file rejected) |
| ContextBar | none, some, overflow ("+2 more"), locked items (page, permissions) |
| Launcher | idle, working, needs input, unread |

- **Screen readers:**
  - One polite live region in the panel. It announces a finished, stopped or failed response once, with its first
    sentence (≤ 140 characters).
  - Streamed tokens are never announced.
  - The message list is a plain list, not `role="log"`, so each chunk isn't read.
- **Keyboard:**
  - Ctrl+I / ⌘I toggles the panel and focuses the composer.
  - Enter sends and Shift+Enter adds a line.
  - Escape closes the `@` / `/` list first, then the panel (one layer at a time).
  - Focus returns to the launcher, or to the menu item's trigger that asked.
- **Composer key routing:** the textarea sits inside the cmdk root. While a list is open, cmdk owns the arrows and
  Enter; otherwise the textarea does. If that needs more than passing events through, the fallback is an "Insert"
  button that opens a `Combobox`. No hand-written list navigation.
- **Visual rules:**
  - Assistant and agent messages carry `Avatar icon="assistant"` (or the agent's initials) plus the name, on a flat
    surface.
  - The person's messages are right-aligned with no bubble colour.
  - Panels have a border and no shadow. 4 px controls, 6 px containers.
  - Both densities and both themes.

**Interaction patterns from the same parts:**

| Pattern | Built from |
|---|---|
| Ask | Message + `Markdown` + citations |
| Explore | `ResourceCard` list + `DataTable` List view |
| Investigate | Message + `Timeline` + `SourceList` (Priority 2 adds live activity) |
| Generate | `CodeBlock` (+ `diff`) + copy |
| Recommend | `Metric` + `ResourceCard` actions + follow-ups |
| Plan, Execute, Monitor | Priority 2 and 3 parts below, added to the same message |

**Why there is no floating action button:**
- The top bar is in the same place on every page and is keyboard reachable.
- A floating button covers table rows and collides with the toast stack, which is bottom-right.

**Why the panel docks on the right:** the left holds the nav and the explorer tree.

### 29.4 Proposed dependencies

| Need | Proposal | Licence | Cost (min + gzip, measured with esbuild) | Considered instead |
|---|---|---|---|---|
| Markdown | **`markdown-to-jsx`** 9.x | MIT | 31.6 kB, zero dependencies | `react-markdown` 10 + `remark-gfm` 4 (MIT): 50.4 kB and about 90 transitive packages. `marked` (MIT) builds an HTML string, which needs `dangerouslySetInnerHTML` and a sanitiser. Not rendering Markdown at all forces every app to convert model output. |
| Syntax highlighting | **none** | n/a | n/a | Signal has no multi-hue code theme. Code stays mono with the existing `CodeBlock`. |
| Panel resizing | **none** | n/a | n/a | Fixed widths: `assistant-width` 400 px, plus the expanded view. A resizable panel waits for a project that asks, and then uses a library. |

`markdown-to-jsx` would be used with raw HTML parsing off (`disableParsingRawHTML`) and images rendered as links.
Its element overrides map straight onto Pairwise components. The bundle cost falls only on apps that import
`Markdown`, because the package is ESM with `sideEffects: ["*.css"]`.

### 29.5 Deferred: candidates, not commitments

- **Priority 2: agents that act.** (The plan, tool calls and approval shipped in 2.4: see #32.)
  - Agent status and an execution timeline: `Timeline` with step kinds + `ProgressBar`.
  - Tool-call cards: `Disclosure` + `KeyValueList` for the inputs and outputs + `CodeBlock`.
  - A plan with ordered steps, impact and risk. Risk maps to status: info = read-only, warning = changes resources,
    critical = destructive. Read-only, proposed and real changes are labelled in words.
  - An approval card (approve / reject) on the existing danger confirm `Modal`.
  - Before and after: `CodeBlock diff` + `KeyValueList`.
  - A result summary: `Metric` + `StatusBadge`.
  - States: awaiting approval, running, completed, cancelled.
- **Priority 3: long-running work.**
  - An agent task list and detail: `DataTable` + a detail page.
  - Pause, resume, cancel and retry.
  - Notifications when input is needed: the launcher's activity + `toast()`. NotificationCenter stays deferred
    (#24).
  - Multi-agent handoff: an author change + a system line in the conversation.
  - Generated structured forms from a schema (`Field` controls).
  - Sharing and saving a conversation: `CopyButton` link + `Modal`.

### 29.6 Decisions at the gate (all approved as recommended)

1. **The Markdown dependency:** `markdown-to-jsx` (recommended), `react-markdown` + `remark-gfm`, or none.
2. **The shortcut:** Ctrl+I / ⌘I (recommended; Ctrl+K stays search).
3. **README screenshots:** the launcher is a visible change to the top bar on every demo page, so the screenshots
   can't stay byte-identical. The options:
   - regenerate them once, with before/after images in the PR (recommended);
   - hide the launcher in the default demo state.

   Either way, the data under the default selection stays byte-identical.
4. **`AssistantProvider` in the package** (recommended: it is what saves app teams the context plumbing), or keep it
   in the demo.

### 29.7 How the build differs from the proposal

- **AppShell takes any node in `assistant`.** It tells the panel its placement through React context, so an app can
  wrap AssistantPanel in its own component. The panel reports when it covers the content, so the shell can make the
  page inert. `placement` remains as an override.
- **Markdown takes `sources`.** "[1]" in model text becomes a `Citation`, because models write citations as text.
- **Headings in Markdown never rank above `headingLevel`** (default 3). Panels have their own heading.
- **The palette entry is a command, not a new GlobalSearch prop.** TopBar doesn't expose the search query, so "Ask
  the assistant" is a palette command (with Ctrl I shown) that opens the panel.
- **A new catalogue group, "Assistant",** holds ContextBar, PromptComposer, AssistantMessage and AssistantPanel.
  The generic parts (Markdown, Citation, SourceList, ResourceCard, Disclosure) are under "Data display".
- **The top-bar launcher changed every demo screenshot in the top-bar strip only.** This was checked by pixel diff;
  nothing else on any screen moved. The data under the default selection is unchanged.

## 32 · Pairwise for agents: benchmark, proposal and the first slice (2.4)

**Goal.** Pairwise should be a world-class base for a SaaS product whose users work alongside agents. That needs
three things:
- agents that plan, call tools and ask before they change anything, drawn in the same grammar as the rest of the app;
- layouts that respond to the space a part is given, not only to the window;
- a system that coding agents can read as easily as people can.

This is an enhancement of the existing philosophy, not a rebuild. Everything in 32.1 stays.

### 32.1 What stays (the essence)

| Principle | Where it is decided | Still true in 2.4 |
|---|---|---|
| Quiet chrome, one accent hue for interaction and place | #2, #31 | Yes. The new parts use the accent only for their primary button and focus. |
| Exceptions first; healthy is quiet; status is icon + word + colour | GUIDELINES | Yes. Risk and step state reuse it: read-only steps are quiet words, a destructive step is a critical badge. |
| AI is marked by icon, label and layout, never a colour of its own, a gradient, a glow or a sparkle | #29, #30 | Yes. See 32.2: we keep this on purpose where others don't. |
| Answers are typed blocks, not long Markdown | #30 | Yes, and extended: `plan`, `tools`, `approval`. |
| The app owns the model; components never call one | #29 | Yes. The new parts never call a model or a tool, and they report decisions through callbacks. |
| Tokens only; behaviour from proven libraries | #9, #20, #26 | Yes. No new tokens and no new dependency. The confirm step reuses the Radix `Modal`; folding uses native `<details>`. |
| Evidence-led scope: build what a project needs now | #24 | Yes. Only DECISIONS #29.5 Priority 2's core shipped; everything else is a gate decision (32.6). |

### 32.2 Benchmark: what leading systems and standards do now (December 2026)

| Practice | Who | Where Pairwise stood (2.3) | Verdict |
|---|---|---|---|
| An AI label on every AI component, opening an explainability popover | IBM Carbon for AI | "About this answer" popover (model, context, tools) and the assistant icon + label | **Already covered.** Carbon also draws AI with its own gradient "AI layer". **Rejected**: AI marked by colour competes with status and the accent (#29). |
| Human-in-the-loop approval of risky tool calls: approve / edit / reject, risk-tiered, auditable, with a default when nobody answers | Agent SDKs (Cloudflare `needsApproval`, LangGraph interrupts); EU AI Act Article 14 (human oversight, from 2 August 2026) | Only "real changes use the danger confirm `Modal`", with no approval part | **Gap → built:** `ApprovalCard` (risk, diff, reversibility, expiry, who decided, no-permission state). |
| An agent's run streamed as typed events: lifecycle, text, tool calls, state, interrupts | AG-UI protocol | Messages and answer blocks only | **Gap → built:** `AgentPlan` and `ToolCall`, plus a mapping from those events to props (32.5). |
| Agents send declarative UI (JSON) that the client renders from its own components | A2UI, MCP Apps | `AssistantAnswer` blocks: the same idea, already typed | **Ahead.** The open question is a data-only wire schema (32.6, 1). |
| Components respond to their container, not the viewport | Shopify Polaris (query containers); web.dev Baseline | Viewport media queries only (640 px). The 400 px panel and a page got the same layout. | **Gap → built for answers and agent parts.** The rest is a gate decision (32.6, 3). |
| The design system as context for AI coding agents: llms.txt, machine-readable inventories, MCP servers | Atlassian ("context engine"), shadcn registry + MCP, WordPress design-system MCP | `dist/COMPONENTS.md`: every README and its props in one file | **Mostly covered.** A JSON manifest, llms.txt and an MCP server are gate decisions (32.6, 2). |

Sources: carbondesignsystem.com/guidelines/carbon-for-ai; carbondesignsystem.com/components/ai-label/usage;
github.com/ag-ui-protocol/ag-ui; shopify.dev Polaris "query container"; web.dev "Container queries and units in
action"; atlassian.com "Atlassian Design System: building the context engine for the AI era"; ui.shadcn.com/docs/mcp;
developer.wordpress.org design-system MCP; dataiku.com "Human-in-the-loop AI agents".

### 32.3 Gap analysis, by pillar

**A. Agent-native (agents that act).**

| Need | Existing part | Verdict |
|---|---|---|
| The plan: ordered steps, their state, their risk | `Timeline` (an event feed, past tense), `ProgressBar` | **New: `AgentPlan`.** A timeline records what happened; a plan says what will happen and asks to be read first. Progress reuses `ProgressBar` (determinate, no shimmer). |
| The evidence: what each tool was called with and returned | `Disclosure`, `KeyValueList`, `CodeBlock` | **New: `ToolCall`**, composed from exactly those three. |
| Approval before a change | the critical `Modal` | **New: `ApprovalCard`.** It sits in the conversation, so the decision stays on record. A destructive approval still asks again in the critical `Modal`. |
| Risk words | status grammar | **Reuse:** read = quiet words, change = warning badge, destructive = critical badge. |
| Answer blocks | `AnswerBlock` | **Extend:** `plan`, `tools`, `approval`. |
| Pause, resume, cancel, retry | `Button` | **Reuse** in `AgentPlan actions`; no new prop beyond the slot. |
| Long-running tasks, notifications, handoff, generated forms | | **Later** (Priority 3, #29.5). |

**B. Responsive.** The assistant made one answer appear at three widths: the 400 px docked panel, the expanded panel
(up to 760 px) and a page. Viewport media queries can't tell those apart. 2.4 makes `.pw-answer`, `.pw-plan` and
`.pw-approval` size containers:
- a four-figure `MetricStrip` becomes two by two under 440 px;
- `KeyValueList` rows stack under 280 px;
- plan rows and the approval buttons re-flow.

Pages are unchanged.

**C. Polish.** The new parts follow every visual rule: panels with a border and no shadow, 6 px container radius,
sentence case, tabular figures, and identifiers in mono. Wider polish (a type-scale review, a streaming fade for new
blocks, skeletons per block kind) waits for evidence. There is no complaint about it today, and each item would be a
visible change on every screen.

**D. Agent-readable.** `dist/COMPONENTS.md` now covers the agent parts and their types, and its preamble tells coding
agents when to use a plan, tool calls and an approval. The `AssistantAnswer` README's model instructions now include
the agent blocks.

### 32.4 What 2.4 ships

- `AgentPlan`, `ToolCall`, `ApprovalCard` (`agent.tsx`), with types `AgentRisk`, `AgentStepState`, `AgentRunStatus`,
  `AgentStep`, `ApprovalState`, `ApprovalDecision`.
- `AnswerBlock` gains `plan`, `tools` and `approval`.
- Container queries for answers and agent parts.
- Cards and READMEs for the three parts, an e2e fixture with keyboard, focus and container-query tests, and axe on all
  of it in both themes.
- No new tokens, dependencies or icons, and no prop is renamed or removed. 2.3 code builds unchanged.

**Visible change to existing components:** inside an answer narrower than 440 px, a `MetricStrip` with four figures is
two by two instead of three plus one, and each figure has a hairline above it when it wraps. Nothing changes on pages.

### 32.5 Mapping an agent's events to props

For apps whose agent speaks AG-UI, or a similar event stream. The components hold no protocol code; this is the
contract.

| Event | Props |
|---|---|
| `RUN_STARTED` / `RUN_FINISHED` / `RUN_ERROR` | `AgentPlan status`: `running` / `completed` / `failed`; `AssistantMessage status` |
| `STEP_STARTED` / `STEP_FINISHED` | the step's `state`: `running` → `done`, and its `duration` |
| `TOOL_CALL_START` / `_ARGS` / `_END` / `_RESULT` | a `ToolCall`: `state: 'running'`, then `input`, then `output` (or `error`) |
| An interrupt that needs approval | the step's `state: 'awaiting'`, plan `status: 'awaiting'`, an `ApprovalCard`, and the launcher's "needs input" state |
| The person decides | `ApprovalCard onDecision` → the app resumes the run with the decision and records who decided |
| `TEXT_MESSAGE_*` | `text` blocks, streamed (`AssistantAnswer streaming`) |
| `STATE_DELTA` | the app applies the patch and passes new blocks; components are stateless about the run |

### 32.6 Decisions at the gate (for the owner)

1. **A wire format for answers.** Today `AnswerBlock` holds callbacks and React nodes, so a model can't emit it as
   is. Proposal: a data-only `AnswerBlockData` type plus a JSON Schema in the package (`@pairwise/ui/answer-schema`),
   with actions named by id and resolved by the app. Recommended for 2.5. It is what makes structured output and MCP
   Apps plug in directly.
2. **Agent-readable distribution.** Recommended: `components.json` (name, group, summary, props) and `llms.txt` on
   the Pages site, both generated by `build-catalogue.mjs`. An MCP server only when a team asks, because it adds a
   dependency and a service to run.
3. **Container queries across the system** (`Panel`, `Metric`, `KeyValueList`, the `DataTable` toolbar,
   `PageHeader`): a visible change on pages that needs before/after screenshots. Recommended for 2.5, one PR.
4. **Priority 3** (long-running agent tasks, notifications, handoff, generated forms): wait for a project (#24).
5. **Rejected:** a colour, gradient or glow for AI (Carbon's AI layer), a floating chat bubble, a sparkle icon, and
   rendering model-supplied HTML.

## 33 · Text that reads calmly, in dark as well as light (2.5)

**Problem.** Text was the least deliberate part of the system. Measured on 2.4:
1. *Dark hierarchy was uneven.* Every token passed WCAG 2 (4.8:1), but WCAG 2's ratio is not perceptual. Under APCA,
   `ink-muted` was Lc 81 in light and Lc 53 in dark, so the step from primary to secondary text was 23 Lc in light and
   42 in dark: secondary text sank, and primary text glared against it. `status-critical` was the faintest status in
   dark (Lc 52, against warning 70 and healthy 66): the one colour that asks for action read weakest. Disabled text was
   Lc 20, below legibility.
2. *Weight was overspent.* 44 rules set 600 and 10 set 400. Buttons, table headers, field labels, badges, metric labels
   and every selected tab or nav item were semibold, so nothing stood out and dark screens felt heavy. Selection was a
   400→600 jump that shifted text (hidden by a `::after` reservation hack).
3. *Medium was declared but never loaded.* Nine rules used 500, but no preset shipped a 500 file, so it rendered as 400.
4. *Sizes were off-scale.* 13 font sizes (9 to 29 px, including 12.5, 15, 18, 22) against 7 type tokens, with no type
   variables; styles.css re-declared the type classes with literal values.
5. Smaller issues: uppercase eyebrows and kind labels against the sentence-case rule; metric tiles whose rows didn't
   line up across a strip; mono page titles that looked heavier than sans ones; saturated amber and red text that
   glowed on dark surfaces; no `text-wrap` balancing.

**Benchmark** (APCA Lc of secondary text on the panel surface, dark theme, computed from each system's published
tokens): Radix Colors slate 60.3 / gray 61.3 (step 11), Vercel Geist 51.2, GitHub Primer 45.8, Linear ≈ 42,
Pairwise 2.4 53.1. Primary text sits at Lc 95 to 103 in all of them. Light-theme secondary text: Pairwise 81, Radix 78,
Primer 80.5. Status text in dark: Radix red-11 60.8, amber-11 78.3; Primer danger 41.4. Weights: Atlassian's 2025
typography refresh moved component text to 500 and kept 400 for paragraphs; Material advises against saturated
colours and pure white text in dark and uses fixed emphasis tiers; Linear's 2024 redesign generates its theme in LCH
with fewer, calmer neutrals.

**Decisions.**
- Measure text with APCA as well as WCAG 2, and test it: ink Lc 84–90 in dark (a ceiling as well as a floor: near-white
  on a near-black page glares) and ≥ 90 in light; ink-muted ≥ 70 light, ≥ 62 dark; warning, healthy and accent text
  ≥ 60; disabled ≥ 28 and ≥ 20 below muted. Saturated red and grey can't be as light as amber, so critical (≥ 48) and
  unknown (≥ 52) have lower APCA floors set at their 2.4 values; both stay above 4.8:1. Dark targets follow the best
  benchmark (Radix), not the light values: raising muted text to Lc 76 in dark collapsed the hierarchy.
- **Glare comes from the text, not from colour.** The ink is dimmed; status colours and their pills are exactly as in
  2.4. Two other approaches were tried in review and reverted: desaturated status hues (dull, and critical stopped
  looking urgent), then solid critical pills with richer tints (too heavy; the soft tinted pills read better).
- Dark values: `ink` #eceef0 → #dbe1e4 (Lc 95 → 87, a faint cool tint), `ink-muted` #a0a7b1 → #b4bcc6 (53 → 65),
  `ink-disabled` #5b626b → #737a84 (20 → 31). Status colours and tints are unchanged from 2.4, and light values are
  unchanged; every WCAG and ΔE test still passes.
- Three weights with one role each (400 read, 500 act or label, 600 structure). Selection is colour and an indicator, plus at most a 400→500 step.
  Every font preset ships 400, 500 and 600 (from the fontsource packages already installed; no new dependency).
- Type roles become tokens: `label`, `small`, `label-small` and `micro` join the scale, `figure` moves from 29 to 28
  (on the scale), each style gets tracking, and `build-tokens.mjs` emits `--text-<role>-size/-line/-weight/-tracking`
  and `--weight-*`. Component CSS uses only those; the tokens lint fails on literal sizes and weights.
- Sentence case for eyebrows and kind labels; `text-wrap: balance` on headings, `pretty` on leads; metric tiles are a
  column with the footer pinned, so rows align across a strip; mono titles are set at 0.92× with tighter tracking.

**Learning from Linear** ([2026 refresh](https://linear.app/now/behind-the-latest-design-refresh),
[2024 redesign](https://linear.app/now/how-we-redesigned-the-linear-ui)). Two of its principles are adopted here:
"Don't compete for attention you haven't earned" (the side nav now sits on the page colour, one step below the
panels, as Linear dimmed its sidebar) and "Structure should be felt not seen" (dividers removed from lists that are
not data tables, and the dark `border` lowered from OKLCH L 0.30 to 0.27; tables keep their row lines). Already
shared: themes generated in a perceptual colour space from a few inputs, three text tiers and quiet chrome. Deferred
until a project asks: a contrast input for the presets (Linear gets high-contrast themes from it), a display face for
headings (Inter Display) and less hue in the neutral surfaces.

**Rejected.** Desaturated status colours in dark, and solid critical pills (both tried in review and reverted); per-theme weights (advice conflicts, and it would change line breaks between themes); pure white or
near-black ink (glare); a second accent or coloured headings for hierarchy; uppercase small labels; fluid `clamp()`
type (dense tools need fixed, predictable rows).

## Known limits

- Charts are lightweight SVG with a table view. Swap to a charting library only if a project needs dense or interactive series.
- DataTable has no virtualisation or column resizing; keep it to a few hundred rows per page (or use `manual` paging),
  and only the first column can be pinned.
- Calendars are Gregorian and their labels follow the browser's locale; month names in the menus are English.
- Radix Select focuses its option one frame before it can catch Escape; tests wait that frame (people can't press
  that fast).
- TreeView doesn't virtualise. Keep a level to a few hundred children and load resource groups lazily (`loadChildren`);
  DataTable's Tree view groups the rows it is given, so page or filter on the server for large estates.
- The assistant panel has a fixed width (`assistant-width`) and doesn't resize; it expands to the content area
  instead. A resizable panel waits for a project that asks, and then uses a library.
- Container queries are used only inside answers and agent parts (`.pw-answer`, `.pw-plan`, `.pw-approval`); the rest of
  the system still responds to the window (#32.6, 3).
- Markdown renders CommonMark + GFM tables through markdown-to-jsx; footnotes and HTML are not rendered as such.
- Density is inherited from `<html data-density>`; a nested `data-density="compact"` (which AppShell sets by default) does not switch a comfortable page back to compact. Kept on purpose: set density once, on `<html>`.
