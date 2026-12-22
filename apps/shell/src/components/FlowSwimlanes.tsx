/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { localizedLabel, t, type UiLocale } from "../i18n/messages";
import type { Routine, RoutineLane, RoutineStepType } from "../types";

const STEP_ICONS: Record<RoutineStepType, string> = {
  cron: "◷",
  webhook: "⇄",
  slack_command: "/",
  manual_card: "▣",
  chat_input: "✎",
  task: "✦",
};

interface FlowSwimlanesProps {
  routine: Routine;
  uiLocale: UiLocale;
  selectedStepId?: string | null;
}

export function FlowSwimlanes({ routine, uiLocale, selectedStepId }: FlowSwimlanesProps) {
  const copy = t(uiLocale);
  const steps = routine.flow?.steps ?? [];
  const lanes = visibleLanes(steps);

  return (
    <div className={`swimlanes lanes-${lanes.length}`} aria-label={copy.swimlanes}>
      {lanes.map((lane, index) => {
        const laneSteps = steps.filter((step) => step.lane === lane);
        return (
          <div key={lane} className="swimlane-wrap">
            <section className={`swimlane ${lane}`}>
              <header className="swimlane-head">
                <span>{index + 1}</span>
                <strong>{laneLabel(lane, uiLocale)}</strong>
              </header>
              <div className="swimlane-cards">
                {laneSteps.map((step) => (
                  <article
                    key={step.id}
                    className={`flow-node ${step.status ?? "idle"} ${selectedStepId === step.id ? "selected" : ""}`}
                  >
                    <span className={`flow-icon ${step.stepType}`} aria-hidden="true">
                      {STEP_ICONS[step.stepType]}
                    </span>
                    <div className="flow-node-body">
                      <div className="flow-node-head">
                        <em className={`step-badge ${step.stepType}`}>{copy[stepTypeKey(step.stepType)]}</em>
                        <em className={`status-tag ${step.status ?? "idle"}`}>{copy[step.status ?? "idle"]}</em>
                      </div>
                      <strong>{localizedLabel(uiLocale, step.name, step.displayLabels)}</strong>
                      {step.assignee && (
                        <p className="assignee-badge">
                          {localizedLabel(uiLocale, step.assignee.label, step.assignee.displayLabels)}
                          {step.assignee.role && step.assignee.role !== step.assignee.label
                            ? ` · ${step.assignee.role}`
                            : ""}
                        </p>
                      )}
                      {step.prompt && (
                        <p className="muted">{localizedLabel(uiLocale, step.prompt, step.promptDisplayLabels)}</p>
                      )}
                      {step.condition && (
                        <p className="muted">{localizedLabel(uiLocale, step.condition, step.conditionDisplayLabels)}</p>
                      )}
                      {step.approvalRequired && <p className="muted">{copy.approvalGate}</p>}
                      {step.webhookDirection && (
                        <p className="muted">{step.webhookDirection === "outbound" ? copy.outbound : copy.inbound}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
            {index < lanes.length - 1 && (
              <div className="swimlane-arrow" aria-hidden="true">
                →
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function visibleLanes(steps: NonNullable<Routine["flow"]>["steps"]): RoutineLane[] {
  const lanes: RoutineLane[] = ["inputs", "internal_tasks"];
  if (steps.some((step) => step.lane === "team")) lanes.push("team");
  lanes.push("outputs");
  return lanes;
}

function laneLabel(lane: RoutineLane, uiLocale: UiLocale): string {
  const copy = t(uiLocale);
  if (lane === "inputs") return copy.laneInputs;
  if (lane === "internal_tasks") return copy.laneInternal;
  if (lane === "team") return copy.laneTeam;
  return copy.laneOutputs;
}

function stepTypeKey(
  type: RoutineStepType,
): "cron" | "webhook" | "slack" | "manualCard" | "chatInput" | "task" {
  if (type === "manual_card") return "manualCard";
  if (type === "chat_input") return "chatInput";
  if (type === "slack_command") return "slack";
  return type;
}
