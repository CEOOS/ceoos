/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import businessManifest from "@examples/demo-vault/_OS/manifest.json";
import businessSnapshot from "@examples/demo-vault/_OS/ui_versions/v1/manifest.json";
import businessChangeCard from "@examples/demo-vault/_OS/ui_versions/change-card.json";
import cashFlow from "@examples/demo-vault/_OS/artifacts/cash-flow-bridge.json";
import monthlyPnl from "@examples/demo-vault/_OS/artifacts/monthly-pnl.json";
import cpbRadar from "@examples/demo-vault/_OS/artifacts/cpb-radar.json";
import vatAudit from "@examples/demo-vault/_OS/artifacts/vat-audit.json";
import legalMemo from "@examples/demo-vault/_OS/artifacts/legal-memo.json";
import unassignedReceipts from "@examples/demo-vault/_OS/artifacts/unassigned-receipts.json";
import osChangeCard from "@examples/demo-vault/_OS/artifacts/os-change-card.json";
import personalManifest from "@examples/demo-personal-vault/_OS/manifest.json";
import householdCash from "@examples/demo-personal-vault/_OS/artifacts/household-cash.json";
import readingNotes from "@examples/demo-personal-vault/_OS/artifacts/reading-notes.json";
import franceManifest from "@examples/demo-france-vault/_OS/manifest.json";
import franceSnapshot from "@examples/demo-france-vault/_OS/ui_versions/v1/manifest.json";
import francePnl from "@examples/demo-france-vault/_OS/artifacts/monthly-pnl.json";
import franceCash from "@examples/demo-france-vault/_OS/artifacts/cash-flow-bridge.json";
import type { Artifact, ChangeCard, ChatMessage, InboxItem, Manifest, VaultSummary } from "../types";

export interface VaultSeed {
  summary: VaultSummary;
  manifest: Manifest;
  snapshot: Manifest;
  artifacts: Artifact[];
  changeCard: ChangeCard | null;
  inbox: InboxItem[];
  chat: ChatMessage[];
}

function clone<T>(value: T): T {
  return structuredClone(value);
}

export const VAULT_SEEDS: VaultSeed[] = [
  {
    summary: {
      vaultId: "demo-business-vault",
      entityName: "Acme Italia S.r.l.",
      kind: "business",
    },
    manifest: clone(businessManifest as Manifest),
    snapshot: clone(businessSnapshot as Manifest),
    artifacts: clone([
      cashFlow,
      monthlyPnl,
      cpbRadar,
      vatAudit,
      legalMemo,
      unassignedReceipts,
      osChangeCard,
    ] as Artifact[]),
    changeCard: clone(businessChangeCard as ChangeCard),
    inbox: [
      {
        id: "inbox-receipts",
        title: "Assign Unassigned Receipts Pack",
        detail: "Synthetic receipts are waiting for a Vertical or Folder.",
        artifactId: "unassigned-receipts",
      },
      {
        id: "inbox-vat",
        title: "VAT Audit has a review check",
        detail: "Period cut-off is marked review in the demo checklist.",
        artifactId: "vat-audit",
      },
    ],
    chat: [
      {
        id: "b1",
        role: "steward",
        text: "Steward for Acme Italia S.r.l. is bound to this Business Vault only. Ask about Cash Flow Bridge, P&L, CPB Radar, or VAT Audit.",
      },
    ],
  },
  {
    summary: {
      vaultId: "demo-personal-vault",
      entityName: "Demo Personal Vault",
      kind: "personal",
    },
    manifest: clone(personalManifest as Manifest),
    snapshot: clone(personalManifest as Manifest),
    artifacts: clone([householdCash, readingNotes] as Artifact[]),
    changeCard: null,
    inbox: [
      {
        id: "inbox-household",
        title: "Household Cash Snapshot updated",
        detail: "Fictional personal figures refreshed inside this Vault only.",
        artifactId: "household-cash",
      },
    ],
    chat: [
      {
        id: "p1",
        role: "steward",
        text: "Steward for Demo Personal Vault is isolated. Business Artifacts from Acme Italia S.r.l. are not available here.",
      },
    ],
  },
  {
    summary: {
      vaultId: "demo-france-vault",
      entityName: "Demo Atelier SAS",
      kind: "business",
    },
    manifest: clone(franceManifest as Manifest),
    snapshot: clone(franceSnapshot as Manifest),
    artifacts: clone([franceCash, francePnl] as Artifact[]),
    changeCard: null,
    inbox: [
      {
        id: "inbox-pcg",
        title: "PCG Monthly P&L ready",
        detail: "Synthetic French SAS statements can be read in any UI language.",
        artifactId: "monthly-pnl",
      },
    ],
    chat: [
      {
        id: "f1",
        role: "steward",
        text: "Steward for Demo Atelier SAS is bound to this French Vault only. PCG statutory labels stay native; the UI language is independent.",
      },
    ],
  },
];

export function listVaultSummaries(): VaultSummary[] {
  return VAULT_SEEDS.map((seed) => seed.summary);
}

export function getSeed(vaultId: string): VaultSeed {
  const seed = VAULT_SEEDS.find((item) => item.summary.vaultId === vaultId);
  if (!seed) throw new Error(`Unknown demo vault: ${vaultId}`);
  return clone(seed);
}
