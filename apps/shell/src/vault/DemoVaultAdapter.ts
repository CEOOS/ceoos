/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import type {
  Artifact,
  ChangeCard,
  ChatMessage,
  InboxItem,
  Manifest,
  PulseSnapshot,
  Routine,
  TreeGroup,
} from "../types";
import type { VaultAdapter } from "./VaultAdapter";
import { getSeed, type VaultSeed } from "./demoCatalog";

const sessions = new Map<string, VaultSeed>();

function sessionFor(vaultId: string): VaultSeed {
  const existing = sessions.get(vaultId);
  if (existing) return existing;
  const created = getSeed(vaultId);
  sessions.set(vaultId, created);
  return created;
}

function groupTree(seed: VaultSeed): TreeGroup[] {
  const groups: TreeGroup[] = [
    ...seed.manifest.verticals.map((vertical) => ({
      id: vertical.id,
      name: vertical.name,
      kind: "vertical" as const,
      artifacts: seed.artifacts.filter((artifact) => artifact.verticalId === vertical.id),
    })),
    ...seed.manifest.folders.map((folder) => ({
      id: folder.id,
      name: folder.name,
      kind: "folder" as const,
      artifacts: seed.artifacts.filter((artifact) => artifact.folderId === folder.id),
    })),
  ];

  const unassigned = seed.artifacts.filter((artifact) => !artifact.verticalId && !artifact.folderId);
  groups.push({
    id: "unassigned",
    name: "Unassigned",
    kind: "unassigned",
    artifacts: unassigned,
  });
  return groups;
}

export class DemoVaultAdapter implements VaultAdapter {
  readonly vaultId: string;

  constructor(vaultId: string) {
    this.vaultId = vaultId;
  }

  private seed(): VaultSeed {
    return sessionFor(this.vaultId);
  }

  async getManifest(): Promise<Manifest> {
    return structuredClone(this.seed().manifest);
  }

  async listTree(): Promise<TreeGroup[]> {
    return structuredClone(groupTree(this.seed()));
  }

  async getArtifact(artifactId: string): Promise<Artifact> {
    const artifact = this.seed().artifacts.find((item) => item.id === artifactId);
    if (!artifact) throw new Error(`Artifact ${artifactId} is not in vault ${this.vaultId}`);
    return structuredClone(artifact);
  }

  async assignArtifact(
    artifactId: string,
    assignment: { verticalId?: string | null; folderId?: string | null },
  ): Promise<void> {
    const artifact = this.seed().artifacts.find((item) => item.id === artifactId);
    if (!artifact) throw new Error(`Artifact ${artifactId} is not in vault ${this.vaultId}`);
    artifact.verticalId = assignment.verticalId ?? null;
    artifact.folderId = assignment.folderId ?? null;
  }

  async listInbox(): Promise<InboxItem[]> {
    return structuredClone(this.seed().inbox);
  }

  async getPulse(): Promise<PulseSnapshot> {
    return structuredClone(this.seed().pulse);
  }

  async listRoutines(): Promise<Routine[]> {
    return structuredClone(this.seed().routines);
  }

  async runRoutine(routineId: string): Promise<Routine[]> {
    const seed = this.seed();
    const routine = seed.routines.find((item) => item.id === routineId);
    if (!routine) throw new Error(`Routine ${routineId} is not in vault ${this.vaultId}`);
    const at = new Date().toISOString();
    routine.lastRun = { status: "success", at };
    if (routine.flow) {
      routine.flow.steps = routine.flow.steps.map((step) => ({ ...step, status: "success" }));
    }
    const noticeId = `inbox-run-${routine.id}`;
    const notice = {
      id: noticeId,
      title: `${routine.title} completed`,
      detail: `Routine run finished inside ${seed.manifest.entity.displayName} only.`,
      artifactId: routine.outputArtifactId,
      status: "unread" as const,
      priority: "medium" as const,
      kind: "routine_run" as const,
      routineId: routine.id,
      runStatus: "completed" as const,
      at,
      displayLabels: routine.displayLabels
        ? Object.fromEntries(
            Object.entries(routine.displayLabels).map(([locale, label]) => [locale, `${label} · completed`]),
          )
        : undefined,
    };
    const existing = seed.inbox.findIndex((item) => item.id === noticeId);
    if (existing >= 0) seed.inbox[existing] = notice;
    else seed.inbox.unshift(notice);
    return structuredClone(seed.routines);
  }

  async listChat(): Promise<ChatMessage[]> {
    return structuredClone(this.seed().chat);
  }

  async sendChat(text: string): Promise<ChatMessage[]> {
    const seed = this.seed();
    seed.chat.push({ id: `u-${seed.chat.length + 1}`, role: "user", text });
    seed.chat.push({
      id: `s-${seed.chat.length + 1}`,
      role: "steward",
      text: `Answered from ${seed.manifest.entity.displayName} only. This Steward cannot read any other Vault.`,
    });
    return structuredClone(seed.chat);
  }

  async getActiveChangeCard(): Promise<ChangeCard | null> {
    const card = this.seed().changeCard;
    return card ? structuredClone(card) : null;
  }

  async applyChangeCard(cardId: string): Promise<void> {
    const seed = this.seed();
    if (!seed.changeCard || seed.changeCard.id !== cardId) {
      throw new Error("No matching Change Card in this Vault");
    }
    seed.changeCard.status = "applied";
    if (!seed.manifest.verticals.some((vertical) => vertical.id === "treasury")) {
      seed.manifest.verticals = [
        ...seed.manifest.verticals,
        { id: "treasury", name: "Treasury" },
      ];
    }
    seed.manifest.uiVersion = "v3";
  }

  async rollbackChangeCard(cardId: string): Promise<void> {
    const seed = this.seed();
    if (!seed.changeCard || seed.changeCard.id !== cardId) {
      throw new Error("No matching Change Card in this Vault");
    }
    seed.manifest = structuredClone(seed.snapshot);
    seed.changeCard.status = "rolled_back";
  }
}
