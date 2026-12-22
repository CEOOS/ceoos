/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import type { Artifact, ChangeCard, InboxItem, Manifest, Role } from "../types";
import { canAssign, canMutateOs } from "../rbac/roles";
import { localizedLabel, t, type UiLocale } from "../i18n/messages";

interface PreviewPaneProps {
  artifact: Artifact | null;
  manifest: Manifest;
  role: Role;
  uiLocale: UiLocale;
  inboxItem?: InboxItem | null;
  changeCard: ChangeCard | null;
  onAssign: (assignment: { verticalId?: string | null; folderId?: string | null }) => void;
  onApply: () => void;
  onRollback: () => void;
}

function money(value: number, currency = "EUR", locale = "en"): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(
    value,
  );
}

type PnlRow = {
  label: string;
  amount: number;
  code?: string;
  nativeLabel?: string;
  displayLabels?: Record<string, string>;
};

function AreaChart({ series }: { series: number[] }) {
  const width = 320;
  const height = 92;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = Math.max(max - min, 1);
  const points = series.map((value, index) => {
    const x = (index / Math.max(series.length - 1, 1)) * width;
    const y = height - ((value - min) / span) * (height - 12) - 6;
    return `${x},${y}`;
  });
  const area = `0,${height} ${points.join(" ")} ${width},${height}`;
  return (
    <svg className="spark" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Cash series">
      <polygon points={area} className="spark-fill" />
      <polyline points={points.join(" ")} className="spark-line" />
    </svg>
  );
}

function Radar({ axes }: { axes: { label: string; score: number }[] }) {
  return (
    <div className="radar">
      {axes.map((axis) => (
        <div key={axis.label} className="radar-row">
          <span>{axis.label}</span>
          <div className="radar-track">
            <div className="radar-fill" style={{ width: `${axis.score}%` }} />
          </div>
          <strong>{axis.score}</strong>
        </div>
      ))}
    </div>
  );
}

