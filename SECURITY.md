# Security Policy

ceoos (ceoos.org) treats Vault isolation, private chats, and `/_OS/` integrity as security boundaries.

## Supported versions

| Version | Supported |
| --- | --- |
| `main` / current public prototype | Yes |
| Older snapshots | No |

## Reporting a vulnerability

Report suspected vulnerabilities privately. Do not open a public issue that includes exploit details, Vault data, credentials, or personal information.

Preferred channel:

1. Use GitHub private vulnerability reporting on the public ceoos repository, if it is enabled.
2. If private reporting is unavailable, contact the maintainers through the ceoos.org site and ask for a private security channel. Include only the minimum detail needed to establish contact.

Please include:

- affected component (`apps/shell`, specs, adapter contract, or docs)
- impact on Vault isolation, authentication, RBAC, or Change Card integrity
- reproduction steps using synthetic data only

## What to expect

Maintainers will acknowledge a complete report, investigate, and coordinate a fix and disclosure timeline. Please give a reasonable opportunity to remediate before any public disclosure.

## Scope notes

- Cross-Vault data access, chat leakage, and unauthorized `/_OS/` mutation are in scope.
- Findings that require real customer Vaults or secrets are out of scope for public reproduction. Use the synthetic demo Vaults.
- Denial-of-service against third-party infrastructure is out of scope.

## Safe harbor

Good-faith research that respects this policy, uses synthetic data, and avoids privacy harm will not be pursued as a hostile action. This policy does not authorize testing against systems or Vaults you do not own.
