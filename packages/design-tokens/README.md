# @runkay/design-tokens

The single source of Runkay's design tokens: colors, type, space, radius, elevation, motion and layout. The tokens are written in the [W3C Design Tokens format](https://www.designtokens.org/tr/drafts/format/) (`tokens/*.tokens.json`) and built with [Style Dictionary](https://styledictionary.com/) 5.

The design system that uses them lives in the web's Storybook (`runkay-web`, published at `design.runkay.com`): its Foundations pages are drawn from `dist/json/tokens.json`, never copied by hand.

## Outputs

`npm run build -w @runkay/design-tokens` (also run by `npm ci` at the root and by Turborepo before any package that depends on this one) writes:

| Import                              | File                    | Used by                                                                                                                   |
| ----------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `@runkay/design-tokens/tokens.css`  | `dist/css/tokens.css`   | Web: `app/globals.css` imports it. Every token is a `--runkay-<group>-<name>` variable.                                   |
| `@runkay/design-tokens/tokens.json` | `dist/json/tokens.json` | Storybook's Foundations pages and the tests: every token with its CSS variable, CSS value, JavaScript value and metadata. |
| `@runkay/design-tokens` (`tokens`)  | `dist/js/tokens.js`     | JavaScript that cannot read CSS variables (share images, Wiku's SVG palette) and, later, mobile.                          |

In JavaScript, px lengths and ms durations are numbers (logical units) and keys are camelCase (`tokens.color.panelBg`, `tokens.space['4']`, `tokens.spring.bounce`). In `tokens.json`, `values` keeps the source's kebab-case keys.

`dist/` is not versioned.

## Groups

| Group                                                           | CSS variable                                                                                         | What it holds                                                                                                                                                                                    |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `color`                                                         | `--runkay-color-*`                                                                                   | Section 3.1 of the web redesign (`cream`, `paper`, `sand`, `soft`, `panel-bg`, `ink`, `muted`, `green`, `lime`, the status pairs, `scrim`, the focus ring) and the names of before the redesign. |
| `gradient`                                                      | `--runkay-gradient-*`                                                                                | `photo-scrim`, behind any text on photos.                                                                                                                                                        |
| `space`                                                         | `--runkay-space-*`                                                                                   | 4-point scale: `space.n` is n × 4 px; `space.section` is 110 px.                                                                                                                                 |
| `radius`                                                        | `--runkay-radius-*`                                                                                  | `10`, `14`, `18`, `24`, `28`, `32`, `40` and `pill`.                                                                                                                                             |
| `shadow`, `z`                                                   | `--runkay-shadow-*`, `--runkay-z-*`                                                                  | Elevation: `card`, `popover`, `ticket`; stacking order `base` to `toast`.                                                                                                                        |
| `duration`, `easing`, `spring`                                  | `--runkay-duration-*`, `--runkay-ease-*`, `--runkay-spring-*`                                        | Motion. Springs (stiffness, damping) are for the motion library: `snappy`, `soft`, `bounce` (Wiku).                                                                                              |
| `font`, `fontWeight`, `text`                                    | `--runkay-font-*`, `--runkay-weight-*`, `--runkay-text-<style>-{size,line,tracking,weight}`          | Geist; the text styles `display-xl` to `eyebrow`. Display and heading sizes scale with `clamp()` between 390 and 1280 px wide.                                                                   |
| `layout`, `breakpoint`, `focus`                                 | `--runkay-layout-*`, `--runkay-breakpoint-*`, `--runkay-focus-*`                                     | Page width and gutters, target sizes, the fixed `DateBadge` box; breakpoints 390 to 1440; focus ring.                                                                                            |
| `border`                                                        | `--runkay-border-*`                                                                                  | Border widths: `hairline` (1px) for cards, fields and dividers, `strong` (2px) for emphasis.                                                                                                     |
| `illustration`                                                  | none                                                                                                 | Wiku's fur colors: illustration only, never UI, so they are not CSS variables.                                                                                                                   |
| `typeSize`, `lineHeight`, `letterSpacing`, `motionMs`, `layers` | `--runkay-type-*`, `--runkay-line-*`, `--runkay-tracking-*`, `--runkay-motion-*`, `--runkay-layer-*` | Before the redesign. **Deprecated**: blocks B and C move the components to `text`, `duration` and `z`.                                                                                           |

A token marked `$deprecated` says what replaces it; a legacy name with the same value as a redesign token is an alias of it (`color.canvas` → `color.cream`). Remove a deprecated token once nothing uses it.

## Changing a token

1. Edit the `tokens/*.tokens.json` file of its group (`$value`, `$type`, `$description`; `$deprecated` with the replacement).
2. `npm run build -w @runkay/design-tokens && npm test -w @runkay/design-tokens`.
3. Check the contrast test in web (`runkay-web/src/presentation/theme/tokens.a11y.test.ts`): every text and background pair stays AA.
4. Mobile mirrors the tokens in `runkay-mobile/src/theme/tokens.ts`; its `tokens-sync` test fails until the mirror matches `dist/json/tokens.json`.
