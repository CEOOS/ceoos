# Architecture

ceoos is **Vault-First**. The Entity Vault is the system of record. The UI Shell, Steward Bot, and adapters are replaceable clients of that Vault.

ceoos is an AI-driven operating system for 1-man AI-driven companies, lean CEOs, and 1-person creator businesses. Users sign in with Grok, Claude, or ChatGPT.

The public repository is an **Open-Spec & Source-Available Core**: `/_OS/` schemas, blueprints, and themes are Apache-2.0; the core application is ELv2 source-available.

## 1 Entity = 1 Steward Bot

Each Entity (a company, a family, or a person) has:

- exactly one sovereign Vault
- exactly one Steward Bot bound to that Vault
- a declarative `/_OS/` tree that describes Verticals, Rules, Artifacts, and UI versions

The Steward Bot never opens a second Vault. Cross-Entity orchestration, if it exists at a higher layer, must treat each Vault as an opaque, air-gapped peer.

## Strict Vault isolation

Vault kinds:

| Kind | Typical contents |
| --- | --- |
| Business | Entity books, tax, legal, operations |
| Family | Household records shared by a family Entity |
| Personal | Individual records of one person |

Isolation rules:

1. Data **never** crosses Vault boundaries.
2. Data **never** mixes or aggregates across Vaults in UI, search, chat, inbox, or Steward memory.
3. Bridges (Cash Flow Bridge, VAT Audit, and similar) run **intra-Vault** only, inside one Entity.
4. Switching Vaults in the Shell tears down the previous Vault session: tree, Pulse, Routines, chat, inbox, preview, and Steward context.

The Shell encodes this with a lock indicator labeled `Air-Gapped` and a Vault Switcher that loads a single `VaultAdapter` instance at a time.

## `/_OS/` layout

Every Vault stores a declarative operating system at `/_OS/`:

```
/_OS/
  manifest.json          # Entity identity, adapter, isolation, Steward binding
  verticals/             # Vertical Blueprints installed in this Vault
  rules/                 # Rule Packs (associative classification)
  artifacts/             # Artifact definitions and live views
  routines/              # Vault-scoped Routines with Process Harness + Content Harness
  ui_versions/           # Immutable snapshots for Change Card rollback
```

### `manifest.json`

Declares:

- `schemaVersion`
- Entity `id`, `displayName`, `kind` (`business` | `family` | `personal`)
- Vault `id`, `adapter` (`google-drive` | `s3` | `local`), `isolation: "air-gapped"`
- Steward `botId` and `scope: "single-entity"`
- installed Verticals and Folders

### `verticals/`

A Vertical is a domain lane such as Finance, Tax, or Legal. Community Blueprints install a Vertical plus its default Artifacts and Rule Packs.

### `rules/`

Rule Packs classify Vault-local items using signature keys, for example:

```text
CHANNEL_DIR|COUNTERPARTY
```

A bank inflow from `Demo Customer Alpha` can map to Finance / Revenue without sending data outside the Vault.

### `artifacts/`

Artifacts are the live objects the Shell previews: Cash Flow Bridge, Monthly P&L, CPB Radar, VAT Audit, documents, and Change Cards.

Each Artifact may be assigned to:

- a **Vertical** (Finance, Tax, Legal, …), or
- a custom **Folder** (for example `Q4 Closing`)

Assignments are stored in the Vault, not in the Shell.

### `ui_versions/`

When the Owner applies a Change Card, the previous `/_OS/` snapshot is written under `/_OS/ui_versions/<version>/`. Rollback restores that snapshot in one action.

## VaultAdapter interface

The Shell talks to storage only through `VaultAdapter`:

```ts
interface VaultAdapter {
  readonly vaultId: string;
  getManifest(): Promise<Manifest>;
  listTree(): Promise<TreeNode[]>;
  getArtifact(artifactId: string): Promise<Artifact>;
  assignArtifact(
    artifactId: string,
    assignment: { verticalId?: string; folderId?: string }
  ): Promise<void>;
  listInbox(): Promise<InboxItem[]>;
  listChat(): Promise<ChatMessage[]>;
  sendChat(text: string): Promise<ChatMessage>;
  getActiveChangeCard(): Promise<ChangeCard | null>;
  applyChangeCard(cardId: string): Promise<void>;
  rollbackChangeCard(cardId: string): Promise<void>;
}
```

Adapters:

| Adapter | Backing store |
| --- | --- |
| `google-drive` | Entity Google Drive folder |
| `s3` | Entity S3 bucket / prefix |
| `local` | Local directory (development and air-gapped installs) |

The prototype in `apps/shell` uses a `local` demo adapter over bundled synthetic Vaults:

- `examples/demo-vault/_OS/` — Acme Italia S.r.l. (Business)
- `examples/demo-personal-vault/_OS/` — Demo Personal Vault (Personal)

A production adapter must:

- resolve paths inside one Vault root
- refuse `..` traversal and cross-Vault URIs
- keep chat transcripts in that Vault (or a per-user private store keyed by Vault id)
- never cache Artifact payloads under a global key that another Vault could read

## Zero lock-in

Because `/_OS/` is plain JSON plus the Entity's raw files:

- the Vault can move from Drive to S3 to local disk
- Community Blueprints and Themes are files, not hosted SaaS objects
- the Shell can be replaced without exporting a proprietary database

## Community vs Unlimited boundary

| Concern | Community Edition | Unlimited Edition |
| --- | --- | --- |
| Price | Free | $9/month or EUR/GBP local equivalent |
| Vaults | One Business, one Family, and one Personal Vault, air-gapped, single-user | Up to 5 entities including Family and Personal Vaults, plus $4/month per additional entity |
| Users | Single Owner; no external invites | Multi-user 4-role RBAC with invites and private per-user chats |
| Control plane | Public source-available core at `github.com/ceoos/ceoos` | Private commercial control plane `ceoos-unlimited` |
| LLM access | Shell login with Grok, Claude, or ChatGPT against the active Vault | Official LLM Skill / MCP Gateway at `mcp.ceoos.org` with server-enforced isolation |

Both editions keep `/_OS/` in the Entity Vault and forbid cross-Vault aggregation.

## Related specs

- JSON Schemas: [`specs/v0/`](../specs/v0/)
- RBAC and Change Cards: [`RBAC_AND_CHANGE_CARD.md`](./RBAC_AND_CHANGE_CARD.md)
- UI Shell: [`UI_SHELL.md`](./UI_SHELL.md)
- Localization and taxonomies: [`LOCALIZATION_AND_TAXONOMIES.md`](./LOCALIZATION_AND_TAXONOMIES.md)
- Vault-scoped Routines, Process Harness, and Content Harness: [`ROUTINES.md`](./ROUTINES.md)
