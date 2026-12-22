# ceoos UI Shell

Runnable React + TypeScript + Vite prototype of the Obsidian Dark desktop 3-column Shell and the mobile 4-tab bottom bar.

This application is part of the source-available core and is licensed under the Elastic License 2.0. See the repository root `LICENSE`.

## Run

From the repository root:

```bash
npm --prefix apps/shell install
npm --prefix apps/shell run dev
```

## Demo Vaults

The Shell loads two air-gapped synthetic Vaults through `VaultAdapter`:

- Acme Italia S.r.l. (`examples/demo-vault`)
- Demo Personal Vault (`examples/demo-personal-vault`)

Use the Vault Switcher, Theme selector, and role switcher to exercise isolation, themes, and RBAC.
