// Agents that act (2.4): a plan of steps, the tool calls behind them, and the approval a person gives before anything
// changes. They reuse the status grammar: risk and state are icon + word (+ colour only where it asks for action), so
// read-only work stays quiet and a destructive step reads as critical. They never call a model or a tool; the app does.
import * as React from "react";
import type { AgentPlanProps, AgentRisk, AgentStepState, AgentRunStatus, ToolCallProps, ApprovalCardProps, ApprovalDecision, IconName, Status } from "./types";
import { cx, Button, StatusBadge, Modal } from "./core";
import { CodeBlock } from "./actions";
import { KeyValueList, ProgressBar } from "./display";
import { Disclosure } from "./content";
import { Icon } from "./icons";

/* ---------- shared: risk and state ---------- */
const RISK: Record<AgentRisk, { word: string; status: Status }> = {
  read: { word: "Read only", status: "info" },
  change: { word: "Changes resources", status: "warning" },
  destructive: { word: "Destructive", status: "critical" },
};
/** Read-only is quiet words; changes and destructive steps get their status badge (exceptions first). */
function RiskMark({ risk = "read" }: { risk?: AgentRisk }) {
  const r = RISK[risk];
  if (risk === "read") return <span className="pw-risk pw-caption pw-muted"><Icon name="book" size={12} />{r.word}</span>;
  return <StatusBadge status={r.status} label={r.word} size="sm" />;
}

const STATE: Record<AgentStepState, { word: string; icon: IconName | "spin"; tone: string }> = {
  pending: { word: "Queued", icon: "clock", tone: "muted" },
  running: { word: "Running", icon: "spin", tone: "info" },
  awaiting: { word: "Needs approval", icon: "pause", tone: "info" },
  done: { word: "Done", icon: "healthy", tone: "healthy" },
  failed: { word: "Failed", icon: "critical", tone: "critical" },
  skipped: { word: "Skipped", icon: "minus", tone: "muted" },
  cancelled: { word: "Cancelled", icon: "x", tone: "muted" },
};
/** A step's state: its own glyph, and the word for screen readers (and on screen where `showLabel`). */
function StateMark({ state, showLabel }: { state: AgentStepState; showLabel?: boolean }) {
  const s = STATE[state];
  return (
    <span className={cx("pw-astate", "is-" + s.tone, (state === "failed" || state === "awaiting") && "is-strong")}>
      {s.icon === "spin" ? <span className="pw-spin" aria-hidden="true" /> : <Icon name={s.icon} size={14} />}
      <span className={showLabel ? undefined : "pw-sr"}>{s.word}</span>
    </span>
  );
}

const RUN: Record<AgentRunStatus, string> = {
  proposed: "Proposed. Nothing has run yet.", running: "Running", awaiting: "Waiting for your approval", paused: "Paused",
  completed: "Completed", failed: "Stopped at a failed step", cancelled: "Cancelled",
};

