Primary navigation, grouped by kind.

**Consumer provides:** `active` (key), `onNavigate(key)`, `badges` `{key: {count, tone?}}`, optional `nav` to reorder or pin per role, `collapsed`.

- The selected item gets the accent's soft tint (`accent-surface`), `accent-ink` text and weight 500 (the width is reserved, so nothing moves). No coloured edge stripe.
- **Branded nav (2.3, opt-in).** `data-nav="brand"` on `<html>` sets the rail in a deep shade of the accent (`nav-brand` tokens) with light text; in dark mode it is a calm dark tint. The rail re-maps its surface and ink tokens, so items, counts, buttons and focus follow. Use it when the app wants its brand colour visible; the top bar and the content stay neutral.
- Only problem counts (failing checks, pending approvals past their deadline) are critical; other counts stay muted.
- Role changes which item is Home and the default pins, never what is reachable.
- New object types are added inside an existing group, not as new groups.

The default item list is only a sample. Every project passes its own `nav`.
