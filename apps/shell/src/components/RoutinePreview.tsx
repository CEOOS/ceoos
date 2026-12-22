/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { localizedLabel, t, type UiLocale } from "../i18n/messages";
import type { Routine } from "../types";
import { FlowPipeline } from "./FlowPipeline";
import { runStatusLabel, triggerLabel } from "./RoutinesPane";

interface RoutinePreviewProps {
  routine: Routine;
  uiLocale: UiLocale;
  onRun: (routineId: string) => void;
}

export function RoutinePreview({ routine, uiLocale, onRun }: RoutinePreviewProps) {
  const copy = t(uiLocale);
  const title = localizedLabel(uiLocale, routine.title, routine.displayLabels);

  return (
    <aside className="preview">
      <header className="panel-head">
        <div>
          <p className="eyebrow">{copy.routines}</p>
          <h2>{title}</h2>
        </div>
        <span className="live-badge">{copy.liveVault}</span>
      </header>

      <p className="muted">{routine.summary}</p>
      <div className="routine-badges preview-badges">
        <em className={`mode-badge ${routine.mode}`}>{routine.mode === "flow" ? copy.flow : copy.textual}</em>
        <em className={`trigger-badge ${routine.trigger.type}`}>{triggerLabel(routine, uiLocale)}</em>
        <em className={`status-tag ${routine.lastRun.status}`}>{runStatusLabel(routine.lastRun.status, uiLocale)}</em>
      </div>

      <section className="card">
        <p className="eyebrow">{copy.trigger}</p>
        {routine.trigger.cron && (
          <p>
            {routine.trigger.cron.expression} · {routine.trigger.cron.timezone}
          </p>
        )}
        {routine.trigger.webhook && (
          <p>
            {routine.trigger.webhook.source} · {routine.trigger.webhook.event}
          </p>
        )}
        {routine.trigger.slack_command && (
          <p>
            {routine.trigger.slack_command.command}
            {routine.trigger.slack_command.channel ? ` · ${routine.trigger.slack_command.channel}` : ""}
          </p>
        )}
        {routine.trigger.manual && <p>{routine.trigger.manual.label}</p>}
        <p className="muted">
          {copy.lastRun}: {routine.lastRun.at ?? copy.neverRun}
        </p>
        <button type="button" className="cta" onClick={() => onRun(routine.id)}>
          {copy.runNow}
        </button>
      </section>

      {routine.mode === "textual" && routine.textual && (
        <section className="card">
          <p className="eyebrow">{copy.instructions}</p>
          <p>{routine.textual.instructions}</p>
          <p className="eyebrow">{copy.expectedOutputs}</p>
          <ul>
            {routine.textual.expectedOutputs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="eyebrow">{copy.guardrails}</p>
          <ul>
            {routine.textual.guardrails.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {routine.mode === "flow" && (
        <section className="card">
          <p className="eyebrow">{copy.flowPipeline}</p>
          <FlowPipeline routine={routine} uiLocale={uiLocale} />
        </section>
      )}
    </aside>
  );
}
