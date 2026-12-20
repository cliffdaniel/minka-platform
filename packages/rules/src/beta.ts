/**
 * Private beta: one access code for the whole site, a banner on every page and the product name in a
 * single place. The API and the web read the same switches from the environment.
 */

/** The product name shown to users. The brand will change: keep it here, not spread in the copy. */
export const BRAND_NAME = 'Runkay';

export const BETA_MODE_ENV = 'RUNKAY_BETA_MODE';
export const BETA_ACCESS_CODE_ENV = 'RUNKAY_BETA_ACCESS_CODE';

/** The gate's httpOnly cookie, signed by the web server. */
export const BETA_ACCESS_COOKIE = 'runkay_beta';

/**
 * The cookie's name before the internal rename. For one release the web still accepts it (and
 * replaces it with the new one), so nobody has to type the code again (docs/HANDOFF.md).
 */
export const LEGACY_BETA_ACCESS_COOKIE = 'minka_beta';
export const BETA_ACCESS_DAYS = 30;

/** Wrong or right, each try counts: at most 10 per IP every 10 minutes. */
export const BETA_ACCESS_ATTEMPTS = 10;
export const BETA_ACCESS_WINDOW_MS = 10 * 60 * 1000;

/** Shortest code the owner may choose (it is the only lock on the whole beta). */
export const BETA_ACCESS_CODE_MIN_LENGTH = 8;
export const BETA_ACCESS_CODE_MAX_LENGTH = 64;

import { readEnv } from './env';
import type { Env } from './env';

export const isBetaMode = (env: Env) => readEnv(env, BETA_MODE_ENV)?.trim().toLowerCase() === 'true';

/** The configured code, or `undefined` when it is missing. */
export const betaAccessCode = (env: Env) => readEnv(env, BETA_ACCESS_CODE_ENV)?.trim() || undefined;

/** Why the beta settings cannot start in production; `null` when they can (or the beta is off). */
export const betaAccessCodeProblem = (env: Env) => {
    if (!isBetaMode(env)) return null;
    const code = betaAccessCode(env);
    if (!code) return `${BETA_ACCESS_CODE_ENV}: falta el código de la beta privada (obligatorio con ${BETA_MODE_ENV}=true).`;
    if (/\s/.test(code)) return `${BETA_ACCESS_CODE_ENV}: no puede tener espacios (quien lo escribe los pierde).`;
    if (code.length < BETA_ACCESS_CODE_MIN_LENGTH || code.length > BETA_ACCESS_CODE_MAX_LENGTH) {
        return `${BETA_ACCESS_CODE_ENV}: debe tener entre ${BETA_ACCESS_CODE_MIN_LENGTH} y ${BETA_ACCESS_CODE_MAX_LENGTH} caracteres.`;
    }
    return null;
};

/** What a person types: trimmed, spaces inside removed, case kept (the code is case sensitive). */
export const normalizeBetaAccessCode = (value: unknown) =>
    typeof value === 'string' ? value.replace(/\s+/g, '').slice(0, BETA_ACCESS_CODE_MAX_LENGTH) : '';

/** User-facing copy of the gate and the banner (Spanish, shown in the app). */
export const betaMessages = {
    gateTitle: `Beta privada de ${BRAND_NAME}`,
    gatePrompt: `Beta privada de ${BRAND_NAME}. Ingresa el código que te compartimos.`,
    gateHint: 'Ingresa el código que te compartimos.',
    codeLabel: 'Código de acceso',
    submit: 'Entrar',
    wrongCode: 'Ese código no es correcto. Revísalo e inténtalo de nuevo.',
    emptyCode: 'Escribe el código que te compartimos.',
    tooManyAttempts: 'Hiciste demasiados intentos. Espera 10 minutos y vuelve a intentarlo.',
    unavailable: 'No pudimos revisar el código. Inténtalo de nuevo en un momento.',
    banner: 'Versión beta de demostración. Los datos pueden cambiar.',
    apiClosed: 'Esta beta es privada: entra desde la web con el código de acceso.',
} as const;
