# Vault-Scoped Routines

ceoos Routines are an AI-native, Vault-scoped automation layer. They live in `/_OS/routines/` and never read, write, or trigger another Vault.

Creating or editing a routine is an `/_OS/` mutation: only the Owner can apply it, through a Change Card with preview diff and 1-click rollback (`/_OS/ui_versions/`).

## Authoring modes

| Mode | Purpose |
| --- | --- |
| `textual` | Natural-language SOP or prompt, with expected outputs and guardrails |
| `flow` | Structured step DAG with unified step types, swimlanes, conditions, inputs, outputs, and edges |

## Unified flow step types

Every `flow` step uses one of:

| Type | Role |
| --- | --- |
| `manual_card` | Human-in-the-loop input or approval card inside the flow |
| `chat_input` | Natural-language prompt or input from Chat |
| `webhook` | Inbound or outbound webhook event |
| `cron` | Scheduled trigger or wait timer |
| `slack_command` | Slack slash-command or channel input |
| `task` | Executable AI or system task: data processing, statutory reconciliation, email draft/send with an approval gate, Artifact generation, Slack notification |

## Swimlanes

Every `flow` step declares `lane`:

| Lane | Contents |
| --- | --- |
| `inputs` | Manual Card, Chat, Cron, Webhook, Slack |
| `internal_tasks` | Steward Bot automated and AI steps |
| `team` | Tasks or approvals assigned to human teammates or advisors, with an optional `assignee` label and role. Shown when a routine includes `team` steps |
| `outputs` | Vault Artifacts, Pulse/Inbox items, email, Slack posts, outbound webhooks |

## AI Execution Harness

Every Routine carries a deterministic `harness` with two required blocks. Core and `specs/v0/` lock the hard invariants. Vertical Blueprints and Jurisdiction Packs publish domain-specific default profiles that installed routines copy into `/_OS/routines/`.

### Process Harness

Execution and operational safety:

| Field | Rule |
| --- | --- |
| `singleVaultLock` | Always `true`. The run stays inside the active air-gapped Vault |
| `schemaValidation` | Always `"strict"`. Outputs validate against `/_OS/` and statutory taxonomy schemas |
| `approvalGate` | `"owner_change_card"`, `"team_signoff"`, or `"none"`. Required before side effects such as external sends or `/_OS/` mutations |
| `dryRunPreview` | Boolean. When true, the Shell shows a dry-run preview before execution |
| `auditTrail` | `"hash_chained"` or `"standard"` |

### Content Harness

Output, privacy, and generative content safety:

| Field | Rule |
| --- | --- |
| `piiProtection` | `"strict_redact"`, `"vault_only_no_external"`, or `"standard"` |
| `zeroDataLeakPolicy` | Always `true`. Vault data never leaves authorized channels |
| `brandVoiceProfile` | Voice id such as `"founder-analytical-en"`, `"formal-statutory-it"`, `"creator-warm-en"`, or `"none"` |
| `factGrounding` | `"vault_citations_required"` or `"best_effort"` |

## Trigger types

| Trigger | Config |
| --- | --- |
| `cron` | Schedule expression and timezone |
| `webhook` | External source and event, for example Stripe, Shopify, or an accounting sync |
| `slack_command` | Slash command and optional channel |
| `manual` | 1-click in-app command |

## Isolation

- Switching Vaults replaces the Routines list completely.
- Business, Family, and Personal routines never mix.
- Webhook and Slack triggers still execute against the bound Vault only.

## Schema

See [`specs/v0/routine.schema.json`](../specs/v0/routine.schema.json).

Sample routines:

- Business: `examples/demo-vault/_OS/routines/`
- French Business: `examples/demo-france-vault/_OS/routines/`
- Personal: `examples/demo-personal-vault/_OS/routines/`
- Blueprint defaults and starter routines: `blueprints/*/blueprint.json`, `blueprints/*/routines/`, `blueprints/jurisdictions/fr-sas-pcg/pack.json`

## Shell

The UI Shell shows a Vault-scoped **Routines** section below Pulse and above Verticals. Each row shows mode (`Textual` / `Flow`), trigger (`Cron` / `Webhook` / `Slack` / `Manual`), last-run status, and a 1-click manual trigger preview.

Selecting a routine opens its definition in Preview, including **Process Harness** and **Content Harness** sub-blocks:

- `textual` routines show instructions, expected outputs, and guardrails
- `flow` routines show Obsidian Dark swimlanes (`Inputs`, `Internal Tasks`, optional `Team`, `Outputs`) with step cards, type badges, assignee badges, and directional flow indicators

The active Vault Inbox and Pulse Full Inbox also receive:

- **Assigned Team Tasks** from `team`-lane steps, with an assignee badge and 1-click open to the routine step in Preview
- **Routine Run Notifications** with `Running` / `Completed` pills, a timestamp, and a quick link to the routine output Artifact

Business routine tasks and notifications never appear in Family or Personal Inboxes.

Labels follow the independent UI language switcher.
