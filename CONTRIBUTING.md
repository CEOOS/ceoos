# Contributing to ceoos

Thank you for contributing. ceoos is a public **Open-Spec & Source-Available Core** repository. Every pull request must preserve Vault isolation, privacy, and the Vault-First contract.

## Split licensing

- Core application (`apps/shell/`, root packages): Elastic License 2.0. See [`LICENSE`](./LICENSE).
- Open specs, blueprints, and themes (`specs/`, `blueprints/`, `themes/`): Apache-2.0. See the `LICENSE` file in each directory.
- Details: [`NOTICE`](./NOTICE).

Do not describe the ELv2 core as OSI Open Source.

## Contributor License Agreement

External contributions require acceptance of [`CLA.md`](./CLA.md) before merge. The CLA grants TYNK SRL a perpetual, worldwide, irrevocable, royalty-free, sublicensable license, including commercial relicensing rights for ceoos Unlimited.

State the following in the pull request:

```text
I have read and agree to the ceoos CLA (CLA.md). I am legally entitled to grant the licenses in that agreement.
```

Corporate contributors must use the Corporate CLA path in `CLA.md`.

## Ground rules

- **Synthetic data only.** Never commit real company names tied to living people, financial figures from real entities, tax IDs, IBANs, card numbers, emails, or personal names. Use placeholders such as `Acme Italia S.r.l.` and `Demo Personal Vault`.
- **Air-gapped Vaults.** Do not add features that copy, join, or aggregate data across Business, Family, or Personal Vaults.
- **Vault-First.** Specs, rules, Artifacts, and UI versions belong in the Entity `/_OS/` tree, not in a proprietary sidecar.
- **Owner-only `/_OS/` mutation.** Self-modification of `/_OS/` goes through a Change Card with preview diff and 1-click rollback.
- **Conventional commits.** Use `feat`, `fix`, `chore`, `docs`, `refactor`, or `test`.
- **No trademark grant.** See [`TRADEMARKS.md`](./TRADEMARKS.md).

## Ways to contribute

### 1. Source-available core

The core lives in `apps/shell/` and related root packages. `docs/` describes the contracts.

1. Open an issue describing the change.
2. Keep pull requests focused.
3. Accept the CLA.
4. Run:

   ```bash
   npm install
   npm --prefix apps/shell install
   npm run validate
   npm --prefix apps/shell run typecheck
   npm --prefix apps/shell run build
   ```

5. If you change the Shell UI, verify desktop 3-column and mobile bottom-bar layouts.

### 2. Community Vertical Blueprints

Blueprints live under `blueprints/<slug>/` and are listed at [ceoos.org/blueprints](https://ceoos.org/blueprints). They are Apache-2.0.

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

Themes live under `themes/<slug>/` and are Apache-2.0:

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

- [ ] CLA accepted
- [ ] No real or confidential data
- [ ] Vault isolation preserved
- [ ] Correct license headers / directory LICENSE respected
- [ ] Schemas updated if the `/_OS/` contract changed
- [ ] `npm run validate` passes
- [ ] Shell typecheck and production build pass when UI code changed
- [ ] Docs updated when behavior or contracts changed

## Security and conduct

Report vulnerabilities privately as described in [`SECURITY.md`](./SECURITY.md). Be precise, respectful, and privacy-preserving.
