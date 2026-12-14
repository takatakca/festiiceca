# FESTI-ICE — LIVE verification record and cPanel read-only gate

Date: 2026-12-14 (EST)  
Scope: FESTI-ICE only. Read-only verification and documentation. No purchase, payment, refund, email/send, DNS, secret, database migration/restore, deployment/promotion, restart, feature-flag activation, reset, logout or merge.

## Current source and CI

- Repository main: `1d4d1d3f48a7fbad67f0be11f5b3c498422f5d4a`.
- Application CI `49244637845`: SUCCESS on this exact SHA.
- PostgreSQL guard `49244637803`: SUCCESS on this exact SHA; isolated fixtures only, not production DB proof.
- GitHub Vercel commit status on main is SUCCESS, but is only integration evidence.

## Last positive public observation — historical, not fresh proof for this pass

An earlier read-only observation on 2026-12-14 recorded:
- `https://festiiceca.vercel.app/api/health` returning `deploymentSha=1d4d1d3f48a7fbad67f0be11f5b3c498422f5d4a`;
- readable root and `/billets`;
- staff APIs returning fail-closed responses.

That observation remains useful historical evidence about the Vercel alias. It is **not** treated as a fresh certification of the current authoritative production runtime in this successor record.

Later supervisor passes could not independently reproduce usable public DNS/TLS/HTTP evidence from their network path. That limitation is not proof of outage.

## Authoritative hosting decision

The canonical Drive hosting registry decision O-18 keeps FESTI-ICE on **MochaHost/cPanel** unless the owner explicitly changes that decision.

Therefore:
- do not treat the Vercel alias as the authoritative release target solely because an older public fetch succeeded;
- do not infer a Coolify migration;
- do not build, sync, restart or alter DNS before the existing cPanel application has been inventoried read-only.

## Required cPanel inventory — read-only only

The next hosting gate is an authenticated read-only inventory of the existing FESTI-ICE Node application. Record all of the following without changing configuration:

| Field | Required evidence |
| --- | --- |
| Application | cPanel/Application Manager app name or identifier |
| Account scope | hosting account/user owning the app |
| App path | exact application/document root |
| Node | selected Node.js version |
| Passenger | Passenger/Application Manager state and non-secret configuration |
| Startup | exact startup file/command |
| Hostnames | current domain/subdomain mapping |
| Release | current release/build identifier |
| Served SHA | Git SHA if exposed by release metadata or confirmed health response |
| Environment | variable names/presence only; never secret values |
| Rollback | previous release path/artifact/process that can restore prior state |
| Restart | mechanism recorded only; do not execute without separate authorization |

### Fail-closed interpretation

- Missing app/path/Node/startup/release information => runtime identity remains UNKNOWN.
- No served SHA => do not claim the cPanel runtime matches main.
- Historical `festiice-deploy.tar.gz` is not valid current-release evidence.
- A Vercel status or alias response cannot substitute for cPanel release identity while O-18 remains authoritative.
- No cPanel write, restart or deployment is authorized by this document.

## Public proof after cPanel inventory

After the authoritative app and canonical hostname are identified, perform only read-only requests:
1. `GET /`
2. `GET /api/health`
3. `GET /billets`

Record timestamp, TLS, HTTP status, relevant security/cache headers, response identity and `deploymentSha` when present.

A successful health response does not certify DB/Auth/Stripe/SMTP/ticket/QR/refund/backup/rollback independently.

## Provider scope limitation

Provider-native metadata may be consulted only when the account/team/project scope is known exactly. A 403/404 or empty project listing in a connected scope means **not visible in that scope**, not proof that the project does not exist globally.

Do not reconnect accounts, switch account context, request secrets, or bypass access controls to obtain provider evidence.

## Separate gates that remain closed

The following remain independent of cPanel hosting proof:
- authoritative production DB/backend and migration ledger;
- RLS/policies/grants and SECURITY DEFINER review;
- backup metadata and isolated restore evidence;
- TAKATAK issuer/audience/JWKS + active FESTI-ICE tenant/product membership;
- Stripe LIVE/webhook binding;
- SMTP TLS/no-send verification;
- ticket -> QR -> admission -> refund/revocation lifecycle;
- rollback rehearsal and owner acceptance.

Keep checkout, staff, operations writes, finance reads/writes, gate scanning and delivery recovery OFF until each applicable gate is separately authorized and proven.

## Release disposition

**PARTIALLY VERIFIED — NOT 100% LIVE / NOT commercially ready.**

Next exact action: authenticated **read-only** cPanel inventory of app/path/Node/Passenger/startup/release/served SHA/rollback, followed by read-only public proof on the owner-confirmed canonical hostname. No deployment or restart is part of that next action.
