/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import obsidianMeta from "@themes/obsidian-dark/theme.json";
import slateMeta from "@themes/minimal-slate/theme.json";
import obsidianCss from "@themes/obsidian-dark/tokens.css?raw";
import slateCss from "@themes/minimal-slate/tokens.css?raw";
import type { ThemeMeta } from "../types";

export const THEMES: ThemeMeta[] = [
  { id: obsidianMeta.id, name: obsidianMeta.name, css: obsidianCss },
  { id: slateMeta.id, name: slateMeta.name, css: slateCss },
];

export function applyTheme(themeId: string): ThemeMeta {
  const theme = THEMES.find((item) => item.id === themeId) ?? THEMES[0];
  document.documentElement.setAttribute("data-theme", theme.id);
  let style = document.getElementById("ceoos-theme-tokens");
  if (!style) {
    style = document.createElement("style");
    style.id = "ceoos-theme-tokens";
    document.head.appendChild(style);
  }
  style.textContent = theme.css;
  return theme;
}
