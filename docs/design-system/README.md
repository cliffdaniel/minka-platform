# Design system

The Runkay design system is runkay-web's **Storybook**, published at
[design.runkay.com](https://design.runkay.com) (until the owner sets that address up, at
[jdanielarenasv.github.io/runkay-platform/design-system/](https://jdanielarenasv.github.io/runkay-platform/design-system/)).
Its sidebar is the contract for component names and levels: Introduction, Foundations, Atoms,
Molecules, Organisms, Templates and Product.

- **Tokens:** [`packages/design-tokens`](../../packages/design-tokens/README.md)
  (`@runkay/design-tokens`), built with Style Dictionary. Web reads its CSS; mobile mirrors it in
  `runkay-mobile/src/theme/tokens.ts`, and a test fails if they drift apart.
- **Stories and docs pages:** `runkay-web/src/presentation/components/<level>/<Component>/`
  (colocated CSF 3 stories) and `runkay-web/src/presentation/components/foundations/*.mdx`.
- **Run it:** `npm run storybook -w runkay-web`; publish it with `npm run storybook:deploy`
  ([deployment](../operations/deployment.md#design-system-storybook)).
- **Brand source files** (logo and mascot): [`docs/brand/`](../brand/).

The old HTML site that lived in this folder was retired in block A of the web redesign
(December 2026); its history is in Git.