/* ---------- AgentPlan ---------- */
// The steps an agent will take or is taking, in order. Each row: number, state, what it does, what it touches, and its
// risk. A proposed plan says nothing has run; a running one shows "2 of 5 done" as determinate progress (no shimmer).
export function AgentPlan({ steps, title = "Plan", status = "proposed", agent, actions }: AgentPlanProps) {
  const done = steps.filter((s) => s.state === "done" || s.state === "skipped").length;
  const risky = steps.filter((s) => s.risk === "change" || s.risk === "destructive");
  const worst: AgentRisk = steps.some((s) => s.risk === "destructive") ? "destructive" : risky.length ? "change" : "read";
  const summary = risky.length
    ? `${risky.length} of ${steps.length} step${steps.length === 1 ? "" : "s"} change${risky.length === 1 ? "s" : ""} resources`
    : `${steps.length} read-only step${steps.length === 1 ? "" : "s"}`;
  const live = status === "running" || status === "awaiting" || status === "paused";
  return (
    <section className="pw-plan" aria-label={agent ? `${title} by ${agent}` : title}>
      <header className="pw-plan__h">
        <div className="pw-plan__t">
          <Icon name="pipeline" size={14} />
          <span className="pw-body-strong">{title}</span>
          {agent ? <span className="pw-caption pw-muted">by {agent}</span> : null}
        </div>
        <div className="pw-plan__risk">
          {worst !== "read" ? <RiskMark risk={worst} /> : null}
          <span className="pw-caption pw-muted">{summary}</span>
        </div>
      </header>
      {live ? <ProgressBar value={done} max={steps.length} label="Steps done" valueText={`${done} of ${steps.length}`} /> : null}
      <ol className="pw-plan__steps">
        {steps.map((s, i) => {
          const state = s.state ?? "pending";
          return (
            <li key={s.id} className={cx("pw-plan__step", "is-" + state)} aria-current={state === "running" || state === "awaiting" ? "step" : undefined}>
              <span className="pw-plan__n pw-num" aria-hidden="true">{i + 1}</span>
              <StateMark state={state} />
              <div className="pw-plan__main">
                <div className="pw-plan__row">
                  <span className="pw-plan__title">{s.title}</span>
                  <span className="pw-plan__meta">
                    {s.risk && s.risk !== "read" ? <RiskMark risk={s.risk} /> : null}
                    {s.duration ? <span className="pw-caption pw-muted pw-num">{s.duration}</span> : null}
                  </span>
                </div>
                {s.detail ? <div className="pw-caption pw-muted">{s.detail}</div> : null}
                {state === "failed" || state === "awaiting" ? <div className="pw-caption"><StateMark state={state} showLabel /></div> : null}
                {s.content ? <Disclosure summary="Details" className="pw-plan__more">{s.content}</Disclosure> : null}
              </div>
            </li>
          );
        })}
      </ol>
      <footer className="pw-plan__f">
        <span className={cx("pw-caption", status === "failed" ? "pw-plan__fail" : "pw-muted")}>
          {status === "failed" ? <Icon name="critical" size={12} /> : null}{RUN[status]}
        </span>
        {actions ? <div className="pw-plan__acts">{actions}</div> : null}
      </footer>
    </section>
  );
}

/* ---------- ToolCall ---------- */
// One call an agent made, folded: what it was for in words, the tool's name in mono, its state and time. Open it for the
// arguments (a key-value list) and the output (code). Never raw reasoning: the call is the evidence.
export function ToolCall({ name, title, state = "done", risk = "read", duration, input, output, outputTitle = "Output", error, defaultOpen }: ToolCallProps) {
  return (
    <Disclosure className={cx("pw-tool", "is-" + state)} defaultOpen={defaultOpen}
      summary={<span className="pw-tool__s"><StateMark state={state} /><span className="pw-tool__t">{title ?? name}</span>{title ? <span className="pw-mono pw-caption pw-muted pw-tool__n">{name}</span> : null}</span>}
      meta={<span className="pw-tool__meta">{risk !== "read" ? <RiskMark risk={risk} /> : null}{duration ? <span className="pw-num">{duration}</span> : null}</span>}>
      <div className="pw-tool__b">
        {input && input.length ? <KeyValueList items={input} label={`Arguments of ${name}`} className="pw-tool__in" /> : null}
        {error ? <p className="pw-tool__err"><Icon name="critical" size={14} /><span>{error}</span></p> : null}
        {output ? <CodeBlock code={output} title={outputTitle} maxHeight={200} /> : null}
        {!input?.length && !output && !error ? <span className="pw-caption pw-muted">{state === "running" ? "Waiting for the result." : "No arguments or output."}</span> : null}
      </div>
    </Disclosure>
  );
}

