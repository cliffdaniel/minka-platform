# @runkay/rules

Reglas compartidas de Runkay (antes Minka). Las importan la API (`runkay-backend`), web (`runkay-web`) y mobile (`runkay-mobile`), así validan y responden exactamente igual.

- **Contacto del organizador:**
  - RUC (prefijo de SUNAT y dígito verificador);
  - WhatsApp (celular peruano, se guarda como `+519XXXXXXXX`);
  - Instagram, Facebook, TikTok y Strava (usuario o enlace, se guardan como enlace);
  - los mensajes de error de cada campo (`contactErrorMessages`).
- **Perfil incompleto:** `missingProfileParts`, `missingPartLabels` y `listMissing`.

## Uso

```ts
import { contactFieldError, normalizeWhatsapp } from '@runkay/rules';
```

## Desarrollo

- `npm ci` en la raíz compila el paquete (`postinstall`).
- Después de editarlo, `npm run build -w @runkay/rules` o `npm run verify` en la raíz; Turborepo lo compila antes que las apps.
- Pruebas: `npm test -w @runkay/rules` (`node:test` sobre la salida de `tsc`).
- No usa APIs del navegador ni de Node (tampoco `URL`), para funcionar igual en React Native.
