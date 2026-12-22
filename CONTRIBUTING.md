# Contributing to ceoos

Thank you for contributing. ceoos is a public repository. Every pull request must preserve Vault isolation, privacy, and the Vault-First contract.

## Ground rules

- **Synthetic data only.** Never commit real company names tied to living people, financial figures from real entities, tax IDs, IBANs, card numbers, emails, or personal names. Use placeholders such as `Acme Italia S.r.l.` and `Demo Personal Vault`.
- **Air-gapped Vaults.** Do not add features that copy, join, or aggregate data across Business, Family, or Personal Vaults.
- **Vault-First.** Specs, rules, Artifacts, and UI versions belong in the Entity `/_OS/` tree, not in a proprietary sidecar.
- **Owner-only `/_OS/` mutation.** Self-modification of `/_OS/` goes through a Change Card with preview diff and 1-click rollback.
- **Conventional commits.** Use `feat`, `fix`, `chore`, `docs`, `refactor`, or `test`.

## Ways to contribute

### 1. Core OS

Core OS lives in `apps/shell/`, `docs/`, and `specs/v0/`.

1. Open an issue describing the change.
2. Keep pull requests focused.
3. Run:

   ```bash
   npm install
   npm --prefix apps/shell install
   npm run validate
   npm --prefix apps/shell run typecheck
   npm --prefix apps/shell run build
   ```

4. If you change the Shell UI, verify desktop 3-column and mobile bottom-bar layouts.

### 2. Community Vertical Blueprints

Blueprints live under `blueprints/<slug>/` and are listed at [ceoos.org/blueprints](https://ceoos.org/blueprints).

A blueprint directory should contain:

- `blueprint.json` — validates against `specs/v0/vertical-blueprint.schema.json`
- `rule-pack.json` — validates against `specs/v0/rule-pack.schema.json`
- `artifacts/*.json` — each file validates against `specs/v0/artifact.schema.json`
- a short `README.md` describing the Vertical, intended Entity kind, and synthetic assumptions

Start from `blueprints/italian-srl-finance/`. Keep all figures and counterparties fictional.

### 3. Artifact and Rule Packs

Rule Packs classify documents and ledger rows with **signature-based associative rules**, for example:

```text
CHANNEL_DIR|COUNTERPARTY
```

A rule matches a signature key built from Vault-local fields and assigns a Vertical, Folder, or Artifact. Packs must not reference another Vault.

Validate packs with `npm run validate`.

### 4. Community Themes

Themes live under `themes/<slug>/`:

- `theme.json` — validates against `specs/v0/theme.schema.json`
- `tokens.css` — CSS custom properties matching the token contract in `docs/UI_SHELL.md`

Copy `themes/obsidian-dark/` or `themes/minimal-slate/`, change tokens, and confirm the Shell Theme selector can load the new theme. Keep contrast high enough for body text on surfaces.

## Schema validation

`specs/v0/validate.mjs` checks:

- every `themes/*/theme.json`
- every blueprint JSON file
- every demo Vault `/_OS/` JSON file

against `specs/v0/*.schema.json`.

## Pull request checklist

- [ ] No real or confidential data
- [ ] Vault isolation preserved
- [ ] Schemas updated if the `/_OS/` contract changed
- [ ] `npm run validate` passes
- [ ] Shell typecheck and production build pass when UI code changed
- [ ] Docs updated when behavior or contracts changed

## Code of conduct

Be precise, respectful, and privacy-preserving. Security issues that could leak Vault data should be reported privately to the maintainers rather than filed as public issues with exploit details.
