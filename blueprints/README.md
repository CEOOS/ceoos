# Community Vertical Blueprints

Vertical Blueprints are reusable `/_OS/` starting points for an Entity Vault. Files in `blueprints/` are licensed under Apache-2.0; see [`LICENSE`](./LICENSE). They are published for discovery at [ceoos.org/blueprints](https://ceoos.org/blueprints).

A Blueprint never contains live Vault data. Installing a Blueprint copies declarative Verticals, Rule Packs, and Artifact definitions into **one** Vault.

## Reference Blueprint

| Directory | Entity kind | Summary |
| --- | --- | --- |
| [`italian-srl-finance/`](./italian-srl-finance/) | Business | Synthetic Italian S.r.l. finance, tax, and legal starter |
| [`business/investors/`](./business/investors/) | Business | Investor disclosure, round pack, memos, and inbound requests |
| [`business/marketing/`](./business/marketing/) | Business | Marketing and creator growth: social, monetization, ads, media kit |
| [`business/sales/`](./business/sales/) | Business | Online sales monitoring and B2B / enterprise pipeline |
| [`jurisdictions/`](./jurisdictions/) | Business | Jurisdiction registry and sample French SAS / PCG pack |

## Layout

```
blueprints/<slug>/
  blueprint.json
  rule-pack.json
  artifacts/*.json
  README.md
```

Validate with `npm run validate` from the repository root.

## Privacy

Use fictional Entities only (`Acme Italia S.r.l.`). Do not paste real ledgers, VAT filings, counterparties, or identifiers.