/* ---------- ApprovalCard ---------- */
// A person approves before an agent changes anything. The card says what will happen, what it touches, the change
// itself, whether it can be undone and who asks; Approve and Reject are real buttons. A destructive action asks once
// more in the existing critical Modal. After the decision the buttons give way to the outcome, which takes focus so
// keyboard and screen-reader users hear it.
export function ApprovalCard({ title, risk = "change", children, requestedBy, facts, diff, diffTitle = "Change", reversible, undo, expires, state = "pending", decidedBy, onDecision, busy, disabledReason }: ApprovalCardProps) {
  const [confirm, setConfirm] = React.useState(false);
  const outcome = React.useRef<HTMLDivElement>(null);
  const asked = React.useRef(false);
  React.useEffect(() => { if (asked.current && state !== "pending") { outcome.current?.focus(); asked.current = false; } }, [state]);
  const decide = (d: ApprovalDecision) => { asked.current = true; setConfirm(false); onDecision && onDecision(d); };
  const pending = state === "pending";
  const titleId = React.useId();
  const OUT: Record<Exclude<typeof state, "pending">, [Status, string]> = {
    approved: ["healthy", "Approved"], rejected: ["unknown", "Rejected"], expired: ["unknown", "Expired"],
  };
  return (
    <section className={cx("pw-approval", pending && "is-pending", "is-" + risk)} aria-labelledby={titleId}>
      <header className="pw-approval__h">
        <span className="pw-eyebrow">{pending ? "Approval needed" : "Approval"}</span>
        {requestedBy ? <span className="pw-caption pw-muted">Requested by {requestedBy}</span> : null}
      </header>
      <div className="pw-approval__title">
        <span id={titleId} className="pw-body-strong">{title}</span>
        <RiskMark risk={risk} />
      </div>
      {children ? <div className="pw-approval__why">{children}</div> : null}
      {facts && facts.length ? <KeyValueList items={facts} label="What it touches" className="pw-approval__facts" /> : null}
      {diff ? <CodeBlock code={diff} title={diffTitle} diff maxHeight={200} /> : null}
      {reversible !== undefined ? (
        <p className="pw-approval__undo pw-caption">
          <Icon name={reversible ? "refresh" : "warning"} size={12} />
          <span>{reversible ? `Can be undone${undo ? `: ${undo}` : "."}` : "Can't be undone."}</span>
        </p>
      ) : null}
      {pending ? (
        disabledReason ? <p className="pw-caption pw-muted pw-approval__why-not"><Icon name="lock" size={12} />{disabledReason}</p> : (
          <div className="pw-approval__acts">
            <Button variant={risk === "destructive" ? "danger" : "primary"} loading={busy} disabled={busy}
              aria-label={`Approve: ${title}`} onClick={() => (risk === "destructive" ? setConfirm(true) : decide("approved"))}>Approve</Button>
            <Button disabled={busy} aria-label={`Reject: ${title}`} onClick={() => decide("rejected")}>Reject</Button>
            {expires ? <span className="pw-caption pw-muted pw-approval__exp"><Icon name="clock" size={12} />Expires {expires}</span> : null}
          </div>
        )
      ) : (
        <div ref={outcome} tabIndex={-1} className="pw-approval__out">
          <StatusBadge status={OUT[state][0]} label={OUT[state][1]} />
          {decidedBy ? <span className="pw-caption pw-muted">{state === "expired" ? decidedBy : `by ${decidedBy}`}</span> : null}
          {state === "approved" ? <span className="pw-sr">{title}</span> : null}
        </div>
      )}
      <Modal open={confirm} tone="critical" title={`Approve: ${title}?`} onClose={() => setConfirm(false)}
        actions={<><Button onClick={() => setConfirm(false)}>Cancel</Button><Button variant="danger" onClick={() => decide("approved")}>Approve</Button></>}>
        <p className="pw-approval__confirm">{reversible === false ? "This is destructive and can't be undone." : "This is destructive."} The agent runs it as soon as you approve.</p>
      </Modal>
    </section>
  );
}
