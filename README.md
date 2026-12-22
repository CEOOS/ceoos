# ceoos

**ceoos.org is the operating system for every CEO managing business, family, and personal life.**

**ceoos** is an open-source, Vault-First operating system for entities — companies, families, and individuals. Each Entity keeps its raw files, rules, Artifacts, and declarative `/_OS/` specs in a sovereign Vault (Google Drive, S3, or local disk). One Entity maps to one Steward Bot. Vaults are air-gapped: Business, Family, and Personal data never mix.

- Site: [ceoos.org](https://ceoos.org)
- Blueprints: [ceoos.org/blueprints](https://ceoos.org/blueprints)
- Source: [github.com/ceoos/ceoos](https://github.com/ceoos/ceoos)
- License: [Apache-2.0](./LICENSE)

> **Public repository.** Every example in this repo uses clearly synthetic placeholder data such as **Acme Italia S.r.l.** and **Demo Personal Vault**. Do not commit real company, financial, tax, banking, or personal data.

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
    Auth["Login with Grok"]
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
3. **Auth, privacy, and governance.** Login with Grok, 100% private per-user chats, and 4-role RBAC. Only the **Owner** can self-modify `/_OS/` through a declarative **Change Card** with preview diff and 1-click rollback (`/_OS/ui_versions/`).
4. **UI Shell.** Obsidian Dark desktop 3-column layout and a mobile 4-tab bottom bar, with pluggable Community Themes in `/themes`.
5. **4-pillar ecosystem.** Core OS, Community Vertical Blueprints, Artifact & Rule Packs, and Community Themes.

## Repository layout

```
docs/                 Architecture, RBAC / Change Card, UI Shell specs
specs/v0/             JSON Schemas for /_OS/ and community packs
themes/               Community Themes (Obsidian Dark default)
blueprints/           Vertical Blueprints (synthetic Italian S.r.l. reference)
examples/             Bundled synthetic Demo Vaults for the UI Shell
apps/shell/           Runnable React + TypeScript UI Shell prototype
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

The prototype ships two isolated synthetic Vaults:

| Vault | Entity | Kind |
| --- | --- | --- |
| Demo Business Vault | Acme Italia S.r.l. | Business |
| Demo Personal Vault | Demo Personal Vault | Personal |

Switching Vaults reloads the tree, chat, inbox, and preview from that Vault only. Use the role switcher to test `Owner` / `Admin` / `User` / `Viewer`. Only **Owner** can apply or roll back the Change Card demo.

Production build and checks:

```bash
npm run validate
npm --prefix apps/shell run typecheck
npm --prefix apps/shell run build
```

## Documentation

| Doc | Purpose |
| --- | --- |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Vault-First `/_OS/` layout, isolation, VaultAdapter |
| [docs/RBAC_AND_CHANGE_CARD.md](./docs/RBAC_AND_CHANGE_CARD.md) | Login with Grok, private chats, RBAC, Change Card lifecycle |
| [docs/UI_SHELL.md](./docs/UI_SHELL.md) | Desktop / mobile interaction spec and theme token contract |
| [specs/v0/](./specs/v0/) | Declarative JSON Schemas |
| [blueprints/](./blueprints/) | Community Vertical Blueprints |
| [themes/](./themes/) | Community Themes |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute Core OS, blueprints, packs, and themes |

## Four pillars

1. **Core OS** — Vault adapters, Steward runtime contracts, RBAC, Change Cards, UI Shell.
2. **Community Vertical Blueprints** — reusable `/_OS/` starting points published at [ceoos.org/blueprints](https://ceoos.org/blueprints).
3. **Artifact & Rule Packs** — associative classification rules and Artifact definitions.
4. **Community Themes** — tokenized visual systems hosted in `/themes`.

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md). All contributions must use synthetic data and preserve Vault isolation.

## License

Apache License 2.0. See [LICENSE](./LICENSE).
