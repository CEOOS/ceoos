# RBAC and Change Cards

ceoos treats identity, privacy, and `/_OS/` mutation as first-class governance.

Community Edition is single-user and Owner-only. Multi-user RBAC, invites, and 100% private per-user chats for invited members are Unlimited Edition capabilities. The public Shell prototype can simulate the four roles locally.

## Login with Grok, Claude, or ChatGPT

Users authenticate with **Grok**, **Claude**, or **ChatGPT**. The Shell receives a user identity and a set of Vault memberships. Unauthenticated sessions cannot list Vaults, open Artifacts, or send chat.

The prototype Shell shows a login entry with those three providers, then simulates a signed-in session so the rest of the governance model can be exercised locally. Production Shell builds must gate every Vault read on a valid provider session. Chats remain 100% private per user. Only the Owner can apply `/_OS/` Change Cards.

## 100% private per-user chats

Chat is:

- scoped to **one user**
- scoped to **one Vault**
- invisible to other members of the same Entity unless a future, explicit share action is added

Switching Vaults loads a different transcript. The Steward Bot answers only from the active Vault. Inbox items are likewise Vault-local.

## Four-role RBAC

| Capability | Owner | Admin | User | Viewer |
| --- | :---: | :---: | :---: | :---: |
| View Vault tree, Artifacts, Preview | yes | yes | yes | yes |
| Use Chat and Inbox | yes | yes | yes | no |
| Assign Artifact to Vertical / Folder | yes | yes | yes | no |
| Invite or remove members, change non-Owner roles | yes | yes | no | no |
| Apply or roll back a Change Card (`/_OS/` self-modify) | **yes** | no | no | no |
| Transfer ownership | yes | no | no | no |

Notes:

- **Viewer** is read-only. Chat input is disabled.
- **Admin** can operate the Entity day to day and manage membership, but cannot rewrite `/_OS/`.
- **Owner** is the only role that can self-modify `/_OS/`.

The Shell prototype includes a role switcher so these gates can be tested without a live identity provider.

## Change Card lifecycle

A Change Card is a declarative proposal to modify `/_OS/` (manifest, Verticals, rules, Artifacts, or theme binding).

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> preview: Owner opens diff
  preview --> applied: Owner confirms
  preview --> draft: Owner edits
  applied --> rolled_back: 1-click rollback
  rolled_back --> preview: Owner reapplies from snapshot
```

### 1. Draft

The Owner (or the Steward, acting for the Owner) writes a Change Card JSON document that validates against `specs/v0/change-card.schema.json`. The card lists target paths under `/_OS/` and a structured diff.

### 2. Preview diff

The Shell Preview pane shows:

- card title and rationale
- path-level before / after hunks
- the `/_OS/ui_versions/` snapshot that rollback will restore

Non-Owner roles can open the Preview in read-only mode. Apply and Rollback stay disabled.

### 3. Apply

On confirm, the adapter:

1. writes the current `/_OS/` tree to `/_OS/ui_versions/<current>/`
2. applies the card to the live `/_OS/` files
3. records the new `uiVersion` on the manifest
4. marks the card `applied`

### 4. One-click rollback

Rollback restores `/_OS/` from the snapshot named on the card (`rollback.uiVersion` / `rollback.snapshotPath`). The Shell then reloads the tree from the restored Vault. No second Vault is consulted.

## Schema

See [`specs/v0/change-card.schema.json`](../specs/v0/change-card.schema.json).

Required fields include `id`, `title`, `authorRole` (`Owner`), `status`, `targetPaths`, `diff`, and `rollback`.

## Prototype mapping

In `apps/shell`:

- the role switcher sets the active RBAC role
- the Change Card Artifact appears in the Acme Italia S.r.l. tree
- Preview renders the diff
- **Apply** and **1-click rollback** succeed only when the role is `Owner`
