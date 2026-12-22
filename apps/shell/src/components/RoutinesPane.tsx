/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { localizedLabel, t, type UiLocale } from "../i18n/messages";
import type { Routine } from "../types";
import { FlowSwimlanes } from "./FlowSwimlanes";

interface RoutinesPaneProps {
  routines: Routine[];
  selectedRoutineId: string | null;
  uiLocale: UiLocale;
  selectedStepId?: string | null;
  onSelect: (routine: Routine) => void;
  onRun: (routineId: string) => void;
}

export function triggerLabel(routine: Routine, uiLocale: UiLocale): string {
  const copy = t(uiLocale);
  if (routine.trigger.type === "slack_command") return copy.slack;
  if (routine.trigger.type === "cron") return copy.cron;
  if (routine.trigger.type === "webhook") return copy.webhook;
  return copy.manual;
}

export function runStatusLabel(status: Routine["lastRun"]["status"], uiLocale: UiLocale): string {
  const copy = t(uiLocale);
  if (status === "never") return copy.neverRun;
  if (status === "success") return copy.success;
  if (status === "failed") return copy.failed;
  return copy.running;
}

export function RoutinesPane({
  routines,
  selectedRoutineId,
  selectedStepId,
  uiLocale,
  onSelect,
  onRun,
}: RoutinesPaneProps) {
  const copy = t(uiLocale);
  const selected = routines.find((item) => item.id === selectedRoutineId) ?? null;

  return (
    <div className="routines-pane">
      <p className="muted">{copy.routinesHint}</p>
      <ul className="routine-list">
        {routines.map((routine) => (
          <li key={routine.id} className={routine.id === selectedRoutineId ? "active" : ""}>
            <button type="button" className="routine-row" onClick={() => onSelect(routine)}>
              <strong>{localizedLabel(uiLocale, routine.title, routine.displayLabels)}</strong>
              <span className="routine-badges">
                <em className={`mode-badge ${routine.mode}`}>
                  {routine.mode === "flow" ? copy.flow : copy.textual}
                </em>
                <em className={`trigger-badge ${routine.trigger.type}`}>{triggerLabel(routine, uiLocale)}</em>
                <em className={`status-tag ${routine.lastRun.status}`}>{runStatusLabel(routine.lastRun.status, uiLocale)}</em>
              </span>
            </button>
            <button
              type="button"
              className="ghost run-now"
              onClick={() => onRun(routine.id)}
            >
              {copy.runNow}
            </button>
          </li>
        ))}
      </ul>
      {selected?.mode === "flow" && (
        <section className="card swimlane-board">
          <p className="eyebrow">{copy.swimlanes}</p>
          <FlowSwimlanes routine={selected} uiLocale={uiLocale} selectedStepId={selectedStepId} />
        </section>
      )}
      {selected?.mode === "textual" && selected.textual && (
        <section className="card">
          <p className="eyebrow">{copy.textual}</p>
          <p>{selected.textual.instructions}</p>
        </section>
      )}
    </div>
  );
}
