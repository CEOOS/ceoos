# Localization and Jurisdiction Taxonomies

ceoos separates **how a person reads the Shell** from **how a Vault keeps statutory books**. Those two axes never collapse into one setting.

## Two-axis decoupling

| Axis | Scope | Examples | Stored where |
| --- | --- | --- | --- |
| UI language (`uiLocale`) | Per user | `en`, `it`, `fr`, `de`, `es`, `pt-BR` | User preference, not the Vault |
| Jurisdiction taxonomy | Per Vault | `IT` + `S.r.l.` + `IT-OIC` + `EUR` | `/_OS/manifest.json` |

A user can manage a French SAS on PCG, or an Italian S.r.l. on OIC, entirely in English or any other supported UI language. Changing `uiLocale` never rewrites the Vault country, legal form, currency, fiscal year, or accounting standard.

```mermaid
flowchart LR
  User["User preference<br/>uiLocale"] --> Shell["UI chrome + displayLabels"]
  Vault["Vault /_OS/manifest.json<br/>jurisdiction · legalForm · currency · fiscalYear · accountingStandard"] --> Statutory["Statutory codes + nativeLabel"]
  Statutory --> Shell
  Statutory --> Export["Statutory export<br/>native labels only"]
```

## Target markets

Community Jurisdiction Packs cover:

- **Europe:** EU-27 plus the United Kingdom, Switzerland, Norway, Iceland, and Liechtenstein. Core packs exist for IT, FR, DE, GB, ES, NL, and CH. Other European countries use the **EU / IFRS** fallback until a dedicated pack is installed.
- **Americas and Oceania:** United States, Canada, Australia, Argentina, and Brazil.

Each registry entry lists supported `legalForms`, `accountingStandards` for statutory P&L and Balance Sheet, and `currencies`.

## Vault jurisdiction fields

`/_OS/manifest.json` may declare:

- `jurisdiction` — ISO 3166-1 alpha-2 country code, or `EU` for the IFRS fallback
- `legalForm` — for example `S.r.l.`, `SAS`, `GmbH`, `Ltd`, `AG`, `S.L.`, `B.V.`, `LLC`, `C-Corp`, `Pty Ltd`, `S.R.L.`, `Ltda.`
- `currency` — ISO 4217, for example `EUR`, `USD`, `CAD`, `AUD`, `ARS`, `BRL`, `GBP`, `CHF`
- `fiscalYear` — start and end months
- `accountingStandard` — for example `IT-OIC`, `FR-PCG`, `DE-HGB-SKR`, `UK-FRS102`, `ES-PGC`, `EU-IFRS`, `US-GAAP`, `CA-ASPE-IFRS`, `AU-AASB`, `AR-FACPCE-NIIF`, `BR-CPC-SPED`
- `jurisdictionPackId` — installed Community Jurisdiction Pack

These fields are Vault-level. They are not user language preferences.

## Bilingual statutory mapping

Every taxonomy line item carries:

- `code` — canonical statutory code
- `nativeLabel` — label in the jurisdiction's statutory language
- `displayLabels` — map keyed by `uiLocale`

The Shell renders `displayLabels[uiLocale]` and falls back to `en`, then `nativeLabel`. Statutory exports use `code` + `nativeLabel` only, so filings stay locally compliant even when the operator works in another language.

Example: a French PCG revenue line can show **Sales of goods and services** in an English UI while the statutory export keeps **Ventes de produits fabriqués, prestations de services, marchandises**.

## How packs plug into `/_OS/`

1. Choose a registry row in [`blueprints/jurisdictions/registry.json`](../blueprints/jurisdictions/registry.json).
2. Install a Jurisdiction Pack such as [`blueprints/jurisdictions/fr-sas-pcg/pack.json`](../blueprints/jurisdictions/fr-sas-pcg/pack.json) into the Vault.
3. Write the pack's country, legal form, currency, fiscal year, and accounting standard onto `/_OS/manifest.json`.
4. Install a Vertical Blueprint, for example [`blueprints/italian-srl-finance/`](../blueprints/italian-srl-finance/), whose optional jurisdiction fields match the Vault.
5. Keep Rule Packs and Artifacts intra-Vault. Localization never copies data across Vaults.

Jurisdiction Packs and Vertical Blueprints are Apache-2.0 open specs. The Shell that renders them is part of the ELv2 source-available core.

## Schemas

- [`specs/v0/jurisdiction-pack.schema.json`](../specs/v0/jurisdiction-pack.schema.json)
- [`specs/v0/jurisdiction-registry.schema.json`](../specs/v0/jurisdiction-registry.schema.json)
- [`specs/v0/manifest.schema.json`](../specs/v0/manifest.schema.json)
- [`specs/v0/vertical-blueprint.schema.json`](../specs/v0/vertical-blueprint.schema.json)

## Prototype demonstration

The UI Shell ships three isolated synthetic Vaults:

| Vault | Jurisdiction badge | Purpose |
| --- | --- | --- |
| Acme Italia S.r.l. | `IT · OIC` | Italian S.r.l. on OIC |
| Demo Atelier SAS | `FR · PCG` | French SAS on PCG, manageable in English |
| Demo Personal Vault | none | Personal records, no statutory taxonomy |

The header **UI Language** switcher (`EN` / `IT` / `FR` / `ES` / `PT-BR` / `DE`) is independent of the Vault jurisdiction badge.
