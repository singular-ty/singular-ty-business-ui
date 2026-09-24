# Singular/ty Defense Solutions Command Center

Private business Command Center for Singular/ty Defense Solutions. This repository is the private product UI. Do not redistribute, publish, or expose its source, configuration, screenshots, or operational data.

## What it is

A business product copy of the Singular/ty Defense Solutions command-center UI, rebuilt from the owned v0 User Interface. It provides a dark operations workspace for intelligence, security operations, dashboards, and evidence review. The Evidence Explorer module is retained for local evidence-dump workflows.

## Quick start

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

After `.env.local` exists locally, the same start is:

```bash
npm install && npm run dev
```

Open the local URL printed by Next.js. Fill values in `.env.local` only when a module requires them. Keep that file untracked.

## Versions merged

This tree is the full union of authorized UI source versions **315, 317, 334, 335, and 381**. Precedence is 315 < 317 < 334 < 335 < merged gap-fill < 381 (newest content wins on conflicts). See `MERGE_MANIFEST.md` for ordinals, page counts, and the Signalframe inventory.

## Signalframe

Signalframe is included in this seed:

- `app/signalframe/` — Signalframe workspace page
- `components/signalframe/` — frames, toolbar, control panel, and relay UI
- `lib/signalframe/`, `lib/signalframe-bridge.ts`, `lib/signalframe-markdown.ts`, and `types/signalframe.ts`

## Brand assets

The supplied Singular/ty Defense Solutions brand assets live in `public/branding/`:

- `singular-ty-defense-solutions-logo.png` — full master brand mark
- `logo-mark.png` — square sidebar emblem

The logo assets are included for this private business product copy.

## Evidence Explorer

Evidence Explorer is useful for reviewing local dumps. Set `EVIDENCE_ROOT` in your private `.env.local` when local evidence files are available; it is optional for the UI shell.

## Security

No secrets are stored in this repository.

- `.env.example` and `.env.template` list key names only, with empty values.
- Never commit `.env.local`, credentials, tokens, or operational dumps.
- Store secrets in Bitwarden and inject them locally or through the approved deployment system.
- Keep `EVIDENCE_ROOT` pointed only at authorized local data.
- `HOLD_VYRNA_UNSYNC` remains noted in `.env.example`: lattice sync is not claimed; do not treat this UI copy as an authorization to sync or disclose data.

## Screenshots

_Add approved product screenshots here before internal distribution._

## Provenance

See `MERGE_MANIFEST.md` for ordinals, page counts, and the Signalframe inventory. `SETUP.md` and `CONTRIBUTING.md` cover local setup and contribution notes.
