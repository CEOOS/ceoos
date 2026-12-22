/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { useMemo, useState } from "react";
import { localizedLabel, t, type UiLocale } from "../i18n/messages";
import type { InboxItem, InboxPriority, InboxStatus, PulseSnapshot } from "../types";

interface PulsePaneProps {
  pulse: PulseSnapshot | null;
  inbox: InboxItem[];
  uiLocale: UiLocale;
  selectedInboxId: string | null;
  onSelectInbox: (item: InboxItem) => void;
  onDiscuss: (item: InboxItem) => void;
}

function formatWhen(iso: string, locale: UiLocale): string {
  const date = new Date(iso);
  const formatted = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
  const deltaDays = Math.round((date.getTime() - Date.now()) / 86_400_000);
  const relative = new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(deltaDays, "day");
  return `${formatted} · ${relative}`;
}

export function PulsePane({
  pulse,
  inbox,
  uiLocale,
  selectedInboxId,
  onSelectInbox,
  onDiscuss,
}: PulsePaneProps) {
  const copy = t(uiLocale);
  const [statusFilter, setStatusFilter] = useState<"all" | InboxStatus>("all");
  const [priorityFilter, setPriorityFilter] = useState<"all" | InboxPriority>("all");

  const filtered = useMemo(
    () =>
      inbox.filter((item) => {
        if (statusFilter !== "all" && item.status !== statusFilter) return false;
        if (priorityFilter !== "all" && item.priority !== priorityFilter) return false;
        return true;
      }),
    [inbox, statusFilter, priorityFilter],
  );

  const events = [...(pulse?.events ?? [])].sort((a, b) => a.at.localeCompare(b.at));

  return (
    <div className="pulse">
      <section>
        <p className="eyebrow">{copy.keyFacts}</p>
        <div className="fact-grid">
          {(pulse?.facts ?? []).map((fact) => (
            <article key={fact.id} className="card fact-card">
              <span className="muted">{localizedLabel(uiLocale, fact.label, fact.displayLabels)}</span>
              <strong>{localizedLabel(uiLocale, fact.value, fact.displayValues)}</strong>
            </article>
          ))}
        </div>
      </section>

      <section>
        <p className="eyebrow">{copy.events}</p>
        <ol className="event-feed">
          {events.map((event) => (
            <li key={event.id} className="card event-card">
              <div>
                <strong>{localizedLabel(uiLocale, event.title, event.displayLabels)}</strong>
                <span className="muted">{formatWhen(event.at, uiLocale)}</span>
              </div>
              <em className={`status-tag ${event.status}`}>{copy[event.status]}</em>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <div className="pulse-inbox-head">
          <p className="eyebrow">{copy.fullInbox}</p>
          <div className="pulse-filters">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as "all" | InboxStatus)}
              aria-label={copy.status}
            >
              <option value="all">{copy.all}</option>
              <option value="unread">{copy.unread}</option>
              <option value="pending">{copy.pending}</option>
              <option value="done">{copy.done}</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value as "all" | InboxPriority)}
              aria-label={copy.priority}
            >
              <option value="all">{copy.all}</option>
              <option value="high">{copy.high}</option>
              <option value="medium">{copy.medium}</option>
              <option value="low">{copy.low}</option>
            </select>
          </div>
        </div>
        <ul className="inbox pulse-inbox">
          {filtered.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={selectedInboxId === item.id ? "active" : ""}
                onClick={() => onSelectInbox(item)}
              >
                <strong>{localizedLabel(uiLocale, item.title, item.displayLabels)}</strong>
                <span>{item.detail}</span>
                <span className="inbox-meta">
                  <em className={`status-tag ${item.status}`}>{copy[item.status]}</em>
                  <em className={`status-tag ${item.priority}`}>{copy[item.priority]}</em>
                </span>
              </button>
              <button type="button" className="ghost discuss" onClick={() => onDiscuss(item)}>
                {copy.discussInChat}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
