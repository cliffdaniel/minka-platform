---
description: Rebuild the whole Runkay web (84 screens) on a fully defined design system, with React Aria controls, Motion animations, an animated Wiku, TanStack Query with server hydration, Server Actions, real photos and WCAG 2.2 AA
---

Run the work in `.agents/tasks/web-redesign/INSTRUCTIONS.md` from start to finish, block by block (section 11).

The reference pack (screens, mockups and photos) is in `.agents/tasks/web-redesign/reference/`.

Everything in the repository is written in English. Only text that end users see stays in Spanish.

Work fully on your own, from Block 0 to the end, without waiting for me:

- **I authorize the merge of every block** into its default branch (`main`, or `master` in runkay-web), in every repository, as soon as the block's local verification is green. For each block:
    1. validate locally (GitHub Actions is paused);
    2. commit, push and open the pull request, with the commands and results in its description;
    3. merge it;
    4. update the submodule reference in the platform;
    5. go on to the next block.
- **Never merge a block that is not green.** Fix it first.
- **Do not stop to ask me questions.** Take the most reasonable decision within the instruction, write it down in the report, and carry on.
- **Things only I can do** (an account, a payment, a secret, a DNS or Vercel setting) go in `.agents/tasks/web-redesign/OWNER_TODO.md`, with exact steps. Leave a working fallback and keep going.
- **Stop only for something that cannot be undone:** dropping data, or breaking the running beta at runkay.com. Leave that block's PR unmerged, write why, and continue with the blocks that do not depend on it.
- Never `push --force`, `reset --hard` or `clean`. Migrations are non-destructive. When done, leave the report described in section 12.

$ARGUMENTS
