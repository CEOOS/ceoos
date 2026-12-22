# ceoos

**ceoos.org is the operating system for every CEO managing business, family, and personal life.**

**ceoos** is an **Open-Spec & Source-Available Core** for Vault-First entity operations. It is an AI-driven operating system for **1-man AI-driven companies** and lean CEOs that removes traditional support-function overhead, and for **1-person creator businesses**. Companies, families, and individuals keep raw files, rules, Artifacts, and declarative `/_OS/` specs in a sovereign Vault (Google Drive, S3, or local disk). One Entity maps to one Steward Bot. Vaults are air-gapped: Business, Family, and Personal data never mix.

- Site: [ceoos.org](https://ceoos.org)
- Blueprints: [ceoos.org/blueprints](https://ceoos.org/blueprints)
- Source: [github.com/ceoos/ceoos](https://github.com/ceoos/ceoos)
- Core license: [Elastic License 2.0](./LICENSE) (source-available)
- Open specs, blueprints, and themes: Apache-2.0

> **Public repository.** Every example in this repo uses clearly synthetic placeholder data such as **Acme Italia S.r.l.** and **Demo Personal Vault**. Do not commit real company, financial, tax, banking, or personal data.

The core application is **source-available** under ELv2. It is not offered as OSI Open Source. The `/_OS/` schemas, Vertical Blueprints, Community Themes, and Jurisdiction Packs are **Open Specs** under Apache-2.0.

## Localization and jurisdiction

ceoos decouples **UI language** from **Vault jurisdiction**:

- `uiLocale` is a per-user preference (`en`, `it`, `fr`, `de`, `es`, `pt-BR`, …).
- Each Vault stores country, `legalForm`, `currency`, `fiscalYear`, and `accountingStandard` in `/_OS/manifest.json`.
- Statutory line items keep a canonical `code` and `nativeLabel`; the Shell shows `displayLabels[uiLocale]`.

Target markets: all European countries (EU-27 plus UK, Switzerland, Norway, and neighbours) with an EU/IFRS fallback, plus the United States, Canada, Australia, Argentina, and Brazil. A French SAS on PCG can be managed entirely in English. See [docs/LOCALIZATION_AND_TAXONOMIES.md](./docs/LOCALIZATION_AND_TAXONOMIES.md).

## Architecture

```mermaid
flowchart TB
  subgraph Entity["1 Entity = 1 Steward Bot"]
    Vault["Sovereign Vault<br/>Drive / S3 / local"]
    OS["/_OS/ declarative specs"]
    Raw["Raw files + Artifacts + Rules"]
    Vault --> OS
    Vault --> Raw
  end

  subgraph Isolation["Air-gapped Vaults"]
    B["Business Vault"]
    F["Family Vault"]
    P["Personal Vault"]
  end

  subgraph Shell["UI Shell"]
    Auth["Login with Grok, Claude, or ChatGPT"]
    RBAC["RBAC: Owner / Admin / User / Viewer"]
    Chat["100% private per-user chats"]
    Preview["Preview · Change Card · Rollback"]
  end

  B -.->|never cross| F
  F -.->|never cross| P
  P -.->|never cross| B

  Vault --> Adapter["VaultAdapter"]
  Adapter --> Shell
  Auth --> RBAC
  RBAC --> Chat
  RBAC --> Preview
  OS --> Preview
```

### Non-negotiable principles

1. **Strict air-gapped Vault isolation.** Data across Vaults never crosses, mixes, or aggregates. Bridges operate strictly intra-Vault inside a single Entity.
2. **Vault-First, zero lock-in.** Raw files, rules, Artifacts, and `/_OS/` live in the Entity Vault. `1 Entity = 1 Steward Bot`.
3. **Auth, privacy, and governance.** Login with Grok, Claude, or ChatGPT, 100% private per-user chats, and 4-role RBAC. Only the **Owner** can self-modify `/_OS/` through a declarative **Change Card** with preview diff and 1-click rollback (`/_OS/ui_versions/`).
4. **UI Shell.** Obsidian Dark desktop 3-column layout and a mobile 4-tab bottom bar, with pluggable Community Themes in `/themes`.
5. **4-pillar ecosystem.** Core OS, Community Vertical Blueprints, Artifact & Rule Packs, and Community Themes.

## Community vs Unlimited Edition

| | Community Edition | Unlimited Edition |
| --- | --- | --- |
| Availability | Free, public [`github.com/ceoos/ceoos`](https://github.com/ceoos/ceoos) | **$9/month** (or EUR/GBP local equivalent), private commercial control plane `ceoos-unlimited` |
| Entities and Vaults | 1 Business Vault + 1 Family Vault + 1 Personal Vault, all strictly air-gapped, single-user | Up to **5 entities** (including Family and Personal Vaults), plus **$4/month** for each additional entity |
| Users | Single-user, Owner only; no inviting external users | Multi-user 4-role RBAC (`Owner`, `Admin`, `User`, `Viewer`) with invites and 100% private per-user chats |
| Storage | Direct sovereign Vault storage (local / Google Drive / S3) | Direct sovereign Vault storage, plus the commercial control plane |
| Specs and ecosystem | Full access to `/_OS/` specs, Community Vertical Blueprints, and Community Themes | Same open specs, blueprints, and themes |
| Governance extras | Owner Change Card flow in the public Shell prototype | Signed Change Card audit trail |
| LLM access | Local / Shell interaction with the active Vault | Official LLM Skill / MCP Gateway (`mcp.ceoos.org`) for Grok, Claude, ChatGPT, and other preferred LLMs, with server-enforced air-gapped isolation |

The public UI Shell prototype can simulate Unlimited roles locally so RBAC gates can be exercised. Community Edition remains single-user and Owner-only.

## Repository layout

```
docs/                 Architecture, RBAC / Change Card, UI Shell specs
specs/v0/             JSON Schemas for /_OS/ and community packs (Apache-2.0)
themes/               Community Themes (Apache-2.0)
blueprints/           Vertical Blueprints and Jurisdiction Packs (Apache-2.0)
examples/             Bundled synthetic Demo Vaults for the UI Shell
apps/shell/           Source-available React + TypeScript UI Shell (ELv2)
```

## Quickstart — UI Shell

Requires Node.js 20+.

```bash
# from the repository root
npm install
npm --prefix apps/shell install
npm run validate
npm run shell:dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

The prototype ships three isolated synthetic Vaults:

| Vault | Entity | Kind |
| --- | --- | --- |
| Demo Business Vault | Acme Italia S.r.l. | Business · `IT · OIC` |
| Demo France Vault | Demo Atelier SAS | Business · `FR · PCG` |
| Demo Personal Vault | Demo Personal Vault | Personal |

Switching Vaults reloads the tree, Pulse, Routines, chat, inbox, and preview from that Vault only. Inbox and Pulse Full Inbox include that Vault's Routine Team tasks and run notifications. Pulse shows Key Facts, Recent & Upcoming Events, and the Full Inbox for the active Vault. Routines live in `/_OS/routines/` as `textual` SOPs or `flow` pipelines with unified step types (`manual_card`, `chat_input`, `webhook`, `cron`, `slack_command`, `task`), swimlanes (`inputs`, `internal_tasks`, `team`, `outputs`), triggers (`cron`, `webhook`, `slack_command`, `manual`), and a two-layer AI Execution Harness. `processHarness` locks Vault isolation, strict schema validation, approval gates, dry-run preview, and audit trail. `contentHarness` locks PII protection, zero data leak, brand voice, and fact grounding. Vertical Blueprints and Jurisdiction Packs publish domain default profiles. Use the role switcher to test `Owner` / `Admin` / `User` / `Viewer`. Only **Owner** can apply or roll back the Change Card demo.

Production build and checks:

```bash
npm run validate
npm --prefix apps/shell run typecheck
npm --prefix apps/shell run build
```

## Documentation

| Doc | Purpose |
| --- | --- |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Vault-First `/_OS/` layout, isolation, VaultAdapter, edition boundary |
| [docs/RBAC_AND_CHANGE_CARD.md](./docs/RBAC_AND_CHANGE_CARD.md) | Login with Grok, Claude, or ChatGPT, private chats, RBAC, Change Card lifecycle |
| [docs/UI_SHELL.md](./docs/UI_SHELL.md) | Desktop / mobile interaction spec and theme token contract |
| [docs/LOCALIZATION_AND_TAXONOMIES.md](./docs/LOCALIZATION_AND_TAXONOMIES.md) | Decoupled UI language vs Vault jurisdiction and statutory taxonomies |
| [docs/ROUTINES.md](./docs/ROUTINES.md) | Vault-scoped Routines: textual SOPs, flow pipelines, triggers, isolation |
| [specs/v0/](./specs/v0/) | Declarative JSON Schemas |
| [blueprints/](./blueprints/) | Community Vertical Blueprints, including Business `investors`, `marketing`, and `sales` |
| [themes/](./themes/) | Community Themes |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute Core OS, blueprints, packs, and themes |

## Four pillars

1. **Core OS** — Vault adapters, Steward runtime contracts, RBAC, Change Cards, UI Shell.
2. **Community Vertical Blueprints** — reusable `/_OS/` starting points published at [ceoos.org/blueprints](https://ceoos.org/blueprints).
3. **Artifact & Rule Packs** — associative classification rules and Artifact definitions.
4. **Community Themes** — tokenized visual systems hosted in `/themes`.

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CLA.md](./CLA.md). External pull requests require CLA acceptance before merge. All contributions must use synthetic data and preserve Vault isolation.

## Licensing & Trademarks

| Path | License |
| --- | --- |
| Core application (`apps/shell/`, root packages) | [Elastic License 2.0](./LICENSE) — Copyright (c) 2026 TYNK SRL |
| [`specs/`](./specs/) | [Apache-2.0](./specs/LICENSE) |
| [`blueprints/`](./blueprints/) | [Apache-2.0](./blueprints/LICENSE) |
| [`themes/`](./themes/) | [Apache-2.0](./themes/LICENSE) |

Also read:

- [NOTICE](./NOTICE) — copyright, split licensing, third-party attribution
- [TRADEMARKS.md](./TRADEMARKS.md) — `ceoos`, `CEO OS`, `ceoos.org`, and `TYNK SRL`
- [CLA.md](./CLA.md) — Individual and Corporate Contributor License Agreement
- [SECURITY.md](./SECURITY.md) — vulnerability disclosure

The software is provided **AS-IS**, without warranty of any kind, as stated in the applicable license. TYNK SRL is not liable for damages arising from use of the software, except where liability cannot be excluded by law.
