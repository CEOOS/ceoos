/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { localizedLabel, t, type UiLocale } from "../i18n/messages";
import type { InboxItem } from "../types";

interface InboxItemCardProps {
  item: InboxItem;
  uiLocale: UiLocale;
}

export function InboxItemCard({ item, uiLocale }: InboxItemCardProps) {
  const copy = t(uiLocale);
  return (
    <>
      <strong>{localizedLabel(uiLocale, item.title, item.displayLabels)}</strong>
      <span>{item.detail}</span>
      <span className="inbox-meta">
        {item.kind === "team_task" && <em className="status-tag pending">{copy.teamTask}</em>}
        {item.kind === "routine_run" && <em className="status-tag">{copy.routineRun}</em>}
        {item.runStatus && (
          <em className={`status-tag ${item.runStatus}`}>{item.runStatus === "running" ? copy.running : copy.completed}</em>
        )}
        {item.assignee && (
          <em className="assignee-badge">
            {localizedLabel(uiLocale, item.assignee.label, item.assignee.displayLabels)}
            {item.assignee.role && item.assignee.role !== item.assignee.label ? ` · ${item.assignee.role}` : ""}
          </em>
        )}
        {item.at && (
          <em className="status-tag">
            {new Intl.DateTimeFormat(uiLocale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.at))}
          </em>
        )}
        <em className={`status-tag ${item.status}`}>{copy[item.status]}</em>
        <em className={`status-tag ${item.priority}`}>{copy[item.priority]}</em>
      </span>
    </>
  );
}
