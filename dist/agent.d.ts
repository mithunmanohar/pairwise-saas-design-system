import * as React from "react";
import type { AgentPlanProps, ToolCallProps, ApprovalCardProps } from "./types";
export declare function AgentPlan({ steps, title, status, agent, actions }: AgentPlanProps): React.JSX.Element;
export declare function ToolCall({ name, title, state, risk, duration, input, output, outputTitle, error, defaultOpen }: ToolCallProps): React.JSX.Element;
export declare function ApprovalCard({ title, risk, children, requestedBy, facts, diff, diffTitle, reversible, undo, expires, state, decidedBy, onDecision, busy, disabledReason }: ApprovalCardProps): React.JSX.Element;
//# sourceMappingURL=agent.d.ts.map