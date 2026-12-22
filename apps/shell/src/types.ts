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

export type InboxKind = "artifact" | "team_task" | "routine_run";
export type RoutineNoticeStatus = "running" | "completed";

export interface InboxItem {
  id: string;
  title: string;
  detail: string;
  artifactId?: string;
  status: InboxStatus;
  priority: InboxPriority;
  displayLabels?: Record<string, string>;
  kind?: InboxKind;
  routineId?: string;
  routineStepId?: string;
  runStatus?: RoutineNoticeStatus;
  at?: string;
  assignee?: {
    label: string;
    role?: string;
    displayLabels?: Record<string, string>;
  };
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

export type RoutineMode = "textual" | "flow";
export type RoutineTriggerType = "cron" | "webhook" | "slack_command" | "manual";
export type RoutineRunStatus = "never" | "success" | "failed" | "running";
export type RoutineStepType = "manual_card" | "chat_input" | "webhook" | "cron" | "slack_command" | "task";
export type RoutineLane = "inputs" | "internal_tasks" | "team" | "outputs";
export type RoutineStepStatus = "idle" | "waiting" | "running" | "success" | "failed" | "skipped";
export type RoutineApprovalGate = "owner_change_card" | "team_signoff" | "none";
export type RoutineAuditTrail = "hash_chained" | "standard";

export type RoutinePiiProtection = "strict_redact" | "vault_only_no_external" | "standard";
export type RoutineFactGrounding = "vault_citations_required" | "best_effort";

export interface RoutineProcessHarness {
  singleVaultLock: true;
  schemaValidation: "strict";
  approvalGate: RoutineApprovalGate;
  dryRunPreview: boolean;
  auditTrail: RoutineAuditTrail;
}

export interface RoutineContentHarness {
  piiProtection: RoutinePiiProtection;
  zeroDataLeakPolicy: true;
  brandVoiceProfile: string;
  factGrounding: RoutineFactGrounding;
}

export interface RoutineHarness {
  processHarness: RoutineProcessHarness;
  contentHarness: RoutineContentHarness;
}

export type RoutineTaskKind =
  | "data_processing"
  | "statutory_reconciliation"
  | "email_draft"
  | "email_send"
  | "artifact_generation"
  | "slack_notification"
  | "system";

export interface Routine {
  schemaVersion: "0";
  id: string;
  title: string;
  mode: RoutineMode;
  vaultScope: "intra-vault";
  summary?: string;
  displayLabels?: Record<string, string>;
  summaryDisplayLabels?: Record<string, string>;
  outputArtifactId?: string;
  harness: RoutineHarness;
  trigger: {
    type: RoutineTriggerType;
    cron?: { expression: string; timezone: string };
    webhook?: { source: string; event: string };
    slack_command?: { command: string; channel?: string };
    manual?: { label: string };
  };
  textual?: {
    instructions: string;
    expectedOutputs: string[];
    guardrails: string[];
  };
  flow?: {
    steps: {
      id: string;
      name: string;
      stepType: RoutineStepType;
      lane: RoutineLane;
      inputs: string[];
      outputs: string[];
      status?: RoutineStepStatus;
      prompt?: string;
      approvalRequired?: boolean;
      webhookDirection?: "inbound" | "outbound";
      taskKind?: RoutineTaskKind;
      condition?: string;
      displayLabels?: Record<string, string>;
      promptDisplayLabels?: Record<string, string>;
      conditionDisplayLabels?: Record<string, string>;
      assignee?: {
        label: string;
        role?: string;
        displayLabels?: Record<string, string>;
      };
    }[];
    edges: { from: string; to: string; when?: string }[];
  };
  lastRun: { status: RoutineRunStatus; at?: string };
}
