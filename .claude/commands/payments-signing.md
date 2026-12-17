---
description: Autonomously build Yape QR payments with screenshot reading, electronic document signing, WhatsApp codes via Meta, commission-free photos and a spending cap for selfie search
---

Run the work described in `docs/payments-signing/INSTRUCTIONS.md` from start to finish, autonomously and without stopping between blocks, in the order A, B, C, D, E, F.

Everything in the repository is written in English: branches, code, commits, PRs, migrations, Swagger and agent documents. Only text that end users see in the app stays in Spanish.

Before starting:
1. Read `AGENTS.md`, `CONTRIBUTING.md`, `docs/HANDOFF.md`, `FEATURES.md`, `docs/despliegue.md` and `docs/payments-signing/INSTRUCTIONS.md`.
2. Check `git status` in the platform and the submodules and keep any changes made by others.
3. Check the work log (section I): if some blocks are already closed, continue from the first one missing.

On December 17 the owner authorized in writing commit, push, pull requests and merge into `main`/`master` for this work, under the conditions in item 0.3 of the instructions:
- tag `pre-payments-signing` before the first merge;
- merge block by block, only with green verification and the demo intact;
- nothing into `main` between Friday the 18th at 20:00 and Sunday the 20th.

Never `push --force`, `reset --hard` or `clean`. No payment gateways and no signing up for providers. Ask only before an irreversible and doubtful decision.

When done, leave a summary with:
- what was merged into `main`;
- links to the PRs;
- verification results;
- screenshots at 390 and 1440 px;
- the owner's pending items.

$ARGUMENTS
