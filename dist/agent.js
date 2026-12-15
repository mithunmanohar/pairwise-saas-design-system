import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// Agents that act (2.4): a plan of steps, the tool calls behind them, and the approval a person gives before anything
// changes. They reuse the status grammar: risk and state are icon + word (+ colour only where it asks for action), so
// read-only work stays quiet and a destructive step reads as critical. They never call a model or a tool; the app does.
import * as React from "react";
import { cx, Button, StatusBadge, Modal } from "./core";
import { CodeBlock } from "./actions";
import { KeyValueList, ProgressBar } from "./display";
import { Disclosure } from "./content";
import { Icon } from "./icons";
/* ---------- shared: risk and state ---------- */
const RISK = {
    read: { word: "Read only", status: "info" },
    change: { word: "Changes resources", status: "warning" },
    destructive: { word: "Destructive", status: "critical" },
};
/** Read-only is quiet words; changes and destructive steps get their status badge (exceptions first). */
function RiskMark({ risk = "read" }) {
    const r = RISK[risk];
    if (risk === "read")
        return _jsxs("span", { className: "pw-risk pw-caption pw-muted", children: [_jsx(Icon, { name: "book", size: 12 }), r.word] });
    return _jsx(StatusBadge, { status: r.status, label: r.word, size: "sm" });
}
const STATE = {
    pending: { word: "Queued", icon: "clock", tone: "muted" },
    running: { word: "Running", icon: "spin", tone: "info" },
    awaiting: { word: "Needs approval", icon: "pause", tone: "info" },
    done: { word: "Done", icon: "healthy", tone: "healthy" },
    failed: { word: "Failed", icon: "critical", tone: "critical" },
    skipped: { word: "Skipped", icon: "minus", tone: "muted" },
    cancelled: { word: "Cancelled", icon: "x", tone: "muted" },
};
/** A step's state: its own glyph, and the word for screen readers (and on screen where `showLabel`). */
function StateMark({ state, showLabel }) {
    const s = STATE[state];
    return (_jsxs("span", { className: cx("pw-astate", "is-" + s.tone, (state === "failed" || state === "awaiting") && "is-strong"), children: [s.icon === "spin" ? _jsx("span", { className: "pw-spin", "aria-hidden": "true" }) : _jsx(Icon, { name: s.icon, size: 14 }), _jsx("span", { className: showLabel ? undefined : "pw-sr", children: s.word })] }));
}
const RUN = {
    proposed: "Proposed. Nothing has run yet.", running: "Running", awaiting: "Waiting for your approval", paused: "Paused",
    completed: "Completed", failed: "Stopped at a failed step", cancelled: "Cancelled",
};
/* ---------- AgentPlan ---------- */
// The steps an agent will take or is taking, in order. Each row: number, state, what it does, what it touches, and its
// risk. A proposed plan says nothing has run; a running one shows "2 of 5 done" as determinate progress (no shimmer).
export function AgentPlan({ steps, title = "Plan", status = "proposed", agent, actions }) {
    const done = steps.filter((s) => s.state === "done" || s.state === "skipped").length;
    const risky = steps.filter((s) => s.risk === "change" || s.risk === "destructive");
    const worst = steps.some((s) => s.risk === "destructive") ? "destructive" : risky.length ? "change" : "read";
    const summary = risky.length
        ? `${risky.length} of ${steps.length} step${steps.length === 1 ? "" : "s"} change${risky.length === 1 ? "s" : ""} resources`
        : `${steps.length} read-only step${steps.length === 1 ? "" : "s"}`;
    const live = status === "running" || status === "awaiting" || status === "paused";
    return (_jsxs("section", { className: "pw-plan", "aria-label": agent ? `${title} by ${agent}` : title, children: [_jsxs("header", { className: "pw-plan__h", children: [_jsxs("div", { className: "pw-plan__t", children: [_jsx(Icon, { name: "pipeline", size: 14 }), _jsx("span", { className: "pw-body-strong", children: title }), agent ? _jsxs("span", { className: "pw-caption pw-muted", children: ["by ", agent] }) : null] }), _jsxs("div", { className: "pw-plan__risk", children: [worst !== "read" ? _jsx(RiskMark, { risk: worst }) : null, _jsx("span", { className: "pw-caption pw-muted", children: summary })] })] }), live ? _jsx(ProgressBar, { value: done, max: steps.length, label: "Steps done", valueText: `${done} of ${steps.length}` }) : null, _jsx("ol", { className: "pw-plan__steps", children: steps.map((s, i) => {
                    const state = s.state ?? "pending";
                    return (_jsxs("li", { className: cx("pw-plan__step", "is-" + state), "aria-current": state === "running" || state === "awaiting" ? "step" : undefined, children: [_jsx("span", { className: "pw-plan__n pw-num", "aria-hidden": "true", children: i + 1 }), _jsx(StateMark, { state: state }), _jsxs("div", { className: "pw-plan__main", children: [_jsxs("div", { className: "pw-plan__row", children: [_jsx("span", { className: "pw-plan__title", children: s.title }), _jsxs("span", { className: "pw-plan__meta", children: [s.risk && s.risk !== "read" ? _jsx(RiskMark, { risk: s.risk }) : null, s.duration ? _jsx("span", { className: "pw-caption pw-muted pw-num", children: s.duration }) : null] })] }), s.detail ? _jsx("div", { className: "pw-caption pw-muted", children: s.detail }) : null, state === "failed" || state === "awaiting" ? _jsx("div", { className: "pw-caption", children: _jsx(StateMark, { state: state, showLabel: true }) }) : null, s.content ? _jsx(Disclosure, { summary: "Details", className: "pw-plan__more", children: s.content }) : null] })] }, s.id));
                }) }), _jsxs("footer", { className: "pw-plan__f", children: [_jsxs("span", { className: cx("pw-caption", status === "failed" ? "pw-plan__fail" : "pw-muted"), children: [status === "failed" ? _jsx(Icon, { name: "critical", size: 12 }) : null, RUN[status]] }), actions ? _jsx("div", { className: "pw-plan__acts", children: actions }) : null] })] }));
}
/* ---------- ToolCall ---------- */
// One call an agent made, folded: what it was for in words, the tool's name in mono, its state and time. Open it for the
// arguments (a key-value list) and the output (code). Never raw reasoning: the call is the evidence.
export function ToolCall({ name, title, state = "done", risk = "read", duration, input, output, outputTitle = "Output", error, defaultOpen }) {
    return (_jsx(Disclosure, { className: cx("pw-tool", "is-" + state), defaultOpen: defaultOpen, summary: _jsxs("span", { className: "pw-tool__s", children: [_jsx(StateMark, { state: state }), _jsx("span", { className: "pw-tool__t", children: title ?? name }), title ? _jsx("span", { className: "pw-mono pw-caption pw-muted pw-tool__n", children: name }) : null] }), meta: _jsxs("span", { className: "pw-tool__meta", children: [risk !== "read" ? _jsx(RiskMark, { risk: risk }) : null, duration ? _jsx("span", { className: "pw-num", children: duration }) : null] }), children: _jsxs("div", { className: "pw-tool__b", children: [input && input.length ? _jsx(KeyValueList, { items: input, label: `Arguments of ${name}`, className: "pw-tool__in" }) : null, error ? _jsxs("p", { className: "pw-tool__err", children: [_jsx(Icon, { name: "critical", size: 14 }), _jsx("span", { children: error })] }) : null, output ? _jsx(CodeBlock, { code: output, title: outputTitle, maxHeight: 200 }) : null, !input?.length && !output && !error ? _jsx("span", { className: "pw-caption pw-muted", children: state === "running" ? "Waiting for the result." : "No arguments or output." }) : null] }) }));
}
/* ---------- ApprovalCard ---------- */
// A person approves before an agent changes anything. The card says what will happen, what it touches, the change
// itself, whether it can be undone and who asks; Approve and Reject are real buttons. A destructive action asks once
// more in the existing critical Modal. After the decision the buttons give way to the outcome, which takes focus so
// keyboard and screen-reader users hear it.
export function ApprovalCard({ title, risk = "change", children, requestedBy, facts, diff, diffTitle = "Change", reversible, undo, expires, state = "pending", decidedBy, onDecision, busy, disabledReason }) {
    const [confirm, setConfirm] = React.useState(false);
    const outcome = React.useRef(null);
    const asked = React.useRef(false);
    React.useEffect(() => { if (asked.current && state !== "pending") {
        outcome.current?.focus();
        asked.current = false;
    } }, [state]);
    const decide = (d) => { asked.current = true; setConfirm(false); onDecision && onDecision(d); };
    const pending = state === "pending";
    const titleId = React.useId();
    const OUT = {
        approved: ["healthy", "Approved"], rejected: ["unknown", "Rejected"], expired: ["unknown", "Expired"],
    };
    return (_jsxs("section", { className: cx("pw-approval", pending && "is-pending", "is-" + risk), "aria-labelledby": titleId, children: [_jsxs("header", { className: "pw-approval__h", children: [_jsx("span", { className: "pw-eyebrow", children: pending ? "Approval needed" : "Approval" }), requestedBy ? _jsxs("span", { className: "pw-caption pw-muted", children: ["Requested by ", requestedBy] }) : null] }), _jsxs("div", { className: "pw-approval__title", children: [_jsx("span", { id: titleId, className: "pw-body-strong", children: title }), _jsx(RiskMark, { risk: risk })] }), children ? _jsx("div", { className: "pw-approval__why", children: children }) : null, facts && facts.length ? _jsx(KeyValueList, { items: facts, label: "What it touches", className: "pw-approval__facts" }) : null, diff ? _jsx(CodeBlock, { code: diff, title: diffTitle, diff: true, maxHeight: 200 }) : null, reversible !== undefined ? (_jsxs("p", { className: "pw-approval__undo pw-caption", children: [_jsx(Icon, { name: reversible ? "refresh" : "warning", size: 12 }), _jsx("span", { children: reversible ? `Can be undone${undo ? `: ${undo}` : "."}` : "Can't be undone." })] })) : null, pending ? (disabledReason ? _jsxs("p", { className: "pw-caption pw-muted pw-approval__why-not", children: [_jsx(Icon, { name: "lock", size: 12 }), disabledReason] }) : (_jsxs("div", { className: "pw-approval__acts", children: [_jsx(Button, { variant: risk === "destructive" ? "danger" : "primary", loading: busy, disabled: busy, "aria-label": `Approve: ${title}`, onClick: () => (risk === "destructive" ? setConfirm(true) : decide("approved")), children: "Approve" }), _jsx(Button, { disabled: busy, "aria-label": `Reject: ${title}`, onClick: () => decide("rejected"), children: "Reject" }), expires ? _jsxs("span", { className: "pw-caption pw-muted pw-approval__exp", children: [_jsx(Icon, { name: "clock", size: 12 }), "Expires ", expires] }) : null] }))) : (_jsxs("div", { ref: outcome, tabIndex: -1, className: "pw-approval__out", children: [_jsx(StatusBadge, { status: OUT[state][0], label: OUT[state][1] }), decidedBy ? _jsx("span", { className: "pw-caption pw-muted", children: state === "expired" ? decidedBy : `by ${decidedBy}` }) : null, state === "approved" ? _jsx("span", { className: "pw-sr", children: title }) : null] })), _jsx(Modal, { open: confirm, tone: "critical", title: `Approve: ${title}?`, onClose: () => setConfirm(false), actions: _jsxs(_Fragment, { children: [_jsx(Button, { onClick: () => setConfirm(false), children: "Cancel" }), _jsx(Button, { variant: "danger", onClick: () => decide("approved"), children: "Approve" })] }), children: _jsxs("p", { className: "pw-approval__confirm", children: [reversible === false ? "This is destructive and can't be undone." : "This is destructive.", " The agent runs it as soon as you approve."] }) })] }));
}
//# sourceMappingURL=agent.js.map