export function PreviewPane({
  artifact,
  manifest,
  role,
  uiLocale,
  inboxItem,
  changeCard,
  onAssign,
  onApply,
  onRollback,
}: PreviewPaneProps) {
  const copy = t(uiLocale);
  const currency = String(artifact?.payload?.currency ?? manifest.currency ?? "EUR");

  if (!artifact) {
    return (
      <aside className="preview">
        <header className="panel-head">
          <h2>{copy.preview}</h2>
        </header>
        <p className="muted">Select an Artifact from the Vault tree.</p>
      </aside>
    );
  }

  const payload = artifact.payload ?? {};
  const title = localizedLabel(uiLocale, artifact.title, artifact.displayLabels);

  return (
    <aside className="preview">
      <header className="panel-head">
        <div>
          <p className="eyebrow">{copy.preview}</p>
          <h2>{title}</h2>
        </div>
        <span className="live-badge">{copy.liveVault}</span>
      </header>

      {inboxItem && (
        <section className="card inbox-detail">
          <p className="eyebrow">{copy.inboxDetails}</p>
          <strong>{localizedLabel(uiLocale, inboxItem.title, inboxItem.displayLabels)}</strong>
          <p className="muted">{inboxItem.detail}</p>
          <span className="inbox-meta">
            <em className={`status-tag ${inboxItem.status}`}>{copy[inboxItem.status]}</em>
            <em className={`status-tag ${inboxItem.priority}`}>{copy[inboxItem.priority]}</em>
          </span>
        </section>
      )}

      <p className="muted">{artifact.summary}</p>

      {artifact.kind === "cash-flow-bridge" && (
        <section className="card">
          <div className="metric-row">
            <div>
              <span className="muted">Opening</span>
              <strong>{money(Number(payload.opening ?? 0), currency, uiLocale)}</strong>
            </div>
            <div>
              <span className="muted">Closing</span>
              <strong>{money(Number(payload.closing ?? 0), currency, uiLocale)}</strong>
            </div>
          </div>
          <AreaChart series={(payload.series as number[]) ?? []} />
          <ul className="steps">
            {((payload.steps as { label: string; amount: number }[]) ?? []).map((step) => (
              <li key={step.label}>
                <span>{step.label}</span>
                <span>{money(step.amount, currency, uiLocale)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {artifact.kind === "monthly-pnl" && (
        <section className="card">
          <table>
            <tbody>
              {((payload.rows as PnlRow[]) ?? []).map((row) => (
                <tr key={row.code ?? row.label}>
                  <td>{localizedLabel(uiLocale, row.label, row.displayLabels, row.nativeLabel)}</td>
                  <td>{money(row.amount, currency, uiLocale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {artifact.kind === "cpb-radar" && (
        <section className="card">
          <Radar axes={(payload.axes as { label: string; score: number }[]) ?? []} />
          <p className="muted">{String(payload.note ?? "")}</p>
        </section>
      )}

      {artifact.kind === "vat-audit" && (
        <section className="card">
          <ul className="checks">
            {((payload.checks as { id: string; label: string; result: string }[]) ?? []).map((check) => (
              <li key={check.id}>
                <span>{check.label}</span>
                <em className={check.result === "pass" ? "ok" : "warn"}>{check.result}</em>
              </li>
            ))}
          </ul>
        </section>
      )}

      {artifact.kind === "disclosure-ledger" && (
        <section className="card">
          {((payload.entries as { investor: string; date: string; version: string; pack: string; state: string; confidentiality: string }[]) ?? []).map(
            (entry) => (
              <article key={`${entry.investor}-${entry.version}-${entry.pack}`} className="doc disclosure-row">
                <strong>{entry.investor}</strong>
                <p>
                  {entry.pack} · {entry.version}
                </p>
                <p className="muted">
                  {entry.date} · {entry.confidentiality}
                </p>
                <em className={`status-tag ${entry.state === "shared" ? "done" : "pending"}`}>{entry.state}</em>
              </article>
            ),
          )}
        </section>
      )}

      {artifact.kind === "round-pack" && (
        <section className="card">
          <p className="eyebrow">{String(payload.round ?? "Round pack")}</p>
          <ul className="checks">
            {((payload.readiness as { id: string; label: string; result: string }[]) ?? []).map((item) => (
              <li key={item.id}>
                <span>{item.label}</span>
                <em className={item.result === "ready" ? "ok" : "warn"}>{item.result}</em>
              </li>
            ))}
          </ul>
          <p className="muted">Intra-Vault bridges only: Finance and Legal artifacts stay inside this Vault.</p>
        </section>
      )}

      {artifact.kind === "investor-memo" && (
        <section className="card">
          <ul className="checks">
            {((payload.highlights as { id: string; label: string; value: string }[]) ?? []).map((item) => (
              <li key={item.id}>
                <span>{item.label}</span>
                <em className="ok">{item.value}</em>
              </li>
            ))}
          </ul>
          {((payload.memos as { id: string; title: string; excerpt: string }[]) ?? []).map((memo) => (
            <article key={memo.id} className="doc">
              <strong>{memo.title}</strong>
              <p className="muted">{memo.excerpt}</p>
            </article>
          ))}
        </section>
      )}

      {artifact.kind === "inbound-requests" && (
        <section className="card">
          {((payload.requests as { id: string; investor: string; highlight: string; nda: string; followUp: string }[]) ?? []).map(
            (request) => (
              <article key={request.id} className="doc">
                <strong>{request.investor}</strong>
                <p>{request.highlight}</p>
                <p className="muted">NDA: {request.nda}</p>
                <p className="muted">{request.followUp}</p>
              </article>
            ),
          )}
        </section>
      )}

      {artifact.kind === "social-editorial" && (
        <section className="card">
          <ul className="checks">
            {((payload.channels as { id: string; name: string; reach: string; engagement: string }[]) ?? []).map((channel) => (
              <li key={channel.id}>
                <span>{channel.name}</span>
                <em className="ok">
                  {channel.reach} · {channel.engagement}
                </em>
              </li>
            ))}
          </ul>
          {((payload.calendar as { date: string; title: string; channel: string }[]) ?? []).map((item) => (
            <article key={`${item.date}-${item.title}`} className="doc">
              <strong>{item.title}</strong>
              <p className="muted">
                {item.date} · {item.channel}
              </p>
            </article>
          ))}
        </section>
      )}

      {artifact.kind === "creator-monetization" && (
        <section className="card">
          <ul className="checks">
            {((payload.streams as { id: string; label: string; value: string }[]) ?? []).map((item) => (
              <li key={item.id}>
                <span>{item.label}</span>
                <em className="ok">{item.value}</em>
              </li>
            ))}
          </ul>
          <p className="muted">Intra-Vault bridge: Finance cash artifacts stay inside this Vault.</p>
        </section>
      )}

      {artifact.kind === "adv-campaigns" && (
        <section className="card">
          {((payload.campaigns as { id: string; network: string; budget: string; spend: string; cac: string; roas: string }[]) ?? []).map(
            (campaign) => (
              <article key={campaign.id} className="doc">
                <strong>{campaign.network}</strong>
                <p className="muted">
                  Budget {campaign.budget} · Spend {campaign.spend}
                </p>
                <p className="muted">
                  CAC {campaign.cac} · ROAS {campaign.roas}
                </p>
              </article>
            ),
          )}
        </section>
      )}

      {artifact.kind === "media-kit" && (
        <section className="card">
          <ul className="checks">
            {((payload.rateCard as { id: string; label: string; rate: string }[]) ?? []).map((item) => (
              <li key={item.id}>
                <span>{item.label}</span>
                <em className="ok">{item.rate}</em>
              </li>
            ))}
          </ul>
          {((payload.deliverables as { id: string; sponsor: string; status: string }[]) ?? []).map((item) => (
            <article key={item.id} className="doc">
              <strong>{item.sponsor}</strong>
              <p className="muted">{item.status}</p>
            </article>
          ))}
        </section>
      )}

      {artifact.kind === "online-sales" && (
        <section className="card">
          <ul className="checks">
            {((payload.kpis as { id: string; label: string; value: string }[]) ?? []).map((item) => (
              <li key={item.id}>
                <span>{item.label}</span>
                <em className="ok">{item.value}</em>
              </li>
            ))}
          </ul>
          {((payload.channels as { id: string; name: string; orders: number; revenue: string }[]) ?? []).map((channel) => (
            <article key={channel.id} className="doc">
              <strong>{channel.name}</strong>
              <p className="muted">
                {channel.orders} orders · {channel.revenue}
              </p>
            </article>
          ))}
          <p className="muted">Intra-Vault bridge: Finance P&L stays inside this Vault.</p>
        </section>
      )}

      {artifact.kind === "b2b-pipeline" && (
        <section className="card">
          <p className="eyebrow">{String(payload.forecast ?? "")}</p>
          {((payload.deals as { id: string; account: string; stage: string; amount: string; weight: string }[]) ?? []).map((deal) => (
            <article key={deal.id} className="doc">
              <strong>{deal.account}</strong>
              <p className="muted">
                {deal.stage} · {deal.amount} · {deal.weight}
              </p>
            </article>
          ))}
          {((payload.renewals as { id: string; account: string; date: string; status: string }[]) ?? []).map((renewal) => (
            <article key={renewal.id} className="doc">
              <strong>{renewal.account}</strong>
              <p className="muted">
                Renewal {renewal.date} · {renewal.status}
              </p>
            </article>
          ))}
        </section>
      )}

      {(artifact.kind === "document" || artifact.kind === "note") && (
        <section className="card doc">
          <p>{String(payload.excerpt ?? payload.note ?? "Synthetic document preview.")}</p>
        </section>
      )}

      {artifact.kind === "change-card" && changeCard && (
        <section className="card">
          <p className="eyebrow">Change Card · {changeCard.status}</p>
          <h3>{changeCard.title}</h3>
          <p className="muted">{changeCard.rationale}</p>
          <div className="diff">
            {changeCard.diff.map((hunk) => (
              <div key={hunk.path} className="diff-hunk">
                <code>{hunk.path}</code>
                <div className="diff-before">- {hunk.before}</div>
                <div className="diff-after">+ {hunk.after}</div>
              </div>
            ))}
          </div>
          <p className="muted">
            Rollback snapshot: {changeCard.rollback.snapshotPath} ({changeCard.rollback.uiVersion})
          </p>
          <div className="row-actions">
            <button type="button" disabled={!canMutateOs(role) || changeCard.status === "applied"} onClick={onApply}>
              Apply Change Card
            </button>
            <button
              type="button"
              className="ghost"
              disabled={!canMutateOs(role) || changeCard.status !== "applied"}
              onClick={onRollback}
            >
              1-click rollback
            </button>
          </div>
          {!canMutateOs(role) && (
            <p className="muted">Only Owner can apply or roll back `/_OS/` Change Cards. Current role: {role}.</p>
          )}
        </section>
      )}

      <section className="card assign">
        <p className="eyebrow">{copy.assign}</p>
        <label>
          {copy.vertical}
          <select
            disabled={!canAssign(role)}
            value={artifact.verticalId ?? ""}
            onChange={(event) =>
              onAssign({
                verticalId: event.target.value || null,
                folderId: artifact.folderId ?? null,
              })
            }
          >
            <option value="">None</option>
            {manifest.verticals.map((vertical) => (
              <option key={vertical.id} value={vertical.id}>
                {vertical.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {copy.folder}
          <select
            disabled={!canAssign(role)}
            value={artifact.folderId ?? ""}
            onChange={(event) =>
              onAssign({
                verticalId: artifact.verticalId ?? null,
                folderId: event.target.value || null,
              })
            }
          >
            <option value="">None</option>
            {manifest.folders.map((folder) => (
              <option key={folder.id} value={folder.id}>
                {folder.name}
              </option>
            ))}
          </select>
        </label>
      </section>
    </aside>
  );
}
