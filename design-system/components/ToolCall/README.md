One call an agent made, folded into a row. The row shows what the call was for (in words), the tool's name (mono), its state, its risk and its time. Opening it shows the arguments and the output.

**Consumer provides:** `name` ("deploys.list"), `title` (what it was for), `state` (default `done`), `risk` (default `read`), `duration`, `input` (`KeyValueItem[]`), `output` (text, shown as code), `outputTitle`, `error` (a failed call, in words), `defaultOpen`.

- The call is the evidence. Show calls, never raw model reasoning.
- State and risk use the same glyphs and words as `AgentPlan`. Read-only calls stay quiet.
- Several calls in an answer: use the `tools` answer block. It folds them under "Tool calls · 3 calls".
- On `<details>`, like `Disclosure`, so the browser provides the keyboard and the expanded state.
- Mask secrets before passing `input` or `output`. The component shows what it is given.
