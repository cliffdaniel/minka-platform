/**
 * Beta: a banner on every page, `noindex`, and, unless the owner opens it, one access code for the whole
 * site; the product name lives in a single place. The API and the web read the same switches from the
 * environment, except `RUNKAY_BETA_GATE` and `RUNKAY_BETA_INDEXING`, which only the web reads.
 */
import { readEnv } from './env.js';
import type { Env } from './env.js';
import { MILLISECONDS_PER_MINUTE } from './units.js';

/** The product name shown to users. The brand will change: keep it here, not spread in the copy. */
export const BRAND_NAME = 'Runkay';

export const BETA_MODE_ENV = 'RUNKAY_BETA_MODE';
export const BETA_ACCESS_CODE_ENV = 'RUNKAY_BETA_ACCESS_CODE';
/** `false` opens the beta to everyone (public beta): no access code, the banner and `noindex` stay. */
export const BETA_GATE_ENV = 'RUNKAY_BETA_GATE';
/** `true` lets search engines index the public beta's public pages; the banner stays. */
export const BETA_INDEXING_ENV = 'RUNKAY_BETA_INDEXING';

/** The gate's httpOnly cookie, signed by the web server. */
export const BETA_ACCESS_COOKIE = 'runkay_beta';

export const BETA_ACCESS_DAYS = 30;

/** Wrong or right, each try counts: at most 10 per IP every 10 minutes. */
export const BETA_ACCESS_ATTEMPTS = 10;
const BETA_ACCESS_WINDOW_MINUTES = 10;

export const BETA_ACCESS_WINDOW_MS = BETA_ACCESS_WINDOW_MINUTES * MILLISECONDS_PER_MINUTE;

/** Shortest code the owner may choose (it is the only lock on the whole beta). */
export const BETA_ACCESS_CODE_MIN_LENGTH = 8;
export const BETA_ACCESS_CODE_MAX_LENGTH = 64;

export const isBetaMode = (env: Env): boolean =>
    readEnv(env, BETA_MODE_ENV)?.trim().toLowerCase() === 'true';

/**
 * Whether the beta asks for the access code: on with the beta unless `RUNKAY_BETA_GATE=false` (the
 * public beta, decided by the owner on 2026-12-22). Off whenever the beta is off.
 */
export const isBetaGateOn = (env: Env): boolean =>
    isBetaMode(env) && readEnv(env, BETA_GATE_ENV)?.trim().toLowerCase() !== 'false';

/**
 * Whether every page says `noindex`: always in the beta, unless `RUNKAY_BETA_INDEXING=true` opens the
 * public beta to search engines (decided by the owner on 2026-12-24). Behind the access code nothing is
 * indexed, whatever the switch says. Off whenever the beta is off.
 */
export const isHiddenFromSearch = (env: Env): boolean =>
    isBetaMode(env) &&
    (isBetaGateOn(env) || readEnv(env, BETA_INDEXING_ENV)?.trim().toLowerCase() !== 'true');

/** The configured code, or `undefined` when it is missing. */
export const betaAccessCode = (env: Env): string | undefined => {
    const code = readEnv(env, BETA_ACCESS_CODE_ENV)?.trim();

    return code === '' ? undefined : code;
};

/**
 * Why the beta settings cannot start in production; `null` when they can (or the beta is off). The code
 * stays required in the public beta too: the API does not read `RUNKAY_BETA_GATE`, and the code is what
 * turns the gate back on.
 */
export const betaAccessCodeProblem = (env: Env): string | null => {
    if (!isBetaMode(env)) {
        return null;
    }

    const code = betaAccessCode(env);

    if (!code) {
        return `${BETA_ACCESS_CODE_ENV}: falta el código de la beta privada (obligatorio con ${BETA_MODE_ENV}=true).`;
    }

    if (/\s/.test(code)) {
        return `${BETA_ACCESS_CODE_ENV}: no puede tener espacios (quien lo escribe los pierde).`;
    }

    if (code.length < BETA_ACCESS_CODE_MIN_LENGTH || code.length > BETA_ACCESS_CODE_MAX_LENGTH) {
        return `${BETA_ACCESS_CODE_ENV}: debe tener entre ${BETA_ACCESS_CODE_MIN_LENGTH} y ${BETA_ACCESS_CODE_MAX_LENGTH} caracteres.`;
    }

    return null;
};

/** What a person types: trimmed, spaces inside removed, case kept (the code is case sensitive). */
export const normalizeBetaAccessCode = (value: unknown): string =>
    typeof value === 'string'
        ? value.replaceAll(/\s+/g, '').slice(0, BETA_ACCESS_CODE_MAX_LENGTH)
        : '';

/** User-facing copy of the gate and the banner (Spanish, shown in the app). */
export const betaMessages = {
    /** The browser tab title: carries the brand, since a tab shows no logo. */
    gateTitle: `Beta privada de ${BRAND_NAME}`,
    /** The gate's `h1`, under the logo and the badge (screen 2-access/09). */
    gateHeading: `Estamos probando ${BRAND_NAME}`,
    /** The lime badge above the heading. */
    gateBadge: 'Beta privada',
    gatePrompt: `Beta privada de ${BRAND_NAME}. Ingresa el código que te compartimos.`,
    gateHint: 'Ingresa el código de acceso que te compartimos para entrar a la versión de prueba.',
    codeLabel: 'Código de acceso',
    submit: 'Entrar a la beta',
    /** The small line under the button. */
    noCode: '¿No tienes código? Pídeselo a quien te invitó.',
    wrongCode: 'Ese código no es correcto. Revísalo e inténtalo de nuevo.',
    emptyCode: 'Escribe el código que te compartimos.',
    tooManyAttempts: 'Hiciste demasiados intentos. Espera 10 minutos y vuelve a intentarlo.',
    unavailable: 'No pudimos revisar el código. Inténtalo de nuevo en un momento.',
    banner: 'Versión beta de demostración. Los datos pueden cambiar.',
    apiClosed: 'Esta beta es privada: entra desde la web con el código de acceso.',
} as const;
