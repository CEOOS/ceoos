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

export interface VaultAdapter {
  readonly vaultId: string;
  getManifest(): Promise<Manifest>;
  listTree(): Promise<TreeGroup[]>;
  getArtifact(artifactId: string): Promise<Artifact>;
  assignArtifact(
    artifactId: string,
    assignment: { verticalId?: string | null; folderId?: string | null },
  ): Promise<void>;
  listInbox(): Promise<InboxItem[]>;
  getPulse(): Promise<PulseSnapshot>;
  listRoutines(): Promise<Routine[]>;
  runRoutine(routineId: string): Promise<Routine[]>;
  listChat(): Promise<ChatMessage[]>;
  sendChat(text: string): Promise<ChatMessage[]>;
  getActiveChangeCard(): Promise<ChangeCard | null>;
  applyChangeCard(cardId: string): Promise<void>;
  rollbackChangeCard(cardId: string): Promise<void>;
}
