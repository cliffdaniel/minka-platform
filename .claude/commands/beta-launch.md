---
description: Autonomously launch the private online beta with the Perú Trail Series 2026 events and photos, demo accounts for every profile, WhatsApp notices and a coverage report
---

Run the work in `docs/beta-launch/INSTRUCTIONS.md` from start to finish, autonomously and without stopping between blocks, in the order A, B, C, D, E, F, G, H, I.

Everything in the repository is written in English: branches, code, commits, PRs, migrations, Swagger, scripts and agent documents. Only text that end users see in the app stays in Spanish.

Before starting:
1. Read `AGENTS.md`, `CONTRIBUTING.md`, `docs/HANDOFF.md`, `FEATURES.md`, `docs/despliegue.md` and `docs/beta-launch/INSTRUCTIONS.md`.
2. Check `git status` in the platform and the submodules and keep any changes made by others.
3. Check the work log (section K) and continue from the first open block.

Another agent may be running `/cobros-firmas`: work in a separate `git worktree` on `feat/beta-launch` and do not edit the files that work owns.

On December 17 the owner authorized in writing commit, push, pull requests and merge into `main`/`master` for this work, under the conditions in item 0.3 of the instructions:
- tag `pre-beta-launch` before the first merge;
- merge block by block, only with green verification.

Production deploys are manual promotions after the smoke test in block I. The last promotion is by Friday, December 18 at 18:00 Lima time; nothing is promoted after that until Sunday the 20th unless the owner asks in chat.

Never `push --force`, `reset --hard` or `clean`. Do not sign up for accounts or accept terms for the owner. Never commit photos, logos or real people's data, and never download photos from social networks or websites. Use the defaults in section L until the owner decides. Ask only before an irreversible and doubtful decision.

When done, leave a summary with:
- what was merged and promoted;
- the beta URL (not the access code);
- links to the PRs;
- verification and screenshots;
- photo counts per event;
- `COVERAGE.md`;
- what the owner still has to provide.

$ARGUMENTS
