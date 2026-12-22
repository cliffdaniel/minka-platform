# Runkay logo and mascot

The owner chose them in chat on December 20, 2026:

- **Logo:** «La R veloz». It is a heavy italic R with three speed cuts on the left.
- **Mascot:** «Wiku canchero», Wiku the vicuña in full body.
    - He stands with his arms crossed and wears sport sunglasses and a finisher medal.
    - He wears a white tee, green shorts and dark shoes with lime soles.

The rename to Runkay is already merged (PR #67). It left a placeholder «R» in the swappable mark: `BrandMark` in web and `LogoMark` in mobile. This work puts the chosen logo in its place and adds Wiku to the Design System.

## 0. How to work

- Read `AGENTS.md` and `CONTRIBUTING.md` first.
- Start from an up-to-date `main` and work on the branch `feat/runkay-logo-mascot`. Use a branch with the same name in each submodule you touch.
- Everything in the repository is written in English. Only text that users see stays in Spanish.
- Use only Design System tokens. The drawings use ink `#14231C`, green `#265846`, lime `#C6F135` and cream `#FFFBF2`.
    - The vicuña fur colors (`#C8894F`, `#A56E3C`, `#F4E6D3`, `#6B4426`) belong to the illustration only.
    - Record them in `docs/design-system/` as illustration colors. Do not use them for UI.
- Commit, push and open pull requests. Do not merge into `main` unless the owner authorizes it in chat.
- Never `push --force`, `reset --hard` or `clean`.

## 1. Source files

The source drawings are in `docs/brand/`. They are plain SVG with a 120 × 120 viewBox; Wiku's is 340 × 460.

| File                        | What it is                                   |
| --------------------------- | -------------------------------------------- |
| `runkay-mark.svg`           | The R in ink, for light backgrounds          |
| `runkay-mark-light.svg`     | The R in cream, for dark backgrounds         |
| `runkay-app-icon-lime.svg`  | App icon: ink R on a lime tile (main icon)   |
| `runkay-app-icon-green.svg` | Small icon: lime R on a green tile           |
| `wiku-idle.svg`             | Wiku, full body, on a transparent background |

The R uses an SVG `mask` for the speed cuts.

- In React Native, use `react-native-svg`, which supports masks.
- Alternatively, turn the cuts into a single compound path, as long as it looks the same.

## 2. Scope

1. **Mark.**
    - Replace the placeholder «R» in `BrandMark` (web) and `LogoMark` (mobile) with «La R veloz».
    - Keep the component's existing props, sizes and color variants: ink on light, cream on dark, and lime when it sits on green.
    - Keep the wordmark «runkay» in Geist Bold next to it, as the rename built it.
2. **Icons.**
    - Regenerate the favicon, web icons, PWA manifest icons, and the Android and iOS launcher icons from `runkay-app-icon-lime.svg`, at every size the project already ships.
    - Android adaptive icons: the R goes on the foreground layer and lime on the background layer, inside the safe zone.
    - Keep file names and paths, so nothing else has to change.
3. **Email headers and the beta gate.** Wherever the placeholder mark appears, it now shows the R veloz.
4. **Mascot in the Design System.**
    - Add Wiku as an illustration component with the same name in both apps: `Mascot`, in `Foundations/Illustrations` or wherever the inventory places illustrations.
    - Give it a `size` prop and an accessible label «Wiku».
    - Add its Storybook story in web and mobile, and add it to `docs/design-system/inventario.md`.
    - Do **not** place Wiku on product screens yet.
    - In the report, propose up to three places for Wiku (for example the beta gate, empty states, the 404 page or the end of registration) so the owner can approve them.
5. **Docs.**
    - Record the logo and the mascot in `docs/design-system/index.html` (brand section) with a usage note: minimum size of the mark, the clear space around it, and the backgrounds it may sit on.
    - Update `FEATURES.md` only if something users see changes beyond the mark and icons.

## 3. Verification and report

- Run `npm run verify` from the root and `npm run test:stories` in web.
- Open the web home, the beta gate and an email preview in the browser and check the new mark.
- On the Android emulator, check the launcher icon and the app header.
- The brand-name guard tests must keep passing.
- When done, update `docs/handoff.md` and `docs/project-status.md`.
- Tell the owner in chat:
    - the pull request links;
    - screenshots of the mark, the app icon and Wiku's story;
    - the places proposed for Wiku.
