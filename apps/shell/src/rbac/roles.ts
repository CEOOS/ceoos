/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import type { Role } from "../types";

export const ROLES: Role[] = ["Owner", "Admin", "User", "Viewer"];

export function canChat(role: Role): boolean {
  return role !== "Viewer";
}

export function canAssign(role: Role): boolean {
  return role !== "Viewer";
}

export function canMutateOs(role: Role): boolean {
  return role === "Owner";
}
