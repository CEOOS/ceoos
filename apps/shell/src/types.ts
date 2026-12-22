/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
export type EntityKind = "business" | "family" | "personal";
export type Role = "Owner" | "Admin" | "User" | "Viewer";
export type ArtifactKind =
  | "cash-flow-bridge"
  | "monthly-pnl"
  | "cpb-radar"
  | "vat-audit"
  | "document"
  | "change-card"
  | "note"
  | "disclosure-ledger"
  | "round-pack"
  | "investor-memo"
  | "inbound-requests"
  | "social-editorial"
  | "creator-monetization"
  | "adv-campaigns"
  | "media-kit"
  | "online-sales"
  | "b2b-pipeline";

export interface Manifest {
  schemaVersion: "0";
  entity: { id: string; displayName: string; kind: EntityKind };
  vault: { id: string; adapter: "google-drive" | "s3" | "local"; isolation: "air-gapped" };
  steward: { botId: string; scope: "single-entity" };
  uiVersion: string;
  themeId?: string;
  jurisdiction?: string;
  legalForm?: string;
  accountingStandard?: string;
  currency?: string;
  fiscalYear?: { startMonth: number; endMonth: number };
  jurisdictionPackId?: string;
  displayLabels?: Record<string, string>;
  verticals: { id: string; name: string; blueprintId?: string }[];
  folders: { id: string; name: string }[];
}

export interface Artifact {
  schemaVersion: "0";
  id: string;
  title: string;
  kind: ArtifactKind;
  status: "live" | "draft" | "archived";
  verticalId?: string | null;
  folderId?: string | null;
  summary?: string;
  displayLabels?: Record<string, string>;
  payload?: Record<string, unknown>;
}

export interface ChangeCard {
  schemaVersion: "0";
  id: string;
  title: string;
  authorRole: "Owner";
  status: "draft" | "preview" | "applied" | "rolled_back";
  rationale: string;
  targetPaths: string[];
  diff: { path: string; before: string; after: string }[];
  rollback: { uiVersion: string; snapshotPath: string };
}

export type InboxStatus = "unread" | "pending" | "done";
export type InboxPriority = "high" | "medium" | "low";

export interface InboxItem {
  id: string;
  title: string;
  detail: string;
  artifactId?: string;
  status: InboxStatus;
  priority: InboxPriority;
  displayLabels?: Record<string, string>;
}

export interface PulseFact {
  id: string;
  label: string;
  value: string;
  displayLabels?: Record<string, string>;
  displayValues?: Record<string, string>;
}

export interface PulseEvent {
  id: string;
  title: string;
  at: string;
  kind: "recent" | "upcoming";
  status: "done" | "due" | "scheduled";
  displayLabels?: Record<string, string>;
}

export interface PulseSnapshot {
  facts: PulseFact[];
  events: PulseEvent[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "steward";
  text: string;
}

export interface VaultSummary {
  vaultId: string;
  entityName: string;
  kind: EntityKind;
}

export interface TreeGroup {
  id: string;
  name: string;
  kind: "vertical" | "folder" | "unassigned";
  artifacts: Artifact[];
}

export interface ThemeMeta {
  id: string;
  name: string;
  css: string;
}
