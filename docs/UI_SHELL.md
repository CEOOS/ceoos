# UI Shell

The UI Shell is the human surface of ceoos. It is a responsive web app with an Obsidian Dark default aesthetic and pluggable Community Themes.

Unauthenticated sessions see a login entry with **Grok**, **Claude**, and **ChatGPT**. After sign-in, chats stay private per user and only the Owner can apply `/_OS/` Change Cards.

Default surfaces:

- background `#0B0D10`
- raised surfaces `#111418`
- subtle borders
- emerald live / Vault-status accent
- high-contrast typography

## Desktop — 3-column layout

Minimum width: about 960px. Three columns:

### Left column

- Brand: `ceoos` / `ceoos.org`
- Isolated **Vault Switcher** pill with lock indicator (`Air-Gapped`)
- **Pulse** entry below the Vault Switcher, scoped to the active Vault, with an unread/pending Inbox count
- **Routines** entry below Pulse and above Verticals, scoped to the active Vault, with mode, trigger, last-run status, and 1-click run
- 2-level expandable tree:
  - level 1: Verticals (Finance, Tax, Legal, …) and custom Folders (Q4 Closing, …)
  - level 2: Artifacts assigned to that Vertical or Folder
- Unassigned Artifacts appear in an Unassigned group

Every Artifact can be assigned to a Vertical or a Folder from Preview.

### Center column

- Workspace header with live Theme selector (`Theme: Obsidian`) and an independent **UI Language** switcher (`EN` / `IT` / `FR` / `ES` / `PT-BR` / `DE`)
- Vault jurisdiction badge such as `IT · OIC` or `FR · PCG`, independent of `uiLocale`
- Two tabs: `Chat` | `Inbox`
- Bottom command / chat input: `Ask Grok inside <Entity> Vault... ⌘K`

Chat answers stay inside the active Entity Vault. Inbox lists Vault-local items that need attention, including Routine Team tasks and Routine run notifications for that Vault only.

### Right column

Dynamic **Preview** panel for the active Artifact:

- Cash Flow Bridge card with sparkline / area chart, `Live · Vault` badge, and `Assign to Vertical / Folder`
- Monthly P&L table
- CPB Radar
- VAT Audit
- PDF / document viewer (placeholder in the prototype)
- Change Card diff + 1-click rollback
- Routine definition: textual SOP, or swimlanes for `Inputs`, `Internal Tasks`, optional `Team`, and `Outputs`, plus Process Harness and Content Harness blocks, side-by-side on desktop and stacked on mobile
- secondary views as needed

## Mobile — bottom-bar layout

Below the desktop breakpoint:

- Top Entity header with lock icon (air-gapped)
- `Chat` | `Inbox` segmented control
- Main card view with `Ask Grok about this` CTA
- 4-item bottom navigation: `Vault`, `Chat`, `Inbox`, `Preview`

Vault opens the isolated tree. Preview shows the active Artifact. Chat and Inbox match the desktop tabs.

## Theme token contract

A Community Theme is a directory `themes/<slug>/` with `theme.json` and `tokens.css`.

`theme.json` declares `id`, `name`, `version`, and `tokens` (optional metadata). `tokens.css` must define:

| Token | Role |
| --- | --- |
| `--ceoos-bg` | App background |
| `--ceoos-surface` | Primary panels |
| `--ceoos-surface-2` | Nested cards / inputs |
| `--ceoos-border` | Hairline borders |
| `--ceoos-text` | Primary text |
| `--ceoos-text-muted` | Secondary text |
| `--ceoos-accent` | Live / Vault-status accent |
| `--ceoos-accent-soft` | Accent wash |
| `--ceoos-danger` | Destructive / error |
| `--ceoos-warning` | Warning |
| `--ceoos-radius` | Corner radius |
| `--ceoos-font-sans` | UI sans stack |
| `--ceoos-font-mono` | Mono stack |
| `--ceoos-shadow` | Panel shadow |

The Shell applies `tokens.css` at runtime. The Theme selector label uses the theme `name` (for example `Theme: Obsidian`).

Official themes in this repo:

- `themes/obsidian-dark` — default
- `themes/minimal-slate` — second example proving the contract

## Interaction notes

- The Vault Switcher never shows a combined tree.
- Theme changes do not reload Vault data.
- Role changes re-evaluate Chat, assignment, and Change Card actions immediately.
- Keyboard: `⌘K` / `Ctrl+K` focuses the command input on desktop.

## Prototype

Runnable implementation: [`apps/shell/`](../apps/shell/).
