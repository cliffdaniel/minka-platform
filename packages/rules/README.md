# @runkay/rules

Shared Runkay rules. They are imported by the API (`runkay-backend`), the web (`runkay-web`) and mobile (`runkay-mobile`), so they validate and respond exactly the same way.

- **Organizer contact:**
    - RUC (SUNAT prefix and check digit);
    - WhatsApp (Peruvian mobile number, stored as `+519XXXXXXXX`);
    - Instagram, Facebook, TikTok and Strava (username or link, stored as a link);
    - the error messages of each field (`contactErrorMessages`).
- **Incomplete profile:** `missingProfileParts`, `missingPartLabels` and `listMissing`.

## Usage

```ts
import { contactFieldError, normalizeWhatsapp } from '@runkay/rules';
```

## Development

- `npm ci` at the root builds the package (`postinstall`).
- After editing it, run `npm run build -w @runkay/rules` or `npm run verify` at the root; Turborepo builds it before the apps.
- Tests: `npm test -w @runkay/rules` (`node:test` on the output of `tsc`).
- It uses no browser or Node APIs (not even `URL`), so it works the same in React Native.
