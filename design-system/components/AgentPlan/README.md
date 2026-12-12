The steps an agent will take, or is taking, in order. Each row shows its number, its state, what it does, what it touches and its risk. A person can read the whole plan before anything runs.

**Consumer provides:** `steps` (`{ id, title, detail?, risk?, state?, duration?, content? }`), `status` (default `proposed`), `title` (default "Plan"), `agent` (who runs it), `actions` (Run, Pause, Cancel, Retry).

| Risk | Drawn as | Means |
|---|---|---|
| `read` (default) | quiet words, no badge | reads data, changes nothing |
| `change` | warning badge "Changes resources" | creates or changes a resource |
| `destructive` | critical badge "Destructive" | deletes, or can't be undone |

| State | Glyph and word |
|---|---|
| `pending` | clock, "Queued" |
| `running` | spinner (still under reduced motion), "Running" |
| `awaiting` | pause, **"Needs approval"** |
| `done` | check, "Done" (quiet) |
| `failed` | octagon, **"Failed"** in critical |
| `skipped` / `cancelled` | dash / cross, muted |

- A `proposed` plan says "Proposed. Nothing has run yet." Running, awaiting and paused plans show "2 of 5" as determinate progress. Nothing shimmers or pulses.
- The header sums up the risk ("2 of 5 steps change resources") and shows the worst one, so a person sees it before reading every row.
- Write titles as verb + object, the way a change log reads. Put the target in `detail`. Tool calls and output go in `content`, folded under "Details".
- A step that needs approval is followed by an `ApprovalCard`. The plan doesn't approve anything itself.
- Risk and time sit at the end of the title line and wrap under a long title, so the plan reads at 320 px.
