# AZDecay · Grok handoff

## Scope and sources

- Flag a preservation review based on age or a low copy count.
- Overlap boundary: Cold Shelves already manage replicas and restore evidence. Use their inventory, do not implement replication or reconstruction.
- Upstream dependencies to confirm before integration: aziel-corpus, azieltether, aziel-runtime.
- See [implementation-rebuilt.pdf](docs/implementation-rebuilt.pdf), rebuilt from the full written directive. It is not the original PDF. Reconcile public fields, states and tests against current upstream interfaces before freezing v1. Keep the specs private unless redistribution is approved.
- Proposed lowercase slug `azdecay`; recheck private repos, registries and catalog collisions before publishing. Apache-2.0 starter follows nearby repo convention; review attribution and third-party content before release.

## What runs now

`npm test` runs synthetic CLI and direct-library cases. `npm run preview -- fixtures/example.json` runs `assess-review` without contacting or updating anything. Validator rejects unknown fields, bad types and out-of-policy sizes or IDs. The checked-in schema and declaration file describe the draft interface. Candidate metadata is inert and not the Runtime catalog schema. Nothing in this starter mints a Runtime receipt, proves identity, authenticates a user, or asserts deployment status.

## Complete next

Get last verification from independent restore evidence; count failure domains, not mirrors. Prioritize read-only checks. No deletion, migration, or claim of future integrity.

## Integration sequence (approval required)

1. Pin upstream revisions and audit private/active branches; verify staged interfaces with their owners. Adapt the preview to the existing FragGate slug/op path and ResultEnvelope; route any future effect through DecisionGATE. Do not create a second public execution door. Refuse unknown, unauthorized and unsupported operations explicitly. Keep disconnected behavior honest.
2. Add a nonproduction AZOS registered-command adapter only after validating its current policy and session contract; preview must remain side-effect-free. Preserve typed reason codes and no-network fixture operation. Reuse established QNM transport where called for; adapters must be opt-in and fail closed when missing.
3. Use Runtime session receipt plumbing for any future real calls, including execution digest, stable input/output hashes, and caller-visible verified vs unknown outcomes. Reuse ForgeReceipts/TemporalLock formats and audit mappings; never mint local hashes as runtime receipts or publish sensitive payloads. Never rewrite earlier receipts. Test offline verification, rejection, retry, stale evidence and privacy redaction with synthetic data.
4. Map the draft candidate to the current Softwares Plain/Gate/Lock classification and live/stub policy. After a staging check, let downstream GodLock, Corpus and identity surfaces consume the canonical `GET /v1/software` data; verify agreement and links. No Worker, DNS, website, registry, release or production changes without explicit approval.
5. Verify success, negative cases, exact schema parity, size limits, no implicit I/O, and no unapproved effect through the Runtime and AZOS entry points. Verify deployment identity, catalog honesty and stale rollback path on staging. Roll back the adapter/catalog registration if approved deployment fails; keep receipts and evidence.

## Release gates

Review the reconstructed specs against upstream contracts, complete private collision check, approve contracts and threat/privacy review, pass staging and compatibility tests, then request user approval for each production change. Do not merge, release or deploy on the strength of the starter tests.
