# Community Themes

ceoos themes are pluggable token packs hosted in this directory. Files in `themes/` are licensed under Apache-2.0; see [`LICENSE`](./LICENSE). The UI Shell loads `tokens.css` at runtime and labels the selector with the theme `name`.

## Official themes

| Directory | Name | Role |
| --- | --- | --- |
| [`obsidian-dark/`](./obsidian-dark/) | Obsidian | Default Shell theme |
| [`minimal-slate/`](./minimal-slate/) | Minimal Slate | Second example proving the theme contract |

## Contract

Each theme directory must contain:

- `theme.json` — validates against [`specs/v0/theme.schema.json`](../specs/v0/theme.schema.json)
- `tokens.css` — CSS custom properties listed in [`docs/UI_SHELL.md`](../docs/UI_SHELL.md)

Required CSS tokens:

`--ceoos-bg`, `--ceoos-surface`, `--ceoos-surface-2`, `--ceoos-border`, `--ceoos-text`, `--ceoos-text-muted`, `--ceoos-accent`, `--ceoos-accent-soft`, `--ceoos-danger`, `--ceoos-warning`, `--ceoos-radius`, `--ceoos-font-sans`, `--ceoos-font-mono`, `--ceoos-shadow`.

## Contribute a theme

1. Copy `obsidian-dark/` to `themes/<your-slug>/`.
2. Change `id`, `name`, token values, and `tokens.css`.
3. Run `npm run validate`.
4. Load the theme from the Shell Theme selector during local development.

Keep body text contrast high on `--ceoos-bg` and `--ceoos-surface`. Do not embed remote tracking pixels or Vault data in a theme.
