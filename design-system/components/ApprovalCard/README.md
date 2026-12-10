A person approves before an agent changes anything. The card shows what will happen, what it touches, the change itself, whether it can be undone, who asks and when the request lapses. Approve and Reject are real buttons.

**Consumer provides:** `title` (verb + object), `risk` (default `change`), children (why, one or two sentences), `requestedBy`, `facts` (`KeyValueItem[]`), `diff` (unified diff) + `diffTitle`, `reversible` + `undo`, `expires`, `state` (`pending` | `approved` | `rejected` | `expired`), `decidedBy`, `onDecision`, `busy`, `disabledReason`.

- **Destructive** (`risk: 'destructive'`): Approve is a danger button and asks once more in the critical `Modal`. Changes approve in one step.
- **After the decision** the buttons give way to the outcome ("Approved by Dev A at 14:05"). Focus moves to it, so keyboard and screen-reader users hear the result. Approved is quiet; rejected and expired are unknown.
- **Can't approve?** Pass `disabledReason` ("Only owners of checkout-api can approve"). It replaces the buttons. Never show buttons that will fail.
- Reversibility is always said in words: "Can be undone: redeploy v2.15.0" or "Can't be undone."
- The app runs the action and records who approved. The card only reports the decision through `onDecision`.
- It is a container: below 360 px of its own width, the buttons share the row and the expiry wraps.
