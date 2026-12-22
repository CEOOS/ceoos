/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { localizedLabel, t, type UiLocale } from "../i18n/messages";
import type { InboxItem, Routine } from "../types";
import { InboxItemCard } from "./InboxItemCard";
import { FlowSwimlanes } from "./FlowSwimlanes";
import { runStatusLabel, triggerLabel } from "./RoutinesPane";

interface RoutinePreviewProps {
  routine: Routine;
  uiLocale: UiLocale;
  inboxItem?: InboxItem | null;
  selectedStepId?: string | null;
  onRun: (routineId: string) => void;
}

export function RoutinePreview({ routine, uiLocale, inboxItem, selectedStepId, onRun }: RoutinePreviewProps) {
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

      {inboxItem && (
        <section className="card inbox-detail">
          <p className="eyebrow">{copy.inboxDetails}</p>
          <InboxItemCard item={inboxItem} uiLocale={uiLocale} />
        </section>
      )}

      <p className="muted">{localizedLabel(uiLocale, routine.summary ?? "", routine.summaryDisplayLabels)}</p>
      <div className="routine-badges preview-badges">
        <em className={`mode-badge ${routine.mode}`}>{routine.mode === "flow" ? copy.flow : copy.textual}</em>
        <em className={`trigger-badge ${routine.trigger.type}`}>{triggerLabel(routine, uiLocale)}</em>
        <em className={`status-tag ${routine.lastRun.status}`}>{runStatusLabel(routine.lastRun.status, uiLocale)}</em>
        <em className="mode-badge harness-badge">{copy.executionHarness}</em>
      </div>

      <section className="card harness-card">
        <p className="eyebrow">{copy.executionHarness}</p>
        <div className="harness-grid">
          <section className="harness-block">
            <p className="eyebrow">{copy.processHarness}</p>
            <ul className="harness-list">
              <li>
                <span>{copy.singleVaultLock}</span>
                <strong>{routine.harness.processHarness.singleVaultLock ? copy.enabled : copy.disabled}</strong>
              </li>
              <li>
                <span>{copy.schemaValidation}</span>
                <strong>{routine.harness.processHarness.schemaValidation}</strong>
              </li>
              <li>
                <span>{copy.approvalGatePolicy}</span>
                <strong>{approvalGateLabel(routine.harness.processHarness.approvalGate, uiLocale)}</strong>
              </li>
              <li>
                <span>{copy.dryRunPreview}</span>
                <strong>{routine.harness.processHarness.dryRunPreview ? copy.enabled : copy.disabled}</strong>
              </li>
              <li>
                <span>{copy.auditTrail}</span>
                <strong>
                  {routine.harness.processHarness.auditTrail === "hash_chained" ? copy.hashChained : copy.standard}
                </strong>
              </li>
            </ul>
          </section>
          <section className="harness-block">
            <p className="eyebrow">{copy.contentHarness}</p>
            <ul className="harness-list">
              <li>
                <span>{copy.piiProtection}</span>
                <strong>{piiLabel(routine.harness.contentHarness.piiProtection, uiLocale)}</strong>
              </li>
              <li>
                <span>{copy.zeroDataLeakPolicy}</span>
                <strong>{routine.harness.contentHarness.zeroDataLeakPolicy ? copy.enabled : copy.disabled}</strong>
              </li>
              <li>
                <span>{copy.brandVoiceProfile}</span>
                <strong>{routine.harness.contentHarness.brandVoiceProfile}</strong>
              </li>
              <li>
                <span>{copy.factGrounding}</span>
                <strong>
                  {routine.harness.contentHarness.factGrounding === "vault_citations_required"
                    ? copy.vaultCitationsRequired
                    : copy.bestEffort}
                </strong>
              </li>
            </ul>
          </section>
        </div>
      </section>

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
          {copy.lastRun}:{" "}
          {routine.lastRun.at
            ? new Intl.DateTimeFormat(uiLocale, { dateStyle: "medium", timeStyle: "short" }).format(
                new Date(routine.lastRun.at),
              )
            : copy.neverRun}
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
          <p className="eyebrow">{copy.swimlanes}</p>
          <FlowSwimlanes routine={routine} uiLocale={uiLocale} selectedStepId={selectedStepId} />
        </section>
      )}
    </aside>
  );
}

function approvalGateLabel(
  gate: Routine["harness"]["processHarness"]["approvalGate"],
  uiLocale: UiLocale,
): string {
  const copy = t(uiLocale);
  if (gate === "owner_change_card") return copy.ownerChangeCard;
  if (gate === "team_signoff") return copy.teamSignoff;
  return copy.none;
}

function piiLabel(
  value: Routine["harness"]["contentHarness"]["piiProtection"],
  uiLocale: UiLocale,
): string {
  const copy = t(uiLocale);
  if (value === "strict_redact") return copy.strictRedact;
  if (value === "vault_only_no_external") return copy.vaultOnlyNoExternal;
  return copy.standard;
}
