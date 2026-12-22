/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { t, type UiLocale } from "../i18n/messages";
import type { Routine, RoutineStepType } from "../types";

const STEP_ICONS: Record<RoutineStepType, string> = {
  cron: "◷",
  webhook: "⇄",
  manual_card: "▣",
  chat_input: "✎",
  task: "✦",
};

interface FlowPipelineProps {
  routine: Routine;
  uiLocale: UiLocale;
}

export function FlowPipeline({ routine, uiLocale }: FlowPipelineProps) {
  const copy = t(uiLocale);
  const steps = routine.flow?.steps ?? [];
  const edges = routine.flow?.edges ?? [];

  return (
    <ol className="flow-pipeline" aria-label={copy.flowPipeline}>
      {steps.map((step, index) => {
        const outgoing = edges.filter((edge) => edge.from === step.id);
        const next = steps[index + 1];
        return (
          <li key={step.id} className="flow-node-wrap">
            <article className={`flow-node ${step.status ?? "idle"}`}>
              <span className={`flow-icon ${step.type}`} aria-hidden="true">
                {STEP_ICONS[step.type]}
              </span>
              <div className="flow-node-body">
                <div className="flow-node-head">
                  <em className={`step-badge ${step.type}`}>{copy[stepTypeKey(step.type)]}</em>
                  <em className={`status-tag ${step.status ?? "idle"}`}>{copy[step.status ?? "idle"]}</em>
                </div>
                <strong>{step.name}</strong>
                {step.prompt && <p className="muted">{step.prompt}</p>}
                {step.condition && <p className="muted">{step.condition}</p>}
                {step.approvalRequired && <p className="muted">{copy.approvalGate}</p>}
                {step.webhookDirection && <p className="muted">{step.webhookDirection}</p>}
              </div>
            </article>
            {next && (
              <div className="flow-connector" aria-hidden="true">
                <span />
                {outgoing[0]?.when && <em>{outgoing[0].when}</em>}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function stepTypeKey(type: RoutineStepType): "cron" | "webhook" | "manualCard" | "chatInput" | "task" {
  if (type === "manual_card") return "manualCard";
  if (type === "chat_input") return "chatInput";
  return type;
}
